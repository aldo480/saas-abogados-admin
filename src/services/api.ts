import axios from "axios";

// Configuración de la API
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Crear instancia de axios configurada
export const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true, // ← IMPORTANTE: permite enviar/recibir cookies
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para manejar errores de autenticación
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Usuario no autenticado - redirigir al login
      window.location.href = "/login";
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
export interface BlogPost {
  title: string;
  url: string; // slug para la URL amigable
  content: string; // HTML o JSON stringificado
}
// Servicio de API con autenticación OAuth de Google
export const api = {
  // Iniciar el flujo de autenticación con Google
  // Redirige al backend que maneja OAuth
  initiateGoogleLogin(): void {
    window.location.href = `${API_URL}/auth/google`;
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
    console.log("endpoint", endpoint);
    console.log("body", body);

    const { data } = await axiosInstance.post<T>(endpoint, body);
    return data;
  },
};
