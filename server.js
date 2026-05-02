const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Datos del estudiante - esto puede ser modificado
const estudiante = {
  nombre: "Gusta Cortez",
  carrera: "Ingeniería de Software",
  universidad: "Universidad de Software"
};

// Middleware
app.use(express.static('public'));
app.use(express.json());

// Rutas
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Aplicación del Estudiante</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .container {
          background: white;
          padding: 40px;
          border-radius: 10px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
          text-align: center;
          max-width: 500px;
          width: 90%;
        }
        h1 {
          color: #333;
          margin-bottom: 20px;
          font-size: 28px;
        }
        .info-box {
          background: #f5f5f5;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
          border-left: 4px solid #667eea;
        }
        .info-box p {
          margin: 10px 0;
          font-size: 16px;
          color: #555;
        }
        .label {
          font-weight: bold;
          color: #667eea;
        }
        .timestamp {
          margin-top: 20px;
          font-size: 12px;
          color: #999;
          border-top: 1px solid #eee;
          padding-top: 20px;
        }
        .api-link {
          margin-top: 20px;
        }
        a {
          color: #667eea;
          text-decoration: none;
          border-bottom: 2px solid #667eea;
        }
        a:hover {
          color: #764ba2;
          border-bottom-color: #764ba2;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>👤 Información del Estudiante</h1>
        <div class="info-box">
          <p><span class="label">Nombre:</span> ${estudiante.nombre}</p>
          <p><span class="label">Carrera:</span> ${estudiante.carrera}</p>
          <p><span class="label">Universidad:</span> ${estudiante.universidad}</p>
        </div>
        <div class="api-link">
          <p>Ver datos en JSON: <a href="/api/estudiante">API Endpoint</a></p>
        </div>
        <div class="timestamp">
          <p>Última actualización: ${new Date().toLocaleString('es-ES')}</p>
          <p>Versión: 1.0.0</p>
        </div>
      </div>
    </body>
    </html>
  `);
});

// API endpoint para obtener datos del estudiante en JSON
app.get('/api/estudiante', (req, res) => {
  res.json({
    success: true,
    data: estudiante,
    timestamp: new Date().toISOString()
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`✅ Servidor ejecutándose en http://localhost:${port}`);
  console.log(`📚 Estudiante: ${estudiante.nombre}`);
  console.log(`🔗 Acceso a API: http://localhost:${port}/api/estudiante`);
});
