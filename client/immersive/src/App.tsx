import { useEffect, useRef } from 'react';
import { Game } from './core/Game';
import HUD from './ui/HUD';
import './App.css';

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Game | null>(null);

  useEffect(() => {
    if (containerRef.current && !gameRef.current) {
      gameRef.current = new Game(containerRef.current);
      gameRef.current.start();
    }

    return () => {
      if (gameRef.current) {
        gameRef.current.stop();
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <div className="game-container">
      <div ref={containerRef} id="game-canvas" />
      <div id="ui-layer">
        <HUD />
      </div>
    </div>
  );
}

export default App;
