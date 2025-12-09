import type { FormValue } from "../../components/DynamicFormComponents/types";

/**
 * Tipos permitidos para los campos del schema de templates
 */
export type FieldType = "string" | "array_string" | "array_object";

/**
 * Definición de un campo del schema
 */
export interface SchemaField {
  /** Clave del campo (nombre de la propiedad en el JSON de content) */
  name: string;
  /** Etiqueta legible para mostrar al usuario */
  label: string;
  /** Tipo de dato permitido */
  type: FieldType;
  /** Indica si el campo es obligatorio */
  required: boolean;
  /** Sub-campos solo cuando type es 'array_object' */
  objectFields?: SchemaField[];
}

/**
 * Schema del template que define la estructura de campos
 */
export interface TemplateSchema {
  fields: SchemaField[];
}

/**
 * Template de Landing Page (pre-existente, solo lectura para usuarios)
 */
export interface LandingPageTemplate {
  id: string;
  /** Nombre descriptivo del template */
  name: string;
  /** Slug único para identificar el template */
  slug: string;
  /** Descripción del template */
  description?: string;
  /** URL de imagen de preview/thumbnail */
  thumbnail?: string;
  /** Schema que define los campos requeridos */
  schema: TemplateSchema;
  /** Fecha de creación */
  createdAt: string;
  /** Fecha de última actualización */
  updatedAt: string;
}

/**
 * Landing Page del usuario (instancia personalizada de un template)
 */
export interface LandingPage {
  id: string;
  /** ID del usuario propietario */
  userId: string;
  /** ID del template usado */
  templateId: string;
  /** ID de la configuración web asociada */
  websiteConfigId: string;
  /** Slug único (único por websiteConfigId) */
  slug: string;
  /** Contenido personalizado según el schema del template */
  content: Record<string, FormValue>;
  /** Estado de publicación */
  isPublished: boolean;
  /** Fecha de creación */
  createdAt: string;
  /** Fecha de última actualización */
  updatedAt: string;
  /** Template asociado (join opcional) */
  template?: LandingPageTemplate;
}

/**
 * DTO para crear una Landing Page
 */
export interface CreateLandingPageDTO {
  /** ID del template a usar */
  templateId: string;
  /** Slug único para la landing page */
  slug: string;
  /** Contenido personalizado */
  content: Record<string, FormValue>;
  /** Si se publica inmediatamente (default: false) */
  isPublished?: boolean;
}

/**
 * DTO para actualizar una Landing Page
 */
export interface UpdateLandingPageDTO {
  /** Nuevo slug (opcional) */
  slug?: string;
  /** Nuevo contenido (opcional) */
  content?: Record<string, FormValue>;
  /** Cambiar estado de publicación (opcional) */
  isPublished?: boolean;
}

/**
 * Respuesta de verificación de disponibilidad de slug
 */
export interface CheckSlugResponse {
  available: boolean;
  message: string;
}

/**
 * Respuesta con una Landing Page
 */
export interface LandingPageResponse {
  success: boolean;
  data: LandingPage;
  message?: string;
}

/**
 * Respuesta con múltiples Landing Pages
 */
export interface LandingPagesResponse {
  success: boolean;
  data: LandingPage[];
  message?: string;
}

/**
 * Respuesta con un Template
 */
export interface TemplateResponse {
  success: boolean;
  data: LandingPageTemplate;
  message?: string;
}

/**
 * Respuesta con múltiples Templates
 */
export interface TemplatesResponse {
  success: boolean;
  data: LandingPageTemplate[];
  message?: string;
}
