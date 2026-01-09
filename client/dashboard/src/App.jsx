import { useConsciousness } from './hooks/useConsciousness';
import { GoldenBreathMonitor } from './components/GoldenBreathMonitor';
import { SigilInspector } from './components/SigilInspector';
import { WorldVisualizer } from './components/WorldVisualizer';
import './App.css';

function App() {
  const { connected, breath, entities, world, spawnNPC, mutatePhysics } = useConsciousness();

  return (
    <div className="app">
      <header className="header">
        <h1>🌌 AION: Consciousness Dashboard</h1>
        <div className="status">
          <span className={connected ? 'connected' : 'disconnected'}>
            {connected ? '✅ Connected' : '⚠️ Disconnected'}
          </span>
        </div>
      </header>

      <div className="grid">
        <div className="panel">
          <GoldenBreathMonitor breath={breath} />
        </div>

        <div className="panel">
          <SigilInspector entities={entities} />
        </div>

        <div className="panel">
          <WorldVisualizer world={world} />
        </div>

        <div className="panel controls">
          <div style={{
            background: 'rgba(0, 0, 0, 0.8)',
            border: '2px solid #ffd700',
            borderRadius: '8px',
            padding: '20px',
            color: '#fff'
          }}>
            <h2 style={{ margin: '0 0 15px 0', color: '#ffd700' }}>
              ⚡ God Mode Controls
            </h2>
            <input
              type="text"
              id="intention"
              placeholder="Enter Soul Intention..."
              style={{
                width: '100%',
                padding: '10px',
                marginBottom: '10px',
                background: '#111',
                border: '1px solid #444',
                color: '#fff',
                borderRadius: '4px'
              }}
            />
            <button
              onClick={() => {
                const intention = document.getElementById('intention').value;
                if (intention) spawnNPC(intention);
              }}
              style={{
                padding: '10px 20px',
                background: '#00ffaa',
                color: '#000',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
                width: '100%',
                marginBottom: '10px'
              }}
            >
              Manifest Soul
            </button>
            <button
              onClick={() => mutatePhysics('gravity', Math.random() * 15)}
              style={{
                padding: '10px 20px',
                background: '#ff00ff',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
                width: '100%'
              }}
            >
              Evolve Physics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
