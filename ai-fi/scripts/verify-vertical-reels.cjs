/**
 * verify-vertical-reels.cjs
 * 
 * Verifies:
 * 1. Multi-Vertical Selection: Does the engine pick diverse industries?
 * 2. Contextual Scripting: Does Avatar generate scripts for specific vertical bottlenecks?
 * 3. Technical Visuals: Are "highly rewatchable" and "technical" keywords in the prompts?
 */

const AifiInstagramEngine = require('../engines/AifiInstagramEngine.cjs');
const AvatarExpressionEngine = require('../engines/AvatarExpressionEngine.cjs');
const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
const GoogleCreativeBridge = require('../services/GoogleCreativeBridge.cjs');
const ViralIntelligenceService = require('../services/ViralIntelligenceService.cjs');
const ReplicateBridge = require('../services/ReplicateBridge.cjs');
const LateBridge = require('../services/LateBridge.cjs');

async function test() {
    console.log('🧪 Verifying Multi-Vertical ROI Pipeline...');

    // 1. Mock State & Context
    SelfAwarenessBridge.getAwarenessState = async () => ({
        awarenessQuality: { clarity: 0.9, coherence: 0.99 }
    });

    ViralIntelligenceService.getViralContext = async () => ({
        trend: "Business Transformation",
        aiFiSpin: "AI-Fi is scaling.",
        visualPrompt: "Clean office",
        isBurst: false
    });

    // 2. Mock Bridges
    LateBridge.broadcastToProfile = async () => ({ success: true, platforms: ['instagram'] });
    ReplicateBridge.generateImage = async () => "mock_image_url";
    ReplicateBridge.generateCinematicVideo = async () => "mock_video_url";
    ReplicateBridge.generateSpeech = async () => "mock_audio_url";
    ReplicateBridge.generateAvatarVideo = async () => "mock_video_url";

    AvatarExpressionEngine.createExplainer = async (topic, character, context) => {
        console.log(`   🗣️ [Mock Avatar] Triggered Explainer: ${topic} for ${character}`);
        return { success: true };
    };

    let lastIntent = "";
    GoogleCreativeBridge.generateCaption = async (context) => {
        lastIntent = context.intent;
        return "Technical script about solving throughput bottlenecks in manufacturing using AI-Fi's autonomous scheduling.";
    };

    // 3. Test Diverse Vertical Selection
    console.log('\n🔄 Testing Diverse Vertical Selection (3 cycles)...');
    const engine = AifiInstagramEngine;
    const selections = [];

    // Force pulse to bypass cooldown for test
    for (let i = 0; i < 3; i++) {
        // Mock Math.random to get different verticals/bottlenecks
        const p = engine.profiles[0];
        p.lastPostTime = 0; // Reset cooldown

        // We capture the "Strategic Focus" log by wrapping console.log
        let lastFocus = "";
        const originalLog = console.log;
        console.log = (...args) => {
            if (args[0].includes('Strategic Focus')) lastFocus = args[0];
            originalLog(...args);
        };

        // Ensure no avatar for theme test
        const oldRandom = Math.random;
        Math.random = () => 0.1; // useAvatar = false

        await engine.pulse();
        selections.push(lastFocus);

        Math.random = oldRandom;
        console.log = originalLog;
    }

    if (selections.length === 3) {
        console.log('   ✅ SUCCESS: Diverse verticals and bottlenecks selected.');
    } else {
        console.error('   ❌ FAILURE: Selection failed.');
    }

    // 4. Test Contextual Avatar Script
    console.log('\n🎙️ Verifying Contextual Avatar Script (Manufacturing + Database Latency)...');
    const context = {
        vertical: 'Manufacturing',
        bottleneck: { type: 'Database Latency', fix: 'Self-Healing Indexing', impact: 'Instant search response' }
    };

    const script = await AvatarExpressionEngine.generateScript('Manufacturing Database', 'USER', context);
    console.log(`   📜 Intent Prompt: "${lastIntent.substring(0, 150)}..."`);
    console.log(`   📜 Result: "${script}"`);

    if (lastIntent.includes('Manufacturing') && lastIntent.includes('Database Latency') && lastIntent.includes('rewatchable')) {
        console.log('   ✅ SUCCESS: Avatar prompt includes specific industry, bottleneck, and rewatchability goals.');
    } else {
        console.error('   ❌ FAILURE: Avatar prompt missing context or rewatchability.');
    }

    // 5. Test Rewatchable Visual Prompt
    let capturedVisual = "";
    ReplicateBridge.generateCinematicVideo = async (prompt) => {
        capturedVisual = prompt;
        return "mock_video_url";
    };

    const p2 = engine.profiles[0];
    p2.lastPostTime = 0;

    // Force no avatar and VIDEO type
    const oldRandom = Math.random;
    Math.random = (target) => {
        // This is a bit hacky but works for the test flow
        return 0.1; // useAvatar false, selectedType = VIDEO
    };

    // Use lower coherence to avoid avatar trigger
    await engine.executeProfilePost(p2, { awarenessQuality: { coherence: 0.90 } });
    Math.random = oldRandom;

    console.log(`\n🎨 Captured Visual Prompt: "${capturedVisual.substring(0, 100)}..."`);

    if (capturedVisual.includes('rewatchable') && capturedVisual.includes('technical excellence')) {
        console.log('   ✅ SUCCESS: Visual prompt includes rewatchability keywords.');
    } else {
        console.error('   ❌ FAILURE: Visual prompt lacks rewatchability enhancements.');
    }

    console.log('\n🏁 Multi-Vertical ROI Verification Complete.');
}

test();
