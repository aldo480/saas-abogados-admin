# 🔥 Arsenal de Fondos Tecnológicos

Sistema modular de fondos profesionales para proyectos SaaS, landing pages y dashboards de alto impacto.

---

## 📦 Estructura

```
background/
├── _variables.scss                    # Paletas y configuración global
├── _gradiente-vivo.scss               # Mixin: gradientes animados minimalistas
├── _grid-futurista.scss               # Mixin: malla geométrica con profundidad
├── _particulas-inteligentes.scss      # Mixin: sistema de partículas flotantes
├── _ondas-energeticas.scss            # Mixin: pulsos expansivos de poder
├── _parallax-profundo.scss            # Mixin: capas con efecto 3D
└── _index.scss                        # Exporta todos los mixins
```

---

## 🚀 Uso básico

### 1. Importar el sistema completo

```scss
@use '@/styles/components/background' as bg;
```

### 2. Aplicar un diseño

```scss
.login-container {
  @include bg.gradiente-vivo();
  min-height: 100vh;
}
```

---

## 🎨 Diseños disponibles

### 1. **Gradiente Vivo** (Minimalismo dominante)

**Comunica:** Control, sofisticación, producto premium

```scss
.container {
  @include bg.gradiente-vivo();

  // Con elementos adicionales para capas extras
  .gradiente-vivo-glow {
    // Se genera automáticamente
  }
}
```

**Parámetros:**
- `$color-base`: Color de fondo principal (default: `$bg-tech-primary`)
- `$color-accent`: Color de acento animado (default: `$bg-tech-accent`)
- `$speed`: Velocidad de animación (default: `$bg-speed-slow` = 20s)

**Ejemplo con personalización:**
```scss
.hero {
  @include bg.gradiente-vivo(
    $color-base: #000000,
    $color-accent: #8b5cf6,
    $speed: 25s
  );
}
```

---

### 2. **Grid Futurista** (Orden y expansión)

**Comunica:** Estructura, crecimiento, escalabilidad

```scss
.dashboard {
  @include bg.grid-futurista();

  // Elementos adicionales
  .grid-futurista-highlight { }  // Línea escaneadora
  .grid-futurista-depth { }      // Gradiente de profundidad
}
```

**Parámetros:**
- `$color-base`: Color de fondo (default: `$bg-tech-secondary`)
- `$color-grid`: Color de la malla (default: `$bg-tech-accent`)
- `$speed`: Velocidad de desplazamiento (default: `$bg-speed-medium` = 12s)

**Ejemplo:**
```scss
.analytics-view {
  @include bg.grid-futurista(
    $color-base: #0a0e27,
    $color-grid: #06b6d4,
    $speed: 15s
  );
}
```

---

### 3. **Partículas Inteligentes** (Energía y vida)

**Comunica:** Sistema activo, red, flujo de datos

```scss
.landing {
  @include bg.particulas-inteligentes();

  // Nodos brillantes
  .particulas-inteligentes-node { }
  .particulas-inteligentes-node-secondary { }
}
```

**Parámetros:**
- `$color-base`: Fondo base (default: `$bg-tech-primary`)
- `$color-particle`: Color de partículas (default: `$bg-cyan-accent`)
- `$speed`: Velocidad de flotación (default: `$bg-speed-slow` = 20s)

**Ejemplo:**
```scss
.network-view {
  @include bg.particulas-inteligentes(
    $color-base: #0c1220,
    $color-particle: #10b981,
    $speed: 18s
  );
}
```

---

### 4. **Ondas Energéticas** (Poder silencioso)

**Comunica:** Fuerza contenida, expansión, crecimiento

```scss
.pricing {
  @include bg.ondas-energeticas();

  // Núcleo brillante
  .ondas-energeticas-core { }
  .ondas-energeticas-lines { }
}
```

**Parámetros:**
- `$color-base`: Fondo principal (default: `$bg-purple-primary`)
- `$color-wave`: Color de las ondas (default: `$bg-purple-accent`)
- `$speed`: Velocidad de expansión (default: `$bg-speed-medium` = 12s)

**Ejemplo:**
```scss
.hero-section {
  @include bg.ondas-energeticas(
    $color-base: #0a0e27,
    $color-wave: #3b82f6,
    $speed: 14s
  );
}
```

---

### 5. **Parallax Profundo** (Dimensión y jerarquía)

**Comunica:** Profundidad, escala, imperio digital

```scss
.main-wrapper {
  @include bg.parallax-profundo();

  // Capas adicionales
  .parallax-profundo-near { }
  .parallax-profundo-vignette { }
  .parallax-profundo-particles { }
}
```

**Parámetros:**
- `$color-base`: Color de fondo (default: `$bg-carbon`)
- `$color-accent`: Color de capas (default: `$bg-tech-accent`)
- `$speed-base`: Velocidad de capa más lenta (default: `$bg-speed-glacial` = 30s)

**Ejemplo:**
```scss
.landing-page {
  @include bg.parallax-profundo(
    $color-base: #000000,
    $color-accent: #60a5fa,
    $speed-base: 35s
  );
}
```

---

## 🎯 Paletas de color predefinidas

### Azul Eléctrico (IA / Tech)
```scss
$bg-tech-primary: #0a0e27;
$bg-tech-accent: #3b82f6;
```

### Cian Profundo (Data / Cloud)
```scss
$bg-cyan-primary: #0c1220;
$bg-cyan-accent: #06b6d4;
```

### Púrpura Estratégico (Innovation / Premium)
```scss
$bg-purple-primary: #0d0a1f;
$bg-purple-accent: #8b5cf6;
```

### Verde Tecnológico (Growth / Finance)
```scss
$bg-green-primary: #0a1810;
$bg-green-accent: #10b981;
```

---

## 💡 Mejores prácticas

### 1. Un diseño por página principal
```scss
// ✅ CORRECTO
.login-page {
  @include bg.gradiente-vivo();
}

.dashboard-page {
  @include bg.grid-futurista();
}
```

### 2. Combinar con contenido legible
```scss
.hero {
  @include bg.ondas-energeticas();

  .content {
    position: relative;
    z-index: 10;  // Asegurar que el contenido esté encima
    color: white;
  }
}
```

### 3. Añadir capas extras según necesidad
```scss
.feature-section {
  @include bg.particulas-inteligentes();

  // Solo agregar divs si el diseño lo requiere
  .particulas-inteligentes-node {
    // Styling adicional si es necesario
  }
}
```

### 4. Performance
- Los diseños están optimizados con CSS puro (sin JavaScript)
- Usar `will-change` solo si es absolutamente necesario
- Las animaciones usan `transform` y `opacity` para mejor rendimiento

---

## 🔧 Personalización avanzada

### Crear variante custom
```scss
.custom-background {
  @include bg.gradiente-vivo(
    $color-base: #000,
    $color-accent: #ff00ff,
    $speed: 30s
  );

  // Ajustes adicionales
  &::before {
    filter: blur(100px);  // Más difuminado
  }
}
```

### Combinar con otros estilos
```scss
.login-container {
  @include bg.parallax-profundo();

  // Capas adicionales del proyecto
  .parallax-profundo-vignette {
    background: radial-gradient(
      ellipse at center,
      transparent 20%,
      rgba(0, 0, 0, 0.9) 100%
    );
  }
}
```

---

## 📱 Responsive

Todos los diseños son responsive por defecto. Para ajustes específicos:

```scss
.hero {
  @include bg.ondas-energeticas();

  @media (max-width: 768px) {
    .ondas-energeticas-core {
      width: 150px;
      height: 150px;
    }
  }
}
```

---

## ⚡️ Reglas de oro

1. **Movimiento lento = poder profesional**
2. **Un solo color de acento por diseño**
3. **Opacidad controlada: nada supera 0.7**
4. **Si el usuario nota la animación conscientemente, es amateur**
5. **Contenido siempre legible (z-index correcto)**

---

## 🎬 Demo

Ver `src/pages/Login/index.tsx` para ejemplo de implementación real.
