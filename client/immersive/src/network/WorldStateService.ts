import { eventBus } from '../core/events/EventBus';
import type { Vector3 } from 'three';
import type { QuestState } from '../gameplay/quests/types';
import type {
  QuestPayload,
  NetworkResponse,
  WorldState,
  RealtimeMessage,
  NpcDialogueResponse,
  PlayerQuestListResponse
} from './types';

export class WorldStateService {
  private static instance: WorldStateService;
  private baseUrl = import.meta.env.VITE_API_BASE ?? '/api/game';
  private initialized = false;
  private playerId: string | null = null;
  private socket: WebSocket | null = null;
  private socketConnected = false;
  private lastPositionBroadcast = 0;
  private readonly minBroadcastInterval = 100; // ms
  private worldStatePoll: number | null = null;

  private constructor() { }

  static getInstance(): WorldStateService {
    if (!WorldStateService.instance) {
      WorldStateService.instance = new WorldStateService();
    }
    return WorldStateService.instance;
  }

  async initialize(): Promise<void> {
    if (this.initialized) return;
    console.log('[WorldStateService] Initializing connection to Consciousness Backend...');
    try {
      await this.ensurePlayerIdentity();
      this.initialized = true;
      console.log('[WorldStateService] Core services ready.');
      await this.refreshWorldState();
      await this.syncPlayerQuests();
    } catch (error) {
      console.error('[WorldStateService] Failed to initialize:', error);
      this.initialized = false;
    }
  }

  connectSocket(url: string) {
    if (this.socket && this.socketConnected) return;
    if (!this.playerId) return;

    console.log(`[WorldStateService] Connecting realtime channel -> ${url}`);
    const socketUrl = url.includes('?') ? `${url}&playerId=${this.playerId}` : `${url}?playerId=${this.playerId}`;
    this.socket = new WebSocket(socketUrl);

    this.socket.onopen = () => {
      console.log('[WorldStateService] Realtime channel connected.');
      this.socketConnected = true;
    };

    this.socket.onclose = () => {
      console.warn('[WorldStateService] Realtime channel disconnected.');
      this.socketConnected = false;
      this.socket = null;
    };

    this.socket.onerror = (err) => {
      console.error('[WorldStateService] Realtime error:', err);
    };

    this.socket.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        this.handleSocketMessage(payload);
      } catch (error) {
        console.warn('[WorldStateService] Failed to parse realtime payload:', event.data);
      }
    };
  }

  sendPlayerPosition(position: Vector3) {
    if (!this.socketConnected || !this.socket) return;

    const now = performance.now();
    if (now - this.lastPositionBroadcast < this.minBroadcastInterval) return;

    this.socket.send(
      JSON.stringify({
        type: 'player:move',
        payload: { x: position.x, y: position.y, z: position.z }
      })
    );

    this.lastPositionBroadcast = now;
  }

  private handleSocketMessage(payload: unknown) {
    const message = payload as RealtimeMessage;
    // console.log('[WorldStateService] Realtime payload:', message);

    switch (message.type) {
      case 'world:update':
        eventBus.emit('world:update', message.payload);
        eventBus.emit('spiral:memory', message.payload.memory);
        if (message.payload.consciousness) {
          eventBus.emit('consciousness:update', message.payload.consciousness);
        }
        break;
      case 'quest:update':
        eventBus.emit('quest:update', message.payload.state);
        break;
      case 'quests:unlocked':
        eventBus.emit('quests:unlocked', message.payload);
        break;
      case 'quests:locked':
        eventBus.emit('quests:locked', message.payload);
        break;
      case 'player:joined':
        eventBus.emit('player:joined', message.payload);
        break;
      case 'player:moved':
        eventBus.emit('player:moved', message.payload);
        break;
      case 'player:left':
        eventBus.emit('player:left', message.payload);
        break;
      case 'player:identity':
        eventBus.emit('player:identity', message.payload);
        break;
      case 'sigil:dna':
        eventBus.emit('sigil:dna', message.payload);
        break;
      case 'spiral:memory':
        eventBus.emit('spiral:memory', message.payload);
        break;
      case 'consciousness:update':
        eventBus.emit('consciousness:update', message.payload);
        break;
      case 'ambient:event':
        eventBus.emit('ambient:event', message.payload);
        break;
      case 'ambient:event:resolved':
        eventBus.emit('ambient:event:resolved', message.payload);
        break;
      case 'world:scar_added':
        eventBus.emit('world:scar_added', message.payload);
        break;
      default:
        console.warn('[WorldStateService] Unknown message type:', (message as any).type);
    }
  }


  async saveQuestState(state: QuestState): Promise<NetworkResponse<void>> {
    if (!this.initialized) {
      console.warn('[WorldStateService] Offline: quest state will be queued later.');
    }

    const payload: QuestPayload = {
      questId: state.id,
      state,
      timestamp: Date.now()
    };

    try {
      const response = await fetch(`${this.baseUrl}/quest/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Player-Id': this.playerId ?? ''
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      console.log(`[WorldStateService] Quest '${state.id}' progress saved.`);
      void this.syncPlayerQuests();
      return { success: true };
    } catch (error) {
      console.error('[WorldStateService] Error saving quest state:', error);
      return { success: false, error: (error as Error).message };
    }
  }

  async getWorldState(): Promise<NetworkResponse<WorldState>> {
    try {
      const response = await fetch(`${this.baseUrl}/world/state`, {
        headers: {
          'X-Player-Id': this.playerId ?? ''
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = (await response.json()) as WorldState;
      return { success: true, data };
    } catch (error) {
      console.error('[WorldStateService] Error fetching world state:', error);
      return { success: false, error: (error as Error).message };
    }
  }

  async refreshWorldState() {
    const result = await this.getWorldState();
    if (result.success && result.data) {
      eventBus.emit('world:update', result.data);
      eventBus.emit('spiral:memory', result.data.memory);
      if (result.data.consciousness) {
        eventBus.emit('consciousness:update', result.data.consciousness);
      }
    }
  }

  async syncPlayerQuests() {
    if (!this.playerId) return;
    try {
      const response = await fetch(`${this.baseUrl}/player/quests`, {
        headers: {
          'X-Player-Id': this.playerId
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = (await response.json()) as PlayerQuestListResponse;
      eventBus.emit('player:quests', data);
    } catch (error) {
      console.error('[WorldStateService] Error syncing player quests:', error);
    }
  }

  async claimAmbientEvent(eventId: string) {
    if (!this.playerId) return;
    try {
      const response = await fetch(`${this.baseUrl}/ambient/claim`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Player-Id': this.playerId
        },
        body: JSON.stringify({ eventId })
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = (await response.json()) as {
        instanceId: string;
        title: string;
        reward?: { type: string; currentId?: string; amount?: number; description?: string };
      };
      eventBus.emit('ambient:reward', {
        instanceId: data.instanceId,
        title: data.title,
        reward: data.reward
      });
    } catch (error) {
      console.error('[WorldStateService] Error claiming ambient event:', error);
    }
  }

  startWorldStatePolling(interval = 15000) {
    if (typeof window === 'undefined') return;
    if (this.worldStatePoll !== null) return;
    this.worldStatePoll = window.setInterval(() => {
      void this.refreshWorldState();
    }, interval);
  }

  stopWorldStatePolling() {
    if (typeof window === 'undefined') return;
    if (this.worldStatePoll !== null) {
      window.clearInterval(this.worldStatePoll);
      this.worldStatePoll = null;
    }
  }

  async fetchNpcDialogue(npcId: string): Promise<NpcDialogueResponse | null> {
    try {
      const response = await fetch(`${this.baseUrl}/npc/${npcId}/dialogue`, {
        headers: {
          'X-Player-Id': this.playerId ?? ''
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = (await response.json()) as NpcDialogueResponse;
      return data;
    } catch (error) {
      console.error('[WorldStateService] Error fetching NPC dialogue:', error);
      return null;
    }
  }

  private async ensurePlayerIdentity() {
    if (this.playerId) return;
    if (typeof window !== 'undefined') {
      const existing = localStorage.getItem('aion:playerId');
      if (existing) {
        this.playerId = existing;
        return;
      }
    }
    const response = await fetch(`${this.baseUrl}/player/bootstrap`, {
      method: 'POST'
    });
    const data = (await response.json()) as { playerId: string };
    this.playerId = data.playerId;
    if (typeof window !== 'undefined') {
      localStorage.setItem('aion:playerId', this.playerId);
    }
  }
}

export const worldState = WorldStateService.getInstance();
