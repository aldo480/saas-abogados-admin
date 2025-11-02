# Cómo funciona el AuthContext

Este documento explica en detalle cómo funciona el sistema de autenticación usando React Context.

## Índice
1. [¿Qué es un Context en React?](#qué-es-un-context-en-react)
2. [Estructura del AuthContext](#estructura-del-authcontext)
3. [Flujo completo de autenticación](#flujo-completo-de-autenticación)
4. [Cómo usar el AuthContext en tus componentes](#cómo-usar-el-authcontext-en-tus-componentes)
5. [Código explicado paso a paso](#código-explicado-paso-a-paso)

---

## ¿Qué es un Context en React?

Un **Context** en React es como una "caja mágica" que permite compartir datos entre componentes sin tener que pasar props manualmente en cada nivel.

### Sin Context (pasando props):
```tsx
// ❌ Tedioso: pasar el usuario por todos los componentes
<App user={user}>
  <Dashboard user={user}>
    <Profile user={user}>
      <Avatar user={user} />
    </Profile>
  </Dashboard>
</App>
```

### Con Context:
```tsx
// ✅ Fácil: cualquier componente puede acceder al usuario
<AuthProvider>
  <App>
    <Dashboard>
      <Profile>
        <Avatar /> {/* Puede acceder al user directamente */}
      </Profile>
    </Dashboard>
  </App>
</AuthProvider>
```

---

## Estructura del AuthContext

Nuestro AuthContext tiene 3 partes principales:

### 1. El Context (`AuthContext`)
Es el "contenedor" que guarda los datos.

```tsx
const AuthContext = createContext<AuthContextType | undefined>(undefined);
```

### 2. El Provider (`AuthProvider`)
Es el componente que:
- Gestiona el **estado** (user, loading)
- Proporciona las **funciones** (login, logout, checkAuth)
- **Envuelve** toda la aplicación

```tsx
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // ... funciones de autenticación

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
```

### 3. El Hook (`useAuth`)
Es la forma fácil de acceder al contexto desde cualquier componente.

```tsx
export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }

  return context;
}
```

---

## Flujo completo de autenticación

### 1️⃣ Al cargar la aplicación

```
Usuario abre la app
    ↓
main.tsx renderiza <AuthProvider>
    ↓
AuthProvider ejecuta useEffect(() => { checkAuth() }, [])
    ↓
checkAuth() llama a api.checkAuth()
    ↓
Axios envía GET /api/auth/me (con cookie automática)
    ↓
Backend verifica la cookie
    ↓
┌─────────────────────┬─────────────────────┐
│  Hay sesión válida  │   No hay sesión     │
├─────────────────────┼─────────────────────┤
│ setUser(userData)   │ setUser(null)       │
│ isAuthenticated=true│ isAuthenticated=false│
│ Muestra Dashboard   │ Redirige a /login   │
└─────────────────────┴─────────────────────┘
```

### 2️⃣ Proceso de Login

```
Usuario en /login
    ↓
Click en "Continuar con Google"
    ↓
Ejecuta: login()
    ↓
api.initiateGoogleLogin()
    ↓
window.location.href = "http://localhost:3000/api/auth/google"
    ↓
Backend redirige a Google OAuth
    ↓
Usuario autentica con Google
    ↓
Google redirige a: /api/auth/google/callback
    ↓
Backend crea cookie httpOnly con token
    ↓
Backend redirige a: http://localhost:5173/
    ↓
AuthProvider detecta que volvió
    ↓
useEffect ejecuta checkAuth() nuevamente
    ↓
api.checkAuth() encuentra la cookie
    ↓
setUser(userData)
    ↓
isAuthenticated = true
    ↓
ProtectedRoute permite acceso
    ↓
Usuario ve el Dashboard ✅
```

### 3️⃣ Proceso de Logout

```
Usuario hace click en "Cerrar sesión"
    ↓
Ejecuta: logout()
    ↓
api.logout() → POST /api/auth/logout
    ↓
Backend ejecuta res.clearCookie('token')
    ↓
Navegador elimina la cookie
    ↓
setUser(null)
    ↓
isAuthenticated = false
    ↓
ProtectedRoute detecta que no hay usuario
    ↓
Redirige a /login
```

---

## Cómo usar el AuthContext en tus componentes

### Ejemplo 1: Mostrar información del usuario

```tsx
import { useAuth } from '../context/AuthContext';

function MiComponente() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <p>No autenticado</p>;
  }

  return (
    <div>
      <h1>Hola, {user?.name}</h1>
      <p>Email: {user?.email}</p>
      {user?.picture && <img src={user.picture} alt="Avatar" />}
    </div>
  );
}
```

### Ejemplo 2: Botón de logout

```tsx
import { useAuth } from '../context/AuthContext';

function LogoutButton() {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      console.log('Sesión cerrada');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <button onClick={handleLogout}>
      Cerrar sesión
    </button>
  );
}
```

### Ejemplo 3: Mostrar loading mientras se verifica autenticación

```tsx
import { useAuth } from '../context/AuthContext';

function MiPagina() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Cargando...</div>;
  }

  return <div>Contenido de la página para {user?.name}</div>;
}
```

### Ejemplo 4: Redirección condicional

```tsx
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

function AdminPage() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (user?.role !== 'admin') {
    return <Navigate to="/unauthorized" />;
  }

  return <div>Panel de administración</div>;
}
```

---

## Código explicado paso a paso

### Archivo: `src/context/AuthContext.tsx`

#### 1. Definir los tipos

```tsx
interface AuthContextType {
  user: User | null;              // Usuario actual o null
  loading: boolean;                // Si está verificando autenticación
  isAuthenticated: boolean;        // Si hay usuario autenticado
  login: () => void;               // Función para iniciar login
  logout: () => Promise<void>;     // Función para cerrar sesión
  checkAuth: () => Promise<void>;  // Función para verificar sesión
}
```

#### 2. Crear el Context

```tsx
const AuthContext = createContext<AuthContextType | undefined>(undefined);
```

**¿Por qué `undefined`?**
Porque si alguien intenta usar `useAuth()` fuera de `<AuthProvider>`, queremos detectarlo y mostrar un error.

#### 3. El Provider

```tsx
export function AuthProvider({ children }: AuthProviderProps) {
  // Estado local
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
```

**`useState`**: Guarda datos que pueden cambiar (user, loading).

```tsx
  // Verificar autenticación
  const checkAuth = async () => {
    setLoading(true);  // Mostrar loading
    try {
      const response = await api.checkAuth();  // Llamada al backend

      if (response.success && response.user) {
        setUser(response.user);  // ✅ Hay sesión
      } else {
        setUser(null);           // ❌ No hay sesión
      }
    } catch (error) {
      console.error('Error:', error);
      setUser(null);
    } finally {
      setLoading(false);  // Ocultar loading
    }
  };
```

**`checkAuth`**: Pregunta al backend si hay sesión activa.

```tsx
  // Ejecutar al montar el componente
  useEffect(() => {
    checkAuth();
  }, []);
```

**`useEffect`**: Se ejecuta automáticamente cuando el componente se monta (carga la app).
El array vacío `[]` significa "ejecutar solo una vez al inicio".

```tsx
  // Iniciar login con Google
  const login = () => {
    api.initiateGoogleLogin();  // Redirige a Google OAuth
  };
```

**`login`**: Redirige al usuario a la página de autenticación de Google.

```tsx
  // Cerrar sesión
  const logout = async () => {
    try {
      await api.logout();  // Eliminar cookie en el backend
      setUser(null);       // Limpiar usuario en el frontend
    } catch (error) {
      console.error('Error:', error);
    }
  };
```

**`logout`**: Elimina la sesión del usuario.

```tsx
  const isAuthenticated = !!user;
```

**`!!user`**: Convierte `user` en booleano:
- Si `user` existe → `true`
- Si `user` es `null` → `false`

```tsx
  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    checkAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
```

**`Provider`**: Hace disponibles los datos y funciones a todos los componentes hijos.

#### 4. El Hook personalizado

```tsx
export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }

  return context;
}
```

**`useAuth`**: Hook personalizado que:
1. Obtiene el contexto con `useContext`
2. Verifica que esté dentro de un Provider
3. Devuelve los datos y funciones

---

## Uso en main.tsx

```tsx
// src/main.tsx
import { AuthProvider } from './context/AuthContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>  {/* ← Envuelve toda la app */}
      <App />
    </AuthProvider>
  </StrictMode>,
)
```

**Importante**: `<AuthProvider>` debe estar **arriba** en la jerarquía para que todos los componentes puedan acceder a él.

---

## Uso en ProtectedRoute

```tsx
// src/components/auth/ProtectedRoute.tsx
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Cargando...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
```

**Flujo**:
1. `useAuth()` obtiene `isAuthenticated` y `loading`
2. Si está cargando → Muestra "Cargando..."
3. Si no está autenticado → Redirige a `/login`
4. Si está autenticado → Muestra el contenido

---

## Diagrama de componentes

```
main.tsx
  └─ <AuthProvider>           ← Proporciona: user, loading, login, logout
       └─ <App>
            ├─ <Login>         ← Usa: login()
            └─ <ProtectedRoute> ← Usa: isAuthenticated, loading
                 └─ <Layout>   ← Usa: user, logout()
                      ├─ <Dashboard>   ← Usa: user
                      ├─ <Clients>     ← Puede usar: user
                      └─ <Cases>       ← Puede usar: user
```

---

## Preguntas frecuentes

### ¿Por qué usar Context y no useState en App.tsx?

**Sin Context**: Tendrías que pasar `user` como prop a TODOS los componentes.

```tsx
<App user={user}>
  <Layout user={user} logout={logout}>
    <Dashboard user={user} />
  </Layout>
</App>
```

**Con Context**: Cualquier componente puede acceder directamente.

```tsx
function Dashboard() {
  const { user } = useAuth();  // ← Fácil
  return <h1>Hola {user?.name}</h1>;
}
```

### ¿Cuándo se ejecuta checkAuth()?

1. **Al cargar la aplicación** (useEffect inicial)
2. **Después de Google redirigir** (cuando vuelve de OAuth)
3. **Puedes llamarlo manualmente** cuando necesites verificar

### ¿Por qué loading es importante?

Sin `loading`, durante 1-2 segundos mientras se verifica la sesión:
- ❌ El usuario vería la página de login aunque tenga sesión
- ❌ Parpadeo visual molesto

Con `loading`:
- ✅ Muestra "Cargando..." mientras verifica
- ✅ Experiencia de usuario más suave

### ¿Qué pasa si llamo useAuth() fuera de AuthProvider?

```tsx
function MiComponente() {
  const { user } = useAuth();  // ← ERROR
}

// Si MiComponente está fuera de <AuthProvider>:
// Error: "useAuth debe ser usado dentro de un AuthProvider"
```

---

## Resumen

1. **AuthContext** = Contenedor de datos compartidos
2. **AuthProvider** = Gestiona el estado y funciones de autenticación
3. **useAuth()** = Hook para acceder fácilmente al contexto
4. **Flujo**: App carga → checkAuth() → setUser() → Componentes actualizan
5. **Ventaja**: Cualquier componente puede acceder al usuario sin pasar props

---

## Ver también

- [AUTH_README.md](./AUTH_README.md) - Guía completa de autenticación
- [React Context Docs](https://react.dev/reference/react/createContext)
- [React Hooks Docs](https://react.dev/reference/react/hooks)
