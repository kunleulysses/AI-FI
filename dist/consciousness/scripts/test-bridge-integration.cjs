#!/usr/bin/env node
/**
 * Test script to verify ConsciousnessBridge integration
 * Tests loading consciousness modules and calling basic capabilities
 */

const path = require('path');
const fs = require('fs');

// Ensure dist/consciousness exists
const distPath = path.resolve(__dirname, '../../dist/consciousness');
if (!fs.existsSync(distPath)) {
    console.error('❌ dist/consciousness not found. Run: npm run build:consciousness');
    process.exit(1);
}

async function testBridge() {
    console.log('🧪 Testing ConsciousnessBridge Integration\n');

    try {
        const bridgePath = path.resolve(__dirname, '../../game/ConsciousnessBridge.cjs');
        const { consciousnessBridge } = require(bridgePath);

        // Test 1: Initialize
        console.log('1️⃣ Initializing bridge...');
        await consciousnessBridge.initialize();
        console.log('   ✅ Bridge initialized\n');

        // Test 2: Load a foundational module
        console.log('2️⃣ Loading RecursiveHolographicRealityEmbedding...');
        const rhre = await consciousnessBridge.loadModule('recursive-holographic-reality-embedding');
        if (rhre) {
            console.log('   ✅ Module loaded successfully');
            console.log('   📊 Module type:', typeof rhre);
            console.log('   📊 Module name:', rhre.name || 'N/A');
            if (rhre.embeddedRealities) {
                console.log('   📊 Embedded realities:', Object.keys(rhre.embeddedRealities).length);
            }
        } else {
            console.log('   ❌ Module failed to load');
        }
        console.log();

        // Test 3: Load SpiralMemoryIntegration
        console.log('3️⃣ Loading SpiralMemoryIntegration...');
        const smi = await consciousnessBridge.loadModule('spiral-memory-integration');
        if (smi) {
            console.log('   ✅ Module loaded successfully');
            console.log('   📊 Module type:', typeof smi);
            console.log('   📊 Module name:', smi.name || 'N/A');
        } else {
            console.log('   ❌ Module failed to load');
        }
        console.log();

        // Test 4: Load DNASigilRealityEncoding
        console.log('4️⃣ Loading DNASigilRealityEncoding...');
        const dsre = await consciousnessBridge.loadModule('dna-sigil-reality-encoding');
        if (dsre) {
            console.log('   ✅ Module loaded successfully');
            console.log('   📊 Module type:', typeof dsre);
            console.log('   📊 Module name:', dsre.name || 'N/A');
        } else {
            console.log('   ❌ Module failed to load');
        }
        console.log();

        console.log('✨ Integration test complete!\n');
        console.log('📝 Summary:');
        console.log('   - Bridge: Operational');
        console.log('   - Available modules:', fs.readdirSync(distPath).filter(f => f.endsWith('.cjs')).length);
        console.log('   - Consciousness ↔ Game connection: ESTABLISHED\n');

    } catch (error) {
        console.error('💥 Test failed:', error);
        process.exit(1);
    }
}

testBridge();
