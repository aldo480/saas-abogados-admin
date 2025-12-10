import { useState, useEffect } from "react";
import { api } from "../../../services/api";
import type {
  WebConfig,
  CreateWebConfigDTO,
} from "../../../types/WebConfig/WebConfig.model";

export const useWebConfig = () => {
  const [config, setConfig] = useState<WebConfig>({
    subdomain: "",
    whatsapp: "",
    email: "",
    isPublished: false,
    permissions: {
      enableWhatsapp: true,
      enableEmail: false,
      enableAppointments: false,
      enableConsultations: false,
    },
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [subdomainAvailable, setSubdomainAvailable] = useState<boolean | null>(
    null
  );
  const [checkingSubdomain, setCheckingSubdomain] = useState(false);
  const [originalSubdomain, setOriginalSubdomain] = useState<string>(""); // Subdomain original de la DB

  // Cargar configuración existente
  useEffect(() => {
    loadConfig();
    console.log("config", config);
  }, []);

  const loadConfig = async () => {
    try {
      setLoading(true);
      const response = await api.webConfig.get();
      console.log("response", response);
      if (response) {
        setConfig(response);
        setOriginalSubdomain(response.subdomain || ""); // Guardar el subdomain original
      }
    } catch (err: any) {
      // Si no existe configuración, no es un error
      if (err.response?.status !== 404) {
        console.error("Error cargando configuración:", err);
      }
    } finally {
      setLoading(false);
    }
  };

  // Validar disponibilidad del subdominio
  const checkSubdomainAvailability = async (subdomain: string) => {
    if (!subdomain || subdomain.length < 3) {
      setSubdomainAvailable(null);
      return;
    }

    try {
      setCheckingSubdomain(true);
      const response = await api.webConfig.checkSubdomain(subdomain);
      setSubdomainAvailable(response.available);
    } catch (err) {
      console.error("Error verificando subdominio:", err);
      setSubdomainAvailable(null);
    } finally {
      setCheckingSubdomain(false);
    }
  };

  // Debounce para verificar subdominio
  useEffect(() => {
    const timer = setTimeout(() => {
      if (config.subdomain && config.subdomain.length >= 3) {
        // Si es el subdomain original, marcarlo como disponible (es suyo)
        if (
          config.subdomain === originalSubdomain &&
          originalSubdomain !== ""
        ) {
          setSubdomainAvailable(true); // Es su subdominio actual
        } else {
          // Si cambió el subdomain, verificar disponibilidad
          checkSubdomainAvailability(config.subdomain);
        }
      } else {
        setSubdomainAvailable(null);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [config.subdomain, originalSubdomain]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setConfig((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

  const handlePermissionChange = (
    permission: keyof WebConfig["permissions"]
  ) => {
    setConfig((prev) => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [permission]: !prev.permissions[permission],
      },
    }));
  };

  const handlePublishToggle = () => {
    setConfig((prev) => ({
      ...prev,
      isPublished: !prev.isPublished,
    }));
  };
  const verifySubmit = () => {
    // Validaciones
    if (!config.subdomain) {
      setError("El subdominio es requerido");
      return false;
    }

    if (config.subdomain.length < 3) {
      setError("El subdominio debe tener al menos 3 caracteres");
      return false;
    }

    // Validar formato del subdominio (solo letras, números y guiones)
    const subdomainRegex = /^[a-z0-9-]+$/;
    if (!subdomainRegex.test(config.subdomain)) {
      setError(
        "El subdominio solo puede contener letras minúsculas, números y guiones"
      );
      return false;
    }

    if (!config.id && subdomainAvailable === false) {
      setError("Este subdominio no está disponible");
      return false;
    }

    // Asegurar que permissions existe
    const permissions = config.permissions || {
      enableWhatsapp: true,
      enableEmail: false,
      enableAppointments: false,
      enableConsultations: false,
    };

    // Validar WhatsApp si está habilitado
    if (permissions.enableWhatsapp && !config.whatsapp) {
      setError(
        "Debes proporcionar un número de WhatsApp si lo habilitas como método de contacto"
      );
      return false;
    }

    // Validar Email si está habilitado
    if (permissions.enableEmail && !config.email) {
      setError(
        "Debes proporcionar un email si lo habilitas como método de contacto"
      );
      return false;
    }

    // all ok
    return true;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const verify = verifySubmit();

    if (!verify) return;

    try {
      setLoading(true);

      const payload: CreateWebConfigDTO = {
        subdomain: config.subdomain.toLowerCase(),
        whatsapp: config.whatsapp || undefined,
        email: config.email || undefined,
        isPublished: config.isPublished,
        permissions: config.permissions,
      };
      console.log("payload", payload);

      let response;
      if (config.id) {
        // Actualizar configuración existente
        response = await api.webConfig.update(config.id, payload);
        console.log("response config", response);
      } else {
        // Crear nueva configuración
        response = await api.webConfig.create(payload);
        console.log("response config", response);
      }

      setConfig(response);
      setOriginalSubdomain(response.subdomain || ""); // Actualizar el subdomain original después de guardar
      setSuccess("¡Configuración guardada exitosamente!");

      // Emitir evento para notificar a otros componentes (PermissionContext)
      window.dispatchEvent(
        new CustomEvent("webConfigUpdated", { detail: response })
      );

      // Limpiar mensaje de éxito después de 3 segundos
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      console.error("Error guardando configuración:", err);
      setError(
        err.response?.data?.message || "Error al guardar la configuración"
      );
    } finally {
      setLoading(false);
    }
  };

  const getWebUrl = () => {
    if (!config.subdomain) return null;
    // TODO: Reemplazar con la URL real de producción
    return `https://${config.subdomain}.app5pro.com`;
  };

  return {
    config,
    loading,
    error,
    success,
    subdomainAvailable,
    checkingSubdomain,
    handleInputChange,
    handlePermissionChange,
    handlePublishToggle,
    handleSubmit,
    getWebUrl,
    loadConfig, // Exponemos loadConfig para que otros componentes puedan refrescar
    originalSubdomain, // Exponemos el subdomain original para detectar cambios
  };
};
