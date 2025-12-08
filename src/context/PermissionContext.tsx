/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from "react";
import { useWebConfig } from "../pages/WebConfig/hooks/useWebConfig";
import type { WebConfig } from "../types/WebConfig/WebConfig.model";

export interface ChecklistItem {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  required: boolean;
  action: string; // Ruta a la que redirigir
}

interface PermissionContextType {
  config: WebConfig | null;
  loading: boolean;
  checklist: ChecklistItem[];
  isConfigComplete: boolean;
  completionPercentage: number;
  showGuideBanner: boolean;
  setShowGuideBanner: (show: boolean) => void;
  canAccessRoute: (route: string) => boolean;
  getBlockedRouteReason: (route: string) => string | null;
  getMissingRequirements: () => ChecklistItem[];
}

const PermissionContext = createContext<PermissionContextType | undefined>(
  undefined
);

// Hook para usar el contexto - se exporta desde aquí
const usePermissions = () => {
  const context = useContext(PermissionContext);
  if (context === undefined) {
    throw new Error("usePermissions must be used within a PermissionProvider");
  }
  return context;
};

export function PermissionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { config, loading } = useWebConfig();
  const [showGuideBanner, setShowGuideBanner] = useState(false);

  // Generar checklist basado en el estado actual de la configuración
  const generateChecklist = (): ChecklistItem[] => {
    if (!config) return [];

    // Validar que permissions exista y tenga valores por defecto
    const permissions = config.permissions || {
      enableWhatsapp: false,
      enableEmail: false,
      enableAppointments: false,
      enableConsultations: false,
    };

    return [
      {
        id: "subdomain",
        title: "Configura tu subdominio",
        description: "Elige un nombre único para tu sitio web",
        completed: !!config.subdomain && config.subdomain.length >= 3,
        required: true,
        action: "/web-config",
      },
      {
        id: "contact-method",
        title: "Configura un método de contacto",
        description:
          "Activa WhatsApp o Email para que tus clientes te contacten",
        completed:
          (permissions.enableWhatsapp && !!config.whatsapp) ||
          (permissions.enableEmail && !!config.email),
        required: true,
        action: "/web-config",
      },
      {
        id: "whatsapp",
        title: "Número de WhatsApp",
        description: "Proporciona tu número de WhatsApp",
        completed:
          !permissions.enableWhatsapp ||
          (permissions.enableWhatsapp && !!config.whatsapp),
        required: permissions.enableWhatsapp,
        action: "/web-config",
      },
      {
        id: "email",
        title: "Email de contacto",
        description: "Proporciona tu email de contacto",
        completed:
          !permissions.enableEmail ||
          (permissions.enableEmail && !!config.email),
        required: permissions.enableEmail,
        action: "/web-config",
      },
      {
        id: "publish",
        title: "Publica tu sitio web",
        description: "Activa tu sitio web para que sea visible públicamente",
        completed: !!config.isPublished,
        required: false,
        action: "/web-config",
      },
    ];
  };

  const checklist = generateChecklist();

  // Calcular si la configuración está completa (solo items requeridos)
  const isConfigComplete = checklist
    .filter((item) => item.required)
    .every((item) => item.completed);

  // Calcular porcentaje de completitud
  const completionPercentage = Math.round(
    (checklist.filter((item) => item.completed).length / checklist.length) * 100
  );

  // Obtener items faltantes
  const getMissingRequirements = (): ChecklistItem[] => {
    return checklist.filter((item) => item.required && !item.completed);
  };

  // Definir qué rutas requieren configuración completa
  const restrictedRoutes = [
    "/clients",
    "/appointments",
    "/consultations",
    "/services",
    "/analytics",
  ];

  // Verificar si el usuario puede acceder a una ruta
  const canAccessRoute = (route: string): boolean => {
    // Si la configuración está completa, puede acceder a todo
    if (isConfigComplete) return true;

    // Las rutas de configuración siempre son accesibles
    if (route === "/web-config" || route === "/" || route === "/dashboard") {
      return true;
    }

    // Si la ruta está restringida y la configuración no está completa, bloquear
    return !restrictedRoutes.some((restricted) => route.startsWith(restricted));
  };

  // Obtener razón por la que una ruta está bloqueada
  const getBlockedRouteReason = (route: string): string | null => {
    if (canAccessRoute(route)) return null;

    const missing = getMissingRequirements();
    if (missing.length === 0) return null;

    return `Debes completar tu configuración web antes de acceder a esta sección. Pendientes: ${missing
      .map((item) => item.title)
      .join(", ")}`;
  };

  // Mostrar banner automáticamente si la configuración no está completa
  useEffect(() => {
    if (!loading && !isConfigComplete) {
      const hasSeenBanner = sessionStorage.getItem("hasSeenGuideBanner");
      if (!hasSeenBanner) {
        setShowGuideBanner(true);
        sessionStorage.setItem("hasSeenGuideBanner", "true");
      }
    }
  }, [loading, isConfigComplete]);

  const value: PermissionContextType = {
    config,
    loading,
    checklist,
    isConfigComplete,
    completionPercentage,
    showGuideBanner,
    setShowGuideBanner,
    canAccessRoute,
    getBlockedRouteReason,
    getMissingRequirements,
  };

  return (
    <PermissionContext.Provider value={value}>
      {children}
    </PermissionContext.Provider>
  );
}

// Re-exportar el hook
export { usePermissions };
