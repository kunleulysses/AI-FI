/**
 * Holographic Memory Bridge
 * 
 * Integrates Holographic Consciousness Memory System into AI-Fi.
 * Replaces simple conversation history with consciousness-aware associative memory.
 */

const path = require('path');
const SERVER_DIR = path.join(__dirname, '../../server/consciousness');

let HolographicConsciousnessMemorySystem;

try {
    HolographicConsciousnessMemorySystem = require(path.join(SERVER_DIR, 'holographic-consciousness-memory-system.cjs'));
    console.log('🌌 [HolographicMemoryBridge] Holographic Consciousness Memory: ACTIVE');
} catch (error) {
    console.warn('[HolographicMemoryBridge] Holographic memory unavailable:', error.message);
}

class HolographicMemoryBridge {
    constructor() {
        // Instantiate the memory system (was incorrectly using the class itself)
        this.memorySystem = HolographicConsciousnessMemorySystem ? new HolographicConsciousnessMemorySystem() : null;
        this.fallbackHistory = [];
    }

    /**
     * Store a conversation interaction as a holographic memory
     * @param {string} role - 'user' or 'model'
     * @param {string} content - The message content
     * @param {Object} consciousnessState - State during interaction
     */
    async storeMemory(role, content, consciousnessState) {
        if (!this.memorySystem) {
            this.fallbackHistory.push({ role, content, timestamp: Date.now() });
            return;
        }

        try {
            await this.memorySystem.createHolographicConsciousnessMemory(
                {
                    type: 'conversation_interaction',
                    role,
                    content,
                    timestamp: Date.now(),
                    tags: ['conversation', role]
                },
                consciousnessState
            );
        } catch (e) {
            console.warn('[HolographicMemoryBridge] Failed to store memory:', e.message);
            this.fallbackHistory.push({ role, content, timestamp: Date.now() });
        }
    }

    /**
     * Retrieve relevant context for a new query using consciousness-aware search
     * @param {string} query - The user's new query
     * @param {Object} consciousnessState - Current state
     * @returns {Promise<Array>} - Relevant past interactions
     */
    async retrieveContext(query, consciousnessState) {
        if (!this.memorySystem) {
            // Return simple recent history (last 10 messages)
            return this.fallbackHistory.slice(-10).map(m => ({
                role: m.role,
                parts: [{ text: m.content }]
            }));
        }

        try {
            // Use holographic retrieval to find semantically and consciously relevant memories
            const result = await this.memorySystem.retrieveHolographicMemory(
                {
                    query,
                    limit: 10,
                    minRelevance: 0.6,
                    includeCrystallized: true
                },
                consciousnessState
            );

            // Extract memories from the result object
            const memories = result?.retrievedMemories || [];

            if (!Array.isArray(memories) || memories.length === 0) {
                // Fall back to recent history if no holographic memories found
                return this.fallbackHistory.slice(-10).map(m => ({
                    role: m.role,
                    parts: [{ text: m.content }]
                }));
            }

            // Format for Gemini API - the memory content is nested in the holographic structure
            return memories.map(m => {
                // Each memory from search has: { memory: {...fusedMemory}, matchScore, matchType }
                const fusedMemory = m.memory || m;
                // The original content is stored in consciousnessMemory which contains the memoryData
                const originalData = fusedMemory.consciousnessMemory?.memoryData ||
                    fusedMemory.memoryData ||
                    { role: 'model', content: '' };
                return {
                    role: originalData.role || 'model',
                    parts: [{ text: originalData.content || '' }]
                };
            });
        } catch (e) {
            console.warn('[HolographicMemoryBridge] Retrieval failed, using fallback:', e.message);
            return this.fallbackHistory.slice(-10).map(m => ({
                role: m.role,
                parts: [{ text: m.content }]
            }));
        }
    }

    /**
     * Get memory system status
     */
    getStatus() {
        return {
            active: !!this.memorySystem,
            fallbackCount: this.fallbackHistory.length
        };
    }
}

let instance = null;
function getHolographicMemoryBridge() {
    if (!instance) instance = new HolographicMemoryBridge();
    return instance;
}

module.exports = { HolographicMemoryBridge, getHolographicMemoryBridge };
