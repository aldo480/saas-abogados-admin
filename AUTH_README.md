# Sistema de Autenticación con Google OAuth

## Cómo funciona la autenticación con cookies

### 1. Flujo de autenticación

```
Usuario → Click "Login con Google"
       → Frontend redirige a: http://localhost:3000/api/auth/google
       → Backend maneja OAuth con Google
       → Google autentica al usuario
       → Backend crea cookie httpOnly con el token
       → Backend redirige al frontend
       → Frontend verifica autenticación
       → Usuario ve el Dashboard
```

### 2. Configuración del Backend (Express)

Tu backend debe tener estas rutas:

```javascript
// Instalar dependencias
npm install express passport passport-google-oauth20 cookie-parser cors

// Backend - server.js
const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const cookieParser = require('cookie-parser');
const cors = require('cors');

const app = express();

// Middleware
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173', // Tu frontend
  credentials: true  // ← IMPORTANTE
}));
app.use(express.json());

// Configurar Passport con Google OAuth
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "http://localhost:3000/api/auth/google/callback"
  },
  function(accessToken, refreshToken, profile, cb) {
    // Aquí guardas o buscas el usuario en tu DB
    const user = {
      id: profile.id,
      email: profile.emails[0].value,
      name: profile.displayName,
      picture: profile.photos[0].value
    };
    return cb(null, user);
  }
));

// Ruta para iniciar OAuth
app.get('/api/auth/google',
  passport.authenticate('google', {
    scope: ['profile', 'email'],
    session: false
  })
);

// Callback de Google
app.get('/api/auth/google/callback',
  passport.authenticate('google', {
    failureRedirect: 'http://localhost:5173/login',
    session: false
  }),
  function(req, res) {
    // Crear token JWT
    const token = jwt.sign(
      { userId: req.user.id, email: req.user.email },
      process.env.JWT_SECRET,
      { expiresIn: '4h' }
    );

    // Crear la cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 4 * 60 * 60 * 1000 // 4 horas
    });

    // Redirigir al frontend
    res.redirect('http://localhost:5173/');
  }
);

// Verificar autenticación
app.get('/api/auth/me', authenticateToken, (req, res) => {
  res.json({
    success: true,
    authenticated: true,
    user: req.user
  });
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ success: true });
});

// Middleware para verificar token
function authenticateToken(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ authenticated: false });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(401).json({ authenticated: false });
    }
    req.user = user;
    next();
  });
}
```

### 3. Variables de entorno del Backend

```env
# Backend .env
GOOGLE_CLIENT_ID=tu-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=tu-client-secret
JWT_SECRET=tu-super-secreto-aleatorio
NODE_ENV=development
```

### 4. Obtener credenciales de Google

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto
3. Habilita "Google+ API"
4. Ve a "Credenciales" → "Crear credenciales" → "ID de cliente de OAuth 2.0"
5. Tipo de aplicación: "Aplicación web"
6. URIs de redireccionamiento autorizados:
   - `http://localhost:3000/api/auth/google/callback`
   - En producción: `https://tu-dominio.com/api/auth/google/callback`
7. Copia el Client ID y Client Secret

### 5. Configuración del Frontend

```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Editar .env
VITE_API_URL=http://localhost:3000/api
```

### 6. Cómo funciona la cookie

#### El navegador hace TODO automáticamente:

1. **Login**: Backend crea la cookie → Navegador la guarda
2. **Requests**: Navegador envía la cookie automáticamente (gracias a `withCredentials: true`)
3. **Logout**: Backend borra la cookie → Navegador la elimina

#### NO necesitas:

- ❌ Leer la cookie con `document.cookie`
- ❌ Guardar el token en localStorage
- ❌ Enviar el token manualmente en headers

#### SÍ necesitas:

- ✅ Usar `withCredentials: true` en axios
- ✅ Usar `credentials: true` en CORS del backend
- ✅ Verificar autenticación con `/api/auth/me`

### 7. Estructura de archivos creados

```
src/
├── services/
│   └── api.ts                    # Servicio con axios configurado
├── context/
│   └── AuthContext.tsx           # Manejo del estado de autenticación
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.tsx    # Protege rutas privadas
│   └── Layout.tsx                # Layout con navegación
├── pages/
│   ├── Login.tsx                 # Página de login con Google
│   ├── Dashboard.tsx             # Dashboard principal
│   ├── Clients.tsx               # Gestión de clientes
│   └── Cases.tsx                 # Gestión de casos
└── App.tsx                       # Configuración de rutas
```

### 8. Uso en componentes

```typescript
// Usar el hook useAuth en cualquier componente
import { useAuth } from '../context/AuthContext';

function MiComponente() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <div>
      <p>Hola, {user?.name}</p>
      <button onClick={logout}>Cerrar sesión</button>
    </div>
  );
}
```

### 9. Hacer peticiones protegidas

```typescript
import { api } from '../services/api';

// GET
const clientes = await api.get('/clientes');

// POST
const nuevoCliente = await api.post('/clientes', { nombre: 'Juan' });

// PUT
const actualizado = await api.put('/clientes/123', { nombre: 'Juan Pérez' });

// DELETE
await api.delete('/clientes/123');
```

### 10. Testing local

1. Inicia tu backend: `npm run dev` (puerto 3000)
2. Inicia tu frontend: `npm run dev` (puerto 5173)
3. Abre `http://localhost:5173/login`
4. Click en "Continuar con Google"
5. Autentica con tu cuenta de Google
6. Serás redirigido al Dashboard

### 11. Seguridad

- ✅ Las cookies `httpOnly` NO son accesibles desde JavaScript (protección contra XSS)
- ✅ `sameSite: 'lax'` protege contra CSRF
- ✅ `secure: true` en producción requiere HTTPS
- ✅ El token expira en 4 horas
- ✅ CORS configurado solo para tu dominio

### 12. Producción

En producción, cambia:

```javascript
// Backend
cors({
  origin: 'https://tu-dominio.com',
  credentials: true
})

res.cookie('token', token, {
  httpOnly: true,
  secure: true,        // ← HTTPS requerido
  sameSite: 'strict',  // ← Más restrictivo
  maxAge: 4 * 60 * 60 * 1000
});
```

```env
# Frontend .env.production
VITE_API_URL=https://api.tu-dominio.com/api
```
