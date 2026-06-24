import React from 'react';

export default function GameOverScreen({ result, onRestart, onBack }) {
  return (
    <div style={{ color: '#fff', textAlign: 'center' }}>
      <h2 style={{ fontFamily: 'monospace' }}>{result}</h2>
      <div style={{ marginTop: 20 }}>
        <button onClick={onRestart} style={{ marginRight: 10 }}>JUGAR DE NUEVO</button>
        <button onClick={onBack}>VOLVER AL INICIO</button>
      </div>
    </div>
  );
}
