# Estructura del Proyecto - App5Pro

## Resumen del Proyecto

Panel de administración para abogados profesionales que les permite gestionar su sitio web, publicar artículos en su blog, gestionar citas con clientes y analizar el rendimiento de su sitio.

## Tecnologías

- **React 19** + **TypeScript 5**
- **Vite 7** como build tool
- **React Router DOM 7** para navegación
- **CSS Modules** para estilos
- **Google OAuth** para autenticación

## Arquitectura

### Sistema de Diseño

El proyecto usa un sistema de **Design Tokens** centralizado en `src/styles/variables.css`:

- ✅ Variables de color (primarios, secundarios, estados)
- ✅ Variables de espaciado
- ✅ Variables de tipografía
- ✅ Variables de bordes y sombras
- ✅ Variables de layout
- ✅ Variables de transiciones

**Uso:**

```css
.miClase {
  color: var(--color-primary);
  padding: var(--spacing-md);
  border-radius: var(--border-radius-lg);
}
```

### Estructura de Carpetas

```
src/
├── assets/                    # Recursos estáticos
├── components/               # Componentes reutilizables
│   ├── auth/
│   │   └── ProtectedRoute.tsx    # Protección de rutas
│   └── DashboardLayout/
│       ├── index.tsx             # Layout principal (★ REUTILIZABLE)
│       ├── DashboardLayout.module.css
│       └── README.md             # Documentación del componente
├── context/                  # React Context
│   └── AuthContext.tsx          # Estado de autenticación
├── pages/                    # Páginas de la aplicación
│   ├── Login/                   # Página de login/home
│   ├── Dashboard/               # Dashboard principal
│   ├── Blog/                    # Gestión de blog
│   ├── Appointments/            # Gestión de citas
│   ├── Analytics/               # Analíticas del sitio
│   └── NotFound/                # 404
├── services/                 # Servicios y API
│   └── api.ts                   # Configuración de axios y endpoints
├── styles/                   # Estilos globales
│   └── variables.css            # Design tokens (★ IMPORTANTE)
├── App.tsx                   # Configuración de rutas
├── App.css                   # Estilos específicos de la app
├── main.tsx                  # Entry point
└── index.css                 # Estilos globales base
```

## Flujo de Autenticación

### 1. Usuario no autenticado → `/login`

```
Usuario → Click "Comenzar con Google"
       → Backend `/auth/google`
       → Google OAuth
       → Backend callback
       → Cookie httpOnly con JWT
       → Redirect a `/dashboard`
```

### 2. Usuario autenticado → Dashboard

```
App Mount → AuthContext.checkAuth()
         → GET /auth/me (cookie se envía automáticamente)
         → User data en state
         → Acceso a rutas protegidas
```

### 3. Logout

```
Click "Cerrar Sesión" → POST /auth/logout
                      → Backend borra cookie
                      → State se limpia
                      → Redirect a /login
```

## Rutas de la Aplicación

| Ruta                      | Componente   | Protegida | Descripción             |
| ------------------------- | ------------ | --------- | ----------------------- |
| `/login`                  | Login        | ❌        | Página de inicio/login  |
| `/`                       | -            | -         | Redirect a `/dashboard` |
| `/dashboard`              | Dashboard    | ✅        | Dashboard principal     |
| `/dashboard/blog`         | Blog         | ✅        | Gestión de artículos    |
| `/dashboard/appointments` | Appointments | ✅        | Gestión de citas        |
| `/dashboard/analytics`    | Analytics    | ✅        | Analíticas              |
| `/404`                    | NotFound     | ❌        | Página 404              |
| `/*`                      | -            | -         | Redirect a `/404`       |

## Componente Estrella: DashboardLayout

Este componente está **diseñado para ser exportado a una librería**.

### Características

- ✅ Sidebar configurable con navegación
- ✅ Información de usuario con avatar
- ✅ Botón de logout integrado
- ✅ Logo y branding personalizables
- ✅ Responsive
- ✅ TypeScript completo
- ✅ CSS Modules (estilos aislados)

### Props

```typescript
interface DashboardLayoutProps {
  children: ReactNode; // Contenido principal
  navItems: NavItem[]; // Items del menú
  logo?: ReactNode; // Logo personalizado
  brandName?: string; // Nombre de la app
  showUserInfo?: boolean; // Mostrar info de usuario
}

interface NavItem {
  path: string; // Ruta
  label: string; // Texto
  icon: string; // Emoji/ícono
}
```

### Ejemplo de uso

```tsx
const navItems: NavItem[] = [
  { path: "/dashboard", label: "Dashboard", icon: "🏠" },
  { path: "/dashboard/blog", label: "Blog", icon: "📝" },
];

<DashboardLayout navItems={navItems} brandName="Mi App">
  <Outlet />
</DashboardLayout>;
```

Ver documentación completa en: `src/components/DashboardLayout/README.md`

## Páginas del Dashboard

### 1. Dashboard (`/dashboard`)

**Propósito:** Vista principal con resumen de actividad

**Elementos:**

- Saludo personalizado con nombre del usuario
- Cards de estadísticas rápidas (artículos, citas, visitantes)
- Sección de próximas citas
- Sección de artículos recientes
- Acciones rápidas

**Estado:** ✅ Skeleton completo

### 2. Blog (`/dashboard/blog`)

**Propósito:** Gestión de artículos del blog

**Elementos:**

- Header con botón "Nuevo Artículo"
- Estado vacío con CTA
- (Futuro: Lista de artículos, editor, etc.)

**Estado:** ✅ Skeleton completo

### 3. Citas (`/dashboard/appointments`)

**Propósito:** Gestión de reuniones con clientes

**Elementos:**

- Header con botón "Nueva Cita"
- Cards de estadísticas (Hoy, Pendientes, Completadas)
- Estado vacío con CTA
- (Futuro: Calendario, lista de citas, etc.)

**Estado:** ✅ Skeleton completo

### 4. Analíticas (`/dashboard/analytics`)

**Propósito:** Métricas y rendimiento del sitio web

**Elementos:**

- Selector de rango de fechas
- Cards de métricas principales (Visitantes, Vistas, Tiempo, Consultas)
- Placeholders para gráficos
- (Futuro: Gráficos interactivos con librería)

**Estado:** ✅ Skeleton completo

## Página de Login/Home

**Diseño:** Landing page con gradiente morado + CTA principal

**Elementos:**

- Badge "Para Abogados Profesionales"
- Título con texto resaltado
- Descripción de valor
- Botón CTA "Comenzar con Google"
- Disclaimer "Gratis 30 días"
- 3 cards de features (Blog, Citas, Analíticas)

**Estado:** ✅ Completo

## Variables de Diseño Clave

```css
/* Colores principales */
--color-primary: #1a56db;
--color-primary-dark: #0e3a8f;
--color-primary-light: #3b82f6;

/* Layout */
--sidebar-width: 280px;
--max-content-width: 1400px;

/* Espaciado */
--spacing-sm: 0.5rem;
--spacing-md: 1rem;
--spacing-lg: 1.5rem;
--spacing-xl: 2rem;
--spacing-2xl: 3rem;

/* Tipografía */
--font-size-base: 1rem;
--font-size-lg: 1.125rem;
--font-size-xl: 1.25rem;
--font-size-2xl: 1.5rem;
--font-size-3xl: 1.875rem;
```

## Scripts Disponibles

```bash
npm run dev      # Desarrollo (Vite)
npm run build    # Compilar para producción
npm run preview  # Preview del build
npm run lint     # Linter ESLint
```

## Variables de Entorno

Crear archivo `.env`:

```bash
VITE_API_URL=http://localhost:3000/api
```

## Dependencias de Autenticación

El proyecto espera un backend con los siguientes endpoints:

| Endpoint                | Método | Descripción            |
| ----------------------- | ------ | ---------------------- |
| `/auth/google`          | GET    | Inicia flujo OAuth     |
| `/auth/google/callback` | GET    | Callback de Google     |
| `/auth/me`              | GET    | Verifica sesión actual |
| `/auth/logout`          | POST   | Cierra sesión          |

Ver `AUTH_README.md` para documentación completa del backend.

## Próximos Pasos Sugeridos

### Funcionalidad del Blog

1. Crear editor de artículos (Markdown o WYSIWYG)
2. Implementar lista de artículos con CRUD
3. Preview de artículos antes de publicar
4. Gestión de imágenes

### Funcionalidad de Citas

1. Calendario interactivo
2. Formulario de nueva cita
3. Estados de citas (pendiente, confirmada, completada)
4. Notificaciones

### Funcionalidad de Analíticas

1. Integrar librería de gráficos (Chart.js, Recharts)
2. Conectar con Google Analytics API
3. Exportar reportes
4. Comparativas de períodos

### Mejoras Generales

1. Sistema de notificaciones
2. Búsqueda global
3. Configuración de perfil
4. Tema oscuro
5. Internacionalización (i18n)

## Exportar DashboardLayout a Librería

Para publicar el componente como paquete npm:

1. Crear nuevo proyecto con estructura de librería
2. Copiar carpeta `DashboardLayout/`
3. Copiar `styles/variables.css`
4. Configurar `package.json`:

```json
{
  "name": "@tuorg/dashboard-layout",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "peerDependencies": {
    "react": ">=18.0.0",
    "react-dom": ">=18.0.0",
    "react-router-dom": ">=6.0.0"
  }
}
```

5. Configurar Vite/Rollup para build de librería
6. Publicar a npm

## Convenciones de Código

### Nombres de Archivos

- Componentes: `PascalCase.tsx`
- Estilos: `ComponentName.module.css`
- Utilities: `camelCase.ts`

### Estructura de Componentes

```tsx
// 1. Imports
import styles from "./Component.module.css";

// 2. Interfaces/Types
interface Props {
  // ...
}

// 3. Componente
export default function Component({ props }: Props) {
  // Hooks
  // Handlers
  // Render
}
```

### CSS Modules

- Usar siempre variables CSS
- BEM simplificado para clases
- Mobile-first responsive

## Testing (Pendiente)

Sugerencias para testing:

```bash
npm install -D vitest @testing-library/react
```

Áreas críticas para testear:

- AuthContext y flujo de autenticación
- ProtectedRoute
- DashboardLayout con diferentes props
- Navegación entre páginas

## Contacto y Soporte

Para preguntas sobre la estructura del proyecto, revisar:

- `AUTH_README.md` - Documentación de autenticación
- `src/components/DashboardLayout/README.md` - Documentación del layout

---

**Versión:** 1.0.0
**Última actualización:** 2025-11-02
