# 📚 Guía de Mixins SCSS - Admin Panel Abogados

Esta documentación lista todos los mixins disponibles en el proyecto para crear diseños consistentes sin duplicar código CSS.

## 📁 Arquitectura

```
src/styles/
├── abstracts/
│   ├── _variables.scss    # Variables CSS (colores, spacing, etc.)
│   └── _mixins.scss        # Mixins BASE/primitivos
├── components/
│   ├── _buttons.scss       # Mixins de botones
│   ├── _cards.scss         # Mixins de cards
│   ├── _forms.scss         # Mixins de formularios
│   ├── _layouts.scss       # Mixins de layouts
│   ├── _typography.scss    # Mixins de tipografía
│   ├── _effects.scss       # Mixins de efectos visuales
│   └── _utilities.scss     # Mixins utilitarios
└── _mixins.scss            # Archivo principal que importa todo
```

## 🎨 Cómo Usar

### Importar mixins en tu componente:

```scss
@use "../../styles/mixins" as *;

.miClase {
  @include stat-card(); // ✅ Solo llama al mixin
}
```

---

## 🧩 Mixins BASE (abstracts/_mixins.scss)

Mixins primitivos para construir otros componentes.

### Responsive

```scss
@include responsive('tablet') { ... }
@include responsive-max('laptop') { ... }
@include responsive-between('mobile', 'tablet') { ... }
```

**Breakpoints disponibles:** `mobile`, `mobile-md`, `mobile-lg`, `tablet`, `laptop`, `laptop-lg`, `desktop`

### Display & Flexbox

```scss
@include display-flex(row, center, center, nowrap);
@include display-center();
@include display-column-center();
@include display-column-flex-start();
@include display-row-flex-start();
@include display-space-between($align: center);
```

### Grid

```scss
@include grid-responsive($min-width: 240px, $gap: var(--spacing-lg));
@include grid-columns($columns: 2, $gap: var(--spacing-lg));
```

### Text

```scss
@include text-base($font-family, $font-size, $font-weight, $line-height, $color, $letter-spacing);
@include text-title();
@include text-title-secondary();
@include text-subtitle();
@include text-subtitle-small();
@include text-page-subtitle();
@include text-body();
@include text-small();
@include text-muted();
@include text-label();
```

---

## 🔘 Botones (components/_buttons.scss)

### Botones Principales

```scss
@include button-primary();    // Botón principal azul
@include button-secondary();  // Botón outline
@include button-action();     // Botón de acción (Dashboard quick actions)
```

### Botones de Estado

```scss
@include button-danger();     // Botón de peligro/eliminar
@include button-success();    // Botón de éxito/confirmar
@include button-cancel();     // Botón cancelar
```

### Botones Especializados

```scss
@include button-reject();     // Botón rechazar (Appointments)
@include button-submit();     // Botón submit (formularios)
@include button-cta();        // Call to action grande
@include button-date();       // Selector de fechas
@include button-back();       // Botón volver
@include button-retry();      // Botón reintentar con gradiente
@include button-close();      // Botón cerrar modal
```

### Utilidades

```scss
@include button-press-effect();  // Efecto de presión
@include button-container();     // Container horizontal de botones
```

**Uso:** `button-base()` es el mixin base que usan todos los botones internamente.

---

## 🃏 Cards (components/_cards.scss)

### Cards Base

```scss
@include card-base($padding, $radius);           // Card básica
@include card-elevated($padding, $radius);       // Card con hover elevation
```

### Stats & Metrics

```scss
@include stat-card();      // Card de estadísticas (Dashboard, Appointments)
@include metric-card();    // Card de métricas (Analytics)
```

### Secciones & Contenido

```scss
@include section-card();   // Secciones del Dashboard
@include content-card();   // Contenido principal (Blog, Appointments)
@include chart-card();     // Cards de gráficos (Analytics)
```

### Cards Especializadas

```scss
@include appointment-card();  // Grid layout para citas
@include permission-card();   // Permisos (WebConfig)
@include preview-card();      // Panel preview (WebConfig)
@include info-card();         // Tarjetas de info/tips
```

### Cards de Estado

```scss
@include empty-state-card();         // Estado vacío
@include connection-error-card();    // Error de conexión
```

---

## 📝 Formularios (components/_forms.scss)

### Inputs

```scss
@include input-base();      // Input básico
@include input-error();     // Input con error
@include textarea-base();   // Textarea
@include select-base();     // Select con arrow
```

### Labels & Groups

```scss
@include label-base();                          // Label de formulario
@include form-group($margin: var(--spacing-lg)); // Grupo label+input
```

### Checkboxes & Radios

```scss
@include checkbox-base();   // Checkbox personalizado
@include radio-base();      // Radio button personalizado
```

### Mensajes

```scss
@include error-message();   // Mensaje de error
@include hint-text();       // Texto de ayuda
```

### URL Inputs

```scss
@include url-input-wrapper();  // Wrapper para input URL
@include url-prefix();          // Prefijo del URL (ej: "https://")
```

---

## 📐 Layouts (components/_layouts.scss)

### Grids

```scss
@include responsive-grid($min-width: 240px, $gap: var(--spacing-lg));
@include stats-grid($min-width: 200px);
```

### Headers & Containers

```scss
@include page-header();                           // Header de página
@include page-container();                        // Container de página
@include container-centered($max-width);          // Container centrado
```

### Flexbox

```scss
@include flex-center();                           // Centro horizontal y vertical
@include flex-column-center();                    // Columna centrada
@include flex-column-gap($gap);                   // Columna con gap
@include flex-row-gap($gap, $wrap);              // Fila con gap
```

### Layouts Especiales

```scss
@include sidebar-layout();  // Layout con sidebar
```

---

## ✨ Efectos (components/_effects.scss)

### Efectos Hover

```scss
@include hover-elevation($translate: -2px);
```

### Efectos Visuales

```scss
@include glassmorphism($opacity: 0.1, $blur: 10px);
@include gradient-bg($color1, $color2, $angle: 135deg);
@include text-gradient($color1, $color2);
```

### Iconos

```scss
@include icon-container($size: 70px, $gradient: true);
```

### Focus & Accessibility

```scss
@include focus-ring($color: var(--color-primary));
```

### Animaciones

```scss
@include fade-in($duration);
@include slide-in-bottom($duration);
```

---

## ✍️ Tipografía (components/_typography.scss)

### Títulos

```scss
@include page-title();              // Título de página (H1)
@include page-subtitle();           // Subtítulo de página
@include section-title();           // Título de sección (H2/H3)
@include section-title-bordered();  // Título con border-bottom
@include card-title();              // Título de card
```

### Stats & Valores

```scss
@include stat-value();   // Números grandes de estadísticas
@include stat-label();   // Labels de estadísticas
```

### Texto General

```scss
@include body-text();    // Texto de párrafo
@include small-text();   // Texto pequeño
@include muted-text();   // Texto muted/terciario
```

### Utilidades

```scss
@include text-truncate();   // Texto con ellipsis
@include link-base();       // Estilo de links
```

---

## 🛠️ Utilidades (components/_utilities.scss)

```scss
@include empty-state();         // Estado vacío con texto
@include badge($bg-color);      // Badge/pill
@include avatar($size);         // Avatar circular
@include divider($color);       // Línea divisora
@include scrollbar-custom();    // Scrollbar personalizado
@include spinner($size, $color); // Loading spinner
@include skeleton();            // Skeleton loader
@include tooltip();             // Tooltip
```

---

## 💡 Ejemplos de Uso

### Ejemplo 1: Card de Estadísticas

```scss
@use "../../styles/mixins" as *;

.statCard {
  @include stat-card();
}

.statIcon {
  @include icon-container(70px, true);
}

.statValue {
  @include stat-value();
}

.statLabel {
  @include stat-label();
}
```

### Ejemplo 2: Formulario

```scss
.formGroup {
  @include form-group();
}

.label {
  @include label-base();
}

.input {
  @include input-base();

  &.error {
    @include input-error();
  }
}

.errorMessage {
  @include error-message();
}
```

### Ejemplo 3: Layout

```scss
.header {
  @include page-header();
}

.title {
  @include page-title();
}

.statsGrid {
  @include responsive-grid(240px);
}
```

---

## ⚠️ Mejores Prácticas

### ✅ HACER

```scss
// Usar mixins para diseños consistentes
.myCard {
  @include stat-card();
}

// Sobrescribir solo lo necesario
.customCard {
  @include card-base();
  background-color: red; // Personalización específica
}
```

### ❌ NO HACER

```scss
// No duplicar CSS manualmente
.myCard {
  background-color: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-lg);
  padding: var(--spacing-xl);
  // ... más CSS duplicado
}
```

---

## 🔄 Modificar un Diseño Global

Si necesitas cambiar el diseño de TODOS los botones primarios:

1. Edita el mixin en `src/styles/components/_buttons.scss`
2. El cambio se aplicará automáticamente a todos los componentes que usen `@include button-primary()`

---

## 📝 Crear un Nuevo Mixin

1. Identifica el patrón CSS que se repite
2. Decide dónde va (buttons, cards, layouts, etc.)
3. Crea el mixin en el archivo correspondiente en `src/styles/components/`
4. Documenta su uso en este README
5. Úsalo en tus componentes con `@include nombre-mixin()`

---

## 🎯 Variables CSS Disponibles

Revisa `src/styles/abstracts/_variables.scss` para ver todas las variables disponibles:

- **Colores**: `--color-primary`, `--color-primary-dark`, `--text-primary`, etc.
- **Spacing**: `--spacing-xs`, `--spacing-sm`, `--spacing-md`, `--spacing-lg`, etc.
- **Font sizes**: `--font-size-xs`, `--font-size-sm`, `--font-size-base`, etc.
- **Border radius**: `--border-radius-sm`, `--border-radius-md`, `--border-radius-lg`, etc.
- **Shadows**: `--shadow-sm`, `--shadow-md`, `--shadow-lg`, etc.

---

## 🚀 Compilación

```bash
npm run build  # Compila SCSS a CSS
```

El CSS final estará en `dist/assets/index-[hash].css`

---

**Última actualización:** Diciembre 2025
**Autor:** Equipo de Desarrollo
