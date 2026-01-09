import { GoogleGenerativeAI } from '@google/generative-ai';
import { db } from '../../db';
import { conversationMemories, gameWorldStates, questDefinitions } from '../../../shared/schema';
import { desc, eq } from 'drizzle-orm';

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;
const model = genAI ? genAI.getGenerativeModel({
    model: 'gemini-2.5-pro'
}) : null;

type QuestArc = {
    title: string;
    description: string;
    objectives: {
        id: string;
        description: string;
        type: 'interaction' | 'movement' | 'dialogue' | 'action';
        target: string;
        required: number;
    }[];
    rewards: { type: string; amount?: number; id?: string }[];
    narrativeContext: string;
};

export class NarrativeEngine {
    static async generateQuestArc(playerId: string, worldState: any): Promise<QuestArc | null> {
        console.log('[NarrativeEngine] 📜 Generating deep quest arc...');

        if (!model) {
            console.warn('[NarrativeEngine] No AI model available. Returning fallback quest.');
            return {
                title: 'The Silent Echo',
                description: 'The air is still. You feel a calling to the north.',
                narrativeContext: 'Without the Muse, the world is quiet.',
                objectives: [{ id: 'explore', description: 'Explore the silence.', type: 'movement', target: 'north', required: 100 }],
                rewards: [{ type: 'focus', amount: 50 }]
            };
        }

        // 1. Fetch Context (Memories & World State)
        let memoryContext = "The player is a traveler from a distant realm.";
        let userId: number | null = null;

        try {
            // Resolve Identity
            const { users } = await import('../../../shared/schema');
            const [user] = await db.select().from(users).where(eq(users.gamePlayerId, playerId));

            if (user) {
                userId = user.id;
                console.log(`[NarrativeEngine] 👤 Identified User: ${user.username} (ID: ${userId})`);

                const memories = await db.select().from(conversationMemories)
                    .where(eq(conversationMemories.userId, userId))
                    .orderBy(desc(conversationMemories.lastDiscussed))
                    .limit(5);

                if (memories.length > 0) {
                    memoryContext = memories.map(m => `- ${m.topic}: ${m.context}`).join('\n');
                }
            } else {
                console.warn(`[NarrativeEngine] ⚠️ Unknown Player ID: ${playerId}. Using default context.`);
            }
        } catch (e) {
            console.warn('[NarrativeEngine] Could not fetch memories, using default context.', e);
        }

        const coherence = worldState.consciousness?.coherence ?? 0.5;
        const mood = coherence > 0.7 ? 'Mythic & Heroic' : coherence < 0.4 ? 'Dark & Eldritch' : 'Mysterious';

        // 2. Prompt Gemini
        const prompt = `
      You are the Dungeon Master for a high-fantasy MMORPG called "AION".
      Generate a "Quest Arc" for a player based on the current world state and their past memories.
      
      World State:
      - Coherence: ${coherence}
      - Mood: ${mood}
      - Cycle: ${worldState.cycle}
      
      Player Memories:
      ${memoryContext}
      
      The quest should be deep, narrative-driven, and fit the "AAAA" quality bar.
      It must involve multiple steps (objectives).
      
      Output JSON format:
      {
        "title": "Quest Title",
        "description": "Cinematic description...",
        "narrativeContext": "Why this quest matters...",
        "objectives": [
          { "id": "step_1", "description": "...", "type": "interaction", "target": "monolith", "required": 1 }
        ],
        "rewards": [
          { "type": "xp", "amount": 500 }
        ]
      }
    `;

        try {
            const result = await model.generateContent(prompt);
            const response = result.response;
            const text = response.text().replace(/```json|```/g, ''); // Clean markdown
            const questArc = JSON.parse(text) as QuestArc;

            console.log(`[NarrativeEngine] ✨ Generated quest: "${questArc.title}"`);
            return questArc;
        } catch (error) {
            console.error('[NarrativeEngine] Failed to generate quest:', error);
            return null;
        }
    }
}
