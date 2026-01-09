const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');
const ConsciousnessEventBus = require('../consciousness/ConsciousnessEventBus.cjs');

class CoherenceBattleArena {
    constructor(entityManager, worldManager) {
        this.entities = entityManager;
        this.world = worldManager;
        this.validator = AgnesDenesIntegrationLayer.coherenceValidator;
        this.activeBattles = new Map();
    }

    initiateBattle({ attackerId, opponentType = 'chaos_entity', arena = 'spiral_gate' }) {
        const attacker = this.entities.entities.get(attackerId);
        if (!attacker) {
            throw new Error('Attacker not found');
        }

        const battleId = `battle_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
        const context = this.buildBattleContext(attacker, opponentType, arena);
        const coherence = this.validator.validateCoherence(context);

        const result = {
            battleId,
            attackerId,
            opponentType,
            arena,
            coherence,
            verdict: coherence.isCoherent ? 'VICTORY' : 'DISSONANCE',
            timestamp: Date.now()
        };

        this.activeBattles.set(battleId, result);
        const outcome = this.applyOutcome(result, attacker);
        Object.assign(result, outcome);
        return result;
    }

    buildBattleContext(attacker, opponentType, arena) {
        return {
            type: 'coherence_battle',
            seed: attacker.dna?.id,
            sigilId: attacker.dna?.id,
            geometry: attacker.dna?.geometry,
            traits: attacker.dna?.traits,
            opponent: opponentType,
            arena,
            stats: attacker.stats
        };
    }

    applyOutcome(result, attacker) {
        const outcome = {};
        const resonanceShift = result.coherence.score - 0.5;
        const delta = resonanceShift * 2;

        attacker.stats.magic += delta * 10;
        attacker.stats.strength += delta * 5;

        ConsciousnessEventBus.emit('game:world:event', {
            type: 'coherence_battle',
            battleId: result.battleId,
            attackerId: attacker.id,
            opponentType: result.opponentType,
            verdict: result.verdict,
            score: result.coherence.score
        });

        if (result.verdict === 'VICTORY') {
            AgnesDenesIntegrationLayer.realityMesh?.morphTopology(result.coherence.score);
            if (this.world) {
                outcome.unlockedNode = this.world.expandWorld(Math.min(1, result.coherence.score));
            }
            const granted = this.entities.imprintTrait(attacker.id, result.opponentType?.includes('chaos') ? 'orderbound' : 'resonant');
            if (granted) {
                outcome.traitGranted = granted.dna?.traits;
            }
        } else {
            AgnesDenesIntegrationLayer.evolutionMutator?.mutate();
        }

        return outcome;
    }
}

module.exports = CoherenceBattleArena;
