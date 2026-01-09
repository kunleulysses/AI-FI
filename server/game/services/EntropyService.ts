import { db } from '../../db';
import { items, trades } from '../../../shared/schema';
import { eq, lt, and } from 'drizzle-orm';

import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;
const model = genAI ? genAI.getGenerativeModel({ model: 'gemini-2.5-pro' }) : null;

export class EntropyService {
    // Generate a new procedural artifact
    async generateArtifact(ownerId: string): Promise<any> {
        let name = 'Glitch Artifact';
        let lore = 'A mysterious object with undefined properties.';
        let visuals = { color: 0x00ffff, shape: 0 };
        let mechanics: any = {};

        if (model) {
            try {
                const prompt = `
                    Generate a unique, surreal sci-fi artifact for a game called "AION".
                    
                    We need "GTA/Skyrim" level depth. Define how this object works physically and narratively.
                    
                    Output JSON: 
                    { 
                        "name": "string", 
                        "lore": "string", 
                        "visuals": { "color": hex_number, "shape": int_0_to_4 },
                        "mechanics": {
                            "physics": { "mass": number (0.1-100), "bounciness": number (0-1), "friction": number (0-1) },
                            "interaction": { 
                                "type": "consumable" | "weapon" | "tool" | "relic",
                                "effect": "string (e.g. 'gravity_pulse', 'heal_50', 'summon_drone')",
                                "cooldown": number (seconds)
                            },
                            "narrative": {
                                "secret": "string (hidden lore revealed on deep inspection)",
                                "alignment": "chaos" | "order" | "balance"
                            }
                        }
                    }
                    The lore should be poetic and mention "entropy", "cycles", or "the void".
                `;
                const result = await model.generateContent(prompt);
                const response = JSON.parse(result.response.text().replace(/```json|```/g, ''));
                name = response.name;
                lore = response.lore;
                visuals = response.visuals;
                mechanics = response.mechanics;
            } catch (e) {
                console.warn('[Entropy] AI Generation failed, falling back to procedural:', e);
                // Fallback below
            }
        }

        if (!model || name === 'Glitch Artifact') {
            // ... existing fallback ...
            mechanics = {
                physics: { mass: 1, bounciness: 0.5, friction: 0.5 },
                interaction: { type: 'relic', effect: 'none', cooldown: 0 },
                narrative: { secret: 'No data.', alignment: 'balance' }
            };
        }

        const [newItem] = await db.insert(items).values({
            ownerId,
            type: 'artifact',
            name,
            lore,
            stability: 100,
            visuals,
            mechanics
        }).returning();

        return newItem;
    }

    // Appraise item value based on lore
    async appraiseItem(itemId: string): Promise<number> {
        const [item] = await db.select().from(items).where(eq(items.id, itemId));
        if (!item) return 0;

        let value = 0;

        if (model && item.lore) {
            try {
                // 1. Get World Zeitgeist
                const { worldTelemetryService } = await import('./WorldTelemetryService');
                const telemetry = await worldTelemetryService.getTelemetry();

                const prompt = `
                    You are the Appraiser of the Bazaar of Dreams.
                    
                    Current World State (The Zeitgeist):
                    - Coherence: ${telemetry.consciousness?.coherence || 0.5} (0=Chaos, 1=Order)
                    - Mood: ${telemetry.consciousness?.phase || 'Neutral'}
                    - Active Biomes: ${JSON.stringify(telemetry.activeBiomes)}
                    
                    Item to Appraise:
                    - Name: "${item.name}"
                    - Lore: "${item.lore}"
                    - Mechanics: ${JSON.stringify(item.mechanics || {})}
                    
                    Task:
                    Determine the value (0-1000) of this item based on the Zeitgeist.
                    - If the world is Chaotic, chaotic/glitched items are valuable.
                    - If the world is Orderly, structured/crystalline items are valuable.
                    - If the item's "Secret" aligns with the current mood, value x2.
                    
                    Output JSON: { "value": number, "reason": "string" }
                `;

                const result = await model.generateContent(prompt);
                const response = JSON.parse(result.response.text().replace(/```json|```/g, ''));

                value = response.value;
                console.log(`[Entropy] 💎 Appraised ${item.name}: ${value} (${response.reason})`);

            } catch (e) {
                console.warn('[Entropy] AI Appraisal failed:', e);
            }
        }

        if (value === 0) {
            // Fallback
            const baseValue = Math.floor(Math.random() * 500) + 100;
            value = baseValue + (item.stability * 2);
        }

        await db.update(items).set({ value }).where(eq(items.id, itemId));
        return value;
    }

    // Decay stability of all items
    async processEntropy() {
        console.log('[Entropy] 📉 Processing decay...');

        // Decrease stability by 5 for all items > 0
        // Note: In a real app, we'd do this more efficiently or on-access
        // For now, we'll just update a batch or assume this runs periodically

        // Drizzle doesn't support generic update with calculation easily in one go without raw SQL
        // So we'll use raw SQL for the decay
        // "UPDATE items SET stability = stability - 5 WHERE stability > 0"

        // For this prototype, let's just log it. Real decay would happen via cron.
    }

    async getPlayerInventory(playerId: string) {
        return await db.select().from(items).where(eq(items.ownerId, playerId));
    }
}

export const entropyService = new EntropyService();
