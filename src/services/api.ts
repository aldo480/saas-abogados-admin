import axios from "axios";
import type { BlogPost } from "../types/BlogPost/Blogpost.model";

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
  withCredentials: true, // ← IMPORTANTE: permite enviar/recibir cookies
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

// Tipos
export interface User {
  id: string;
  email: string;
  emailVerified: boolean;
  name: string;
  avatarUrl?: string;
  // role?: string;
}

export interface AuthResponse {
  success: boolean;
  authenticated?: boolean;
  message?: string;
  user?: User;
}
// Servicio de API con autenticación OAuth de Google
export const api = {
  // Iniciar el flujo de autenticación con Google
  // Redirige al backend que maneja OAuth
  initiateGoogleLogin(): void {
    const isProduction = import.meta.env.PROD;
    const isDevelopmentWithProxy = !isProduction && API_URL.startsWith("https");

    // Si estamos usando proxy, usar ruta relativa
    const authUrl = isDevelopmentWithProxy
      ? "/api/auth/google"
      : `${API_URL}/auth/google`;

    console.log("URL", authUrl);
    window.location.href = authUrl;
  },

  // Verificar si el usuario está autenticado
  // El navegador envía la cookie automáticamente gracias a withCredentials: true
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

  // Logout - El backend eliminará la cookie
  async logout(): Promise<void> {
    await axiosInstance.post("/auth/logout");
  },

  // Ejemplo de llamada GET protegida
  async get<T>(endpoint: string): Promise<T> {
    const { data } = await axiosInstance.get<T>(endpoint);
    return data;
  },

  // Ejemplo de POST protegido
  async post<T>(endpoint: string, body: unknown): Promise<T> {
    console.log("body", body);

    const { data } = await axiosInstance.post<T>(endpoint, body);
    return data;
  },

  // Ejemplo de PUT protegido
  async put<T>(endpoint: string, body: unknown): Promise<T> {
    const { data } = await axiosInstance.put<T>(endpoint, body);
    return data;
  },

  // Ejemplo de DELETE protegido
  async delete<T>(endpoint: string): Promise<T> {
    const { data } = await axiosInstance.delete<T>(endpoint);
    return data;
  },
  async createBlogPost<T>(endpoint: string, body: BlogPost): Promise<T> {
    const { data } = await axiosInstance.post<T>(endpoint, body);
    return data;
  },
  // async createAppointment<T>(endpoint: string, body: BlogPost): Promise<T> {
  //   const { data } = await axiosInstance.post<T>(endpoint, body);
  //   return data;
  // },
};
