# Guía de Despliegue - Ingeniería CI/CD

## 📋 Tabla de Contenidos

1. [Configuración Inicial](#configuración-inicial)
2. [Despliegue Local](#despliegue-local)
3. [Despliegue en Azure](#despliegue-en-azure)
4. [GitHub Actions CI/CD](#github-actions-cicd)
5. [Verificación](#verificación)
6. [Troubleshooting](#troubleshooting)

---

## Configuración Inicial

### Paso 1: Clonar el repositorio

```bash
git clone https://github.com/GustaCortez/Ingenieriaci-cd.git
cd Ingenieriaci-cd
```

### Paso 2: Instalar dependencias

```bash
# Backend
npm install

# Frontend
npm run client-install
```

---

## Despliegue Local

### Opción 1: Ejecutar separadamente

**Terminal 1 - Backend:**
```bash
npm run dev
# Servidor en: http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
npm run client
# React en: http://localhost:3000
```

### Opción 2: Ejecutar juntos

```bash
npm run dev-full
```

### Construir para producción

```bash
npm run build
```

Esto crea:
- `/client/build` - Aplicación React compilada
- Backend listo en Node.js

---

## Despliegue en Azure

### Paso 1: Crear Azure App Service

```bash
# Crear plan de App Service
az appservice plan create \
  --name partialsoftware-plan \
  --resource-group <tu-grupo-recursos> \
  --sku B1 \
  --is-linux

# Crear Web App
az webapp create \
  --resource-group <tu-grupo-recursos> \
  --plan partialsoftware-plan \
  --name partialsoftware \
  --runtime "NODE|18"
```

### Paso 2: Obtener Publish Profile

1. Ir a Azure Portal
2. Buscar "partialsoftware"
3. Descargar Publish Profile
4. Copiar el contenido XML

### Paso 3: Configurar GitHub

1. Ir a: `https://github.com/GustaCortez/Ingenieriaci-cd/settings/secrets/actions`
2. Crear nuevo secreto
3. Nombre: `AZURE_WEBAPP_PUBLISH_PROFILE`
4. Valor: Pegar el contenido del Publish Profile

### Paso 4: Push para desplegar

```bash
git add .
git commit -m "Actualización para despliegue en Azure"
git push origin main
```

El despliegue se ejecutará automáticamente.

---

## GitHub Actions CI/CD

### Workflow automático

El archivo `.github/workflows/deploy.yml` hace lo siguiente en cada push a `main`:

1. ✅ Descarga el código
2. ✅ Configura Node.js 18
3. ✅ Instala dependencias del backend
4. ✅ Instala dependencias del frontend
5. ✅ Construye la aplicación React
6. ✅ Ejecuta pruebas (si existen)
7. ✅ Crea logs de despliegue
8. ✅ Despliega en Azure
9. ✅ Verifica el despliegue

### Ver logs de despliegue

```
https://github.com/GustaCortez/Ingenieriaci-cd/actions
```

---

## Verificación

### 1. Verificar que la app está en línea

```bash
curl https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net/
```

### 2. Verificar API

```bash
curl https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net/api/health
```

Respuesta esperada:
```json
{
  "status": "OK",
  "message": "Servidor funcionando correctamente",
  "timestamp": "2026-05-02T10:30:00.000Z",
  "estudiante": "Gusta Cortez"
}
```

### 3. Verificar información del estudiante

```bash
curl https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net/api/estudiante
```

### 4. Acceder a la interfaz

Abrir navegador en:
```
https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net
```

---

## Troubleshooting

### Error: Publish Profile no configurado

**Solución:**
1. Verifica que el secreto `AZURE_WEBAPP_PUBLISH_PROFILE` existe
2. Verifica que tiene el contenido completo (incluir `<?xml...`)
3. Comprueba en GitHub Settings → Secrets → Actions

### Error: Build de React falla

**Solución:**
```bash
# Local
rm -rf client/node_modules client/package-lock.json
npm run client-install
npm run build
```

### Error: Puerto 5000 en uso

**Solución:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### App no actualiza en Azure después de push

**Solución:**
1. Verifica que el push fue a `main` (no a otra rama)
2. Ve a GitHub Actions y verifica que el workflow corrió
3. Revisa los logs del workflow para errores
4. Força recarga en Azure Portal (Restart)

### Error de CORS

**Verificar que:**
1. Backend tiene `cors` habilitado
2. Frontend está en la misma App Service (after build)
3. Proxy está configurado en `client/package.json`

---

## Estructura de directorios después de build

```
Ingenieriaci-cd/
├── node_modules/          # Dependencias del backend
├── client/
│   ├── build/             # React compilado
│   └── node_modules/      # Dependencias del frontend
├── server.js              # Backend ejecutándose
└── ...archivos de config
```

---

## Comandos útiles

```bash
# Limpiar e reinstalar
npm run clean && npm install && npm run client-install

# Actualizar dependencias
npm update

# Verificar puerto en uso
npm list
```

---

**Última actualización:** Mayo 2, 2026
