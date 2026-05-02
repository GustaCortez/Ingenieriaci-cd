const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Datos del estudiante
const estudiante = {
  nombre: "Gusta Cortez",
  carrera: "Ingeniería de Software",
  universidad: "Universidad de Software",
  id: "EST-001",
  email: "gusta.cortez@universidad.com"
};

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'client/build')));

// Rutas API
app.get('/api/estudiante', (req, res) => {
  res.json({
    success: true,
    data: estudiante,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK',
    message: 'Servidor funcionando correctamente',
    timestamp: new Date().toISOString(),
    estudiante: estudiante.nombre
  });
});

// Servir la aplicación React
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build/index.html'));
});

// Fallback para React Router
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build/index.html'));
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`✅ Servidor ejecutándose en puerto ${port}`);
  console.log(`📚 Estudiante: ${estudiante.nombre}`);
  console.log(`🔗 API: http://localhost:${port}/api/estudiante`);
  console.log(`💻 Frontend: http://localhost:${port}`);
});
