import axios from "axios";
import type {
  BlogPostUpsertRequest,
  BlogPostResponse,
  BlogPostsResponse,
} from "../types/BlogPost/Blogpost.model";
import type {
  CreateServiceDTO,
  UpdateServiceDTO,
  ServiceResponse,
  ServicesResponse,
} from "../types/Service/Service.model";
import type {
  AppointmentModel,
  AppointmentStatus,
} from "../types/Appointment/Appointment.model";
import type {
  WebConfig,
  CreateWebConfigDTO,
  CheckSubdomainResponse,
} from "../types/WebConfig/WebConfig.model";
import type {
  LandingPage,
  LandingPageTemplate,
  CreateLandingPageDTO,
  UpdateLandingPageDTO,
  LandingPageResponse,
  LandingPagesResponse,
  TemplateResponse,
  TemplatesResponse,
} from "../types/LandingPage/LandingPage.model";

// Configuración de la API
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// En desarrollo con proxy, usar ruta relativa
// En producción o desarrollo local, usar URL completa
const getBaseURL = () => {
  const isProduction = import.meta.env.PROD;
  const isDevelopmentWithProxy = !isProduction && API_URL.startsWith("https");

  // Si estamos en desarrollo y el API_URL es HTTPS, usar proxy relativo
  if (isDevelopmentWithProxy) {
    return "/api";
  }

  return API_URL;
};

// Crear instancia de axios configurada
export const axiosInstance = axios.create({
  baseURL: getBaseURL(),
  withCredentials: true, // ← IMPORTANTE: permite enviar/recibir cookies automáticamente
  timeout: 10000, // 10 segundos - evita carga indefinida si el backend está caído
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para manejar errores de autenticación
// Nota: No redirigimos aquí porque ProtectedRoute ya maneja la redirección
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Solo logueamos el error, la redirección la maneja ProtectedRoute
    if (error.response?.status === 401) {
      console.log("Error 401: Usuario no autenticado");
    }
    return Promise.reject(error);
  }
);

// ============================================
// TIPOS COMPARTIDOS
// ============================================

export interface User {
  id: string;
  email: string;
  emailVerified: boolean;
  name: string;
  avatarUrl?: string;
}

export interface AuthResponse {
  success: boolean;
  authenticated?: boolean;
  message?: string;
  user?: User;
}

interface AppointmentCreateDTO {
  title: string;
  description?: string;
  date: string | Date;
  duration: number;
  clientId: string;
  lawyerId: string;
}

interface AppointmentResponse {
  message: string;
  data: AppointmentModel;
}

interface AppointmentsResponse {
  message: string;
  data: AppointmentModel[];
}

// ============================================
// SERVICIO DE API CENTRALIZADO
// ============================================

export const api = {
  // ==========================================
  // AUTENTICACIÓN
  // ==========================================
  auth: {
    /**
     * Iniciar el flujo de autenticación con Google
     * Redirige al backend que maneja OAuth
     */
    initiateGoogleLogin(): void {
      const isProduction = import.meta.env.PROD;
      const isDevelopmentWithProxy =
        !isProduction && API_URL.startsWith("https");

      // Si estamos usando proxy, usar ruta relativa
      const authUrl = isDevelopmentWithProxy
        ? "/api/auth/google"
        : `${API_URL}/auth/google`;

      console.log("URL", authUrl);
      window.location.href = authUrl;
    },

    /**
     * Verificar si el usuario está autenticado
     * El navegador envía la cookie automáticamente gracias a withCredentials: true
     */
    async checkAuth(): Promise<AuthResponse> {
      console.log("activando checkAuth");

      try {
        const { data } = await axiosInstance.get<AuthResponse>("/auth/me");
        return data;
      } catch (error) {
        console.error("Error checking auth:", error);
        return { success: false, authenticated: false };
      }
    },

    /**
     * Logout - El backend eliminará la cookie
     */
    async logout(): Promise<void> {
      await axiosInstance.post("/auth/logout");
    },
  },

  // ==========================================
  // SERVICIOS
  // ==========================================
  services: {
    /**
     * Obtener todos los servicios
     */
    async getAll(): Promise<ServicesResponse> {
      const { data } = await axiosInstance.get<ServicesResponse>(
        "/service/getAll"
      );
      return data;
    },

    /**
     * Obtener un servicio por ID
     */
    async getById(id: string): Promise<ServiceResponse> {
      const { data } = await axiosInstance.get<ServiceResponse>(
        `/service/get/${id}`
      );
      return data;
    },

    /**
     * Crear un nuevo servicio
     */
    async create(serviceData: CreateServiceDTO): Promise<ServiceResponse> {
      const { data } = await axiosInstance.post<ServiceResponse>(
        "/service/create",
        serviceData
      );
      return data;
    },

    /**
     * Actualizar un servicio existente
     */
    async update(
      id: string,
      serviceData: UpdateServiceDTO
    ): Promise<ServiceResponse> {
      const { data } = await axiosInstance.put<ServiceResponse>(
        `/service/update/${id}`,
        serviceData
      );
      return data;
    },

    /**
     * Eliminar un servicio
     */
    async delete(id: string): Promise<{ message: string }> {
      const { data } = await axiosInstance.delete<{ message: string }>(
        `/service/delete/${id}`
      );
      return data;
    },
  },

  // ==========================================
  // CITAS (APPOINTMENTS)
  // ==========================================
  appointments: {
    /**
     * Obtener todas las citas
     */
    async getAll(): Promise<AppointmentsResponse> {
      const { data } = await axiosInstance.get<AppointmentsResponse>(
        "/appointment/getAll"
      );
      return data;
    },

    /**
     * Crear una nueva cita
     */
    async create(
      appointmentData: AppointmentCreateDTO
    ): Promise<AppointmentResponse> {
      const { data } = await axiosInstance.post<AppointmentResponse>(
        "/appointment/create",
        appointmentData
      );
      return data;
    },

    /**
     * Actualizar el estado de una cita
     */
    async updateStatus(
      id: number,
      status: AppointmentStatus
    ): Promise<AppointmentResponse> {
      const { data } = await axiosInstance.put<AppointmentResponse>(
        `/appointment/updateStatus/${id}`,
        { status }
      );
      return data;
    },
  },

  // ==========================================
  // BLOG
  // ==========================================
  blog: {
    /**
     * Crear o actualizar un artículo de blog
     */
    async upsert(
      blogPost: BlogPostUpsertRequest
    ): Promise<BlogPostResponse> {
      const { data } = await axiosInstance.post<BlogPostResponse>(
        "/blog/upsert",
        blogPost
      );
      return data;
    },

    /**
     * Obtener todos los posts del admin
     */
    async getAll(): Promise<BlogPostsResponse> {
      const { data } = await axiosInstance.get<BlogPostsResponse>("/blog");
      return data;
    },

    /**
     * Obtener post específico por slug
     */
    async getBySlug(slug: string): Promise<BlogPostResponse> {
      const { data } = await axiosInstance.get<BlogPostResponse>(
        `/blog/${slug}`
      );
      return data;
    },
  },

  // ==========================================
  // CONFIGURACIÓN WEB
  // ==========================================
  webConfig: {
    /**
     * Obtener la configuración web actual
     */
    async get(): Promise<WebConfig> {
      const { data } = await axiosInstance.get<{ success: boolean; data: WebConfig }>("/web-config");
      return data.data;
    },

    /**
     * Verificar disponibilidad de un subdominio
     */
    async checkSubdomain(subdomain: string): Promise<CheckSubdomainResponse> {
      const { data } = await axiosInstance.get<CheckSubdomainResponse>(
        `/web-config/check/${subdomain}`
      );
      return data;
    },

    /**
     * Crear configuración web
     */
    async create(configData: CreateWebConfigDTO): Promise<WebConfig> {
      const { data } = await axiosInstance.post<{ success: boolean; data: WebConfig }>(
        "/web-config",
        configData
      );
      return data.data;
    },

    /**
     * Actualizar configuración web
     */
    async update(
      id: string,
      configData: Partial<CreateWebConfigDTO>
    ): Promise<WebConfig> {
      const { data } = await axiosInstance.put<{ success: boolean; data: WebConfig }>(
        `/web-config/${id}`,
        configData
      );
      return data.data;
    },
  },

  // ==========================================
  // LANDING PAGES
  // ==========================================
  landingPages: {
    /**
     * Obtener todos los templates disponibles
     */
    async getTemplates(): Promise<LandingPageTemplate[]> {
      const { data } = await axiosInstance.get<TemplatesResponse>(
        "/landing-pages/templates"
      );
      return data.data;
    },

    /**
     * Obtener un template específico por slug
     */
    async getTemplateBySlug(slug: string): Promise<LandingPageTemplate> {
      const { data } = await axiosInstance.get<TemplateResponse>(
        `/landing-pages/templates/${slug}`
      );
      return data.data;
    },

    /**
     * Obtener todas MIS landing pages
     */
    async getMyLandingPages(): Promise<LandingPage[]> {
      const { data } = await axiosInstance.get<LandingPagesResponse>(
        "/landing-pages"
      );
      return data.data;
    },

    /**
     * Obtener una landing page específica por ID
     */
    async getById(id: string): Promise<LandingPage> {
      const { data } = await axiosInstance.get<LandingPageResponse>(
        `/landing-pages/${id}`
      );
      return data.data;
    },

    /**
     * Crear una nueva landing page
     */
    async create(landingPageData: CreateLandingPageDTO): Promise<LandingPage> {
      const { data } = await axiosInstance.post<LandingPageResponse>(
        "/landing-pages",
        landingPageData
      );
      return data.data;
    },

    /**
     * Actualizar una landing page existente
     */
    async update(
      id: string,
      landingPageData: UpdateLandingPageDTO
    ): Promise<LandingPage> {
      const { data } = await axiosInstance.put<LandingPageResponse>(
        `/landing-pages/${id}`,
        landingPageData
      );
      return data.data;
    },

    /**
     * Eliminar una landing page
     */
    async delete(id: string): Promise<void> {
      await axiosInstance.delete(`/landing-pages/${id}`);
    },

    /**
     * Obtener una landing page publicada por slug (público)
     */
    async getPublicBySlug(slug: string): Promise<LandingPage> {
      const { data } = await axiosInstance.get<LandingPageResponse>(
        `/landing-pages/public/${slug}`
      );
      return data.data;
    },
  },

  // ==========================================
  // MÉTODOS GENÉRICOS (para casos especiales)
  // ==========================================
  generic: {
    /**
     * Llamada GET genérica
     */
    async get<T>(endpoint: string): Promise<T> {
      const { data } = await axiosInstance.get<T>(endpoint);
      return data;
    },

    /**
     * Llamada POST genérica
     */
    async post<T>(endpoint: string, body: unknown): Promise<T> {
      const { data } = await axiosInstance.post<T>(endpoint, body);
      return data;
    },

    /**
     * Llamada PUT genérica
     */
    async put<T>(endpoint: string, body: unknown): Promise<T> {
      const { data } = await axiosInstance.put<T>(endpoint, body);
      return data;
    },

    /**
     * Llamada DELETE genérica
     */
    async delete<T>(endpoint: string): Promise<T> {
      const { data } = await axiosInstance.delete<T>(endpoint);
      return data;
    },
  },
};
