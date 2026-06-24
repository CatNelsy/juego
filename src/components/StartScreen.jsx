import React from 'react';

export default function StartScreen({ onStart }) {
  return (
    <div style={{ color: '#fff', textAlign: 'center' }}>
      <h1 style={{ fontFamily: 'monospace', fontSize: 48 }}>SNAKE.IO Hecho por dennis</h1>
      <p>Multijugador local — 2 jugadores en la misma pantalla</p>
      <p>Controles:</p>
      <p style={{ fontFamily: 'monospace' }}>Jugador 1: W A S D &nbsp; | &nbsp; Jugador 2: Flechas</p>
      <button onClick={onStart} style={{ padding: '10px 20px', fontFamily: 'monospace', fontSize: 18 }}>INICIAR PARTIDA</button>
    </div>
  );
}
