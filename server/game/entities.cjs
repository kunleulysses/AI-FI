const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');
const { storeLineageMemory } = require('./memoryArtifacts.cjs');

class EntityManager {
    constructor() {
        this.entities = new Map();
        this.lineages = new Map();
    }

    async initialize() {
        console.log('👥 AION: Initializing Entity Systems...');
    }

    async spawnNPC(intention, options = {}) {
        console.log(`🧬 AION: Spawning NPC with intention: "${intention}"`);

        const entityId = `npc_${Date.now()}`;
        const sigilSource = {
            id: entityId,
            name: intention || 'Architected Soul'
        };

        let dna;
        if (AgnesDenesIntegrationLayer.sigilField) {
            dna = await AgnesDenesIntegrationLayer.sigilField.generateSigil(
                sigilSource,
                intention || 'wanderer',
                options.traits || [],
                options.geometryHints || {}
            );
        } else {
            dna = { id: 'fallback', resonance: 0.5 };
        }

        const entity = {
            id: entityId,
            type: 'NPC',
            dna: dna,
            stats: this.mapDnaToStats(dna, options.parents || []),
            position: { x: 0, y: 0, z: 0 },
            intention: intention,
            parents: options.parents || []
        };

        this.lineages.set(entity.id, entity.parents);

        this.entities.set(entity.id, entity);
        storeLineageMemory(entity);
        return entity;
    }

    async breedNPC(parentIds = [], intention = 'Heir') {
        const parents = parentIds
            .map(id => this.entities.get(id))
            .filter(Boolean);

        if (parents.length < 2) {
            throw new Error('Two parent IDs required for breeding');
        }

        const combinedTraits = [
            ...(parents[0].dna.traits || []),
            ...(parents[1].dna.traits || [])
        ];

        const mutatedTraits = this.applyTraitMutation(combinedTraits);
        const child = await this.spawnNPC(intention, { traits: mutatedTraits, parents: parents.map(p => p.id) });
        return { child, parents };
    }

    mapDnaToStats(dna, parents = []) {
        // Convert Sigil properties to Game Stats
        // e.g., High Phi Resonance = High Magic
        // e.g., Complex Geometry = High Intelligence
        const resonance = dna.resonanceScore || 0.5;
        const complexity = dna.complexity || 1;
        const archetype = dna.archetype || 'unknown';

        let stats = {
            strength: 10 + (resonance * 20),
            intelligence: 10 + (complexity * 5),
            magic: resonance * 100,
            archetype: archetype
        };

        // Archetype bonuses
        if (archetype === 'circle') stats.magic *= 1.5; // Unity/Whole
        if (archetype === 'triangle') stats.strength *= 1.5; // Structure/Force
        if (archetype === 'spiral') stats.intelligence *= 1.5; // Growth/Evolution

        this.applyTraitBonuses(stats, dna.traits || []);
        if (parents.length) {
            stats.lineageResonance = parents.reduce((sum, parent) => sum + (parent.dna?.resonanceField || 0), 0) / parents.length;
            const mutator = AgnesDenesIntegrationLayer.evolutionMutator;
            if (mutator) {
                const variance = mutator.config?.mutationRate || 0.05;
                stats.magic *= 1 + (Math.random() * variance);
                stats.strength *= 1 + (Math.random() * variance);
            }
        }

        return stats;
    }

    applyTraitMutation(traits = []) {
        const unique = Array.from(new Set(traits));
        const mutator = AgnesDenesIntegrationLayer.evolutionMutator;
        const mutationRate = mutator ? mutator.config?.mutationRate || 0.05 : 0.05;

        if (Math.random() < mutationRate) {
            unique.push('mutant');
        }
        return unique.slice(0, 6);
    }

    imprintTrait(entityId, trait) {
        const entity = this.entities.get(entityId);
        if (!entity || !trait) return null;
        const normalized = trait.toLowerCase();
        entity.dna = entity.dna || { traits: [] };
        entity.dna.traits = entity.dna.traits || [];
        if (!entity.dna.traits.includes(normalized)) {
            entity.dna.traits.push(normalized);
        }
        entity.stats = this.mapDnaToStats(entity.dna, entity.parents || []);
        storeLineageMemory(entity);
        return entity;
    }

    getRandomEntity() {
        const list = Array.from(this.entities.values());
        if (!list.length) return null;
        return list[Math.floor(Math.random() * list.length)];
    }

    applyTraitBonuses(stats, traits) {
        traits.forEach(trait => {
            switch (trait) {
                case 'bravery':
                    stats.strength *= 1.2;
                    break;
                case 'curiosity':
                    stats.intelligence *= 1.2;
                    break;
                case 'empathy':
                    stats.magic *= 1.15;
                    break;
                case 'resilience':
                    stats.strength += 5;
                    break;
                default:
                    break;
            }
        });
    }

    update(deltaTime) {
        // Update entity positions, states, etc.
        this.entities.forEach(entity => {
            // Basic movement or logic
        });
    }

    getSnapshot() {
        return Array.from(this.entities.values());
    }
}

module.exports = EntityManager;
