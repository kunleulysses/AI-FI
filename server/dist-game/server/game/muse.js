import { GoogleGenerativeAI } from '@google/generative-ai';
import { gameStateStore } from './state-store';
export class Muse {
    constructor(apiKey) {
        this.thoughts = [];
        this.isDreaming = false;
        this.genAI = new GoogleGenerativeAI(apiKey);
        this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
    }
    async startLoop(intervalMs = 60000) {
        console.log('🌌 The Muse is awakening...');
        setInterval(() => this.dream(), intervalMs);
    }
    async dream() {
        if (this.isDreaming)
            return;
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
            const result = await this.model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
            });
            const responseText = result.response.text();
            const data = JSON.parse(responseText);
            const thought = {
                id: Math.random().toString(36).substring(7),
                timestamp: Date.now(),
                content: data.content,
                mood: data.mood,
                coherenceShift: data.coherenceShift
            };
            this.thoughts.unshift(thought);
            if (this.thoughts.length > 50)
                this.thoughts.pop();
            // Affect the world
            this.affectWorld(thought);
            console.log(`🌌 Muse Thought: "${thought.content}" (${thought.mood})`);
        }
        catch (error) {
            console.error('🌑 The Muse is silent (Error):', error);
        }
        finally {
            this.isDreaming = false;
        }
    }
    affectWorld(thought) {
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
export let theMuse = null;
export function initMuse(apiKey) {
    theMuse = new Muse(apiKey);
    return theMuse;
}
