# App.tsx - Configuración de Rutas

Componente principal de la aplicación que configura el enrutamiento y la estructura de navegación.

## Estructura General

```
/                       → Redirige a /dashboard
/login                  → Página pública de login
/dashboard              → Dashboard protegido (ruta padre)
  ├── /                 → Dashboard principal (index)
  ├── /blog             → Lista de artículos del blog
  ├── /blog/editor      → Editor de artículos del blog
  ├── /appointments     → Gestión de citas
  └── /analytics        → Panel de analíticas
/404                    → Página de error 404
/*                      → Cualquier ruta no definida → redirige a /404
```

## Componentes Principales

### 1. DashboardWrapper

Componente wrapper que envuelve todas las rutas del dashboard con el `DashboardLayout`.

```tsx
function DashboardWrapper() {
  return (
    <DashboardLayout
      navItems={navItems}
      brandName="App5Pro"
      showUserInfo={true}
    >
      <Outlet />
    </DashboardLayout>
  );
}
```

**Props del DashboardLayout:**

- `navItems`: Array de items de navegación
- `brandName`: Nombre de la marca mostrado en el sidebar
- `showUserInfo`: Mostrar información del usuario (true/false)

**Outlet**: Renderiza los componentes hijos según la ruta activa.

### 2. navItems

Configuración de los items del menú de navegación lateral:

```tsx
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
  {
    path: "/dashboard/appointments",
    label: "Citas",
    icon: "📅",
  },
  {
    path: "/dashboard/analytics",
    label: "Analíticas",
    icon: "📊",
  },
];
```

## Tipos de Rutas

### Rutas Públicas

```tsx
<Route path="/login" element={<Login />} />
```

Accesibles sin autenticación.

### Rutas Protegidas

```tsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardWrapper />
    </ProtectedRoute>
  }
>
  {/* Rutas hijas */}
</Route>
```

Envueltas en el componente `ProtectedRoute` que valida la autenticación antes de permitir el acceso.

### Rutas Anidadas

Las rutas del dashboard son rutas anidadas dentro de `/dashboard`:

```tsx
<Route index element={<Dashboard />} />              {/* /dashboard */}
<Route path="blog" element={<Blog />} />             {/* /dashboard/blog */}
<Route path="blog/editor" element={<BlogEditor />} /> {/* /dashboard/blog/editor */}
<Route path="appointments" element={<Appointments />} /> {/* /dashboard/appointments */}
<Route path="analytics" element={<Analytics />} />   {/* /dashboard/analytics */}
```

## Protección de Rutas

El componente `ProtectedRoute` envuelve todas las rutas del dashboard para:

1. Verificar si el usuario está autenticado
2. Redirigir a `/login` si no está autenticado
3. Permitir el acceso si está autenticado

## Redirecciones

### Redirección de Raíz

```tsx
<Route path="/" element={<Navigate to="/dashboard" replace />} />
```

La ruta raíz (`/`) redirige automáticamente a `/dashboard`.

### Redirección 404

```tsx
<Route path="*" element={<Navigate to="/404" replace />} />
```

Cualquier ruta no definida redirige a la página 404.

## Páginas Importadas

| Componente     | Ruta                      | Descripción                  |
| -------------- | ------------------------- | ---------------------------- |
| `Login`        | `/login`                  | Página de autenticación      |
| `Dashboard`    | `/dashboard`              | Dashboard principal          |
| `Blog`         | `/dashboard/blog`         | Lista de artículos           |
| `BlogEditor`   | `/dashboard/blog/editor`  | Editor de artículos (TipTap) |
| `Appointments` | `/dashboard/appointments` | Gestión de citas             |
| `Analytics`    | `/dashboard/analytics`    | Panel de analíticas          |
| `NotFound`     | `/404`                    | Página de error              |

## Flujo de Navegación

### Usuario No Autenticado

```
1. Usuario intenta acceder a /dashboard
2. ProtectedRoute detecta que no está autenticado
3. Redirige a /login
4. Usuario se autentica
5. Redirige a /dashboard
```

### Usuario Autenticado

```
1. Usuario accede a /
2. Redirige automáticamente a /dashboard
3. DashboardLayout se renderiza con el sidebar
4. Contenido de Dashboard se muestra en <Outlet />
```

### Navegación en el Dashboard

```
1. Usuario hace clic en "Blog" del sidebar
2. React Router navega a /dashboard/blog
3. Componente Blog se renderiza en <Outlet />
4. DashboardLayout se mantiene (no re-renderiza)
```

## Cómo Agregar una Nueva Ruta

### 1. Crear el componente de la página

```tsx
// src/pages/MiNuevaPagina/index.tsx
export default function MiNuevaPagina() {
  return <div>Mi nueva página</div>;
}
```

### 2. Importar en App.tsx

```tsx
import MiNuevaPagina from "./pages/MiNuevaPagina";
```

### 3. Agregar la ruta

```tsx
<Route path="mi-nueva-pagina" element={<MiNuevaPagina />} />
```

### 4. Agregar al menú de navegación (opcional)

```tsx
const navItems: NavItem[] = [
  // ... items existentes
  {
    path: "/dashboard/mi-nueva-pagina",
    label: "Mi Nueva Página",
    icon: "🎯",
  },
];
```

## Dependencias

- `react-router-dom`: Para el enrutamiento
  - `BrowserRouter`: Contenedor principal del router
  - `Routes`: Contenedor de rutas
  - `Route`: Definición de rutas individuales
  - `Navigate`: Redirecciones programáticas
  - `Outlet`: Renderiza componentes hijos en rutas anidadas

## Notas Importantes

- Todas las rutas del dashboard requieren autenticación
- El `DashboardLayout` persiste entre navegaciones del dashboard
- Las rutas usan `replace` en las redirecciones para no agregar entradas al historial
- El `index` route en dashboard renderiza el componente principal
- Las rutas anidadas heredan el path del padre (`/dashboard`)
