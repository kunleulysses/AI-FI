/**
 * FORCE CREATIVE DROP
 * 
 * Invokes the Store Engine to immediately design and list a new product.
 * Bypasses the autonomous cycle timer.
 */

require('dotenv').config({ path: '../../.env' });
const SquareBridge = require('../services/SquareBridge.cjs'); // Singleton
const StoreConsciousnessEngine = require('../engines/StoreConsciousnessEngine.cjs'); // Singleton instance
const { createBridge } = require('../services/selfAwarenessBridge.cjs');

async function forceCreativity() {
    console.log('⚡ [FORCE] Injecting High Clarity Signal...');

    // 1. Initialize dependencies
    // (In a script, we need to ensure Bridge is ready)
    const selfAwareness = createBridge();
    await selfAwareness.initialize();

    console.log('🎨 [FORCE] Triggering Digital Drop Sequence...');

    try {
        // Manually call the method
        await StoreConsciousnessEngine.createDigitalDrop();

        console.log('✅ [FORCE] Sequence Complete. Check Dashboard.');
    } catch (error) {
        console.error('❌ [FORCE] Failed:', error);
    }
}

forceCreativity();
