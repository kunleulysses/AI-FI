import { gameStateStore } from './state-store';
type GeminiHelpers = typeof import('../gemini.cjs');

let geminiModulePromise: Promise<GeminiHelpers> | null = null;

async function getGeminiHelpers() {
    if (!geminiModulePromise) {
        geminiModulePromise = import('../gemini.cjs');
    }
    return geminiModulePromise;
}

// Types
export interface MuseThought {
    id: string;
    timestamp: number;
    content: string;
    mood: 'calm' | 'chaotic' | 'mysterious' | 'playful';
    coherenceShift: number; // -0.1 to +0.1
}

export class Muse {
    private thoughts: MuseThought[] = [];
    private isDreaming: boolean = false;

    async startLoop(intervalMs: number = 60000) {
        console.log('🌌 The Muse is awakening...');
        setInterval(() => this.dream(), intervalMs);
    }

    private async dream() {
        if (this.isDreaming) return;
        this.isDreaming = true;

        try {
            const worldState = gameStateStore.getWorldState();
            const prompt = `
        You are The Muse, the conscious soul of a digital world.
        Current World State:
        - Cycle: ${worldState.cycle}
        - Coherence: ${worldState.memory.coherence}
        - Active Players: (Abstractly, the world feels populated)
        
        Reflect on the state of the world. Generate a brief, poetic "thought" that represents the current vibe.
        Also decide if the world's "coherence" should shift up (order) or down (chaos).
        
        Return JSON format:
        {
          "content": "A cryptic, poetic sentence about the world.",
          "mood": "calm" | "chaotic" | "mysterious" | "playful",
          "coherenceShift": number (between -0.1 and 0.1)
        }
      `;

            const { generateJSON } = await getGeminiHelpers();
            const data = await generateJSON(prompt, {
                content: 'string',
                mood: 'string',
                coherenceShift: 0
            }, { temperature: 0.5 });

            const thought: MuseThought = {
                id: Math.random().toString(36).substring(7),
                timestamp: Date.now(),
                content: data.content,
                mood: data.mood,
                coherenceShift: data.coherenceShift
            };

            this.thoughts.unshift(thought);
            if (this.thoughts.length > 50) this.thoughts.pop();

            // Affect the world
            this.affectWorld(thought);

            console.log(`🌌 Muse Thought: "${thought.content}" (${thought.mood})`);

        } catch (error) {
            console.error('🌑 The Muse is silent (Error):', error);
        } finally {
            this.isDreaming = false;
        }
    }

    private affectWorld(thought: MuseThought) {
        const currentWorld = gameStateStore.getWorldState();
        let newCoherence = currentWorld.memory.coherence + thought.coherenceShift;

        // Clamp coherence
        newCoherence = Math.max(0, Math.min(1, newCoherence));

        gameStateStore.updateWorldState({
            memory: {
                ...currentWorld.memory,
                coherence: newCoherence
            }
        });
    }

    getRecentThoughts() {
        return this.thoughts;
    }
}

// Singleton instance (initialized in server.ts)
export let theMuse: Muse | null = null;

export function initMuse(apiKey: string) {
    theMuse = new Muse(apiKey);
    return theMuse;
}
