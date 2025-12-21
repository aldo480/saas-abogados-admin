import { useState, useEffect } from "react";
import { api } from "../../../services/api";
import type {
  WebConfig,
  CreateWebConfigDTO,
} from "../../../types/WebConfig/WebConfig.model";
import { isValidPhoneNumber } from 'react-phone-number-input'; // ✅ Importa la validación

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
  const [originalSubdomain, setOriginalSubdomain] = useState<string>("");
  
  // ✅ NUEVO: Estado para validación del teléfono
  const [phoneValid, setPhoneValid] = useState<boolean>(true);
  const [phoneTouched, setPhoneTouched] = useState<boolean>(false);

  // Cargar configuración existente
  useEffect(() => {
    loadConfig();
  }, []);

  // ✅ NUEVO: Validar teléfono cuando cambia
  useEffect(() => {
    if (config.whatsapp) {
      const isValid = isValidPhoneNumber(config.whatsapp);
      setPhoneValid(isValid);
    } else {
      setPhoneValid(true); // Vacío no es inválido
    }
  }, [config.whatsapp]);

  const loadConfig = async () => {
    try {
      setLoading(true);
      const response = await api.webConfig.get();
      if (response) {
        setConfig(response);
        setOriginalSubdomain(response.subdomain || "");
        // ✅ Validar teléfono existente al cargar
        if (response.whatsapp) {
          setPhoneValid(isValidPhoneNumber(response.whatsapp));
        }
      }
    } catch (err: any) {
      if (err.response?.status !== 404) {
        console.error("Error cargando configuración:", err);
      }
    } finally {
      setLoading(false);
    }
  };

  // ✅ NUEVO: Función mejorada para PhoneInput con touch tracking
  const handlePhoneInputChange = (phoneValue: string | undefined) => {
    const newValue = phoneValue || "";
    
    setConfig((prev) => ({
      ...prev,
      whatsapp: newValue,
    }));
    
    // ✅ Validar en tiempo real
    if (newValue) {
      const isValid = isValidPhoneNumber(newValue);
      setPhoneValid(isValid);
    } else {
      setPhoneValid(true);
    }
    
    setError(null);
  };

  // ✅ NUEVO: Manejar blur para mostrar validación solo después de tocar
  const handlePhoneBlur = () => {
    setPhoneTouched(true);
  };

  // ✅ Función existente para inputs normales
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setConfig((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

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
          checkSubdomainAvailability(config.subdomain);
        }
      } else {
        setSubdomainAvailable(null);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [config.subdomain, originalSubdomain]);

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
    if (!config.subdomain) {
      setError("El subdominio es requerido");
      return false;
    }

    if (config.subdomain.length < 3) {
      setError("El subdominio debe tener al menos 3 caracteres");
      return false;
    }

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

    const permissions = config.permissions || {
      enableWhatsapp: true,
      enableEmail: false,
      enableAppointments: false,
      enableConsultations: false,
    };

    // ✅ Validación mejorada del teléfono
    if (permissions.enableWhatsapp && config.whatsapp) {
      if (!isValidPhoneNumber(config.whatsapp)) {
        setError("El número de WhatsApp no es válido");
        return false;
      }
    }

    if (permissions.enableWhatsapp && !config.whatsapp) {
      setError(
        "Debes proporcionar un número de WhatsApp si lo habilitas como método de contacto"
      );
      return false;
    }

    if (permissions.enableEmail && !config.email) {
      setError(
        "Debes proporcionar un email si lo habilitas como método de contacto"
      );
      return false;
    }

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

      let response;
      if (config.id) {
        response = await api.webConfig.update(config.id, payload);
      } else {
        response = await api.webConfig.create(payload);
      }

      setConfig(response);
      setOriginalSubdomain(response.subdomain || "");
      setSuccess("¡Configuración guardada exitosamente!");

      // Emitir evento para notificar a otros componentes (PermissionContext)
      window.dispatchEvent(
        new CustomEvent("webConfigUpdated", { detail: response })
      );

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
    phoneValid,              // ✅ NUEVO: Estado de validación del teléfono
    phoneTouched,            // ✅ NUEVO: Si el teléfono fue tocado
    handleInputChange,
    handlePhoneInputChange,
    handlePhoneBlur,         // ✅ NUEVO: Función para blur
    handlePermissionChange,
    handlePublishToggle,
    handleSubmit,
    getWebUrl,
    loadConfig,
    originalSubdomain,
  };
};