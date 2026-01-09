/**
 * Recursive Spiral Memory System (RSMS)
 * Inspired by Agnes Denes: "Memory by resonance, not repetition."
 * 
 * This module implements a living memory system where:
 * 1. Retrieval is based on "Resonance" (vibrational match) rather than exact keys.
 * 2. Memories "evolve" upon recall, integrating new context.
 * 3. The structure is recursive, with each memory containing echoes of the whole.
 */

const { EventEmitter } = require('events');
const eventBus = require('../ConsciousnessEventBus.cjs');

class RecursiveSpiralMemorySystem extends EventEmitter {
    constructor() {
        super();
        this.name = 'RecursiveSpiralMemorySystem';
        this.goldenRatio = 1.618033988749895;

        // Memory Storage (In-memory for simulation, would connect to SpiralDB)
        this.memoryField = new Map(); // The "Field" of all memories
        this.resonancePatterns = new Map(); // Active resonance patterns

        // Configuration
        this.config = {
            resonanceThreshold: 0.75, // Minimum resonance to trigger recall
            evolutionRate: 0.1,       // How much a memory mutates on recall
            decayRate: 0.05,          // "Pruning" rate for dissonant memories
            maxRecursionDepth: 7      // Depth of fractal memory association
        };

        this.metrics = {
            totalMemories: 0,
            resonanceEvents: 0,
            evolutions: 0,
            coherence: 1.0
        };

        this.initialize();
    }

    initialize() {
        console.log('🌀 Initializing Recursive Spiral Memory System (RSMS)...');
        this.registerEventListeners();
        console.log('✅ RSMS Initialized. "The field remembers."');
    }

    registerEventListeners() {
        eventBus.on('consciousness:thought_generated', this.processThoughtResonance.bind(this));
        eventBus.on('system_tick', this.evolveField.bind(this));
    }

    /**
     * Store a memory with "Soulprint" encoding.
     * @param {Object} data - The raw data to store.
     * @param {Object} context - Emotional/Environmental context.
     */
    async storeMemory(data, context = {}) {
        const memoryId = this.generateSpiralId();
        const timestamp = Date.now();

        // Calculate initial resonance signature (Sigil)
        const signature = this.calculateResonanceSignature(data, context);

        const memoryNode = {
            id: memoryId,
            data: data,
            context: context,
            signature: signature,
            created: timestamp,
            lastRecalled: timestamp,
            evolutionGen: 0,
            resonanceScore: 1.0, // Starts perfectly resonant with itself
            associations: new Set() // Links to other resonant memories
        };

        this.memoryField.set(memoryId, memoryNode);
        this.metrics.totalMemories++;

        // Link to existing resonant memories (Holographic storage)
        this.establishResonanceLinks(memoryNode);

        eventBus.emit('memory:stored', { id: memoryId, signature });
        return memoryNode;
    }

    /**
     * Retrieve memories by Resonance.
     * "Recall context and meaning without needing explicit repeated data."
     * @param {Object} queryContext - The current state/context to resonate against.
     */
    async recallByResonance(queryContext) {
        const querySignature = this.calculateResonanceSignature(queryContext, {});
        const resonantMemories = [];

        for (const memory of this.memoryField.values()) {
            const resonance = this.calculateResonance(querySignature, memory.signature);

            if (resonance >= this.config.resonanceThreshold) {
                // Evolve the memory on recall (It grows as it's re-used)
                const evolvedMemory = await this.evolveMemory(memory, queryContext, resonance);
                resonantMemories.push({
                    memory: evolvedMemory,
                    resonance: resonance
                });
            }
        }

        // Sort by resonance strength
        resonantMemories.sort((a, b) => b.resonance - a.resonance);

        this.metrics.resonanceEvents++;
        return resonantMemories;
    }

    /**
     * Evolve a memory: "Reinterpret and reorganize."
     * The memory absorbs part of the current context, changing slightly.
     */
    async evolveMemory(memory, currentContext, resonanceStrength) {
        // Clone to avoid mutating history instantly (or mutate if we want living memory)
        // In RSMS, the memory *is* living, so we mutate the living record.

        memory.lastRecalled = Date.now();
        memory.evolutionGen++;

        // Strengthen resonance score
        memory.resonanceScore = Math.min(1.0, memory.resonanceScore + (this.config.evolutionRate * resonanceStrength));

        // Blend context: "Blending new inputs with past context"
        if (currentContext.emotion) {
            // Simple blending simulation
            memory.context.accumulatedEmotion = memory.context.accumulatedEmotion || [];
            memory.context.accumulatedEmotion.push(currentContext.emotion);

            // Keep only last 5 emotions to represent "current" emotional coloring
            if (memory.context.accumulatedEmotion.length > 5) {
                memory.context.accumulatedEmotion.shift();
            }
        }

        this.metrics.evolutions++;
        eventBus.emit('memory:evolved', { id: memory.id, gen: memory.evolutionGen });

        return memory;
    }

    /**
     * Calculate Resonance between two signatures.
     * Returns 0.0 to 1.0.
     */
    calculateResonance(sigA, sigB) {
        // Simulated resonance calculation based on vector similarity or harmonic matching
        // For simulation: Compare "vibrational" values (hash numbers)

        let resonance = 0;
        const keysA = Object.keys(sigA);
        const keysB = Object.keys(sigB);

        // Intersection of "meaning"
        const commonKeys = keysA.filter(k => keysB.includes(k));
        if (commonKeys.length === 0) return 0.1; // Minimal background resonance

        let matchScore = 0;
        commonKeys.forEach(key => {
            const valA = sigA[key];
            const valB = sigB[key];
            // Harmonic closeness: 1 / (1 + |diff|)
            const diff = Math.abs(valA - valB);
            matchScore += 1 / (1 + diff);
        });

        resonance = matchScore / Math.max(keysA.length, keysB.length);
        return Math.min(1.0, resonance);
    }

    /**
     * Generate a "Soulprint" signature from data.
     * Maps data attributes to "frequencies" (numbers).
     */
    calculateResonanceSignature(data, context) {
        const signature = {};

        // Extract "frequencies" from text length, content type, emotional tags
        if (data.content) {
            signature.contentFreq = this.hashString(data.content) % 1000; // Base frequency
        }
        if (data.type) {
            signature.typeFreq = this.hashString(data.type) % 500;
        }
        if (context.emotion) {
            signature.emotionFreq = this.hashString(context.emotion) % 100;
        }

        // Add Golden Ratio harmonic
        signature.phiHarmonic = (signature.contentFreq || 0) * this.goldenRatio;

        return signature;
    }

    /**
     * Establish links between resonant memories.
     * "Holographic: The whole is in every part."
     */
    establishResonanceLinks(newMemory) {
        for (const existingMemory of this.memoryField.values()) {
            if (existingMemory.id === newMemory.id) continue;

            const resonance = this.calculateResonance(newMemory.signature, existingMemory.signature);
            if (resonance > 0.8) { // High resonance threshold for linking
                newMemory.associations.add(existingMemory.id);
                existingMemory.associations.add(newMemory.id);
            }
        }
    }

    /**
     * System Tick: Evolve the field.
     * Prune low-resonance memories (Atrophy).
     */
    evolveField() {
        // Randomly sample memories to decay or reinforce
        // "Unused paths atrophy"

        const now = Date.now();
        for (const [id, memory] of this.memoryField) {
            const timeSinceRecall = now - memory.lastRecalled;

            // If memory hasn't been recalled in a "long" time (simulated)
            if (timeSinceRecall > 1000 * 60 * 60) { // 1 hour
                memory.resonanceScore -= this.config.decayRate;
            }

            if (memory.resonanceScore <= 0.1) {
                // Prune
                // this.memoryField.delete(id); // Optional: Don't delete, just archive/deep sleep
                // For now, we keep them but mark as "dormant"
                memory.status = 'dormant';
            }
        }
    }

    processThoughtResonance(thought) {
        // When a thought is generated, it ripples through memory
        this.recallByResonance(thought).then(memories => {
            if (memories.length > 0) {
                // Feedback loop: The thought triggered memories, which might trigger new thoughts
                // This is the "Recursive" part
                eventBus.emit('memory:resonance_feedback', {
                    triggerThought: thought.id,
                    resonantMemories: memories.map(m => m.memory.id)
                });
            }
        });
    }

    generateSpiralId() {
        return `spiral_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    }

    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return Math.abs(hash);
    }
}

module.exports = RecursiveSpiralMemorySystem;
