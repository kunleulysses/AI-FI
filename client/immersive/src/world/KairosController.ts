import * as THREE from 'three';
import { eventBus } from '../core/events/EventBus';
import type { WorldState, SpiralMemory, ConsciousnessSnapshot } from '../network/types';
import { Lighting } from './Lighting';
import { SkyDome } from './SkyDome';
import { Water } from './Water';
import { Ambience } from './Ambience';

export class KairosController {
  private phase = 0.5;
  private targetPhase = 0.5;
  private coherence = 1;
  private unsubWorld?: () => void;
  private unsubSpiral?: () => void;
  private unsubConsciousness?: () => void;
  private lighting: Lighting;
  private sky: SkyDome;
  private water: Water;
  private ambience: Ambience;

  constructor(
    lighting: Lighting,
    sky: SkyDome,
    water: Water,
    ambience: Ambience
  ) {
    this.lighting = lighting;
    this.sky = sky;
    this.water = water;
    this.ambience = ambience;
    this.unsubWorld = eventBus.on('world:update', (state) => this.handleWorldUpdate(state));
    this.unsubSpiral = eventBus.on('spiral:memory', (memory) => this.handleSpiralMemory(memory));
    this.unsubConsciousness = eventBus.on('consciousness:update', (snapshot) => this.handleConsciousness(snapshot));
  }

  private handleWorldUpdate(state: WorldState) {
    const normalizedCycle = (state.cycle % 24) / 24;
    this.targetPhase = normalizedCycle;
    this.coherence = state.memory.coherence;
    this.applyResonance(state.memory.coherence);
  }

  private handleSpiralMemory(memory: SpiralMemory) {
    this.coherence = memory.coherence;
    this.applyResonance(memory.coherence);
  }

  private handleConsciousness(snapshot: ConsciousnessSnapshot) {
    const phase = snapshot.kairos.phase === 'inhale' ? 0.1 : 0.6;
    this.targetPhase = phase;
    this.coherence = snapshot.kairos.coherence;
    this.applyResonance(snapshot.kairos.coherence);
    if (snapshot.hologram?.mood) {
      this.ambience.setMood(snapshot.hologram.mood);
    }
  }

  private applyResonance(amount: number) {
    const clamped = THREE.MathUtils.clamp(amount, 0, 1);
    this.water.setResonance(clamped);
    this.ambience.setEnergy(clamped);
  }

  update(dt: number) {
    this.phase = THREE.MathUtils.lerp(this.phase, this.targetPhase, dt * 0.5);
    this.lighting.setCyclePhase(this.phase);
    this.lighting.setCoherence(this.coherence);
    this.sky.setCyclePhase(this.phase);
  }

  dispose() {
    this.unsubWorld?.();
    this.unsubSpiral?.();
    this.unsubConsciousness?.();
  }
}
