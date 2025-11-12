# SCSS Mixins Guide

Complete guide to using the SCSS mixins system in this project.

## 📁 Structure

```
src/styles/
├── _variables.scss          # Design tokens and CSS variables
├── _mixins.scss             # Main import file for all mixins
└── components/              # Mixin categories
    ├── _buttons.scss        # Button styles
    ├── _cards.scss          # Card/container styles
    ├── _forms.scss          # Form element styles
    ├── _layouts.scss        # Layout patterns
    ├── _effects.scss        # Visual effects
    ├── _typography.scss     # Text styles
    └── _utilities.scss      # Utility patterns
```

## 🎨 How to Use

### 1. Import mixins in your component

```scss
@import '../../styles/mixins';

.myComponent {
  @include card-base();
}
```

---

## 📦 Available Mixins

### CARDS (`_cards.scss`)

#### `@mixin card-base($padding, $radius)`
Basic card with background, border, and shadow
```scss
.card {
  @include card-base(); // Default padding and radius
  @include card-base(var(--spacing-lg), var(--border-radius-md)); // Custom
}
```

#### `@mixin card-elevated()`
Card with hover elevation effect
```scss
.card {
  @include card-elevated();
}
```

#### `@mixin stat-card()`
Card for statistics (icon + content layout)
```scss
.statCard {
  @include stat-card();
}
```

#### `@mixin section-card()`
Card for content sections
```scss
.section {
  @include section-card();
}
```

#### `@mixin metric-card()`
Card for analytics metrics
```scss
.metric {
  @include metric-card();
}
```

#### `@mixin content-card()`
Main content wrapper card
```scss
.content {
  @include content-card();
}
```

---

### BUTTONS (`_buttons.scss`)

#### `@mixin button-primary()`
Primary action button (blue background)
```scss
.primaryButton {
  @include button-primary();
}
```

#### `@mixin button-secondary()`
Secondary button (outline style)
```scss
.secondaryButton {
  @include button-secondary();
}
```

#### `@mixin button-action()`
Action button (gray with hover color change)
```scss
.actionButton {
  @include button-action();
}
```

#### `@mixin button-danger()`
Dangerous action button (for logout, delete)
```scss
.deleteButton {
  @include button-danger();
}
```

#### `@mixin button-cta()`
Call-to-action button (for landing pages)
```scss
.ctaButton {
  @include button-cta();
}
```

#### `@mixin button-date()`
Date selector button
```scss
.dateButton {
  @include button-date();
}
```

#### `@mixin button-back()`
Minimal back button
```scss
.backButton {
  @include button-back();
}
```

---

### LAYOUTS (`_layouts.scss`)

#### `@mixin responsive-grid($min-width, $gap)`
Responsive grid with auto-fit
```scss
.grid {
  @include responsive-grid(240px, var(--spacing-lg));
}
```

#### `@mixin page-header()`
Page header with title and actions
```scss
.header {
  @include page-header();
}
```

#### `@mixin container-centered($max-width)`
Centered container with max-width
```scss
.container {
  @include container-centered(1200px);
}
```

#### `@mixin flex-center()`
Flexbox center (horizontal and vertical)
```scss
.centered {
  @include flex-center();
}
```

#### `@mixin flex-column-center()`
Flexbox column center
```scss
.columnCentered {
  @include flex-column-center();
}
```

#### `@mixin stats-grid($min-width)`
Grid for statistics cards
```scss
.statsGrid {
  @include stats-grid(200px);
}
```

---

### EFFECTS (`_effects.scss`)

#### `@mixin hover-elevation($translate)`
Hover effect with elevation
```scss
.card {
  @include hover-elevation(-2px);
}
```

#### `@mixin glassmorphism($opacity, $blur)`
Glassmorphism effect
```scss
.glass {
  @include glassmorphism(0.1, 10px);
}
```

#### `@mixin gradient-bg($color1, $color2, $angle)`
Gradient background
```scss
.hero {
  @include gradient-bg(#667eea, #764ba2, 135deg);
}
```

#### `@mixin text-gradient($color1, $color2)`
Text gradient effect
```scss
.highlight {
  @include text-gradient(#fbbf24, #f59e0b);
}
```

#### `@mixin icon-container($size, $gradient)`
Icon container circle
```scss
.iconBox {
  @include icon-container(70px, true); // With gradient
  @include icon-container(60px, false); // Without gradient
}
```

---

### FORMS (`_forms.scss`)

#### `@mixin input-base()`
Base input style
```scss
.input {
  @include input-base();
}
```

#### `@mixin input-error()`
Input error state
```scss
.inputError {
  @include input-error();
}
```

#### `@mixin form-group($margin)`
Form group container
```scss
.formGroup {
  @include form-group(var(--spacing-lg));
}
```

#### `@mixin label-base()`
Label style
```scss
.label {
  @include label-base();
}
```

#### `@mixin textarea-base()`
Textarea style
```scss
.textarea {
  @include textarea-base();
}
```

#### `@mixin select-base()`
Select dropdown style
```scss
.select {
  @include select-base();
}
```

#### `@mixin checkbox-base()`
Custom checkbox
```scss
.checkbox {
  @include checkbox-base();
}
```

#### `@mixin radio-base()`
Custom radio button
```scss
.radio {
  @include radio-base();
}
```

---

### TYPOGRAPHY (`_typography.scss`)

#### `@mixin page-title()`
Page title style
```scss
.title {
  @include page-title();
}
```

#### `@mixin page-subtitle()`
Page subtitle style
```scss
.subtitle {
  @include page-subtitle();
}
```

#### `@mixin section-title()`
Section title
```scss
.sectionTitle {
  @include section-title();
}
```

#### `@mixin section-title-bordered()`
Section title with bottom border
```scss
.sectionTitle {
  @include section-title-bordered();
}
```

#### `@mixin stat-value()`
Large stat numbers
```scss
.statValue {
  @include stat-value();
}
```

#### `@mixin stat-label()`
Stat label text
```scss
.statLabel {
  @include stat-label();
}
```

#### `@mixin text-truncate()`
Text truncate with ellipsis
```scss
.truncated {
  @include text-truncate();
}
```

---

### UTILITIES (`_utilities.scss`)

#### `@mixin empty-state()`
Empty state layout
```scss
.emptyState {
  @include empty-state();
}
```

#### `@mixin badge($bg-color)`
Badge component
```scss
.badge {
  @include badge(rgba(255, 255, 255, 0.15));
}
```

#### `@mixin avatar($size)`
Avatar image
```scss
.avatar {
  @include avatar(40px);
}
```

#### `@mixin scrollbar-custom()`
Custom scrollbar
```scss
.scrollableContent {
  @include scrollbar-custom();
}
```

#### `@mixin spinner($size, $color)`
Loading spinner
```scss
.loader {
  @include spinner(40px, var(--color-primary));
}
```

#### `@mixin skeleton()`
Skeleton loader
```scss
.skeleton {
  @include skeleton();
}
```

---

## 💡 Examples

### Creating a New Component

```scss
@import '../../styles/mixins';

.myCard {
  @include card-elevated(); // Adds card styles with hover effect

  .title {
    @include page-title(); // Adds title styles
  }

  .description {
    @include body-text(); // Adds body text styles
  }

  .button {
    @include button-primary(); // Adds primary button styles
  }
}
```

### Creating a Grid Layout

```scss
@import '../../styles/mixins';

.container {
  @include page-container();

  .header {
    @include page-header(); // Title and actions layout
  }

  .grid {
    @include responsive-grid(300px); // Responsive 3-column grid
  }

  .card {
    @include card-base(); // Card style
  }
}
```

### Form Example

```scss
@import '../../styles/mixins';

.form {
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

  .submitButton {
    @include button-primary();
  }
}
```

---

## 🎯 Best Practices

1. **Always import mixins**: Every SCSS module should import `@import '../../styles/mixins';`

2. **Use semantic mixin names**: Choose the mixin that best describes the component's purpose

3. **Customize when needed**: Mixins accept parameters for customization
   ```scss
   @include card-base(var(--spacing-sm), var(--border-radius-md));
   ```

4. **Combine mixins**: Use multiple mixins together
   ```scss
   .card {
     @include card-base();
     @include hover-elevation();
   }
   ```

5. **Override styles when necessary**: Add custom styles after mixins
   ```scss
   .specialCard {
     @include card-base();
     background: linear-gradient(to right, blue, purple);
   }
   ```

---

## 📚 Migration from CSS

Old CSS:
```css
.button {
  display: inline-flex;
  align-items: center;
  background-color: var(--color-primary);
  color: white;
  padding: var(--spacing-md) var(--spacing-xl);
  /* ... 10 more lines */
}
```

New SCSS:
```scss
.button {
  @include button-primary();
}
```

**Result: 90% less code!** 🚀

---

## 🔧 Creating New Mixins

If you need a new reusable pattern:

1. Choose the appropriate file in `src/styles/components/`
2. Add your mixin following the existing pattern
3. Document it in this guide
4. Use descriptive parameter names

Example:
```scss
// In _cards.scss
@mixin my-custom-card($bg: white, $border: true) {
  background-color: $bg;
  padding: var(--spacing-xl);

  @if $border {
    border: 1px solid var(--border-color);
  }
}
```

---

## 📞 Questions?

Check existing components for examples of mixin usage:
- Dashboard: `src/pages/Dashboard/Dashboard.module.scss`
- Login: `src/pages/Login/Login.module.scss`
- DashboardLayout: `src/components/DashboardLayout/DashboardLayout.module.scss`