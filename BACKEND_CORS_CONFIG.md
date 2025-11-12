# Configuración CORS del Backend para Autenticación con Cookies

## Problema Resuelto en el Frontend

Se implementó un **proxy de Vite** para manejar las peticiones al backend de producción durante el desarrollo. Esto soluciona el problema de cookies cross-origin.

### Cambios realizados:

1. **vite.config.ts**: Configurado proxy automático cuando `VITE_API_URL` es HTTPS
2. **src/services/api.ts**: Lógica para usar rutas relativas con proxy

## ⚠️ REQUISITOS DEL BACKEND

Para que la autenticación funcione correctamente con cookies en **producción** (cuando el frontend está desplegado), el backend **DEBE** tener la siguiente configuración CORS:

### Configuración Mínima Requerida:

```javascript
// Ejemplo para Express.js
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:5173',  // Desarrollo local
    'https://tu-dominio-frontend.com',  // Producción - REEMPLAZAR con tu dominio real
  ],
  credentials: true,  // ← CRÍTICO: Permite cookies
  optionsSuccessStatus: 200
}));
```

### Configuración de Cookies en el Backend:

Las cookies del backend deben tener estos atributos:

```javascript
// Al crear la cookie de sesión:
res.cookie('session', token, {
  httpOnly: true,        // Previene acceso desde JavaScript
  secure: true,          // Solo HTTPS (en producción)
  sameSite: 'none',      // Permite cross-origin (desarrollo con proxy local)
  maxAge: 24 * 60 * 60 * 1000,  // 24 horas
  domain: process.env.NODE_ENV === 'production'
    ? '.abogadoprime.com'  // En producción, compartir entre subdominios
    : undefined            // En desarrollo local, dejar sin definir
});
```

### Headers CORS necesarios:

El backend debe responder con estos headers:

```
Access-Control-Allow-Origin: http://localhost:5173 (o tu dominio de producción)
Access-Control-Allow-Credentials: true
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

## Flujo de Autenticación

### En Desarrollo Local:

```
Usuario → Frontend (localhost:5173)
         → Vite Proxy (/api/*)
         → Backend (api.abogadoprime.com)
         → Cookie se establece en localhost
```

### En Producción:

```
Usuario → Frontend (tu-dominio.com)
         → Backend (api.abogadoprime.com)
         → Cookie se establece en api.abogadoprime.com
```

## Solución de Problemas

### ❌ Si las cookies no funcionan:

1. **Verifica en DevTools → Network → Headers** que el backend responda con:
   ```
   Set-Cookie: session=...; SameSite=None; Secure; HttpOnly
   ```

2. **Verifica que el CORS incluya `credentials: true`**

3. **Verifica que `Access-Control-Allow-Origin` NO sea `*`**
   - Con cookies, DEBE ser un dominio específico

4. **En producción, verifica que HTTPS esté activo**
   - Las cookies con `Secure: true` solo funcionan en HTTPS

### ✅ Prueba que todo funciona:

```bash
# En desarrollo con proxy
npm run dev
# Deberías poder autenticarte con el backend de producción

# Build de producción
npm run build
npm run preview
# Verifica que funcione localmente antes de desplegar
```

## Variables de Entorno

Asegúrate de usar el archivo correcto:

- **Desarrollo local → localhost:3000**: usa `.env.development`
- **Desarrollo con backend remoto**: usa `.env.development` con `VITE_API_URL=https://api.abogadoprime.com/api`
- **Producción**: las variables se configuran en tu plataforma de hosting

## Recursos

- [MDN - CORS](https://developer.mozilla.org/es/docs/Web/HTTP/CORS)
- [MDN - Set-Cookie](https://developer.mozilla.org/es/docs/Web/HTTP/Headers/Set-Cookie)
- [Vite - Server Proxy](https://vitejs.dev/config/server-options.html#server-proxy)
