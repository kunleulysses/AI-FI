import { db } from '../../db';
import { questDefinitions, questUnlockRequirements } from '../../../shared/schema';

async function seed() {
    console.log('🌱 Seeding Cycle 1 Quests...');

    // 1. The First Breath (Tutorial)
    await db.insert(questDefinitions).values({
        id: 'the_first_breath',
        title: 'The First Breath',
        description: 'The world is waking up. Take your first steps into the Spiral.',
        objectives: [
            { id: 'move', text: 'Move around using WASD', type: 'movement', target: 'any', required: 10, current: 0 },
            { id: 'jump', text: 'Jump [Space] to test gravity', type: 'action', target: 'jump', required: 1, current: 0 },
            { id: 'sprint', text: 'Sprint [Shift] to burn Stamina', type: 'action', target: 'sprint', required: 1, current: 0 }
        ],
        rewards: [
            { type: 'xp', amount: 50 },
            { type: 'focus', amount: 100 }
        ]
    }).onConflictDoNothing();

    // 2. Resonance Tuning (Ability Tutorial)
    await db.insert(questDefinitions).values({
        id: 'resonance_tuning',
        title: 'Resonance Tuning',
        description: 'The air is thick with unseen currents. Learn to see them.',
        objectives: [
            { id: 'pulse', text: 'Press [Q] to trigger a Resonance Pulse', type: 'action', target: 'resonance_pulse', required: 3, current: 0 },
            { id: 'find_node', text: 'Find a Resonance Node', type: 'interaction', target: 'resonance_node', required: 1, current: 0 }
        ],
        rewards: [
            { type: 'xp', amount: 100 },
            { type: 'ability', id: 'resonance_tier_2' }
        ]
    }).onConflictDoNothing();

    // Unlock Requirement for Resonance Tuning: Must complete First Breath
    // (Logic handled in QuestSystem, but we can add consciousness gates here too)

    // 3. The Weaver's Task (Art Pipeline Intro)
    await db.insert(questDefinitions).values({
        id: 'weavers_task',
        title: 'The Weaver\'s Task',
        description: 'The sky is a canvas. Speak to the Weaver to change it.',
        objectives: [
            { id: 'talk_weaver', text: 'Speak to The Weaver', type: 'interaction', target: 'npc_weaver', required: 1, current: 0 },
            { id: 'request_sky', text: 'Request a new Skybox', type: 'dialogue_choice', target: 'request_skybox', required: 1, current: 0 }
        ],
        rewards: [
            { type: 'xp', amount: 200 },
            { type: 'cosmetic', id: 'weaver_cloak' }
        ]
    }).onConflictDoNothing();

    // Consciousness Gate for Weaver's Task: Needs some coherence
    await db.insert(questUnlockRequirements).values({
        questId: 'weavers_task',
        minMemoryCoherence: 0.3
    }).onConflictDoNothing();

    console.log('✅ Cycle 1 Quests Seeded.');
}

seed().catch(console.error);
