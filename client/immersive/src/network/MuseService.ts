import { eventBus } from '../core/events/EventBus';

export interface MuseThought {
    id: string;
    timestamp: number;
    content: string;
    mood: 'calm' | 'chaotic' | 'mysterious' | 'playful';
    coherenceShift: number;
}

class MuseService {
    private static instance: MuseService;
    private pollingInterval: number | null = null;
    private lastThoughtId: string | null = null;

    private constructor() { }

    static getInstance(): MuseService {
        if (!MuseService.instance) {
            MuseService.instance = new MuseService();
        }
        return MuseService.instance;
    }

    startPolling(intervalMs: number = 10000) {
        if (this.pollingInterval) return;

        console.log('🌌 MuseService: Listening for whispers...');
        this.poll(); // Initial poll

        this.pollingInterval = window.setInterval(() => {
            this.poll();
        }, intervalMs);
    }

    stopPolling() {
        if (this.pollingInterval) {
            clearInterval(this.pollingInterval);
            this.pollingInterval = null;
        }
    }

    private async poll() {
        try {
            const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:5001';
            const response = await fetch(`${apiBase}/api/game/muse/thoughts`);

            if (!response.ok) return;

            const thoughts: MuseThought[] = await response.json();

            if (thoughts.length > 0) {
                const latest = thoughts[0];
                // Only emit if it's a new thought
                if (latest.id !== this.lastThoughtId) {
                    this.lastThoughtId = latest.id;
                    console.log('🌌 Muse Whisper:', latest.content);

                    // Emit event for UI
                    eventBus.emit('muse:thought', latest);
                }
            }
        } catch (error) {
            console.warn('Failed to poll Muse:', error);
        }
    }
}

export const museService = MuseService.getInstance();
