import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <div className="app-container">
      <nav className="main-nav">
        <h2>SaaS Abogados Admin</h2>

        {/* Información del usuario */}
        {user && (
          <div
            style={{
              padding: "1rem",
              marginBottom: "1rem",
              borderBottom: "1px solid #333",
              fontSize: "0.9rem",
            }}
          >
            <div style={{ marginBottom: "0.5rem" }}>
              <strong>{user.name}</strong>
            </div>
            <div style={{ color: "#888", fontSize: "0.85rem" }}>
              {user.email}
            </div>
          </div>
        )}

        {/* Menú de navegación */}
        <ul>
          <li>
            <Link to="/">Dashboard</Link>
          </li>
          <li>
            <Link to="/clients">Clientes</Link>
          </li>
          <li>
            <Link to="/cases">Casos</Link>
          </li>
          <li>
            <Link to="/home">Home</Link>
          </li>
        </ul>

        {/* Botón de logout */}
        <div style={{ marginTop: "auto", paddingTop: "2rem" }}>
          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "0.75rem 1rem",
              background: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "1rem",
              transition: "background-color 0.2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#c82333")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#dc3545")}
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
