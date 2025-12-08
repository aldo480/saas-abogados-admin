import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { usePermissions } from "../../context/PermissionContext";
import "./styles.scss";

export function RouteGuard({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { canAccessRoute, getBlockedRouteReason, loading } = usePermissions();

  const currentPath = location.pathname;

  useEffect(() => {
    if (!loading) {
      const canAccess = canAccessRoute(currentPath);
      if (!canAccess) {
        // Redirigir a configuración web
        navigate("/dashboard/web-config", { replace: true });
      }
    }
  }, [currentPath, canAccessRoute, loading, navigate]);

  // Mostrar mensaje de bloqueo si la ruta está bloqueada
  const blockedReason = getBlockedRouteReason(currentPath);

  if (loading) {
    return (
      <div className="route-guard__loading">
        <div className="route-guard__spinner" />
        <p>Cargando configuración...</p>
      </div>
    );
  }

  if (blockedReason) {
    return (
      <div className="route-guard">
        <div className="route-guard__content">
          <div className="route-guard__icon">
            <svg
              width="64"
              height="64"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 15V9m0 6h.01M5.07 19c-.87-1.5-1.4-3.3-1.4-5.2 0-5.5 4.5-10 10-10s10 4.5 10 10c0 1.9-.5 3.7-1.4 5.2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className="route-guard__title">Acceso restringido</h2>
          <p className="route-guard__message">{blockedReason}</p>
          <button
            className="route-guard__button"
            onClick={() => navigate("/dashboard/web-config")}
          >
            Ir a configuración
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 3l5 5-5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
