import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

import { api, type User, type AuthResponse } from "../services/api";

interface AuthContextType {
  user: User | null; // Usuario actual o null
  loading: boolean; // Si está verificando autenticación
  isAuthenticated: boolean; // Si hay usuario autenticado
  connectionError: boolean; // Si hay error de conexión con el backend
  login: () => void; // Función para iniciar login
  logout: () => Promise<void>; // Función para cerrar sesión
  checkAuth: () => Promise<void>; // Función para verificar sesión
  retryConnection: () => Promise<void>; // Reintentar conexión
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [connectionError, setConnectionError] = useState(false);

  // Verificar autenticación al cargar la aplicación
  const checkAuth = async () => {
    setLoading(true);
    setConnectionError(false);
    try {
      const response: AuthResponse = await api.auth.checkAuth();

      if (response.success && response.user) {
        setUser(response.user);
        setConnectionError(false);
      } else {
        setUser(null);
      }
    } catch (error: any) {
      console.error("Error verificando autenticación:", error);
      setUser(null);

      // Detectar errores de conexión (timeout, network error, server down)
      const isConnectionError =
        error.code === 'ECONNABORTED' ||
        error.code === 'ERR_NETWORK' ||
        error.message?.includes('timeout') ||
        error.message?.includes('Network Error') ||
        !error.response;

      setConnectionError(isConnectionError);
    } finally {
      setLoading(false);
    }
  };

  // Función para reintentar la conexión
  const retryConnection = async () => {
    await checkAuth();
  };

  // Verificar autenticación al montar el componente
  useEffect(() => {
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Iniciar el flujo de login con Google
  const login = () => {
    api.auth.initiateGoogleLogin();
  };

  // Cerrar sesión
  const logout = async () => {
    try {
      await api.auth.logout();
      setUser(null);
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  const isAuthenticated = !!user;

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated,
    connectionError,
    login,
    logout,
    checkAuth,
    retryConnection,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook personalizado para usar el contexto de autenticación
export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider");
  }

  return context;
}
