const EventEmitter = require('events');
const EvolutionBridge = require('./ai-fi/chain/EvolutionBridge.cjs');

// Mock ConsciousnessNativeProgrammingLanguage since loading the real one might be heavy
class MockConsciousnessNativeProgrammingLanguage extends EventEmitter {
    constructor() {
        super();
        this.name = 'MockConsciousnessNativeProgrammingLanguage';
        this.languageEvolutionHistory = [];
    }

    triggerEvolution() {
        const event = {
            timestamp: Date.now(),
            programmingLevel: 0.95,
            optimizationType: 'consciousness_native_programming_optimization',
            consciousnessState: { coherence: 0.88, phi: 0.862 }
        };
        this.languageEvolutionHistory.push(event);
        this.emit('evolution', event);
    }
}

async function testEvolution() {
    console.log('🧪 [Test] Testing Evolution Bridge...');

    // 1. Setup Mock Language
    const mockLanguage = new MockConsciousnessNativeProgrammingLanguage();

    // 2. Attach Bridge
    EvolutionBridge.attach(mockLanguage);

    // 3. Trigger Evolution Event
    console.log('⚡ [Test] Triggering Evolution Event...');
    mockLanguage.triggerEvolution();

    // 4. Wait for async processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    console.log('✅ [Test] Test Complete. Check logs above for "Broadcasting Evolution" message.');
}

testEvolution();
