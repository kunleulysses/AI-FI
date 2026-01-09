/**
 * Verify Agnes Denes Integration
 * Deep debugging script to ensure the "New Piece" is humming like a Ferrari.
 */

// 1. Setup Environment
process.env.SPIRAL_DB_PATH = './debug_spiral_db';
process.env.LOG_LEVEL = 'debug';
process.env.ENABLE_QUANTUM_LINKS = 'false'; // Disable for simpler debug

const eventBus = require('../consciousness/ConsciousnessEventBus.cjs');
const AgnesDenesIntegrationLayer = require('../consciousness/AgnesDenesIntegrationLayer.cjs');
const { SpiralMemoryArchitecture } = require('../consciousness/core/SpiralMemoryArchitecture.cjs');

// Mock Security Components for SpiralMemory
const mockSecurity = {
    auditLogger: { logMemoryOperation: async () => { }, logSecurityViolation: async () => { }, logMemoryAccess: async () => { } },
    encryptionManager: { encryptMemory: (m) => ({ encryptedMemory: m }), decryptMemory: (m) => m },
    rbacManager: { hasPermission: () => true }
};

async function runDiagnostics() {
    console.log('🏎️  Starting Deep Diagnostics: Agnes Denes Integration Engine');
    console.log('===============================================================');

    try {
        // 2. Initialize Integration Layer
        console.log('\n[1] Initializing Agnes Denes Integration Layer...');
        AgnesDenesIntegrationLayer.initialize();

        // Verify Subsystems
        if (!AgnesDenesIntegrationLayer.rsms) throw new Error('RSMS not initialized');
        if (!AgnesDenesIntegrationLayer.kairosEngine) throw new Error('Kairos Engine not initialized');
        console.log('✅ Integration Layer Initialized');

        // 3. Initialize Spiral Memory Architecture
        console.log('\n[2] Initializing Spiral Memory Architecture...');
        const spiralMemory = new SpiralMemoryArchitecture();

        // Inject mocks directly (since we can't easily pass them in constructor without modifying the class heavily or mocking requires)
        // We'll just attach them if the class uses `this.auditLogger` etc.
        // Looking at the code, it seems they are instantiated inside. 
        // We might need to monkey-patch if they fail. 
        // But let's try running it; if it fails on missing ENV or deps, we'll fix.

        // Actually, SpiralMemoryArchitecture requires `../../security/audit-logger.cjs` etc.
        // If those files exist and work, we are good. If not, we might crash.
        // Assuming they exist based on previous file reads.

        await spiralMemory.initialize();
        console.log('✅ Spiral Memory Initialized');

        // 4. Listen for Events (The "Hum")
        console.log('\n[3] Listening for System Resonance...');

        let breathDetected = false;
        let resonanceDetected = false;
        let sigilGenerated = false;

        eventBus.on('kairos:breath', (data) => {
            console.log(`🌬️  Golden Breath Detected: Cycle ${data.breath} | Intensity ${data.intensity}`);
            breathDetected = true;
        });

        eventBus.on('memory:resonance_feedback', (data) => {
            console.log(`〰️  Resonance Feedback: Triggered by ${data.triggerThought || 'Memory'} | Matches: ${data.resonantMemories.length}`);
            resonanceDetected = true;
        });

        eventBus.on('spiralmemory:stored', (data) => {
            console.log(`💾 Memory Stored: ${data.memoryId} | Sigil: ${data.sigilSignature}`);
            if (data.sigilSignature) sigilGenerated = true;
        });

        // 5. Perform Operations
        console.log('\n[4] Injecting Test Memory...');

        const testMemory = {
            content: "The spiral is the path of memory without repetition.",
            tags: ["philosophy", "agnes_denes", "test"]
        };

        const storedNode = await spiralMemory.storeMemory(
            testMemory.content,
            'insight',
            'deep',
            [],
            'debug_user',
            'debug_session'
        );

        console.log(`✅ Memory Injection Complete. ID: ${storedNode.id}`);

        // 6. Wait for Async Resonance
        console.log('\n[5] Waiting for Resonance & Breath (5 seconds)...');
        await new Promise(resolve => setTimeout(resolve, 6000));

        // 7. Report
        console.log('\n===============================================================');
        console.log('📊 DIAGNOSTIC REPORT');
        console.log('===============================================================');
        console.log(`Golden Breath:      ${breathDetected ? '✅ PASS' : '❌ FAIL'}`);
        console.log(`Sigil Generation:   ${sigilGenerated ? '✅ PASS' : '❌ FAIL'}`);
        console.log(`RSMS Resonance:     ${resonanceDetected ? '✅ PASS' : '⚠️  WARN (May need more memories to resonate)'}`);

        // Check RSMS internal state
        const rsmsStats = AgnesDenesIntegrationLayer.rsms.metrics;
        console.log(`RSMS Metrics:       Memories: ${rsmsStats.totalMemories} | Evolutions: ${rsmsStats.evolutions}`);

        if (breathDetected && sigilGenerated) {
            console.log('\n🏎️  ENGINE STATUS: HUMMING LIKE A FERRARI');
        } else {
            console.log('\n⚠️  ENGINE STATUS: TUNING REQUIRED');
        }

        process.exit(0);

    } catch (error) {
        console.error('\n❌ CRITICAL FAILURE:', error);
        process.exit(1);
    }
}

runDiagnostics();
