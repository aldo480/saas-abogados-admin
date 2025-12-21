# ⚡️ Quick Start - Fondos Tecnológicos

Guía rápida de 30 segundos para implementar fondos profesionales.

---

## 🚀 Uso básico (3 pasos)

### 1️⃣ Importar en tu archivo SCSS

```scss
@use '@/styles/components/background' as bg;
```

### 2️⃣ Aplicar el mixin en tu contenedor

```scss
.mi-container {
  @include bg.gradiente-vivo();
  min-height: 100vh;
}
```

### 3️⃣ Agregar elemento HTML si se necesita

```tsx
<div className={styles.miContainer}>
  <div className="gradiente-vivo-glow"></div>
  {/* Tu contenido */}
</div>
```

---

## 🎨 Los 5 diseños disponibles

### 1. `gradiente-vivo()`
**Cuándo usar:** Landing pages, login, hero sections
**Vibe:** Minimalista, elegante, premium

```scss
.container {
  @include bg.gradiente-vivo();
}
```

**HTML adicional:**
```html
<div class="gradiente-vivo-glow"></div>
```

---

### 2. `grid-futurista()`
**Cuándo usar:** Dashboards, analytics, admin panels
**Vibe:** Estructurado, técnico, escalable

```scss
.dashboard {
  @include bg.grid-futurista();
}
```

**HTML adicional:**
```html
<div class="grid-futurista-highlight"></div>
<div class="grid-futurista-depth"></div>
```

---

### 3. `particulas-inteligentes()`
**Cuándo usar:** Features tech, network views, data viz
**Vibe:** Dinámico, conectado, inteligente

```scss
.features {
  @include bg.particulas-inteligentes();
}
```

**HTML adicional:**
```html
<div class="particulas-inteligentes-node"></div>
<div class="particulas-inteligentes-node-secondary"></div>
```

---

### 4. `ondas-energeticas()`
**Cuándo usar:** Pricing, CTAs, growth sections
**Vibe:** Poderoso, expansivo, energético

```scss
.pricing {
  @include bg.ondas-energeticas();
}
```

**HTML adicional:**
```html
<div class="ondas-energeticas-core"></div>
<div class="ondas-energeticas-lines"></div>
```

---

### 5. `parallax-profundo()`
**Cuándo usar:** Hero sections, portfolio, about
**Vibe:** Profundo, dimensional, épico

```scss
.hero {
  @include bg.parallax-profundo();
}
```

**HTML adicional:**
```html
<div class="parallax-profundo-near"></div>
<div class="parallax-profundo-vignette"></div>
<div class="parallax-profundo-particles"></div>
```

---

## ⚙️ Personalización rápida

Todos los mixins aceptan parámetros:

```scss
.custom {
  @include bg.gradiente-vivo(
    $color-base: #000000,        // Fondo oscuro
    $color-accent: #3b82f6,      // Azul eléctrico
    $speed: 25s                  // Velocidad lenta
  );
}
```

---

## 🎯 Paletas predefinidas

Usa estas variables en lugar de colores hexadecimales:

```scss
@use '@/styles/components/background' as bg;

.ejemplo {
  @include bg.ondas-energeticas(
    $color-base: bg.$bg-purple-primary,
    $color-wave: bg.$bg-purple-accent
  );
}
```

**Paletas disponibles:**
- `$bg-tech-*` → Azul eléctrico (IA/Tech)
- `$bg-cyan-*` → Cian profundo (Data/Cloud)
- `$bg-purple-*` → Púrpura (Innovation/Premium)
- `$bg-green-*` → Verde (Growth/Finance)

---

## 💡 Tips rápidos

### ✅ DO
```scss
// Un diseño por página
.login { @include bg.gradiente-vivo(); }
.dashboard { @include bg.grid-futurista(); }

// Contenido siempre con z-index mayor
.content {
  position: relative;
  z-index: 10;
}
```

### ❌ DON'T
```scss
// NO uses múltiples fondos en el mismo contenedor
.container {
  @include bg.gradiente-vivo();
  @include bg.grid-futurista(); // ❌
}

// NO uses velocidades rápidas
.container {
  @include bg.ondas-energeticas($speed: 2s); // ❌ Muy rápido
}
```

---

## 🔧 Troubleshooting

### Problema: No veo el fondo
**Solución:** Asegúrate de que el contenedor tenga altura mínima
```scss
.container {
  @include bg.gradiente-vivo();
  min-height: 100vh; // ← Importante
}
```

### Problema: Elementos HTML no aparecen
**Solución:** Los elementos adicionales van DENTRO del contenedor con la clase, no afuera
```tsx
// ✅ CORRECTO
<div className={styles.container}>
  <div className="gradiente-vivo-glow"></div>
  <Content />
</div>

// ❌ INCORRECTO
<div className="gradiente-vivo-glow"></div>
<div className={styles.container}>
  <Content />
</div>
```

### Problema: Contenido no visible
**Solución:** Asegúrate de que el contenido tenga z-index correcto
```scss
.content {
  position: relative;
  z-index: 10;
}
```

---

## 📱 Responsive automático

Todos los fondos son responsive por defecto. Para ajustes específicos:

```scss
.container {
  @include bg.particulas-inteligentes();

  @media (max-width: 768px) {
    &::before,
    &::after {
      opacity: 0.6; // Reducir intensidad en mobile
    }
  }
}
```

---

## 🎬 Ejemplo completo (Copy-paste ready)

**SCSS:**
```scss
@use '@/styles/components/background' as bg;

.loginPage {
  @include bg.gradiente-vivo(
    $color-base: #0a0e27,
    $color-accent: #3b82f6,
    $speed: 25s
  );
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.content {
  position: relative;
  z-index: 10;
  color: white;
}
```

**TSX:**
```tsx
import styles from './Login.module.scss';

export default function Login() {
  return (
    <div className={styles.loginPage}>
      <div className="gradiente-vivo-glow"></div>
      <div className={styles.content}>
        <h1>Mi Landing</h1>
        <p>Contenido aquí</p>
      </div>
    </div>
  );
}
```

---

## 📚 Más info

- **Documentación completa:** `src/styles/components/background/README.md`
- **Ejemplos avanzados:** `src/styles/components/background/EXAMPLES.scss`
- **Variables disponibles:** `src/styles/components/background/_variables.scss`

---

## 🔥 Pro tip

Para máximo impacto visual:
1. Usa **gradiente-vivo** en login/landing
2. Usa **grid-futurista** en dashboard
3. Mantén velocidades **lentas** (20s+)
4. **Un solo color de acento** por diseño
5. Contenido **siempre legible** (z-index correcto)

¿Dudas? Lee el README completo.
