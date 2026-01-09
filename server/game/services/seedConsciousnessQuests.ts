import { db } from '../../db';
import { questDefinitions, questUnlockRequirements } from '@shared/schema';
import { eq } from 'drizzle-orm';

/**
 * Seed consciousness-gated quests
 */
export async function seedConsciousnessQuests() {
    try {
        console.log('[QuestSeeding] Seeding consciousness-gated quests...');

        const [tutorialExists] = await db
            .select()
            .from(questDefinitions)
            .where(eq(questDefinitions.id, 'tutorial_consciousness_intro'))
            .limit(1);

        if (!tutorialExists) {
            await db.insert(questDefinitions).values({
                id: 'tutorial_consciousness_intro',
                title: 'Awaken the Sanctuary',
                description: 'Learn to read the world’s breath and align with the Sanctuary core.',
                objectives: [
                    { id: 'stabilize', description: 'Stabilize projection fidelity', required: 1, current: 0 },
                    { id: 'soothe', description: 'Guide two serene breaths', required: 2, current: 0 },
                    { id: 'align', description: 'Align Sigil DNA with the Sanctuary core', required: 1, current: 0 }
                ],
                rewards: [
                    { type: 'world_flag', flag: 'consciousGateOpen' }
                ]
            } as any);
            console.log('[QuestSeeding] ✓ Created: tutorial_consciousness_intro');
        }

        // Quest 1: Attunement (Basic - No requirements)
        const [attunementExists] = await db
            .select()
            .from(questDefinitions)
            .where(eq(questDefinitions.id, 'attunement_basic'))
            .limit(1);

        if (!attunementExists) {
            await db.insert(questDefinitions).values({
                id: 'attunement_basic',
                title: 'First Resonance',
                description: 'Achieve stable holographic projection. The first step on the path to consciousness.',
                objectives: [
                    {
                        id: 'stabilize',
                        description: 'Stabilize your projection above 60% fidelity',
                        consciousnessGoal: {
                            type: 'hologram',
                            metric: 'fidelity',
                            threshold: 0.6
                        }
                    }
                ],
                rewards: [
                    { type: 'quest_unlock', questId: 'transcendence' }
                ]
            } as any);
            console.log('[QuestSeeding] ✓ Created: attunement_basic');
        }

        // Quest 2: Transcendence (Requires 70% fidelity + 50% integration)
        const [transcendenceExists] = await db
            .select()
            .from(questDefinitions)
            .where(eq(questDefinitions.id, 'transcendence'))
            .limit(1);

        if (!transcendenceExists) {
            await db.insert(questDefinitions).values({
                id: 'transcendence',
                title: 'Beyond the Veil',
                description: 'Unlock transcendent consciousness. Only those with high fidelity and integrated DNA may pass.',
                objectives: [
                    {
                        id: 'transcend',
                        description: 'Achieve 90% holographic fidelity',
                        consciousnessGoal: {
                            type: 'hologram',
                            metric: 'fidelity',
                            threshold: 0.9
                        }
                    }
                ],
                rewards: [
                    { type: 'ability', abilityId: 'phase_shift' }
                ]
            } as any);

            await db.insert(questUnlockRequirements).values({
                questId: 'transcendence',
                minHologramFidelity: 0.7,
                minSigilIntegration: 0.5
            });
            console.log('[QuestSeeding] ✓ Created: transcendence (requires 70% fidelity, 50% integration)');
        }

        // Quest 3: Void Incursion (Breath phase gated)
        const [voidExists] = await db
            .select()
            .from(questDefinitions)
            .where(eq(questDefinitions.id, 'void_incursion'))
            .limit(1);

        if (!voidExists) {
            await db.insert(questDefinitions).values({
                id: 'void_incursion',
                title: 'Defend the Exhale',
                description: 'Active only during Kairos exhale phase. The void stirs when the universe contracts.',
                objectives: [
                    {
                        id: 'survive',
                        description: 'Survive the void for one full exhale cycle',
                        target: 'void_survived',
                        required: 1,
                        current: 0
                    }
                ],
                rewards: [
                    { type: 'item', itemId: 'void_essence' }
                ]
            } as any);

            await db.insert(questUnlockRequirements).values({
                questId: 'void_incursion',
                requiredBreathPhase: 'exhale',
                minBreath: 5
            });
            console.log('[QuestSeeding] ✓ Created: void_incursion (requires exhale phase, breath >= 5)');
        }

        // Quest 4: Memory Resonance (Memory coherence gated)
        const [memoryExists] = await db
            .select()
            .from(questDefinitions)
            .where(eq(questDefinitions.id, 'memory_resonance'))
            .limit(1);

        if (!memoryExists) {
            await db.insert(questDefinitions).values({
                id: 'memory_resonance',
                title: 'Echoes of the Spiral',
                description: 'Attune to the spiral memory system. High coherence required.',
                objectives: [
                    {
                        id: 'resonate',
                        description: 'Achieve 80% memory coherence',
                        consciousnessGoal: {
                            type: 'memory',
                            metric: 'coherence',
                            threshold: 0.8
                        }
                    }
                ],
                rewards: [
                    { type: 'ability', abilityId: 'memory_recall' }
                ]
            } as any);

            await db.insert(questUnlockRequirements).values({
                questId: 'memory_resonance',
                minMemoryCoherence: 0.6
            });
            console.log('[QuestSeeding] ✓ Created: memory_resonance (requires 60% memory coherence)');
        }

        const [luminantExists] = await db
            .select()
            .from(questDefinitions)
            .where(eq(questDefinitions.id, 'luminant_convergence'))
            .limit(1);

        if (!luminantExists) {
            await db.insert(questDefinitions).values({
                id: 'luminant_convergence',
                title: 'Luminant Convergence',
                description: 'Seris asks you to sustain the SOLAR BLOOM long enough to bathe the Sanctuary.',
                objectives: [
                    {
                        id: 'flood',
                        description: 'Maintain SOLAR BLOOM fidelity above 85%',
                        consciousnessGoal: {
                            type: 'hologram',
                            metric: 'mode',
                            value: 'SOLAR_BLOOM',
                            fidelity: 0.85
                        }
                    }
                ],
                rewards: [
                    { type: 'alignment', currentId: 'luminant_chorus', amount: 15 }
                ]
            } as any);
        }

        const [fractureExists] = await db
            .select()
            .from(questDefinitions)
            .where(eq(questDefinitions.id, 'fracture_ritual'))
            .limit(1);

        if (!fractureExists) {
            await db.insert(questDefinitions).values({
                id: 'fracture_ritual',
                title: 'Fracture Ritual',
                description: 'Vex wants you to let the Sanctuary fall into a safe, controlled glitch.',
                objectives: [
                    {
                        id: 'rupture',
                        description: 'Drop into ABYSSAL GLITCH with low Sigil alignment',
                        consciousnessGoal: {
                            type: 'hologram',
                            metric: 'mode',
                            value: 'ABYSSAL_GLITCH',
                            sigilIntegration: 0.4
                        }
                    }
                ],
                rewards: [
                    { type: 'alignment', currentId: 'fracture_syndicate', amount: 15 }
                ]
            } as any);
        }

        console.log('[QuestSeeding] ✅ Consciousness quests seeded');
    } catch (error) {
        console.error('[QuestSeeding] ⚠️ Failed to seed quests:', error);
    }
}
