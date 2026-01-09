export interface DialogueNode {
    id: string;
    text: string;
    responses: {
        text: string;
        nextId?: string; // If undefined, ends dialogue
        action?: string; // Optional action trigger (e.g., 'quest:accept')
    }[];
}

export const DIALOGUE_DATA: Record<string, DialogueNode> = {
    'keeper_intro': {
        id: 'keeper_intro',
        text: "Greetings, Traveler. The Spiral's resonance is weak here. Can you feel the silence?",
        responses: [
            { text: "I feel it. What happened?", nextId: 'keeper_explain' },
            { text: "I'm just passing through.", nextId: undefined }
        ]
    },
    'keeper_explain': {
        id: 'keeper_explain',
        text: "The Monoliths have gone dormant. Without their song, the world forgets itself. You must wake them.",
        responses: [
            { text: "How do I do that?", nextId: 'keeper_task' },
            { text: "Sounds dangerous.", nextId: undefined }
        ]
    },
    'keeper_task': {
        id: 'keeper_task',
        text: "Use your Resonance. Approach the Monoliths and let them remember you. Go now.",
        responses: [
            { text: "I'll try.", nextId: undefined, action: 'quest:start_monoliths' }
        ]
    }
};
