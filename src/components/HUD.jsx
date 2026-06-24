import React from 'react';

export default function HUD({ s1, s2 }) {
  return (
    <div style={{ width: '720px', display: 'flex', justifyContent: 'space-between', color: '#fff', marginBottom: 8 }}>
      <div style={{ color: '#00FF88', fontFamily: 'monospace' }}>Jugador 1: {s1}</div>
      <div style={{ fontFamily: 'monospace' }}>EN JUEGO</div>
      <div style={{ color: '#FF6B35', fontFamily: 'monospace' }}>Jugador 2: {s2}</div>
    </div>
  );
}
