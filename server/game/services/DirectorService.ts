
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ambientEventEngine, type AmbientEvent, type PlayerLocation } from '../events/AmbientEventEngine';
import { gameStateStore } from '../state-store';

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;
const model = genAI ? genAI.getGenerativeModel({ model: 'gemini-2.5-pro' }) : null;

export class DirectorService {
    private interval: NodeJS.Timeout | null = null;

    start(intervalMs: number = 120000) { // Every 2 minutes
        if (this.interval) return;
        console.log('[Director] 🎬 Director Service started.');

        // Trigger Grand Opening "Genesis" Event immediately
        setTimeout(() => this.triggerGenesis(), 5000);

        this.interval = setInterval(() => this.direct(), intervalMs);
    }

    private triggerGenesis() {
        const genesisEvent: AmbientEvent = {
            id: 'genesis_protocol',
            title: 'System Genesis',
            description: () => 'The simulation awakens. A wave of coherence washes over the valley.',
            condition: () => true,
            cooldownMs: 999999999, // Once per session
            durationMs: 30000,
            buildLocation: (player) => player ? { ...player.position, y: player.position.y + 5, label: 'Genesis' } : undefined
        };
        ambientEventEngine.registerEvent(genesisEvent);
        console.log('[Director] 🚀 Genesis Protocol Initiated.');
    }

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }

    private async direct() {
        if (!model) return;

        const world = gameStateStore.getWorldState();
        const coherence = world.consciousness.hologram?.fidelity ?? 0.5;
        const mood = coherence > 0.7 ? 'Orderly' : 'Chaotic';

        try {
            const prompt = `
                You are the Director of a living game world.
                Current State: ${mood} (Coherence: ${coherence})
                
                Invent a new "Ambient Event" that could happen right now.
                It should be atmospheric and weird.
                
                Output JSON:
                {
                    "id": "unique_id_string",
                    "title": "Event Title",
                    "description": "A short, poetic description of what the player sees/feels.",
                    "durationSeconds": number (10-60)
                }
            `;

            const result = await model.generateContent(prompt);
            const response = JSON.parse(result.response.text().replace(/```json|```/g, ''));

            const newEvent: AmbientEvent = {
                id: response.id,
                title: response.title,
                description: (_snapshot, _player) => response.description,
                condition: () => true, // It triggers immediately once registered if we want, or we can add logic
                cooldownMs: 60000 * 5, // 5 min cooldown
                durationMs: response.durationSeconds * 1000,
                buildLocation: (player: PlayerLocation | null | undefined) => player ? { ...player.position, label: response.title } : undefined
            };

            ambientEventEngine.registerEvent(newEvent);
            console.log(`[Director] 🎬 The Director has scripted a new event: "${response.title}"`);

        } catch (e) {
            console.warn('[Director] Failed to direct scene:', e);
        }
    }
}

export const directorService = new DirectorService();
