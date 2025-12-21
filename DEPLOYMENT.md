# Guía de Deployment

## Configuración de Ambientes

Este proyecto está configurado para trabajar con dos ambientes:

### Desarrollo Local

- **API URL**: `http://localhost:3000/api`
- **Archivo de configuración**: `.env` o `.env.development`
- **Comando**: `npm run dev`

### Producción

- **API URL**: `https://api.app5pro.com/api`
- **Archivo de configuración**: `.env.production`
- **Comando**: `npm run build`

## Variables de Entorno

### Archivos de Variables de Entorno

- **`.env.example`**: Template de referencia (SÍ se versiona en git)
- **`.env`**: Variables de desarrollo local (NO se versiona)
- **`.env.development`**: Variables de desarrollo (NO se versiona)
- **`.env.production`**: Variables de producción (NO se versiona)

### Variables Disponibles

```env
# URL de la API backend
VITE_API_URL=https://api.app5pro.com/api

# Nombre de la aplicación
VITE_APP_NAME=App5Pro

# Habilitar analytics
VITE_ENABLE_ANALYTICS=true
```

## Scripts Disponibles

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev
```

### Build

```bash
# Build para producción (usa .env.production + terser)
npm run build:prod

# Build para desarrollo (usa .env.development)
npm run build:dev
```

### Preview

```bash
# Preview del build de producción
npm run preview:prod

# Preview del build de desarrollo
npm run preview
```

### Linting

```bash
# Ejecutar linter
npm run lint
```

## Proceso de Deployment

### 1. Build para Producción

```bash
npm run build:prod
```

Este comando:

- Compila TypeScript
- Genera el build optimizado en la carpeta `/dist`
- Usa las variables de `.env.production`
- Minifica con Terser (elimina console.log y debugger)
- Divide el código en chunks optimizados (vendor, editor)
- La API apuntará a `https://api.app5pro.com/api`

### 2. Verificar el Build Localmente

```bash
npm run preview:prod
```

Esto iniciará un servidor local para probar el build de producción antes de deployar.

### 3. Deployment a Servidor

#### Opción A: Deploy Manual

```bash
# 1. Generar build de producción
npm run build:prod

# 2. Subir el contenido de la carpeta /dist a tu servidor
# Ejemplo con SCP:
scp -r dist/* usuario@servidor:/ruta/del/proyecto/

# Ejemplo con rsync:
rsync -avz --delete dist/ usuario@servidor:/ruta/del/proyecto/
```

#### Opción B: Deploy con Vercel

```bash
# Instalar Vercel CLI (si no lo tienes)
npm i -g vercel

# Deploy a producción
vercel --prod
```

#### Opción C: Deploy con Netlify

```bash
# Instalar Netlify CLI (si no lo tienes)
npm i -g netlify-cli

# Deploy a producción
netlify deploy --prod --dir=dist
```

#### Opción D: Deploy con GitHub Pages

```bash
# Agregar al package.json:
# "homepage": "https://tu-usuario.github.io/tu-repo"

# Instalar gh-pages
npm install --save-dev gh-pages

# Agregar script de deploy
# "deploy": "npm run build:prod && gh-pages -d dist"

# Ejecutar deploy
npm run deploy
```

## Configuración del Servidor Web

### Nginx

```nginx
server {
    listen 80;
    server_name tu-dominio.com;

    root /ruta/del/proyecto/dist;
    index index.html;

    # Soporte para SPA (Single Page Application)
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache para assets estáticos
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### Apache (.htaccess)

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

## Troubleshooting

### El build usa la URL incorrecta

- Verifica que estés ejecutando `npm run build:prod` (usa `.env.production`)
- Verifica el contenido de `.env.production`
- Borra la carpeta `dist` y vuelve a hacer build

### CORS errors en producción

- Asegúrate de que el backend (`api.app5pro.com`) tenga configurado CORS para aceptar requests desde tu dominio de frontend
- Verifica que `withCredentials: true` esté configurado en el cliente axios

### Las cookies no se envían

- Verifica que el backend esté configurado con:
  - `credentials: true` en CORS
  - `sameSite: 'none'` y `secure: true` en las cookies (para HTTPS)
- El frontend debe tener `withCredentials: true` (ya configurado en `api.ts`)

### 404 en rutas de React Router

- Configura tu servidor web para redirigir todas las rutas a `index.html`
- Ver ejemplos de Nginx/Apache arriba

## Checklist Pre-Deployment

- [ ] Todas las pruebas pasan
- [ ] El build se genera sin errores: `npm run build:prod`
- [ ] El preview funciona correctamente: `npm run preview:prod`
- [ ] Las variables de entorno en `.env.production` son correctas
- [ ] El archivo `.env` y otros archivos sensibles están en `.gitignore`
- [ ] El backend está configurado para CORS desde el dominio de producción
- [ ] Las credenciales y cookies funcionan correctamente
- [ ] Los console.log se eliminan automáticamente en producción (gracias a terser)

## Notas Importantes

1. **Nunca commitees archivos `.env`** a git (ya están en `.gitignore`)
2. El archivo `.env.example` sí debe estar en git como referencia
3. En producción, la app apuntará a `https://api.app5pro.com/api`
4. En desarrollo, la app apuntará a `http://localhost:3000/api`
5. Vite usa el flag `--mode` para determinar qué archivo `.env` cargar
