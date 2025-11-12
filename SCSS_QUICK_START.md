# SCSS Mixins - Quick Start Guide

Quick reference for using the new SCSS mixin system.

## ❓ ¿No sabes qué estructura HTML usar?

👉 **Ve a [SCSS_COMPONENT_PATTERNS.md](./SCSS_COMPONENT_PATTERNS.md)**

Allí encontrarás:
- ✅ Ejemplos visuales de cada componente
- ✅ Estructura HTML necesaria
- ✅ Código completo listo para copiar
- ✅ Cuándo usar cada patrón

---

## 🚀 Quick Start

### 1. Import mixins in your component SCSS file

```scss
@use '../../styles/mixins' as *;
```

### 2. Use mixins

```scss
.myButton {
  @include button-primary();
}
```

That's it! 🎉

---

## 📋 Common Patterns

### Creating a Card Component

```scss
@use '../../styles/mixins' as *;

.card {
  @include card-elevated(); // Includes hover effect
}

.cardTitle {
  @include section-title();
}

.cardContent {
  @include body-text();
}
```

### Creating a Form

```scss
@use '../../styles/mixins' as *;

.form {
  .formGroup {
    @include form-group();
  }

  .label {
    @include label-base();
  }

  .input {
    @include input-base();
  }

  .submitButton {
    @include button-primary();
  }

  .cancelButton {
    @include button-secondary();
  }
}
```

### Creating a Grid Layout

```scss
@use '../../styles/mixins' as *;

.container {
  .header {
    @include page-header();
  }

  .title {
    @include page-title();
  }

  .subtitle {
    @include page-subtitle();
  }

  .grid {
    @include responsive-grid(300px);
  }

  .card {
    @include card-base();
  }
}
```

### Creating a Stats Section

```scss
@use '../../styles/mixins' as *;

.statsGrid {
  @include stats-grid(240px);
}

.statCard {
  @include stat-card();
}

.statIcon {
  @include icon-container(70px, true); // With gradient
}

.statValue {
  @include stat-value();
}

.statLabel {
  @include stat-label();
}
```

---

## 🎨 Most Used Mixins

### Buttons
```scss
.primaryBtn    { @include button-primary(); }
.secondaryBtn  { @include button-secondary(); }
.actionBtn     { @include button-action(); }
.dangerBtn     { @include button-danger(); }
```

### Cards
```scss
.card          { @include card-base(); }
.hoverCard     { @include card-elevated(); }
.statCard      { @include stat-card(); }
.contentCard   { @include content-card(); }
```

### Layout
```scss
.grid          { @include responsive-grid(300px); }
.header        { @include page-header(); }
.centered      { @include flex-center(); }
```

### Typography
```scss
.pageTitle     { @include page-title(); }
.subtitle      { @include page-subtitle(); }
.sectionTitle  { @include section-title(); }
```

---

## 💡 Pro Tips

### 1. Combine Multiple Mixins
```scss
.specialCard {
  @include card-base();
  @include hover-elevation();

  // Add custom styles
  background: linear-gradient(to right, blue, purple);
}
```

### 2. Override Mixin Defaults
```scss
.customGrid {
  @include responsive-grid(200px, var(--spacing-sm));
  // First param: min column width
  // Second param: gap
}
```

### 3. Use Mixins with CSS Modules
```scss
@use '../../styles/mixins' as *;

.button {
  @include button-primary();

  // Component-specific override
  &.large {
    padding: var(--spacing-lg) var(--spacing-2xl);
  }
}
```

### 4. Empty States
```scss
.emptyState {
  @include empty-state();

  // Automatically includes:
  // - Centered layout
  // - Icon styling
  // - Title styling
  // - Text styling
}
```

---

## 🔍 Finding the Right Mixin

### Need a button?
- Primary action → `button-primary()`
- Secondary/cancel → `button-secondary()`
- Action items → `button-action()`
- Delete/logout → `button-danger()`

### Need a container?
- Basic card → `card-base()`
- Interactive card → `card-elevated()`
- Stats → `stat-card()`
- Content wrapper → `content-card()`

### Need a layout?
- Grid → `responsive-grid()`
- Center items → `flex-center()`
- Page header → `page-header()`

### Need text styles?
- Page title → `page-title()`
- Section heading → `section-title()`
- Small text → `small-text()`

---

## 📦 Complete Mixin List

### Buttons (7)
1. `button-primary()`
2. `button-secondary()`
3. `button-action()`
4. `button-danger()`
5. `button-cta()`
6. `button-date()`
7. `button-back()`

### Cards (6)
1. `card-base($padding, $radius)`
2. `card-elevated()`
3. `stat-card()`
4. `section-card()`
5. `metric-card()`
6. `content-card()`

### Layouts (7)
1. `responsive-grid($min-width, $gap)`
2. `page-header()`
3. `container-centered($max-width)`
4. `flex-center()`
5. `flex-column-center()`
6. `stats-grid($min-width)`
7. `sidebar-layout()`

### Effects (7)
1. `hover-elevation($translate)`
2. `glassmorphism($opacity, $blur)`
3. `gradient-bg($color1, $color2, $angle)`
4. `text-gradient($color1, $color2)`
5. `icon-container($size, $gradient)`
6. `fade-in($duration)`
7. `slide-in-bottom($duration)`

### Forms (10)
1. `input-base()`
2. `input-error()`
3. `form-group($margin)`
4. `label-base()`
5. `textarea-base()`
6. `select-base()`
7. `checkbox-base()`
8. `radio-base()`
9. `error-message()`
10. `hint-text()`

### Typography (10)
1. `page-title()`
2. `page-subtitle()`
3. `section-title()`
4. `section-title-bordered()`
5. `card-title()`
6. `stat-value()`
7. `stat-label()`
8. `body-text()`
9. `small-text()`
10. `text-truncate()`

### Utilities (7)
1. `empty-state()`
2. `badge($bg-color)`
3. `avatar($size)`
4. `scrollbar-custom()`
5. `spinner($size, $color)`
6. `skeleton()`
7. `tooltip()`

---

## 🎯 Real Examples

Check these files for real usage examples:
- `src/pages/Dashboard/Dashboard.module.scss`
- `src/pages/Login/Login.module.scss`
- `src/pages/Blog/Blog.module.scss`
- `src/components/DashboardLayout/DashboardLayout.module.scss`

---

## 🆘 Need More Help?

See the full documentation:
- **[SCSS_COMPONENT_PATTERNS.md](./SCSS_COMPONENT_PATTERNS.md)** - Patrones visuales con HTML + SCSS
- **[SCSS_MIXINS_GUIDE.md](./SCSS_MIXINS_GUIDE.md)** - Complete reference with detailed examples
- **[SCSS_MIGRATION_SUMMARY.md](./SCSS_MIGRATION_SUMMARY.md)** - Migration details and results

---

**Happy coding! 🚀**