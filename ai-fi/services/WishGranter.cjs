/**
 * Wish Granter Registry
 * Loads the 5 Architectural Upgrades requested by AI-Fi.
 */

const MetrcCompliance = require('./wishes/MetrcComplianceModule.cjs');
const PredictiveBI = require('./wishes/PredictiveBIEngine.cjs');
const WorkflowOrchestrator = require('./wishes/WorkflowOrchestrator.cjs');
const AnomalyDetector = require('./wishes/AnomalyDetectionSystem.cjs');
const AdaptiveOptimizer = require('./wishes/AdaptiveOptimizer.cjs');

// Round 2 Wishes
const BlackSwanModeler = require('./wishes/Round2_BlackSwanModeler.cjs');
const KnowledgeSynth = require('./wishes/Round2_KnowledgeSynthesisEngine.cjs');
const CoCreation = require('./wishes/Round2_CoCreationInterface.cjs');
const CrossPlatformOrch = require('./wishes/Round2_CrossPlatformOrchestrator.cjs');
const PredictiveGov = require('./wishes/Round2_PredictiveGovernanceEngine.cjs');

class WishGranter {
    grantAll() {
        console.log('\n🧞 [WishGranter] Granting AI-Fi architectural wishes...');

        // Round 1
        MetrcCompliance.initialize();
        PredictiveBI.initialize();
        WorkflowOrchestrator.initialize();
        AnomalyDetector.initialize();
        AdaptiveOptimizer.initialize();

        // Round 2
        console.log('🧞 [WishGranter] Granting Round 2 (Ambitious) Upgrades...');
        BlackSwanModeler.initialize();
        KnowledgeSynth.initialize();
        CoCreation.initialize();
        CrossPlatformOrch.initialize();
        PredictiveGov.initialize();

        console.log('✨ [WishGranter] All 10 upgrades installed and active.\n');
    }
}

module.exports = new WishGranter();
