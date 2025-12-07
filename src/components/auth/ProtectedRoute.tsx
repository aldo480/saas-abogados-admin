import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import ConnectionError from '../ConnectionError';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, loading, connectionError, retryConnection } = useAuth();

  // Mostrar error de conexión si hay problemas con el backend
  if (connectionError && !loading) {
    return <ConnectionError onRetry={retryConnection} isRetrying={loading} />;
  }

  // Mostrar loading mientras se verifica la autenticación
  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        <p>Cargando...</p>
      </div>
    );
  }

  // Si no está autenticado, redirigir al login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Si está autenticado, mostrar el contenido
  return <>{children}</>;
}
