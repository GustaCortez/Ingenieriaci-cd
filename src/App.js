import React from 'react';
import './App.css';

function App() {
  return (
    <div className="container">
      <div className="card">
        <div className="avatar">MC</div>
        <h1 className="nombre">Melvin Cortez</h1>
        <p className="carrera">Ingeniería de Software</p>
        <p className="curso">Programación en la Nube</p>
        <div className="divider" />
        <div className="badge">✅ Desplegado con CI/CD en Azure</div>
        <p className="version">v1.0.0</p>
      </div>
    </div>
  );
}

export default App;
