# 🚀 Parcial — CI/CD con Azure y GitHub Actions

## 👤 Información del Estudiante

| Campo | Detalle |
|-------|---------|
| **Nombre** | Melvin Cortez |
| **Curso** | Programación en la Nube |
| **Repositorio** | https://github.com/GustaCortez/Ingenieriaci-cd |

---

## 📋 Descripción del Proyecto

Aplicación web desarrollada con **React + Node.js** que muestra el nombre del estudiante y demuestra un flujo completo de **CI/CD** usando GitHub Actions y Azure App Service.

Cada `git push` a `main` dispara automáticamente el pipeline que compila y despliega la app en Azure.

---

## 🛠️ Tecnologías

| Tecnología | Rol |
|------------|-----|
| React 18 | UI |
| Express 4 | Servidor Node.js |
| Node.js 20 LTS | Runtime |
| GitHub Actions | Pipeline CI/CD |
| Azure App Service | Hospedaje en la nube |

---

## 🔄 Flujo CI/CD

```
git push → GitHub Actions → npm install → npm run build → Azure Deploy
```

---

## 📁 Estructura

```
parcial-cicd/
├── .github/workflows/deploy.yml
├── public/index.html
├── src/
│   ├── App.js
│   ├── App.css
│   └── index.js
├── server.js
├── package.json
└── README.md
```

---

## 🌐 URL en Azure

```
https://parcialsoftware-axb9f3hshefxg5da.eastus-01.azurewebsites.net
```

---

## 💻 Ejecutar localmente

```bash
npm install
npm run dev
```
