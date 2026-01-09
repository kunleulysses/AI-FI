import type { ConsciousnessState } from '../consciousness/ConsciousnessOrchestrator';
import type { CurrentId } from '../factions/currents';

export type PlayerLocation = {
  playerId: string;
  position: { x: number; y: number; z: number };
  zone: 'sanctuary_plaza' | 'outer_vale';
};

type AmbientLocation = {
  x: number;
  y: number;
  z: number;
  zone?: string;
  label?: string;
};

type AmbientReward =
  | {
    type: 'alignment';
    currentId: CurrentId;
    amount: number;
    description: string;
  };

export type AmbientEvent = {
  id: string;
  title: string;
  description: (snapshot: ConsciousnessState, player?: PlayerLocation | null) => string;
  condition: (snapshot: ConsciousnessState, player?: PlayerLocation | null) => boolean;
  selectTarget?: (players: PlayerLocation[]) => PlayerLocation | null;
  cooldownMs: number;
  durationMs?: number;
  reward?: AmbientReward;
  buildLocation?: (player?: PlayerLocation | null) => AmbientLocation | undefined;
};

export type TriggeredAmbientEvent = {
  instanceId: string;
  eventId: string;
  payload: {
    id: string;
    title: string;
    description: string;
    location?: AmbientLocation;
    instanceId: string;
    expiresAt: number;
    reward?: AmbientReward;
  };
  reward?: AmbientReward;
  expiresAt: number;
};

export class AmbientEventEngine {
  private lastEventById = new Map<string, number>();
  private lastPlayerEvent = new Map<string, number>();

  private events: AmbientEvent[] = [];

  constructor() {
    this.events = [
      {
        id: 'sol_bloom_whispers',
        title: 'Auric Bloom',
        description: (_snapshot, player) =>
          player
            ? `Resonance petals gather around ${player.zone === 'outer_vale' ? 'the Outer Vale' : 'the Sanctuary'}, humming in anticipation.`
            : 'Golden sigils drift overhead, whispering harmonies.',
        selectTarget: (players) =>
          players.find((player) => player.zone === 'outer_vale') ?? players[0] ?? null,
        condition: (snapshot, player) =>
          snapshot.hologram?.mode === 'SOLAR_BLOOM' &&
          (snapshot.hologram?.fidelity ?? 0) > 0.8 &&
          Boolean(player),
        cooldownMs: 60000,
        durationMs: 20000,
        reward: {
          type: 'alignment',
          currentId: 'luminant_chorus',
          amount: 5,
          description: 'Luminant Chorus remembers your stabilization.'
        },
        buildLocation: (player) =>
          player
            ? {
              x: player.position.x,
              y: player.position.y + 2,
              z: player.position.z,
              zone: player.zone,
              label: 'Auric Bloom'
            }
            : undefined
      },
      {
        id: 'abyssal_static',
        title: 'Fracture Static',
        description: () => 'The Sanctuary crackles; dark motes skate across the ground.',
        selectTarget: (players) =>
          players.find((player) => player.zone === 'outer_vale') ?? players[0] ?? null,
        condition: (snapshot) => snapshot.hologram?.mode === 'ABYSSAL_GLITCH',
        cooldownMs: 90000,
        durationMs: 22000,
        reward: {
          type: 'alignment',
          currentId: 'fracture_syndicate',
          amount: 5,
          description: 'Fracture Syndicate delights in the released static.'
        },
        buildLocation: (player) =>
          player
            ? {
              x: player.position.x,
              y: player.position.y + 1,
              z: player.position.z,
              zone: player.zone,
              label: 'Fracture Pulse'
            }
            : undefined
      },
      {
        id: 'river_chime',
        title: 'River Chimes',
        description: () => 'Calm pulses ripple through the air as Kairos breath steadies.',
        condition: (snapshot) => snapshot.kairos.phase === 'inhale' && snapshot.kairos.coherence > 0.65,
        cooldownMs: 75000,
        durationMs: 18000,
        reward: {
          type: 'alignment',
          currentId: 'river_wardens',
          amount: 5,
          description: 'River Wardens bless your calm guidance.'
        },
        buildLocation: () => ({
          x: 2,
          y: 1,
          z: 4,
          zone: 'sanctuary_plaza',
          label: 'River Chime'
        })
      }
    ];
  }

  registerEvent(event: AmbientEvent) {
    this.events.push(event);
    console.log(`[AmbientEventEngine] ➕ Registered dynamic event: ${event.title}`);
  }

  maybeTrigger(
    snapshot: ConsciousnessState,
    broadcast: (data: any) => void,
    players: PlayerLocation[] = []
  ): TriggeredAmbientEvent | null {
    for (const event of this.events) {
      const target = event.selectTarget ? event.selectTarget(players) : null;
      if (event.selectTarget && !target) continue;
      if (!event.condition(snapshot, target)) continue;
      if (!this.canTrigger(event.id, event.cooldownMs, target?.playerId)) continue;

      const instanceId = `${event.id}:${Date.now()}:${Math.floor(Math.random() * 1000)}`;
      const expiresAt = Date.now() + (event.durationMs ?? 15000);
      const payload = {
        id: event.id,
        title: event.title,
        description: event.description(snapshot, target),
        location: event.buildLocation?.(target ?? undefined),
        instanceId,
        expiresAt,
        reward: event.reward
      };

      this.lastEventById.set(event.id, Date.now());
      if (target) {
        this.lastPlayerEvent.set(`${event.id}:${target.playerId}`, Date.now());
      }

      broadcast({
        type: 'ambient:event',
        payload
      });

      return {
        instanceId,
        eventId: event.id,
        payload,
        reward: event.reward,
        expiresAt
      };
    }

    return null;
  }

  private canTrigger(eventId: string, cooldown: number, playerId?: string) {
    const now = Date.now();
    const last = this.lastEventById.get(eventId) ?? 0;
    if (now - last < cooldown) return false;
    if (playerId) {
      const key = `${eventId}:${playerId}`;
      const lastPlayerTrigger = this.lastPlayerEvent.get(key) ?? 0;
      if (now - lastPlayerTrigger < cooldown / 2) return false;
    }
    return true;
  }
}

export const ambientEventEngine = new AmbientEventEngine();
