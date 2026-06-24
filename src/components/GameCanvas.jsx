import React, { useEffect, useRef, useState } from 'react';
import { GameEngine } from '../game/GameEngine.js';

export default function GameCanvas({ onGameOver, onScoreUpdate }) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);
  const [state, setState] = useState(null);

  useEffect(() => {
    const eng = new GameEngine({});
    engineRef.current = eng;
    // Exponer para depuración en la consola del navegador
    try { window.__engine = eng; } catch (e) { /* noop */ }

    eng.setOnUpdate((s) => { setState(s); if (onScoreUpdate) onScoreUpdate(s); });
    eng.setOnGameOver(() => { if (onGameOver) onGameOver(engineRef.current.getState()); });

    eng.start();

    const keyMap = {
      KeyW: [1, 0, -1], KeyS: [1, 0, 1], KeyA: [1, -1, 0], KeyD: [1, 1, 0],
      ArrowUp: [2, 0, -1], ArrowDown: [2, 0, 1], ArrowLeft: [2, -1, 0], ArrowRight: [2, 1, 0]
    };

    const handler = (e) => {
      const m = keyMap[e.code]; if (!m) return;
      const player = m[0]; const x = m[1]; const y = m[2];
      if (player === 1) eng.queueInput(1, x, y); else eng.queueInput(2, x, y);
      e.preventDefault();
    };

    window.addEventListener('keydown', handler);
    return () => { window.removeEventListener('keydown', handler); eng.stop(); };
  }, []);

  useEffect(() => {
    const s = state; if (!s) return;
    const canvas = canvasRef.current; const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0A0A0F'; ctx.fillRect(0, 0, s.cols * s.cellSize, s.rows * s.cellSize);

    ctx.strokeStyle = '#1A1A2E'; ctx.lineWidth = 0.5;
    for (let c = 0; c <= s.cols; c++) { ctx.beginPath(); ctx.moveTo(c * s.cellSize, 0); ctx.lineTo(c * s.cellSize, s.rows * s.cellSize); ctx.stroke(); }
    for (let r = 0; r <= s.rows; r++) { ctx.beginPath(); ctx.moveTo(0, r * s.cellSize); ctx.lineTo(s.cols * s.cellSize, r * s.cellSize); ctx.stroke(); }

    // fruta
    ctx.fillStyle = '#FF2D55'; ctx.beginPath(); const fx = s.food.x * s.cellSize + s.cellSize / 2; const fy = s.food.y * s.cellSize + s.cellSize / 2; const rad = s.cellSize * 0.35; ctx.arc(fx, fy, rad, 0, Math.PI * 2); ctx.fill();

    const drawSnake = (snake) => {
      if (!snake) return; const segs = snake.segments;
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i]; const x = seg.x * s.cellSize; const y = seg.y * s.cellSize;
        if (i === 0) { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, s.cellSize, s.cellSize); ctx.fillStyle = snake.color; ctx.fillRect(x + 2, y + 2, s.cellSize - 4, s.cellSize - 4); }
        else { ctx.fillStyle = snake.color; ctx.fillRect(x, y, s.cellSize, s.cellSize); }
      }
    };

    drawSnake(s.snake1); drawSnake(s.snake2);
  }, [state]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <canvas ref={canvasRef} width={30 * 24} height={20 * 24} style={{ imageRendering: 'pixelated' }} />
    </div>
  );
}
