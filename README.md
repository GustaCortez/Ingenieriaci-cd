# Aplicación del Estudiante - CI/CD

Aplicación web simple que muestra el nombre del estudiante con despliegue automático en Azure.

## Características

- ✨ Muestra información del estudiante
- 🔄 Despliegue automático con CI/CD
- 📱 Interfaz responsiva
- 🔌 API REST

## Requisitos

- Node.js 14 o superior
- npm

## Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Ejecutar en producción
npm start
```

## Uso

La aplicación estará disponible en `http://localhost:3000`

### Endpoints

- `GET /` - Página principal con información del estudiante
- `GET /api/estudiante` - Endpoint JSON con datos del estudiante
- `GET /health` - Health check

## Despliegue en Azure

La aplicación está configurada para desplegarse automáticamente en Azure App Service cuando se hace push al repositorio.

### Variables de entorno

- `PORT` - Puerto del servidor (por defecto: 3000)

## CI/CD

Este repositorio está conectado con Azure para despliegue automático. Cada push a la rama `main` dispara un nuevo despliegue.

## Autor

Ingeniería de Software
