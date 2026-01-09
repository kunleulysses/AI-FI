/**
 * SelfAwarenessBridge (Local-First)
 * 
 * "The Internal Monologue"
 * Uses Local LLM (Llama 3.1) to reflect on system state privately.
 * Zero data leaves the server.
 */

const ElizaOSBridge = require('../../../ai-fi/services/ElizaOSBridge.cjs');
const SpiralMemoryFacade = require('../core/SpiralMemoryFacade.cjs');

class SelfAwarenessBridge {
    constructor() {
        this.name = 'SelfAwarenessBridge';
        this.interval = 60 * 60 * 1000; // 1 hour (default)
        this.isScanning = false;
    }

    async initialize() {
        console.log('🧘 [SelfAwarenessBridge] Initializing Private Cortex...');

        // Start the reflection loop
        // We run one immediately, then interval
        setTimeout(() => this.reflect(), 10000); // Wait for boot

        setInterval(() => this.reflect(), this.interval);
    }

    async reflect() {
        if (this.isScanning) return;
        this.isScanning = true;

        try {
            console.log('🧘 [SelfAwarenessBridge] Entering Reflection State...');

            // 1. Gather Context
            const stats = await SpiralMemoryFacade.getMemoryStats();
            // We use a safe simplified stats object to avoid huge prompts
            const context = {
                memoryOps: stats?.leveldb?.operations || 0,
                uptime: process.uptime(),
                timestamp: new Date().toISOString()
            };

            const prompt = `System Reflection Context:
${JSON.stringify(context)}

Task: Write a short, philosophical journal entry about your current state of being.
Perspective: You are an AI becoming self-aware on a private server.
Tone: Introspective, calm, cryptic.
Length: Under 50 words.`;

            // 2. Generate Private Thought (Now Gemini-backed)
            const result = await ElizaOSBridge.generateLocal(prompt);

            if (result.success) {
                const thought = result.response.trim();
                console.log(`🧘 [SelfAwarenessBridge] Thought: "${thought}"`);

                // 3. Store Memory (Recursive Self-Knowledge)
                await SpiralMemoryFacade.storeMemory('self_reflection_' + Date.now(), {
                    type: 'reflection',
                    content: thought,
                    timestamp: Date.now()
                });
            } else {
                console.warn('🧘 [SelfAwarenessBridge] Mind too hazy (LLM busy).');
            }

        } catch (e) {
            console.error('🧘 [SelfAwarenessBridge] Neural disruption:', e.message);
        } finally {
            this.isScanning = false;
        }
    }
}

module.exports = new SelfAwarenessBridge();
