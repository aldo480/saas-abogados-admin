/**
 * Modelo de configuración de la web personalizada del abogado
 */
import type { AxiosResponse } from "axios";
export interface WebConfig {
  id?: string;
  subdomain: string; // Subdominio único (ej: "juan-perez")
  whatsapp?: string; // Número de WhatsApp (formato internacional ej: +34612345678)
  email?: string; // Email de contacto
  isPublished: boolean; // Si la web está visible o no
  permissions: WebPermissions; // Permisos de contacto
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Permisos de contacto configurables para la web del abogado
 */
export interface WebPermissions {
  enableWhatsapp: boolean; // Permitir contacto por WhatsApp
  enableEmail: boolean; // Permitir contacto por email
  enableAppointments: boolean; // Permitir solicitud de citas (para futuro)
  enableConsultations: boolean; // Permitir consultas online (para futuro)
}

/**
 * Datos para crear/actualizar la configuración de la web
 */
export interface CreateWebConfigDTO {
  subdomain: string;
  whatsapp?: string;
  email?: string;
  isPublished?: boolean;
  permissions?: Partial<WebPermissions>;
}
/**
 * Respuesta de gestion con api
 */
export interface WebConfigResponse extends AxiosResponse, WebConfig {}
/**
 * Respuesta de validación del subdominio
 */
export interface SubdomainValidation {
  available: boolean;
  subdomain: string;
  message?: string;
}

/**
 * Respuesta del endpoint de verificación de subdominio
 */
export interface CheckSubdomainResponse {
  success: boolean;
  available: boolean;
  subdomain: string;
}
// Tipos TypeScript
export interface LeyUniversal {
      supervivencia: boolean;
      comerBeber: boolean;
      libreMiedoDolorPeligro: boolean;
      companiaSexual: boolean;
      condicionesVidaConfortables: boolean;
      serSuperiorGanar: boolean;
      cuidadoProteccionSeresQueridos: boolean;
      aprobacionSocial: boolean;
}

export interface Servicio {
      id: string;
      nombre: string;
      descripcion: string;
      beneficios: [string, string, string];
      leyUniversal: LeyUniversal;
}