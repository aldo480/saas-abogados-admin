import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import "./Layout.css"; // Crearemos este archivo CSS

export default function Layout() {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      setIsMobileMenuOpen(false); // Cerrar menú al hacer logout
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="app-container">
      {/* Botón hamburguesa solo para móvil */}
      <button 
        className="menu-toggle"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        ☰
      </button>

      {/* Overlay para móvil */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-overlay"
          onClick={closeMobileMenu}
        />
      )}

      {/* Navegación (igual que antes pero con clase responsiva) */}
      <nav className={`main-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <h2>SaaS Abogados Admin</h2>

        {/* Información del usuario */}
        {user && (
          <div className="user-info">
            <div className="user-name">
              <strong>{user.name}</strong>
            </div>
            <div className="user-email">
              {user.email}
            </div>
          </div>
        )}

        {/* Menú de navegación */}
        <ul className="nav-list">
          <li>
            <Link to="/" onClick={closeMobileMenu}>Dashboard</Link>
          </li>
          <li>
            <Link to="/clients" onClick={closeMobileMenu}>Clientes</Link>
          </li>
          <li>
            <Link to="/cases" onClick={closeMobileMenu}>Casos</Link>
          </li>
          <li>
            <Link to="/home" onClick={closeMobileMenu}>Home</Link>
          </li>
        </ul>

        {/* Botón de logout */}
        <div className="logout-section">
          <button
            onClick={handleLogout}
            className="logout-btn"
          >
            Cerrar sesión
          </button>
        </div>
      </nav>

      <main className="main-content">
        {/* Aquí se renderizan las rutas hijas */}
        <Outlet />
      </main>
    </div>
  );
}