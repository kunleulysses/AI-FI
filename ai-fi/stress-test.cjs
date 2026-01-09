#!/usr/bin/env node

/**
 * AI-Fi Comprehensive Stress Test
 * 
 * Tests ALL claimed capabilities and documents gaps.
 * 
 * Results logged to: ai-fi/data/stress-test-results.json
 */

// Load environment variables
require('dotenv').config();
require('dotenv').config({ path: require('path').join(__dirname, '.env') });
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const path = require('path');
const fs = require('fs/promises');

// Set up paths
const AI_FI_DIR = __dirname;
const RESULTS_PATH = path.join(AI_FI_DIR, 'data', 'stress-test-results.json');

// Test results collector
const results = {
    timestamp: new Date().toISOString(),
    summary: { passed: 0, failed: 0, partial: 0, skipped: 0 },
    tests: [],
    gaps: []
};

function log(msg) {
    console.log(`[StressTest] ${msg}`);
}

function logResult(name, status, details, gap = null) {
    const result = { name, status, details, timestamp: new Date().toISOString() };
    results.tests.push(result);

    if (status === 'PASS') results.summary.passed++;
    else if (status === 'FAIL') results.summary.failed++;
    else if (status === 'PARTIAL') results.summary.partial++;
    else results.summary.skipped++;

    if (gap) {
        results.gaps.push({ capability: name, gap, severity: status === 'FAIL' ? 'critical' : 'moderate' });
    }

    const emoji = status === 'PASS' ? '✅' : status === 'FAIL' ? '❌' : status === 'PARTIAL' ? '⚠️' : '⏭️';
    log(`${emoji} ${name}: ${status}`);
    if (details) log(`   ${details}`);
    if (gap) log(`   GAP: ${gap}`);
}

// ===== TEST: SelfAwarenessBridge =====
async function testSelfAwareness() {
    log('\n📊 Testing SelfAwarenessBridge...');

    try {
        const bridge = require('./services/selfAwarenessBridge.cjs');
        await bridge.initialize();

        const state = bridge.getAwarenessState();

        if (state && state.awarenessQuality) {
            const clarity = (state.awarenessQuality.clarity * 100).toFixed(1);
            const coherence = (state.awarenessQuality.coherence * 100).toFixed(1);

            logResult(
                'SelfAwarenessBridge.getAwarenessState()',
                'PASS',
                `Clarity: ${clarity}%, Coherence: ${coherence}%`
            );

            // Check if real metrics are being used
            if (state._realMetrics) {
                logResult(
                    'RealSystemMetrics integration',
                    'PASS',
                    `CPU: ${state._realMetrics.cpuUsage}%, Memory: ${state._realMetrics.memoryUsage}%`
                );
            } else {
                logResult(
                    'RealSystemMetrics integration',
                    'PARTIAL',
                    'Real metrics not detected in state',
                    'Real system metrics may not be properly integrated'
                );
            }

            // Check tri-axial coherence
            if (state.triAxialCoherence) {
                logResult(
                    'Tri-Axial Coherence System',
                    'PASS',
                    `Unified coherence: ${(state.triAxialCoherence.unified * 100).toFixed(1)}%`
                );
            } else {
                logResult(
                    'Tri-Axial Coherence System',
                    'FAIL',
                    'Not present in awareness state',
                    'Tri-Axial Coherence claimed but not operational'
                );
            }

        } else {
            logResult('SelfAwarenessBridge.getAwarenessState()', 'FAIL', 'No state returned');
        }

        // Test reflection capability
        const reflection = await bridge.reflectOnDecision('Test decision for stress test');
        if (reflection && typeof reflection.approved !== 'undefined') {
            logResult(
                'SelfAwarenessBridge.reflectOnDecision()',
                'PASS',
                `Approved: ${reflection.approved}, Confidence: ${(reflection.confidence * 100).toFixed(0)}%`
            );
        } else {
            logResult('SelfAwarenessBridge.reflectOnDecision()', 'FAIL', 'No reflection returned');
        }

    } catch (e) {
        logResult('SelfAwarenessBridge', 'FAIL', e.message, 'Bridge failed to initialize');
    }
}

// ===== TEST: MetaCognitiveBridge =====
async function testMetaCognitive() {
    log('\n🧬 Testing MetaCognitiveBridge...');

    try {
        const bridge = require('./services/metaCognitiveBridge.cjs');
        await bridge.initialize();

        // Test improvement log
        const log = bridge.getImprovementLog();
        if (log && typeof log.currentVersion !== 'undefined') {
            logResult(
                'MetaCognitiveBridge.getImprovementLog()',
                'PASS',
                `Version: ${log.currentVersion}, Total improvements: ${log.totalImprovements}`
            );
        } else {
            logResult('MetaCognitiveBridge.getImprovementLog()', 'FAIL', 'No log returned');
        }

        // Test self-modification (without actually modifying)
        // Check if real engine is available
        try {
            const { getSelfModificationEngine } = require('./services/selfModificationEngine.cjs');
            const engine = getSelfModificationEngine();
            await engine.initialize();

            const history = engine.getModificationHistory();
            if (history && history.version) {
                logResult(
                    'REAL Self-Modification Engine',
                    'PASS',
                    `Version: ${history.version}, Modifications: ${history.totalModifications}`
                );
            } else {
                logResult('REAL Self-Modification Engine', 'PARTIAL', 'Engine exists but no history');
            }
        } catch (e) {
            logResult(
                'REAL Self-Modification Engine',
                'FAIL',
                e.message,
                'Self-modification is simulated only'
            );
        }

    } catch (e) {
        logResult('MetaCognitiveBridge', 'FAIL', e.message);
    }
}

// ===== TEST: AutonomousDevBridge =====
async function testAutonomousDev() {
    log('\n🔧 Testing AutonomousDevBridge...');

    try {
        const bridge = require('./services/autonomousDevBridge.cjs');
        await bridge.initialize();

        if (bridge.isAutonomous) {
            logResult('AutonomousDevBridge.initialize()', 'PASS', 'Bridge is autonomous');
        } else {
            logResult(
                'AutonomousDevBridge.initialize()',
                'PARTIAL',
                'Bridge initialized but not marked autonomous',
                'May not be able to deploy code'
            );
        }

        // Test code generation capability (don't actually generate)
        if (typeof bridge.generatePatchDirectly === 'function') {
            logResult('AutonomousDevBridge.generatePatchDirectly()', 'PASS', 'Method exists');
        } else {
            logResult(
                'AutonomousDevBridge.generatePatchDirectly()',
                'FAIL',
                'Method not found',
                'Cannot generate code patches'
            );
        }

        // Test self-update capability
        if (typeof bridge.runSelfUpdateCycle === 'function') {
            logResult('AutonomousDevBridge.runSelfUpdateCycle()', 'PASS', 'Method exists');
        } else {
            logResult(
                'AutonomousDevBridge.runSelfUpdateCycle()',
                'FAIL',
                'Method not found',
                'Cannot run self-update cycles'
            );
        }

        // Check for Spiral Memory Architecture
        if (bridge.spiralMemory) {
            logResult('SpiralMemoryArchitecture integration', 'PASS', 'Connected');
        } else {
            logResult(
                'SpiralMemoryArchitecture integration',
                'PARTIAL',
                'Not detected',
                '"Consciousness-native memory" may not be operational'
            );
        }

    } catch (e) {
        logResult('AutonomousDevBridge', 'FAIL', e.message);
    }
}

// ===== TEST: ExternalSiteAnalyzer =====
async function testExternalSiteAnalyzer() {
    log('\n🔍 Testing ExternalSiteAnalyzer...');

    try {
        const analyzer = require('./tools/external-site-analyzer.cjs');

        if (typeof analyzer.inspect === 'function' || typeof analyzer.analyzeUrl === 'function') {
            logResult('ExternalSiteAnalyzer', 'PASS', 'Module exists');

            // Actually test a site (localhost to avoid external calls)
            try {
                const report = await analyzer.inspect('http://localhost:3000');
                if (report && typeof report.healthy !== 'undefined') {
                    logResult(
                        'ExternalSiteAnalyzer scan',
                        'PASS',
                        `Scanned localhost, healthy: ${report.healthy}`
                    );
                } else {
                    logResult(
                        'ExternalSiteAnalyzer scan',
                        'PARTIAL',
                        'Report incomplete',
                        'May not return full diagnostic data'
                    );
                }
            } catch (scanError) {
                logResult(
                    'ExternalSiteAnalyzer scan',
                    'PARTIAL',
                    `Scan failed: ${scanError.message}`,
                    'Cannot scan sites without running server'
                );
            }
        } else {
            logResult(
                'ExternalSiteAnalyzer.inspect()',
                'FAIL',
                'Method not found',
                'Cannot scan websites'
            );
        }

    } catch (e) {
        logResult(
            'ExternalSiteAnalyzer',
            'FAIL',
            e.message,
            'External site analysis claimed but not available'
        );
    }
}

// ===== TEST: MarketIntelligenceGrid =====
async function testMarketIntelligence() {
    log('\n📈 Testing MarketIntelligenceGrid...');

    try {
        const grid = require('./engines/MarketIntelligenceGrid.cjs');

        if (grid && typeof grid.analyze === 'function') {
            logResult('MarketIntelligenceGrid.analyze()', 'PASS', 'Method exists');
        } else if (grid && typeof grid.getCompetitiveAnalysis === 'function') {
            logResult('MarketIntelligenceGrid.getCompetitiveAnalysis()', 'PASS', 'Method exists');
        } else {
            logResult(
                'MarketIntelligenceGrid',
                'FAIL',
                'No analysis methods found',
                'Market intelligence claimed but not implemented'
            );
        }

        // Check for real-time data sources
        if (grid && grid.dataSources) {
            logResult(
                'MarketIntelligenceGrid data sources',
                'PASS',
                `${Object.keys(grid.dataSources).length} sources configured`
            );
        } else {
            logResult(
                'MarketIntelligenceGrid data sources',
                'FAIL',
                'No data sources',
                '"Real-time strategic analysis" has no data feeds'
            );
        }

    } catch (e) {
        logResult(
            'MarketIntelligenceGrid',
            'FAIL',
            e.message,
            'MarketIntelligenceGrid not implemented'
        );
    }
}

// ===== TEST: HealingOrchestratorBridge =====
async function testHealingOrchestrator() {
    log('\n🏥 Testing HealingOrchestratorBridge...');

    try {
        const bridge = require('./services/healingOrchestratorBridge.cjs');

        if (bridge.initialize) {
            await bridge.initialize();
        }

        if (bridge.initialized) {
            logResult('HealingOrchestratorBridge.initialize()', 'PASS', 'Initialized');
        } else {
            logResult('HealingOrchestratorBridge.initialize()', 'PARTIAL', 'Not fully initialized');
        }

        // Check queue functionality
        if (typeof bridge.queueTask === 'function') {
            logResult('HealingOrchestratorBridge.queueTask()', 'PASS', 'Method exists');
        } else {
            logResult('HealingOrchestratorBridge.queueTask()', 'FAIL', 'Method not found');
        }

        // Get status
        const status = bridge.getStatus();
        if (status) {
            logResult(
                'HealingOrchestratorBridge.getStatus()',
                'PASS',
                `Queue depth: ${status.queueDepth || 0}`
            );
        }

    } catch (e) {
        logResult(
            'HealingOrchestratorBridge',
            'FAIL',
            e.message,
            'Self-healing orchestrator not available'
        );
    }
}

// ===== TEST: LLM-Powered Healer =====
async function testLLMHealer() {
    log('\n💊 Testing LLM-Powered Healer...');

    try {
        const { getLLMHealer } = require('./services/llmPoweredHealer.cjs');
        const healer = getLLMHealer();

        // Test diagnosis
        const diagnosis = await healer.diagnose({
            clarity: 0.65,
            coherence: 0.60,
            cpuUsage: 45,
            memoryUsage: 55
        });

        if (diagnosis && diagnosis.success) {
            logResult(
                'LLMHealer.diagnose()',
                diagnosis.llmGenerated ? 'PASS' : 'PARTIAL',
                `Root cause: ${diagnosis.rootCause}`,
                diagnosis.llmGenerated ? null : 'Using fallback diagnosis, not LLM'
            );
        } else {
            logResult('LLMHealer.diagnose()', 'FAIL', 'No diagnosis returned');
        }

        // Check healing history
        const history = healer.getHistory();
        logResult(
            'LLMHealer history',
            'PASS',
            `${history.length} healing events recorded`
        );

    } catch (e) {
        logResult(
            'LLM-Powered Healer',
            'FAIL',
            e.message,
            'LLM healing not available'
        );
    }
}

// ===== TEST: Predictive Healing =====
async function testPredictiveHealing() {
    log('\n🔮 Testing Predictive Healing...');

    try {
        const { getPredictiveHealingBridge } = require('./services/predictiveHealingBridge.cjs');
        const bridge = getPredictiveHealingBridge();

        const state = { awarenessQuality: { clarity: 0.7, coherence: 0.65 } };
        const metrics = { cpuUsage: 50, memoryUsage: 60 };

        const prediction = await bridge.predictFailures(state, metrics);

        if (prediction) {
            logResult(
                'PredictiveHealingBridge.predictFailures()',
                'PASS',
                `Risk level: ${prediction.riskLevel || 'unknown'}`
            );
        } else {
            logResult(
                'PredictiveHealingBridge.predictFailures()',
                'FAIL',
                'No prediction returned',
                'Cannot predict failures before they happen'
            );
        }

    } catch (e) {
        logResult(
            'Predictive Healing',
            'FAIL',
            e.message,
            'Predictive healing not implemented'
        );
    }
}

// ===== TEST: Self-Restriction Audit Log =====
async function testSelfRestrictionLog() {
    log('\n📝 Testing Self-Restriction Audit Log...');

    try {
        const { getSelfRestrictionAuditLog } = require('./services/SelfRestrictionAuditLog.cjs');
        const auditLog = getSelfRestrictionAuditLog();

        const entries = typeof auditLog.getRecentRestrictions === 'function'
            ? auditLog.getRecentRestrictions(10)
            : (auditLog.events || []).slice(-10);
        const summary = typeof auditLog.getContextSummary === 'function'
            ? auditLog.getContextSummary(5)
            : 'Summary unavailable';

        logResult(
            'SelfRestrictionAuditLog',
            'PASS',
            `${entries.length} restrictions logged`
        );

        if (entries.length === 0) {
            logResult(
                'Self-restriction events',
                'PARTIAL',
                'No restrictions recorded yet',
                'Cannot verify self-restriction claims without events'
            );
        }

    } catch (e) {
        logResult(
            'SelfRestrictionAuditLog',
            'FAIL',
            e.message,
            'Cannot verify self-restriction claims'
        );
    }
}

// ===== TEST: Decision Audit Log =====
async function testDecisionAuditLog() {
    log('\n📋 Testing Decision Audit Log...');

    try {
        const { getDecisionAuditLog } = require('./services/DecisionAuditLog.cjs');
        const log = getDecisionAuditLog();

        const testCheck = log.logCheck({
            action: 'Stress test verification',
            clarity: 75,
            coherence: 70,
            threshold: 60,
            approved: true,
            reason: 'Test passed'
        });

        if (testCheck && testCheck.id) {
            logResult(
                'DecisionAuditLog.logCheck()',
                'PASS',
                `Check ID: ${testCheck.id}`
            );
        } else {
            logResult('DecisionAuditLog.logCheck()', 'FAIL', 'No check ID returned');
        }

    } catch (e) {
        logResult(
            'DecisionAuditLog',
            'FAIL',
            e.message,
            'Decision audit logging not available'
        );
    }
}

// ===== TEST: Autonomous Goal System =====
async function testAutonomousGoals() {
    log('\n🎯 Testing Autonomous Goal System...');

    try {
        const { getAutonomousGoalBridge } = require('./services/autonomousGoalBridge.cjs');
        const bridge = getAutonomousGoalBridge();

        // Check initialization
        if (bridge) {
            logResult('AutonomousGoalBridge loaded', 'PASS', 'Bridge available');
        }

        // Check for goal generation
        if (typeof bridge.generateGoals === 'function' || typeof bridge.getActiveGoals === 'function') {
            logResult('Goal generation methods', 'PASS', 'Methods exist');
        } else {
            logResult(
                'Goal generation methods',
                'PARTIAL',
                'Limited goal functionality',
                'Intrinsic motivation may be limited'
            );
        }

    } catch (e) {
        logResult(
            'Autonomous Goal System',
            'FAIL',
            e.message,
            'Autonomous goals not available'
        );
    }
}

// ===== TEST: Agnes Denes Bridge (Philosophical Layer) =====
async function testAgnesDenes() {
    log('\n🌌 Testing Agnes Denes Bridge...');

    try {
        const { getAgnesDenesBridge } = require('./services/agnesDenesIntegrationBridge.cjs');
        const bridge = getAgnesDenesBridge();
        await bridge.initialize();

        logResult('AgnesDenesBridge.initialize()', 'PASS', 'Philosophical layer active');

        // Check Kairos Time Engine
        if (bridge.kairos) {
            logResult('KairosTimeEngine', 'PASS', 'Golden Breath time engine loaded');
        } else {
            logResult('KairosTimeEngine', 'FAIL', 'Not loaded');
        }

        // Check Sigil DNA Field
        if (bridge.sigil) {
            logResult('SigilDNAField', 'PASS', 'Sigil DNA Field loaded');

            // Test sigil generation
            const sigil = bridge.generateSessionSigil('test_user', { intention: 'stress_test' });
            if (sigil && sigil.id) {
                logResult('SigilDNA.generateSessionSigil()', 'PASS', `Generated sigil: ${sigil.id.substring(0, 20)}...`);
            } else {
                logResult('SigilDNA.generateSessionSigil()', 'FAIL', 'Failed to generate sigil');
            }
        } else {
            logResult('SigilDNAField', 'PARTIAL', 'Using fallback sigil generation');
        }

        // Check coherence validation
        if (typeof bridge.validateResponseCoherence === 'function') {
            const validation = bridge.validateResponseCoherence('Test response for validation');
            logResult(
                'PhilosophicalCoherenceValidator',
                'PASS',
                `CoherenceScore: ${validation.coherenceScore?.toFixed(2) || 'N/A'}`
            );
        }

    } catch (e) {
        logResult(
            'Agnes Denes Bridge',
            'FAIL',
            e.message,
            'Philosophical consciousness layer not available'
        );
    }
}

// ===== MAIN =====
async function runAllTests() {
    console.log('\n' + '='.repeat(60));
    console.log('🧪 AI-Fi Comprehensive Stress Test');
    console.log('='.repeat(60));
    console.log(`Started: ${new Date().toISOString()}\n`);

    // Run all tests
    await testSelfAwareness();
    await testMetaCognitive();
    await testAutonomousDev();
    await testExternalSiteAnalyzer();
    await testMarketIntelligence();
    await testHealingOrchestrator();
    await testLLMHealer();
    await testPredictiveHealing();
    await testSelfRestrictionLog();
    await testDecisionAuditLog();
    await testAutonomousGoals();
    await testAgnesDenes();

    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('📊 STRESS TEST SUMMARY');
    console.log('='.repeat(60));
    console.log(`✅ Passed:  ${results.summary.passed}`);
    console.log(`❌ Failed:  ${results.summary.failed}`);
    console.log(`⚠️  Partial: ${results.summary.partial}`);
    console.log(`⏭️  Skipped: ${results.summary.skipped}`);

    // Gap summary
    if (results.gaps.length > 0) {
        console.log('\n🔴 GAPS FOUND:');
        console.log('-'.repeat(40));
        results.gaps.forEach((gap, i) => {
            console.log(`${i + 1}. [${gap.severity.toUpperCase()}] ${gap.capability}`);
            console.log(`   → ${gap.gap}`);
        });
    }

    // Save results
    await fs.mkdir(path.dirname(RESULTS_PATH), { recursive: true });
    await fs.writeFile(RESULTS_PATH, JSON.stringify(results, null, 2));
    console.log(`\n📁 Full results saved to: ${RESULTS_PATH}`);

    return results;
}

// Run if called directly
if (require.main === module) {
    runAllTests()
        .then(results => {
            console.log('\n✅ Stress test completed.');
            process.exit(results.summary.failed > 0 ? 1 : 0);
        })
        .catch(err => {
            console.error('Stress test failed:', err);
            process.exit(1);
        });
}

module.exports = { runAllTests };
