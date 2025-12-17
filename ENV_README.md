# Variables de Entorno - Guía de Uso

Este proyecto utiliza variables de entorno para configurar diferentes aspectos de la aplicación según el ambiente (desarrollo, producción, etc.).

## Archivos de Variables de Entorno

### 📄 Archivos disponibles:

| Archivo            | Propósito                                    | Se commitea? |
| ------------------ | -------------------------------------------- | ------------ |
| `.env.example`     | Template con todas las variables disponibles | ✅ Sí        |
| `.env.development` | Configuración para desarrollo local          | ⚠️ Depende\* |
| `.env.production`  | Configuración para producción                | ⚠️ Depende\* |
| `.env`             | Archivo activo que Vite carga                | ❌ No        |
| `.env.local`       | Sobrescribe variables localmente             | ❌ No        |

\*Si no contienen información sensible (como API keys reales), pueden commitearse.

## 🚀 Cómo usar

### 1. Para Desarrollo Local

**Opción A: Usar .env.development directamente**

```bash
# Vite carga automáticamente .env.development en modo desarrollo
npm run dev
```

**Opción B: Crear un .env local**

```bash
# Copia el archivo de desarrollo
cp .env.development .env

# O copia el template y edítalo
cp .env.example .env

# Luego ejecuta
npm run dev
```

### 2. Para Producción

**Opción A: Usar .env.production en el build**

```bash
# Vite carga automáticamente .env.production en modo producción
npm run build
```

**Opción B: Variables en el servidor**

Si despliegas en un servicio como Vercel, Netlify, Railway, etc., configura las variables directamente en la plataforma:

**Vercel:**

```
Project Settings → Environment Variables
```

**Netlify:**

```
Site Settings → Build & Deploy → Environment
```

**Railway:**

```
Project → Variables
```

## 📝 Variables Disponibles

### VITE_API_URL

**Requerida:** ✅ Sí  
**Descripción:** URL base de tu API backend  
**Desarrollo:** `http://localhost:3000/api`  
**Producción:** `https://tu-api-produccion.com/api`

### VITE_APP_NAME

**Requerida:** ❌ No  
**Descripción:** Nombre de la aplicación  
**Por defecto:** "App5Pro"

### VITE_ENABLE_ANALYTICS

**Requerida:** ❌ No  
**Descripción:** Habilitar analytics (Google Analytics, Sentry, etc.)  
**Valores:** `true` | `false`

## 🔒 Seguridad

### Variables que NUNCA deben commitearse:

- API keys reales
- Tokens de autenticación
- Contraseñas
- URLs con credenciales embebidas
- DSNs de Sentry con tokens

### Buenas prácticas:

1. Usa `.env.local` para valores sensibles locales
2. En producción, configura variables en tu plataforma de hosting
3. Mantén `.env.example` actualizado con todas las variables necesarias
4. Documenta cada variable nueva que agregues

## 🛠️ Agregar nuevas variables

1. **Agrega la variable al archivo correspondiente:**

```bash
# .env.development
VITE_MI_NUEVA_VARIABLE=valor-desarrollo
```

2. **Actualiza .env.example:**

```bash
# .env.example
VITE_MI_NUEVA_VARIABLE=valor-ejemplo
```

3. **Úsala en tu código:**

```typescript
const miVariable = import.meta.env.VITE_MI_NUEVA_VARIABLE;
```

4. **Documéntala en este README**

## 📚 Más información

- [Vite - Variables de Entorno](https://vitejs.dev/guide/env-and-mode.html)
- Todas las variables deben comenzar con `VITE_` para ser expuestas al cliente
- Los archivos `.env.local` siempre tienen prioridad sobre otros archivos

## 🔄 Orden de prioridad de carga

Vite carga los archivos en este orden (el último sobrescribe al anterior):

1. `.env` - Variables base
2. `.env.local` - Variables locales (ignorado por git)
3. `.env.[mode]` - Variables específicas del modo (ej: `.env.development`)
4. `.env.[mode].local` - Variables locales del modo (ignorado por git)

## 💡 Tips

- Reinicia el servidor de desarrollo (`npm run dev`) después de cambiar variables
- Verifica qué variables están cargadas con `console.log(import.meta.env)`
- Las variables de entorno son reemplazadas en tiempo de build, no son modificables en runtime
