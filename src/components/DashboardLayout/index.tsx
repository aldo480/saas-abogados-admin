import type { ReactNode } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import styles from "./DashboardLayout.module.css";

/**
 * Interfaz para definir los items del menú de navegación
 */
export interface NavItem {
  path: string;
  label: string;
  icon: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
}

/**
 * Props del componente DashboardLayout
 */
interface DashboardLayoutProps {
  children: ReactNode;
  navItems: NavItem[];
  logo?: ReactNode;
  brandName?: string;
  showUserInfo?: boolean;
}

/**
 * DashboardLayout - Componente reutilizable para layouts de dashboard
 *
 * Este componente está diseñado para ser exportado a una librería y usado
 * en cualquier proyecto que necesite un layout de admin con sidebar.
 *
 * @param children - Contenido a renderizar en el área principal
 * @param navItems - Array de items de navegación
 * @param logo - Logo personalizado (opcional)
 * @param brandName - Nombre de la marca (opcional)
 * @param showUserInfo - Mostrar información del usuario (default: true)
 */
export default function DashboardLayout({
  children,
  navItems,
  logo,
  brandName = "Admin Panel",
  showUserInfo = true,
}: DashboardLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  console.log("navItems", navItems);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <div className={styles.layoutContainer}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        {/* Header del Sidebar */}
        <div className={styles.sidebarHeader}>
          {logo || (
            <div className={styles.defaultLogo}>
              <span className={styles.logoIcon}>⚖️</span>
            </div>
          )}
          <h2 className={styles.brandName}>{brandName}</h2>
        </div>

        {/* Navegación */}
        <nav className={styles.navigation}>
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.path} className={styles.navItem}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
                  }
                >
                  <span className={styles.navIcon}><item.icon fill="#fff" /></span>
                  <span className={styles.navLabel}>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer del Sidebar con info del usuario */}
        {showUserInfo && user && (
          <div className={styles.sidebarFooter}>
            <div className={styles.userInfo}>
              {user.avatarUrl && (
                <img
                  src={user.avatarUrl}
                  alt={user.name || "Usuario"}
                  className={styles.userAvatar}
                />
              )}
              <div className={styles.userDetails}>
                <p className={styles.userName}>{user.name}</p>
                <p className={styles.userEmail}>{user.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className={styles.logoutButton}
              aria-label="Cerrar sesión"
            >
              <span className={styles.logoutIcon}>🚪</span>
              <span>Cerrar Sesión</span>
            </button>
          </div>
        )}
      </aside>

      {/* Área de contenido principal */}
      <main className={styles.mainContent}>
        <div className={styles.contentWrapper}>{children}</div>
      </main>
    </div>
  );
}
