"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ConsciousnessBridge_1 = require("../../game/ConsciousnessBridge");
async function testBridge() {
    console.log('🧪 Testing ConsciousnessBridge...');
    const bridge = ConsciousnessBridge_1.ConsciousnessBridge.getInstance();
    try {
        await bridge.initialize();
        console.log('✅ Bridge initialized.');
    }
    catch (error) {
        console.error('❌ Bridge initialization failed:', error);
        process.exit(1);
    }
    const moduleName = 'AdvancedAutonomousCodingSystem';
    console.log(`Attempting to load ${moduleName}...`);
    try {
        const module = await bridge.loadModule(moduleName);
        if (module) {
            console.log(`✅ Successfully loaded ${moduleName}`);
            console.log('Module type:', typeof module);
            if (typeof module === 'object') {
                console.log('Module keys:', Object.keys(module));
            }
        }
        else {
            console.error(`❌ Failed to load ${moduleName} (returned null)`);
            process.exit(1);
        }
    }
    catch (error) {
        console.error(`❌ Error loading ${moduleName}:`, error);
        process.exit(1);
    }
}
testBridge();
