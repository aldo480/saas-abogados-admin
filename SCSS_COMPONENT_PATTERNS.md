# SCSS Component Patterns - Guía Visual

Guía práctica que muestra **qué estructura HTML necesitas** para cada patrón de diseño y **qué mixins aplicar**.

---

## 🎯 ¿Qué quieres crear?

Usa este índice para encontrar rápidamente lo que necesitas:

- [📦 Cajas y Contenedores](#-cajas-y-contenedores)
- [🔘 Botones](#-botones)
- [📐 Layouts y Grids](#-layouts-y-grids)
- [📝 Formularios](#-formularios)
- [📊 Estadísticas y Métricas](#-estadísticas-y-métricas)
- [🎨 Estados Especiales](#-estados-especiales)
- [📄 Páginas Completas](#-páginas-completas)

---

## 📦 Cajas y Contenedores

### 1. Card Básica

**¿Cuándo usar?** Contenedor simple para agrupar contenido.

**Visual:**
```
┌─────────────────────────────┐
│  Título                     │
│                             │
│  Contenido de la card...    │
│                             │
└─────────────────────────────┘
```

**HTML:**
```html
<div class="card">
  <h2 class="cardTitle">Título</h2>
  <p>Contenido de la card</p>
</div>
```

**SCSS:**
```scss
@use '../../styles/mixins' as *;

.card {
  @include card-base();
}

.cardTitle {
  @include card-title();
}
```

**Resultado:** Caja blanca con borde gris, padding, border-radius y sombra suave.

---

### 2. Card con Hover (Elevada)

**¿Cuándo usar?** Card interactiva que responde al hover (clickeable).

**Visual:**
```
┌─────────────────────────────┐  ←  Se eleva al hover
│  Título                     │      con sombra más fuerte
│                             │
│  Contenido...               │
└─────────────────────────────┘
```

**HTML:**
```html
<div class="card">
  <h2>Título</h2>
  <p>Contenido</p>
</div>
```

**SCSS:**
```scss
.card {
  @include card-elevated();
  // Ya incluye efecto hover automático
}
```

**Resultado:** Card que se eleva -2px y aumenta su sombra al hacer hover.

---

### 3. Card de Estadística (Horizontal con Icono)

**¿Cuándo usar?** Mostrar métricas o estadísticas con icono.

**Visual:**
```
┌──────────────────────────────────────┐
│  ┌────┐                              │
│  │ 📊 │    1,234                     │
│  │    │    Visitantes                │
│  └────┘                              │
└──────────────────────────────────────┘
   Icon   Value + Label
```

**HTML:**
```html
<div class="statCard">
  <div class="statIcon">📊</div>
  <div class="statContent">
    <p class="statValue">1,234</p>
    <p class="statLabel">Visitantes</p>
  </div>
</div>
```

**SCSS:**
```scss
.statCard {
  @include stat-card();
  // Ya incluye layout flex horizontal
}

.statIcon {
  @include icon-container(70px, true);
  // 70px de tamaño, con gradiente
}

.statValue {
  @include stat-value();
  // Número grande
}

.statLabel {
  @include stat-label();
  // Texto pequeño secundario
}
```

**Resultado:** Card horizontal con icono circular con gradiente a la izquierda y métricas a la derecha.

---

### 4. Section Card (con título bordeado)

**¿Cuándo usar?** Secciones grandes de contenido con título destacado.

**Visual:**
```
┌────────────────────────────────┐
│  Título de Sección             │
│  ──────────────────────────    │  ← Borde inferior
│                                │
│  Contenido de la sección...    │
│                                │
└────────────────────────────────┘
```

**HTML:**
```html
<div class="section">
  <h2 class="sectionTitle">Título de Sección</h2>
  <div class="sectionContent">
    <!-- Contenido -->
  </div>
</div>
```

**SCSS:**
```scss
.section {
  @include section-card();
}

.sectionTitle {
  @include section-title-bordered();
  // Título con borde inferior
}
```

**Resultado:** Card con más padding y título con borde inferior decorativo.

---

### 5. Content Card (wrapper principal)

**¿Cuándo usar?** Envolver el contenido principal de una página.

**HTML:**
```html
<div class="content">
  <!-- Todo el contenido de la página -->
</div>
```

**SCSS:**
```scss
.content {
  @include content-card();
}
```

**Resultado:** Card grande con padding generoso, ideal para contenido principal.

---

## 🔘 Botones

### 1. Botón Primario

**¿Cuándo usar?** Acción principal de la página (submit, guardar, crear).

**Visual:** `[ Guardar ]` ← Azul, con hover

**HTML:**
```html
<button class="primaryButton">
  <span class="icon">💾</span>
  <span>Guardar</span>
</button>
```

**SCSS:**
```scss
.primaryButton {
  @include button-primary();
  // Azul, con hover y elevación
}
```

**Resultado:** Botón azul que se eleva al hover.

---

### 2. Botón Secundario (Outline)

**¿Cuándo usar?** Acción secundaria o cancelar.

**Visual:** `[ Cancelar ]` ← Borde azul, fondo transparente

**HTML:**
```html
<button class="secondaryButton">Cancelar</button>
```

**SCSS:**
```scss
.secondaryButton {
  @include button-secondary();
  // Borde azul, se rellena al hover
}
```

**Resultado:** Botón outline que se rellena de azul al hover.

---

### 3. Botón de Acción (Action Button)

**¿Cuándo usar?** Elementos de lista clickeables, acciones rápidas.

**Visual:** `[ ✍️  Escribir artículo ]` ← Gris, cambia a azul al hover

**HTML:**
```html
<button class="actionButton">
  <span class="actionIcon">✍️</span>
  <span>Escribir artículo</span>
</button>
```

**SCSS:**
```scss
.actionButton {
  @include button-action();
  // Gris, se desliza a la derecha al hover
}

.actionIcon {
  font-size: var(--font-size-xl);
}
```

**Resultado:** Botón gris que se vuelve azul y se desliza al hover.

---

### 4. Botón Peligroso (Danger)

**¿Cuándo usar?** Acciones destructivas (eliminar, cerrar sesión).

**Visual:** `[ 🚪 Cerrar sesión ]` ← Rojo suave

**HTML:**
```html
<button class="dangerButton">
  <span class="icon">🚪</span>
  <span>Cerrar sesión</span>
</button>
```

**SCSS:**
```scss
.dangerButton {
  @include button-danger();
  // Rojo suave, se oscurece al hover
}
```

**Resultado:** Botón rojo con fondo translúcido.

---

## 📐 Layouts y Grids

### 1. Grid Responsive (Auto-fit)

**¿Cuándo usar?** Distribuir cards en columnas que se adaptan al ancho.

**Visual:**
```
┌────┐ ┌────┐ ┌────┐
│    │ │    │ │    │
└────┘ └────┘ └────┘
┌────┐ ┌────┐ ┌────┐
│    │ │    │ │    │
└────┘ └────┘ └────┘
```

**HTML:**
```html
<div class="grid">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
  <!-- Más cards -->
</div>
```

**SCSS:**
```scss
.grid {
  @include responsive-grid(300px);
  // Columnas de mínimo 300px
  // Se ajustan automáticamente
}

.card {
  @include card-base();
}
```

**Resultado:** Grid que crea automáticamente columnas según el espacio disponible.

---

### 2. Stats Grid (Grid de Estadísticas)

**¿Cuándo usar?** Mostrar múltiples métricas en fila.

**Visual:**
```
┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐
│ 📊  │ │ 📅  │ │ 👥  │ │ 💰  │
│ 123 │ │ 45  │ │ 678 │ │ $9K │
└─────┘ └─────┘ └─────┘ └─────┘
```

**HTML:**
```html
<div class="statsGrid">
  <div class="statCard">
    <div class="statIcon">📊</div>
    <div class="statContent">
      <p class="statValue">123</p>
      <p class="statLabel">Artículos</p>
    </div>
  </div>
  <!-- Más stats -->
</div>
```

**SCSS:**
```scss
.statsGrid {
  @include stats-grid(200px);
  // Grid optimizado para stats
}

.statCard {
  @include stat-card();
}

.statIcon {
  @include icon-container(60px, true);
}

.statValue {
  @include stat-value();
}

.statLabel {
  @include stat-label();
}
```

**Resultado:** Grid horizontal de estadísticas con spacing consistente.

---

### 3. Page Header (Título + Acciones)

**¿Cuándo usar?** Header de página con título y botones de acción.

**Visual:**
```
┌────────────────────────────────────────────┐
│  Dashboard              [ + Nuevo ] [ ⚙️ ] │
│  Resumen de actividad                      │
└────────────────────────────────────────────┘
```

**HTML:**
```html
<div class="header">
  <div>
    <h1 class="title">Dashboard</h1>
    <p class="subtitle">Resumen de actividad</p>
  </div>
  <div class="actions">
    <button class="primaryButton">+ Nuevo</button>
    <button class="secondaryButton">⚙️</button>
  </div>
</div>
```

**SCSS:**
```scss
.header {
  @include page-header();
  // Flex layout: título a la izquierda, acciones a la derecha
}

.title {
  @include page-title();
}

.subtitle {
  @include page-subtitle();
}

.primaryButton {
  @include button-primary();
}
```

**Resultado:** Header con layout flex que se adapta a móvil (columna en pantallas pequeñas).

---

## 📝 Formularios

### 1. Input Básico con Label

**¿Cuándo usar?** Campo de formulario estándar.

**Visual:**
```
Nombre *
┌──────────────────────┐
│ Escribe aquí...      │
└──────────────────────┘
```

**HTML:**
```html
<div class="formGroup">
  <label class="label">
    Nombre <span class="required">*</span>
  </label>
  <input type="text" class="input" placeholder="Escribe aquí..." />
</div>
```

**SCSS:**
```scss
.formGroup {
  @include form-group();
  // Margin bottom automático
}

.label {
  @include label-base();
}

.required {
  color: var(--color-error);
}

.input {
  @include input-base();
  // Estilos + focus state
}
```

**Resultado:** Input con label, focus azul y spacing consistente.

---

### 2. Input con Error

**¿Cuándo usar?** Mostrar errores de validación.

**Visual:**
```
Email *
┌──────────────────────┐ ← Borde rojo
│ usuario@              │
└──────────────────────┘
⚠️ Email inválido
```

**HTML:**
```html
<div class="formGroup">
  <label class="label">Email <span class="required">*</span></label>
  <input type="email" class="input inputError" value="usuario@" />
  <span class="errorMessage">⚠️ Email inválido</span>
</div>
```

**SCSS:**
```scss
.formGroup {
  @include form-group();
}

.label {
  @include label-base();
}

.input {
  @include input-base();
}

.inputError {
  @include input-error();
  // Borde rojo + focus rojo
}

.errorMessage {
  @include error-message();
}
```

**Resultado:** Input con borde rojo y mensaje de error debajo.

---

### 3. Formulario Completo

**HTML:**
```html
<form class="form">
  <div class="formGroup">
    <label class="label">Nombre *</label>
    <input type="text" class="input" />
  </div>

  <div class="formGroup">
    <label class="label">Email *</label>
    <input type="email" class="input" />
    <span class="hint">Te enviaremos confirmación aquí</span>
  </div>

  <div class="formActions">
    <button type="button" class="secondaryButton">Cancelar</button>
    <button type="submit" class="primaryButton">Guardar</button>
  </div>
</form>
```

**SCSS:**
```scss
.form {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

.formGroup {
  @include form-group();
}

.label {
  @include label-base();
}

.input {
  @include input-base();
}

.hint {
  @include hint-text();
}

.formActions {
  display: flex;
  gap: var(--spacing-md);
  justify-content: flex-end;
}

.primaryButton {
  @include button-primary();
}

.secondaryButton {
  @include button-secondary();
}
```

---

## 📊 Estadísticas y Métricas

### Grid de Métricas (Analytics)

**¿Cuándo usar?** Dashboard de métricas o analytics.

**Visual:**
```
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│ 📊 Visitas  │ │ 👥 Users    │ │ 💰 Revenue  │
│             │ │             │ │             │
│   12,345    │ │   1,234     │ │   $9,876    │
│   +12.5%    │ │   +5.2%     │ │   +8.1%     │
└─────────────┘ └─────────────┘ └─────────────┘
```

**HTML:**
```html
<div class="metricsGrid">
  <div class="metricCard">
    <div class="metricHeader">
      <span class="metricIcon">📊</span>
      <span class="metricLabel">Visitas</span>
    </div>
    <p class="metricValue">12,345</p>
    <p class="metricChange">+12.5% vs mes anterior</p>
  </div>
  <!-- Más métricas -->
</div>
```

**SCSS:**
```scss
.metricsGrid {
  @include responsive-grid(240px);
}

.metricCard {
  @include metric-card();
}

.metricHeader {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  margin-bottom: var(--spacing-md);
}

.metricIcon {
  font-size: var(--font-size-2xl);
}

.metricLabel {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  font-weight: var(--font-weight-medium);
}

.metricValue {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  margin: 0 0 var(--spacing-xs) 0;
}

.metricChange {
  @include muted-text();
  margin: 0;
}
```

---

## 🎨 Estados Especiales

### 1. Empty State

**¿Cuándo usar?** Cuando no hay contenido para mostrar.

**Visual:**
```
        📭

   No hay artículos

   Aún no has publicado
   ningún artículo

   [ + Crear primero ]
```

**HTML:**
```html
<div class="emptyState">
  <div class="icon">📭</div>
  <h2>No hay artículos</h2>
  <p>Aún no has publicado ningún artículo</p>
  <button class="secondaryButton">+ Crear primero</button>
</div>
```

**SCSS:**
```scss
.emptyState {
  @include empty-state();
  // Ya incluye centrado y spacing
}

.icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-lg);
}

.secondaryButton {
  @include button-secondary();
}
```

**Resultado:** Estado vacío centrado con icono, título, descripción y acción.

---

### 2. Loading Spinner

**¿Cuándo usar?** Indicar que algo está cargando.

**HTML:**
```html
<div class="loadingContainer">
  <div class="spinner"></div>
  <p>Cargando...</p>
</div>
```

**SCSS:**
```scss
.loadingContainer {
  @include flex-center();
  flex-direction: column;
  gap: var(--spacing-md);
  padding: var(--spacing-2xl);
}

.spinner {
  @include spinner(40px, var(--color-primary));
}
```

---

### 3. Skeleton Loader

**¿Cuándo usar?** Placeholder mientras carga el contenido.

**HTML:**
```html
<div class="card">
  <div class="skeleton skeletonTitle"></div>
  <div class="skeleton skeletonText"></div>
  <div class="skeleton skeletonText"></div>
</div>
```

**SCSS:**
```scss
.skeleton {
  @include skeleton();
  border-radius: var(--border-radius-md);
}

.skeletonTitle {
  height: 24px;
  width: 60%;
  margin-bottom: var(--spacing-md);
}

.skeletonText {
  height: 16px;
  width: 100%;
  margin-bottom: var(--spacing-sm);
}
```

---

## 📄 Páginas Completas

### Ejemplo: Dashboard Page

**HTML Completo:**
```html
<div class="container">
  <!-- Header -->
  <div class="header">
    <div>
      <h1 class="title">Dashboard</h1>
      <p class="subtitle">Resumen de tu actividad</p>
    </div>
  </div>

  <!-- Stats Grid -->
  <div class="statsGrid">
    <div class="statCard">
      <div class="statIcon">📝</div>
      <div class="statContent">
        <p class="statValue">24</p>
        <p class="statLabel">Artículos</p>
      </div>
    </div>
    <!-- Más stats -->
  </div>

  <!-- Content Sections -->
  <div class="sectionsGrid">
    <div class="section">
      <h2 class="sectionTitle">Artículos Recientes</h2>
      <!-- Contenido -->
    </div>
    <div class="section">
      <h2 class="sectionTitle">Próximas Citas</h2>
      <!-- Contenido -->
    </div>
  </div>
</div>
```

**SCSS Completo:**
```scss
@use '../../styles/mixins' as *;

.container {
  @include page-container();
}

.header {
  @include page-header();
}

.title {
  @include page-title();
}

.subtitle {
  @include page-subtitle();
}

.statsGrid {
  @include stats-grid(240px);
  margin-bottom: var(--spacing-2xl);
}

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

.sectionsGrid {
  @include responsive-grid(300px);
}

.section {
  @include section-card();
}

.sectionTitle {
  @include section-title-bordered();
}
```

Ver implementación real: [src/pages/Dashboard/Dashboard.module.scss](src/pages/Dashboard/Dashboard.module.scss)

---

## 🎓 Ejemplos del Proyecto

### Componentes Reales para Referencia

1. **Dashboard** - [src/pages/Dashboard/Dashboard.module.scss](src/pages/Dashboard/Dashboard.module.scss)
   - Stats grid
   - Sections grid
   - Action buttons

2. **Login** - [src/pages/Login/Login.module.scss](src/pages/Login/Login.module.scss)
   - Glassmorphism
   - CTA button
   - Feature cards

3. **Blog** - [src/pages/Blog/Blog.module.scss](src/pages/Blog/Blog.module.scss)
   - Empty state
   - Primary button
   - Content card

4. **Analytics** - [src/pages/Analytics/Analytics.module.scss](src/pages/Analytics/Analytics.module.scss)
   - Metrics grid
   - Chart cards
   - Date buttons

---

## 🔍 Cómo Buscar lo que Necesitas

### Si necesitas...

- **Una caja/contenedor** → Ve a [Cajas y Contenedores](#-cajas-y-contenedores)
- **Un botón** → Ve a [Botones](#-botones)
- **Organizar elementos en columnas** → Ve a [Layouts y Grids](#-layouts-y-grids)
- **Un formulario** → Ve a [Formularios](#-formularios)
- **Mostrar números/métricas** → Ve a [Estadísticas](#-estadísticas-y-métricas)
- **Estado sin contenido** → Ve a [Estados Especiales](#-estados-especiales)

---

## 💡 Tips Generales

### 1. Siempre importa los mixins

```scss
@use '../../styles/mixins' as *;
```

### 2. Combina mixins

```scss
.card {
  @include card-base();
  @include hover-elevation();
  // Ahora tiene base + hover personalizado
}
```

### 3. Usa el HTML correcto

Los mixins funcionan mejor cuando usas la estructura HTML esperada. Cada ejemplo en esta guía muestra la estructura exacta.

### 4. Personaliza cuando necesites

```scss
.customCard {
  @include card-base();

  // Añade estilos personalizados
  background: linear-gradient(to right, blue, purple);
}
```

---

## 📚 Ver También

- **[SCSS_MIXINS_GUIDE.md](./SCSS_MIXINS_GUIDE.md)** - Referencia técnica completa de todos los mixins
- **[SCSS_QUICK_START.md](./SCSS_QUICK_START.md)** - Guía rápida de inicio
- **[README.md](./README.md)** - Documentación principal del proyecto

---

**Happy coding! 🚀**