# DashboardLayout Component

Componente reutilizable para layouts de dashboard con sidebar de navegación.

## Descripción

`DashboardLayout` es un componente diseñado para ser exportado a una librería y usado en cualquier proyecto que necesite un layout de administración profesional con sidebar.

## Características

- ✅ Sidebar con navegación configurable
- ✅ Información de usuario con avatar
- ✅ Botón de logout integrado
- ✅ Logo y branding personalizables
- ✅ Responsive design
- ✅ CSS Modules para estilos aislados
- ✅ TypeScript con tipos completos
- ✅ Integración con React Router

## Uso Básico

```tsx
import DashboardLayout, { NavItem } from './components/DashboardLayout';
import { Outlet } from 'react-router-dom';

const navItems: NavItem[] = [
  {
    path: "/dashboard",
    label: "Dashboard",
    icon: "🏠",
  },
  {
    path: "/dashboard/blog",
    label: "Blog",
    icon: "📝",
  },
];

function App() {
  return (
    <DashboardLayout
      navItems={navItems}
      brandName="Mi Aplicación"
      showUserInfo={true}
    >
      <Outlet />
    </DashboardLayout>
  );
}
```

## Props

### `children` (requerido)
- **Tipo:** `ReactNode`
- **Descripción:** Contenido a renderizar en el área principal del dashboard

### `navItems` (requerido)
- **Tipo:** `NavItem[]`
- **Descripción:** Array de items de navegación para el sidebar

#### Interfaz `NavItem`:
```typescript
interface NavItem {
  path: string;    // Ruta de navegación
  label: string;   // Texto a mostrar
  icon: string;    // Emoji o texto para el ícono
}
```

### `logo` (opcional)
- **Tipo:** `ReactNode`
- **Descripción:** Logo personalizado para el header del sidebar
- **Default:** Logo con emoji ⚖️

### `brandName` (opcional)
- **Tipo:** `string`
- **Descripción:** Nombre de la marca/aplicación
- **Default:** `"Admin Panel"`

### `showUserInfo` (opcional)
- **Tipo:** `boolean`
- **Descripción:** Mostrar o ocultar la información del usuario y botón de logout
- **Default:** `true`

## Integración con React Router

El componente está diseñado para trabajar con React Router v6+. Usa `<Outlet />` dentro del layout:

```tsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardLayout navItems={navItems}>
        <Outlet />
      </DashboardLayout>
    </ProtectedRoute>
  }
>
  <Route index element={<Dashboard />} />
  <Route path="blog" element={<Blog />} />
  <Route path="settings" element={<Settings />} />
</Route>
```

## Dependencias Requeridas

Para usar este componente en tu proyecto, necesitas:

```json
{
  "react": "^18.0.0",
  "react-router-dom": "^6.0.0"
}
```

## Context de Autenticación

El componente espera un `AuthContext` con la siguiente estructura:

```typescript
interface AuthContextType {
  user: {
    name?: string;
    email?: string;
    picture?: string;
  } | null;
  logout: () => Promise<void>;
}
```

Asegúrate de proveer este contexto en tu aplicación.

## Estilos Personalizables

El componente usa CSS Variables definidas en `/src/styles/variables.css`.

Variables principales que puedes personalizar:

```css
--sidebar-width: 280px;
--bg-sidebar: #1f2937;
--color-primary: #1a56db;
--color-primary-light: #3b82f6;
```

## Responsive

El componente incluye breakpoints responsive:

- **Desktop (> 768px):** Sidebar visible y fijo
- **Mobile (≤ 768px):** Sidebar colapsable (funcionalidad para implementar)

## Exportar a Librería

Para exportar este componente a una librería:

1. Copia la carpeta `DashboardLayout/` completa
2. Incluye las variables CSS de `/src/styles/variables.css`
3. Asegúrate de que el `package.json` incluye las peer dependencies

```json
{
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0",
    "react-router-dom": ">=6.0.0"
  }
}
```

## Ejemplo Completo

Ver implementación en `/src/App.tsx` para un ejemplo completo y funcional.
