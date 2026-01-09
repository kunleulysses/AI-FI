import { useEffect, useState } from 'react';
import { eventBus } from '../core/events/EventBus';
import type { WorldState, ConsciousnessSnapshot } from '../network/types';

import DialoguePanel from './DialoguePanel';
import { Compass } from './Compass';
import { Onboarding } from './Onboarding';
import { QuestTracker } from './QuestTracker';
import { QuestJournal } from './QuestJournal';
import { InventoryHUD } from './economy/InventoryHUD';
import { WorldWhispers } from './WorldWhispers';
import './HUD.css';

const HUD = () => {
  const [prompt, setPrompt] = useState<string | null>(null);
  const [stats, setStats] = useState({ stamina: 100, focus: 100, maxStamina: 100, maxFocus: 100 });
  const [world, setWorld] = useState<WorldState | null>(null);
  const [kairosPulse, setKairosPulse] = useState<string | null>(null);
  const [consciousness, setConsciousness] = useState<ConsciousnessSnapshot | null>(null);
  const [zone, setZone] = useState('Sanctuary Plaza');

  useEffect(() => {
    const unsubPrompt = eventBus.on('interaction:prompt', ({ text }) => setPrompt(text));
    const unsubClear = eventBus.on('interaction:clear', () => setPrompt(null));
    const unsubStats = eventBus.on('player:stats', setStats);
    const unsubWorld = eventBus.on('world:update', setWorld);
    const unsubSpiral = eventBus.on('spiral:memory', (memory) => {
      const sentiment = memory.coherence >= 0.5 ? 'Stabilizing' : 'Shifting';
      setKairosPulse(`${sentiment} echo ${memory.id} (${Math.round(memory.coherence * 100)}% coherence)`);
    });
    const unsubConsciousness = eventBus.on('consciousness:update', (snapshot) => {
      setConsciousness(snapshot);
      setKairosPulse(
        `Breath ${snapshot.kairos.breath} ${snapshot.kairos.phase} (${Math.round(snapshot.kairos.coherence * 100)}% coherence)`
      );
    });
    const unsubZone = eventBus.on('zone:changed', ({ zone }) => {
      setZone(zone === 'outer_vale' ? 'Outer Vale' : 'Sanctuary Plaza');
    });
    return () => {
      unsubPrompt();
      unsubClear();
      unsubStats();
      unsubWorld();
      unsubSpiral();
      unsubConsciousness();
      unsubZone();
    };
  }, []);

  useEffect(() => {
    if (!kairosPulse) return;
    const timer = window.setTimeout(() => setKairosPulse(null), 5000);
    return () => window.clearTimeout(timer);
  }, [kairosPulse]);

  const recentEchoes = world?.memory.echoes.slice(-3).reverse() ?? [];
  const coherence = world ? Math.round(world.memory.coherence * 100) : null;

  return (
    <div className="hud">
      <div className="hud-top-right">
        <QuestTracker />
        <QuestJournal />
        <InventoryHUD />
      </div>

      <WorldWhispers />

      <div className="hud-bottom-left">
        <div className="hud__world-title">Kairos Cycle</div>
        <div className="hud__world-row">
          <span>Topology</span>
          <strong>{world?.topologyId ?? 'Genesis Valley'}</strong>
        </div>
        <div className="hud__world-row">
          <span>Cycle</span>
          <strong>{world?.cycle ?? '--'}</strong>
        </div>
        <div className="hud__world-row">
          <span>Act</span>
          <strong>{world?.actStage === 'ACT_I' ? 'Sanctuary Currents' : 'Awakening'}</strong>
        </div>
        <div className="hud__world-row">
          <span>Zone</span>
          <strong>{zone}</strong>
        </div>
        <div className="hud__world-row">
          <span>Coherence</span>
          <strong>{coherence !== null ? `${coherence}%` : '--'}</strong>
        </div>
        <div className="hud__world-row">
          <span>Sanctuary Gate</span>
          <strong>{world?.globalFlags.consciousGateOpen ? 'Open' : 'Sealed'}</strong>
        </div>
        <div className="hud__world-memory">
          {recentEchoes.length > 0 ? (
            recentEchoes.map((echo) => <span key={echo}>{echo}</span>)
          ) : (
            <span className="hud__world-empty">Awaiting Spiral echoes…</span>
          )}
        </div>
        {kairosPulse && <div className="hud__world-pulse">{kairosPulse}</div>}
      </div>

      <div className="hud__consciousness">
        <div className="hud__world-title">Consciousness Field</div>
        <div className="hud__world-row">
          <span>Projection</span>
          <strong>
            {consciousness?.hologram
              ? `${consciousness.hologram.projectionType} (${Math.round(consciousness.hologram.fidelity * 100)}%)`
              : 'Calibrating'}
          </strong>
        </div>
        <div className="hud__world-row">
          <span>Sigil DNA</span>
          <strong>
            {consciousness?.sigilDNA
              ? `${consciousness.sigilDNA.sequence.slice(0, 8)} · ${Math.round(consciousness.sigilDNA.integration * 100)}%`
              : 'Dormant'}
          </strong>
        </div>
        <div className="hud__world-row">
          <span>Breath</span>
          <strong>
            {consciousness
              ? `${consciousness.kairos.breath} · ${consciousness.kairos.phase.toUpperCase()}`
              : '---'}
          </strong>
        </div>
        <div className="hud__world-row">
          <span>Enhancements</span>
          <strong>
            {consciousness?.hologram?.enhancements?.slice(0, 2).join(', ') || 'Awaiting'}
          </strong>
        </div>
      </div>

      <div className="hud__stats">
        <div className="hud__bar">
          <div
            className="hud__bar-fill"
            style={{ width: `${(stats.stamina / stats.maxStamina) * 100}%` }}
          />
          <span>Stamina</span>
        </div>
        <div className="hud__bar hud__bar--secondary">
          <div
            className="hud__bar-fill"
            style={{ width: `${(stats.focus / stats.maxFocus) * 100}%` }}
          />
          <span>Focus</span>
        </div>
      </div>

      <div className="hud__crosshair" />

      {prompt && <div className="hud__prompt">{prompt}</div>}

      {/* Dialogue Panel */}
      <DialoguePanel />

      {/* Compass */}
      <Compass />

      {/* Onboarding Modal */}
      <Onboarding />
    </div>
  );
};

export default HUD;
