import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Blog from "./pages/Blog";
import BlogEditor from "./pages/Blog/Editor";
import Appointments from "./pages/Appointments";
import Analytics from "./pages/Analytics";
import WebConfig from "./pages/WebConfig";
import Services from "./pages/Services";
import ServiceForm from "./pages/Services/ServiceForm";
import LandingPages from "./pages/LandingPages";
import TemplateGallery from "./pages/LandingPages/TemplateGallery";
import LandingPageForm from "./pages/LandingPages/LandingPageForm";
import Support from "./pages/Support";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Home from "./pages/home";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";
import { PermissionProvider } from "./context/PermissionContext";
import { GuideBanner } from "./components/GuideBanner";
import { RouteGuard } from "./components/RouteGuard";
import type { NavItem } from "./components/DashboardLayout";
import "./App.css";
import { svg } from "./hooks/useSvg";

const icon = svg();

/**
 * Definición de items de navegación para el dashboard
 */

const navItems: NavItem[] = [
  {
    path: "/dashboard",
    label: "Dashboard",
    icon: icon.dashboard,
  },

  {
    path: "/dashboard/landing-pages",
    label: "Landing Pages",
    icon: icon.pagina,
  },

  {
    path: "/dashboard/services",
    label: "Servicios",
    icon: icon.balanza,
  },
  {
    path: "/dashboard/blog",
    label: "Blog",
    icon: icon.escribir,
  },
  // {
  //   path: "/dashboard/appointments",
  //   label: "Citas",
  //   icon: icon.calendario,
  // },

  // {
  //   path: "/dashboard/analytics",
  //   label: "Analíticas",
  //   icon: icon.analiticas,
  // },
  {
    path: "/dashboard/web-config",
    label: "Mi Web",
    icon: icon.web,
  },

  {
    path: "/dashboard/support",
    label: "Support",
    icon: icon.visitas,
  },
];

/**
 * Componente wrapper que envuelve todas las rutas del dashboard con el DashboardLayout
 */
function DashboardWrapper() {
  return (
    <DashboardLayout
      navItems={navItems}
      brandName="Admin Abogados"
      showUserInfo={true}
    >
      <GuideBanner />
      <Outlet />
    </DashboardLayout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <PermissionProvider>
        <Routes>
          {/* Ruta pública de login */}
          <Route path="/login" element={<Login />} />

          {/* Redireccionar raíz a dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/home" element={<Home />} />
          {/* Rutas protegidas del dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardWrapper />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route
              path="blog"
              element={
                <RouteGuard>
                  <Blog />
                </RouteGuard>
              }
            />
            <Route
              path="blog/editor"
              element={
                <RouteGuard>
                  <BlogEditor />
                </RouteGuard>
              }
            />
            <Route
              path="appointments"
              element={
                <RouteGuard>
                  <Appointments />
                </RouteGuard>
              }
            />
            <Route
              path="services"
              element={
                <RouteGuard>
                  <Services />
                </RouteGuard>
              }
            />
            <Route
              path="services/create"
              element={
                <RouteGuard>
                  <ServiceForm />
                </RouteGuard>
              }
            />
            <Route
              path="services/edit/:id"
              element={
                <RouteGuard>
                  <ServiceForm />
                </RouteGuard>
              }
            />
            <Route
              path="analytics"
              element={
                <RouteGuard>
                  <Analytics />
                </RouteGuard>
              }
            />
            <Route path="web-config" element={<WebConfig />} />

            {/* Landing Pages */}
            <Route
              path="landing-pages"
              element={
                <RouteGuard>
                  <LandingPages />
                </RouteGuard>
              }
            />
            <Route
              path="landing-pages/templates"
              element={
                <RouteGuard>
                  <TemplateGallery />
                </RouteGuard>
              }
            />
            <Route
              path="landing-pages/create"
              element={
                <RouteGuard>
                  <LandingPageForm />
                </RouteGuard>
              }
            />
            <Route
              path="landing-pages/edit/:id"
              element={
                <RouteGuard>
                  <LandingPageForm />
                </RouteGuard>
              }
            />
            {/* Support */}
            <Route
              path="sopport"
              element={
                <RouteGuard>
                  <Support />
                </RouteGuard>
              }
            />
          </Route>

          {/* Rutas de error */}
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
      </PermissionProvider>
    </BrowserRouter>
  );
}

export default App;
