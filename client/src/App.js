import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [estudiante, setEstudiante] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [serverStatus, setServerStatus] = useState('conectando...');

  useEffect(() => {
    const fetchEstudiante = async () => {
      try {
        const response = await axios.get('/api/estudiante');
        setEstudiante(response.data.data);
        setServerStatus('conectado');
        setLoading(false);
      } catch (err) {
        console.error('Error al obtener datos del estudiante:', err);
        setError('Error al conectar con el servidor');
        setServerStatus('desconectado');
        setLoading(false);
      }
    };

    fetchEstudiante();
    // Refrescar datos cada 30 segundos
    const interval = setInterval(fetchEstudiante, 30000);
    return () => clearInterval(interval);
  }, []);

  const refreshData = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/estudiante');
      setEstudiante(response.data.data);
      setServerStatus('conectado');
      setError(null);
    } catch (err) {
      setError('Error al actualizar datos');
      setServerStatus('desconectado');
    }
    setLoading(false);
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="container">
          <h1>📚 Aplicación del Estudiante</h1>
          <p className="subtitle">Ingeniería de Software - CI/CD</p>
          
          <div className={`status-badge ${serverStatus === 'conectado' ? 'connected' : 'disconnected'}`}>
            <span className="status-dot"></span>
            {serverStatus}
          </div>

          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Cargando información...</p>
            </div>
          ) : error ? (
            <div className="error">
              <p>❌ {error}</p>
              <button onClick={refreshData} className="btn btn-retry">
                Reintentar
              </button>
            </div>
          ) : estudiante ? (
            <div className="student-card">
              <div className="card-header">
                <h2>👤 {estudiante.nombre}</h2>
              </div>
              
              <div className="card-content">
                <div className="info-row">
                  <span className="label">ID:</span>
                  <span className="value">{estudiante.id}</span>
                </div>
                <div className="info-row">
                  <span className="label">Carrera:</span>
                  <span className="value">{estudiante.carrera}</span>
                </div>
                <div className="info-row">
                  <span className="label">Universidad:</span>
                  <span className="value">{estudiante.universidad}</span>
                </div>
                <div className="info-row">
                  <span className="label">Email:</span>
                  <span className="value">{estudiante.email}</span>
                </div>
              </div>

              <div className="card-footer">
                <button onClick={refreshData} className="btn btn-primary">
                  🔄 Actualizar datos
                </button>
              </div>
            </div>
          ) : null}

          <div className="footer">
            <p>Actualizado: {new Date().toLocaleString('es-ES')}</p>
            <p className="version">v1.0.0 - React + Node.js</p>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
