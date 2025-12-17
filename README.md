# 🏛️ Admin Abogados - Panel de Administración

Panel de administración para abogados profesionales. Gestiona tu sitio web, blog, citas con clientes y analiza el rendimiento de tu despacho.

---

## 📋 Índice de Documentación

### 🚀 Inicio Rápido

- [Instalación y Setup](#instalación)
- [Desarrollo Local](#desarrollo-local)
- [Variables de Entorno](#variables-de-entorno)
- [Comandos Disponibles](#comandos-disponibles)

### 📚 Guías Principales

1. **[📖 Guía de Variables de Entorno](./ENV_README.md)**
   Configuración de variables para desarrollo y producción

2. **[🚀 Guía de Deployment](./DEPLOYMENT.md)** ⭐ **¡NUEVO!**
   Cómo preparar y deployar a producción (api.app5pro.com)

2.1 **[⚡ Setup de Producción](./PRODUCTION_SETUP.md)** ⭐ **¡NUEVO!**
   Optimizaciones con Terser y Code Splitting

3. **[🎨 Patrones de Componentes SCSS](./SCSS_COMPONENT_PATTERNS.md)**
   Ejemplos visuales con estructura HTML + SCSS para cada componente

4. **[📘 Guía de Mixins SCSS](./SCSS_MIXINS_GUIDE.md)**
   Referencia completa de todos los mixins disponibles con ejemplos

5. **[⚡ Quick Start SCSS](./SCSS_QUICK_START.md)**
   Guía rápida para usar el sistema de mixins

6. **[📊 Resumen de Migración SCSS](./SCSS_MIGRATION_SUMMARY.md)**
   Detalles de la migración de CSS a SCSS y mejoras

7. **[🔐 Guía de Autenticación OAuth](./AUTH_FLOW_GUIDE.md)**
   Flujo completo de autenticación con Google OAuth

8. **[🌐 Configuración CORS Backend](./BACKEND_CORS_CONFIG.md)**
   Requisitos y configuración del backend para cookies y CORS

---

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone [repository-url]

# Instalar dependencias
npm install

# Copiar variables de entorno
cp .env.example .env.development
```

---

## 💻 Desarrollo Local

### Iniciar el servidor de desarrollo

```bash
npm run dev
```

El proyecto estará disponible en `http://localhost:5173`

### Con Backend de Producción

Si quieres desarrollar contra el backend de producción:

1. Edita `.env.development`:

```bash
VITE_API_URL=https://api.app5pro.com/api
```

2. El proxy de Vite manejará automáticamente las peticiones

Más detalles: [Variables de Entorno](./ENV_README.md)

---

## 🎨 Sistema de Estilos (SCSS)

Este proyecto usa un sistema de mixins SCSS para mantener consistencia y reducir código duplicado.

### Uso Básico

```scss
@use "../../styles/mixins" as *;

.myComponent {
  @include card-elevated();

  .title {
    @include page-title();
  }

  .button {
    @include button-primary();
  }
}
```

### Documentación de Estilos

- 🎨 **[Patrones de Componentes](./SCSS_COMPONENT_PATTERNS.md)** ⭐ **¡Empieza aquí!** - Ejemplos visuales con HTML + SCSS
- 📘 **[Guía Completa de Mixins](./SCSS_MIXINS_GUIDE.md)** - Todos los mixins con ejemplos detallados
- ⚡ **[Quick Start](./SCSS_QUICK_START.md)** - Para empezar rápidamente
- 📊 **[Resumen de Migración](./SCSS_MIGRATION_SUMMARY.md)** - Detalles técnicos de la migración

### Mixins Disponibles

- **54 mixins** organizados en 7 categorías:
  - 🃏 Cards (6 mixins)
  - 🔘 Buttons (7 mixins)
  - 📐 Layouts (7 mixins)
  - ✨ Effects (7 mixins)
  - 📝 Forms (10 mixins)
  - 📰 Typography (10 mixins)
  - 🔧 Utilities (7 mixins)

---

## 🔐 Autenticación

El proyecto usa autenticación OAuth con Google.

### Flujo de Autenticación

1. Usuario hace click en "Comenzar con Google"
2. Redirige al backend `/api/auth/google`
3. Backend redirige a Google OAuth
4. Google redirige de vuelta al backend
5. Backend establece cookie de sesión
6. **Backend redirige a `/auth/callback`** (importante)
7. Frontend verifica sesión y redirige a dashboard

### Documentación de Auth

- 🔐 **[Guía Completa de OAuth](./AUTH_FLOW_GUIDE.md)** - Flujo detallado y debugging
- 🌐 **[Configuración CORS](./BACKEND_CORS_CONFIG.md)** - Requisitos del backend

### Configuración Backend Requerida

```javascript
// El backend DEBE redirigir a:
res.redirect("http://localhost:5173/auth/callback");

// NO a:
// res.redirect('http://localhost:5173'); ❌
// res.redirect('http://localhost:5173/login'); ❌
```

Ver más: [AUTH_FLOW_GUIDE.md](./AUTH_FLOW_GUIDE.md)

---

## 📁 Estructura del Proyecto

```
saas-abogados-admin/
├── src/
│   ├── components/           # Componentes reutilizables
│   │   ├── auth/            # Componentes de autenticación
│   │   └── DashboardLayout/ # Layout principal
│   │
│   ├── pages/               # Páginas de la aplicación
│   │   ├── Dashboard/       # Dashboard principal
│   │   ├── Login/           # Página de login
│   │   ├── AuthCallback/    # Callback OAuth
│   │   ├── Blog/            # Gestión de blog
│   │   ├── Appointments/    # Gestión de citas
│   │   └── Analytics/       # Analytics
│   │
│   ├── context/             # Context API (Auth, etc)
│   ├── services/            # APIs y servicios
│   │   └── api.ts           # Cliente HTTP con cookies
│   │
│   ├── styles/              # Sistema de estilos SCSS
│   │   ├── _variables.scss  # Variables de diseño
│   │   ├── _mixins.scss     # Index de mixins
│   │   └── components/      # Mixins por categoría
│   │
│   └── types/               # TypeScript types
│
├── .env.development         # Variables de desarrollo
├── .env.production          # Variables de producción
├── .env.example             # Template de variables
│
├── AUTH_FLOW_GUIDE.md       # Guía de autenticación
├── BACKEND_CORS_CONFIG.md   # Config del backend
├── ENV_README.md            # Guía de variables
├── SCSS_MIXINS_GUIDE.md     # Guía de mixins
├── SCSS_QUICK_START.md      # Quick start SCSS
└── SCSS_MIGRATION_SUMMARY.md # Resumen migración
```

---

## 🛠️ Variables de Entorno

El proyecto utiliza diferentes archivos `.env` según el ambiente:

| Archivo            | Uso                    | Se commitea? |
| ------------------ | ---------------------- | ------------ |
| `.env.example`     | Template               | ✅ Sí        |
| `.env.development` | Desarrollo local       | ⚠️ Opcional  |
| `.env.production`  | Producción             | ⚠️ Opcional  |
| `.env.local`       | Sobrescribe localmente | ❌ No        |

### Variables Principales

```bash
# URL del backend
VITE_API_URL=http://localhost:3000/api

# Nombre de la app
VITE_APP_NAME=Admin Abogados

# Analytics
VITE_ENABLE_ANALYTICS=false
```

Ver guía completa: [ENV_README.md](./ENV_README.md)

---

## 📦 Comandos Disponibles

```bash
# Desarrollo
npm run dev              # Inicia servidor de desarrollo con proxy

# Build
npm run build:prod       # Build para producción (usa .env.production + terser)
npm run build:dev        # Build para desarrollo (usa .env.development)

# Preview
npm run preview:prod     # Preview del build de producción
npm run preview          # Preview del build de desarrollo

# Linting
npm run lint             # Ejecuta ESLint
```

## 🚀 Deployment a Producción

Para hacer deploy a producción:

```bash
# 1. Generar build de producción (optimizado con terser)
npm run build:prod

# 2. Probar el build localmente
npm run preview:prod

# 3. Subir la carpeta /dist a tu servidor
```

La aplicación estará configurada para usar `https://api.app5pro.com/api` como backend.

Ver guía completa: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 🎨 Tecnologías Principales

- ⚛️ **React 18** - UI framework
- 🔷 **TypeScript** - Type safety
- ⚡ **Vite** - Build tool y dev server
- 🎨 **SCSS** - Estilos con sistema de mixins
- 🔐 **OAuth 2.0** - Autenticación con Google
- 🍪 **Cookie-based Auth** - Sesiones seguras
- 🧭 **React Router** - Routing

---

## 🔧 Desarrollo

### Agregar una Nueva Página

1. Crear el componente en `src/pages/NuevaPagina/`
2. Crear el archivo de estilos `.module.scss`
3. Usar mixins para estilos:

```scss
@use "../../styles/mixins" as *;

.container {
  @include page-container();
}

.title {
  @include page-title();
}
```

4. Agregar ruta en `src/App.tsx`

### Crear un Nuevo Mixin

Si necesitas un patrón reutilizable:

1. Agregar el mixin en `src/styles/components/_[categoria].scss`
2. Documentarlo en `SCSS_MIXINS_GUIDE.md`
3. Agregar ejemplo en `SCSS_QUICK_START.md`

---

## 🐛 Debugging

### Problema: Usuario se queda en login después de autenticar

**Solución**: Verificar que el backend redirija a `/auth/callback`

Ver: [AUTH_FLOW_GUIDE.md - Debugging](./AUTH_FLOW_GUIDE.md#-debugging)

### Problema: Cookies no funcionan en desarrollo

**Solución**: Verificar configuración CORS del backend

Ver: [BACKEND_CORS_CONFIG.md](./BACKEND_CORS_CONFIG.md)

### Problema: Estilos no se aplican

**Solución**: Verificar que el archivo SCSS use `@use` correctamente

```scss
@use "../../styles/mixins" as *;
```

---

## 📊 Estado del Proyecto

### ✅ Completado

- [x] Sistema de autenticación OAuth con Google
- [x] Dashboard principal con estadísticas
- [x] Gestión de blog (lista y editor)
- [x] Páginas de Citas y Analytics
- [x] Sistema de mixins SCSS (54 mixins)
- [x] Migración completa a SCSS
- [x] Proxy de Vite para desarrollo
- [x] Documentación completa

### 🚧 En Desarrollo

- [ ] Integración completa con backend
- [ ] Funcionalidad de blog (CRUD completo)
- [ ] Sistema de citas funcional
- [ ] Gráficos de analytics
- [ ] Dark mode

---

## 📚 Documentación Adicional

### Para Desarrolladores

- [Guía de Mixins SCSS](./SCSS_MIXINS_GUIDE.md) - Referencia completa
- [Quick Start SCSS](./SCSS_QUICK_START.md) - Empezar rápido
- [Resumen Migración](./SCSS_MIGRATION_SUMMARY.md) - Detalles técnicos

### Para Backend

- [Configuración CORS](./BACKEND_CORS_CONFIG.md) - Requisitos y config
- [Flujo de Auth](./AUTH_FLOW_GUIDE.md) - Integración OAuth

### Configuración

- [Variables de Entorno](./ENV_README.md) - Guía completa de `.env`

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea un branch para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Licencia

Este proyecto es privado y pertenece a [tu empresa/cliente].

---

## 📞 Soporte

Si necesitas ayuda:

1. 📖 Revisa la [documentación](#-índice-de-documentación)
2. 🐛 Para bugs de autenticación: [AUTH_FLOW_GUIDE.md](./AUTH_FLOW_GUIDE.md)
3. 🎨 Para problemas de estilos: [SCSS_MIXINS_GUIDE.md](./SCSS_MIXINS_GUIDE.md)
4. 🔧 Para configuración: [ENV_README.md](./ENV_README.md)

---

## 🎯 Links Rápidos

### Documentación Esencial

- [🎨 Patrones SCSS](./SCSS_COMPONENT_PATTERNS.md) ⭐ **Nuevo**
- [📘 Mixins SCSS](./SCSS_MIXINS_GUIDE.md)
- [🔐 Autenticación](./AUTH_FLOW_GUIDE.md)
- [📖 Variables ENV](./ENV_README.md)

### Quick Starts

- [⚡ SCSS Quick Start](./SCSS_QUICK_START.md)
- [🚀 Getting Started](#instalación)

### Backend

- [🌐 CORS Config](./BACKEND_CORS_CONFIG.md)
- [🔐 OAuth Flow](./AUTH_FLOW_GUIDE.md)

---

**Última actualización**: Noviembre 12, 2025
**Versión**: 1.0.0
**Tech Stack**: React 18 + TypeScript + Vite + SCSS
