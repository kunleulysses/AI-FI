const HolographicBridge = require('./ai-fi/chain/HolographicBridge.cjs');
const { EventEmitter } = require('events');

// Mock Generator
class MockGenerator extends EventEmitter {
    constructor() { super(); }
    triggerProjection() {
        this.emit('reality_projected', {
            holographicProjection: {
                projectionFidelity: 0.98,
                holographicCoherence: 0.95
            },
            projectionParameters: {
                projectionDimensions: { spatialDimensions: 4 }
            }
        });
    }
}

async function testHoloBridge() {
    console.log('🧪 [Test] Testing Holographic Bridge...');

    const generator = new MockGenerator();
    HolographicBridge.attach(generator);

    console.log('✨ Triggering Projection Event...');
    generator.triggerProjection();

    // Wait for async
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('✅ [Test] Test Complete. Check logs for "Minting Hologram NFT".');
}

testHoloBridge();
