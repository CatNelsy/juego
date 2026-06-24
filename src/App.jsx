import React, { useState } from 'react';
import StartScreen from './components/StartScreen.jsx';
import GameCanvas from './components/GameCanvas.jsx';
import HUD from './components/HUD.jsx';
import GameOverScreen from './components/GameOverScreen.jsx';

export default function App() {
  const [screen, setScreen] = useState('start');
  const [scores, setScores] = useState({ s1: 0, s2: 0 });
  const [lastState, setLastState] = useState(null);
  // `gameKey` se usa para forzar remount del `GameCanvas` y reiniciar el motor sin recargar la página.
  const [gameKey, setGameKey] = useState(0);

  const handleStart = () => { setScreen('game'); };
  const handleScoreUpdate = (state) => { if (!state) return; setScores({ s1: state.snake1.score, s2: state.snake2.score }); setLastState(state); };
  const handleGameOver = (state) => { setLastState(state); setScreen('gameover'); };
  const handleRestart = () => { setScreen('game'); setGameKey(k => k + 1); };

  return (
    <div style={{ minHeight: '100vh', background: '#05050A', padding: 20 }}>
      {screen === 'start' && <StartScreen onStart={handleStart} />}
      {screen === 'game' && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <HUD s1={scores.s1} s2={scores.s2} />
          <GameCanvas key={gameKey} onGameOver={handleGameOver} onScoreUpdate={handleScoreUpdate} />
        </div>
      )}
      {screen === 'gameover' && (
        <GameOverScreen
          result={determineResult(lastState)}
          onRestart={handleRestart}
          onBack={() => setScreen('start')}
        />
      )}
    </div>
  );
}

function determineResult(state) {
  if (!state) return 'EMPATE';
  const a1 = state.snake1.alive; const a2 = state.snake2.alive;
  if (a1 && !a2) return 'GANADOR: JUGADOR 1';
  if (!a1 && a2) return 'GANADOR: JUGADOR 2';
  if (!a1 && !a2) return 'EMPATE';
  if (state.snake1.score > state.snake2.score) return 'GANADOR: JUGADOR 1';
  if (state.snake2.score > state.snake1.score) return 'GANADOR: JUGADOR 2';
  return 'EMPATE';
}
// eof
