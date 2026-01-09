import type { QuestState } from './types';

export class QuestLoader {
    static async load(questId: string): Promise<QuestState> {
        try {
            const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:5001';
            const response = await fetch(`${apiBase}/api/game/quest/definition/${questId}`);
            if (!response.ok) {
                throw new Error(`Failed to fetch quest: ${response.statusText}`);
            }
            const data = await response.json();
            return data as QuestState;
        } catch (error) {
            console.error(`Failed to load quest: ${questId}`, error);
            throw error;
        }
    }
}
