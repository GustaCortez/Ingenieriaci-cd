# Aplicación del Estudiante - CI/CD Full Stack

Aplicación web Full Stack (React + Node.js) que muestra información del estudiante con despliegue automático en Azure App Service.

## 🎯 Características

- ✨ Frontend: React 18
- 🖥️ Backend: Node.js + Express
- 🔄 Despliegue automático con GitHub Actions
- ☁️ Hosting: Azure App Service
- 📱 Interfaz responsiva y moderna
- 🔌 API REST
- 🎨 Diseño atractivo con gradientes

## 📋 Requisitos Previos

- Node.js 18 o superior
- npm
- Git
- Cuenta de GitHub
- Cuenta de Azure

## 🚀 Instalación Local

### 1. Clonar el repositorio

```bash
git clone https://github.com/GustaCortez/Ingenieriaci-cd.git
cd Ingenieriaci-cd
```

### 2. Instalar dependencias

```bash
# Backend
npm install

# Frontend
npm run client-install
```

### 3. Ejecutar en desarrollo

```bash
# Ejecutar backend (puerto 5000)
npm run dev

# En otra terminal, ejecutar frontend (puerto 3000)
npm run client
```

### 4. Construir para producción

```bash
npm run build
```

## 📁 Estructura del Proyecto

```
Ingenieriaci-cd/
├── server.js                 # Servidor Node.js/Express
├── package.json              # Dependencias del backend
├── .deployment              # Configuración de Azure
├── web.config               # Configuración de IIS
├── client/                  # Aplicación React
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .gitignore
├── .github/
│   └── workflows/
│       └── deploy.yml       # Workflow de GitHub Actions
├── .gitignore
└── README.md
```

## 🔗 API Endpoints

### Obtener información del estudiante
```
GET /api/estudiante
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "nombre": "Gusta Cortez",
    "carrera": "Ingeniería de Software",
    "universidad": "Universidad de Software",
    "id": "EST-001",
    "email": "gusta.cortez@universidad.com"
  },
  "timestamp": "2026-05-02T10:30:00.000Z"
}
```

### Health Check
```
GET /api/health
```

## 🌐 Despliegue en Azure

### 1. Crear App Service en Azure

```bash
az appservice plan create \
  --name partialsoftware-plan \
  --resource-group mi-grupo \
  --sku B1 \
  --is-linux

az webapp create \
  --resource-group mi-grupo \
  --plan partialsoftware-plan \
  --name partialsoftware \
  --runtime "NODE|18"
```

### 2. Configurar GitHub Actions

1. Ve a tu repositorio GitHub
2. Settings → Secrets and variables → Actions
3. Agregar nuevo secreto: `AZURE_WEBAPP_PUBLISH_PROFILE`
4. Descarga el publish profile de Azure y pégalo

### 3. Hacer push para desplegar

```bash
git add .
git commit -m "Agregar cambios"
git push origin main
```

## ✅ Verificación del Despliegue

La aplicación se despliega automáticamente cuando haces push a la rama `main`.

**URL Pública:** https://partialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net

### Revisar logs de despliegue

1. GitHub: Ir a Actions tab
2. Seleccionar el último workflow
3. Ver los detalles del despliegue

## 📝 Variables de Entorno

Backend (.env):
```
PORT=5000
NODE_ENV=production
```

## 🛠️ Herramientas y Tecnologías

- **Frontend:** React 18, Axios, CSS3
- **Backend:** Node.js, Express.js, CORS
- **DevOps:** GitHub Actions, Azure App Service
- **Lenguajes:** JavaScript, JSX

## 👤 Estudiante

**Nombre:** Gusta Cortez  
**Carrera:** Ingeniería de Software  
**Proyecto:** CI/CD Full Stack

## 📞 Soporte

Para soporte, abre un issue en el repositorio de GitHub.

## 📄 Licencia

ISC

---

**Última actualización:** Mayo 2, 2026
