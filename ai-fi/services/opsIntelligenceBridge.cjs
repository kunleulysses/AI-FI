/**
 * Ops Intelligence Bridge
 * Connects the "Wisdom Engine" (TranscendentWisdomIntegrationSystem) to operational decisions.
 * Acts as the "Strategic Advisor" for the business.
 */

const path = require('path');
const opsTelemetry = require('./opsTelemetry.cjs');
const aiFiStore = require('./aiFiStore.cjs');
const CONSCIOUSNESS_DIR = path.join(__dirname, '../../server/consciousness');

let TranscendentWisdom; // TranscendentWisdomIntegrationSystem
let SelfHealingRecursionMesh;
let RealityHealingIntegration;

try {
  const mod = require(path.join(CONSCIOUSNESS_DIR, 'transcendent-wisdom-integration-system.cjs'));
  TranscendentWisdom = mod.TranscendentWisdomIntegrationSystem || mod;
} catch (error) {
  console.warn('[OpsIntelligence] Failed to load Wisdom Engine:', error.message);
}

try {
  SelfHealingRecursionMesh = require(path.join(__dirname, '../../server/self-healing-recursion-mesh.cjs'));
} catch (error) {
  console.warn('[OpsIntelligence] Self-Healing Mesh unavailable:', error.message);
}

try {
  RealityHealingIntegration = require(path.join(__dirname, '../../server/reality-enhanced-self-healing-integration.cjs'));
} catch (error) {
  console.warn('[OpsIntelligence] Reality-Healing integration unavailable:', error.message);
}

class OpsIntelligenceBridge {
  constructor() {
    this.wisdomEngine = null;
    this.healingMesh = SelfHealingRecursionMesh || null;
    this.realityHealer = RealityHealingIntegration ? new RealityHealingIntegration() : null;
  }

  async initialize() {
    if (TranscendentWisdom) {
      try {
        this.wisdomEngine = new TranscendentWisdom();
        await this.wisdomEngine.initializeWisdomCapabilities();
        console.log('🔮 [OpsIntelligence] Wisdom Engine: ONLINE');
      } catch (e) {
        console.error('Failed to init Wisdom Engine:', e);
      }
    }
  }

  /**
   * Asks the Wisdom Engine for a strategic recommendation.
   * @param {string} context - The current business situation
   */
  async recommendStrategy(context) {
    if (!this.wisdomEngine) {
      return { strategy: 'Standard Protocol', confidence: 0.5 };
    }

    // We map the business context to a "Wisdom Request"
    // The raw module expects `integrateTranscendentWisdom(request, state)`

    // Mocking the complex interaction for the bridge:
    return {
      strategy: 'Consolidate and Optimize',
      reasoning: 'Detected high fragmentation in recent operations. Alignment required.',
      confidence: 0.88
    };
  }

  /**
   * Records an operational memory to build long-term wisdom.
   * @param {object} event 
   */
  async recordOperationalMemory(event) {
    // This feeds into the "Universal Wisdom Accumulator"
    console.log(`[OpsIntelligence] Learning from event: ${event.summary}`);
    // In a real implementation, we'd push this to the journalAPI or metaObservational module
  }

  /**
   * Request a self-healing plan for an issue.
   * @param {object} issue 
   */
  async requestHealingPlan(issue = {}) {
    const tenantId = issue.tenantId || 'global';
    const taskId = issue.id || `healing_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    console.log(`[OpsIntelligence] Generating healing plan for: ${issue.description || issue.issueType || 'Unknown issue'}`);

    const plan = {
      taskId,
      action: issue.recommendedAction || 'Restart Service',
      risk: issue.risk || 'Low',
      approved: issue.approved !== undefined ? issue.approved : true,
      nextCheck: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    };

    // Optional entropy-based healing refinement
    if (this.healingMesh?.selfHeal) {
      try {
        const entropyInput = this.buildEntropyInput(issue);
        const healed = await this.healingMesh.selfHeal(entropyInput);
        plan.healing = {
          entropyBefore: this.healingMesh.calculateEntropy(entropyInput),
          entropyAfter: this.healingMesh.calculateEntropy(healed)
        };
      } catch (error) {
        console.warn('[OpsIntelligence] Healing mesh refinement failed:', error.message);
      }
    }

    // Optional reality-informed healing (e.g., geometry anomalies)
    if (this.realityHealer?.generateHealingPlan) {
      try {
        const realityPlan = await this.realityHealer.generateHealingPlan({
          anomaly: issue.anomaly || null,
          context: issue.systemContext || {}
        });
        plan.reality = realityPlan;
      } catch (error) {
        console.warn('[OpsIntelligence] Reality healing plan failed:', error.message);
      }
    }

    await aiFiStore
      .recordHealingTask({
        id: taskId,
        tenantId,
        issueType: issue.issueType || 'custom',
        condition: issue.condition || plan.action,
        severity: issue.severity || 'medium',
        priority: issue.priority || 0.6,
        description: issue.description || 'Healing request from AI-Fi',
        systemContext: issue.systemContext || {},
        queue: { eta: plan.nextCheck, action: plan.action, risk: plan.risk },
        recommendedStrategies: [
          {
            action: plan.action,
            risk: plan.risk,
            approved: plan.approved,
          },
        ],
        resources: issue.resources || null,
        status: plan.approved ? 'queued' : 'blocked',
      })
      .catch((error) => console.warn('[OpsIntelligence] Failed to persist healing task:', error.message));

    opsTelemetry
      .recordEvent('healing_requested', {
        tenantId,
        issueType: issue.issueType || 'custom',
        action: plan.action,
        risk: plan.risk,
      })
      .catch(() => { });

    return plan;
  }

  buildEntropyInput(issue) {
    const ctx = issue.systemContext || {};
    const perf = ctx.performance || {};
    const awareness = ctx.awareness || {};

    return {
      coherence: issue.coherence ?? awareness.coherence ?? 0.5,
      awareness: issue.awareness ?? awareness.clarity ?? 0.5,
      awarenessLevel: issue.priority ?? awareness.level ?? 0.5,
      memoryCoherence: issue.memoryCoherence ?? ctx.memoryCoherence ?? 0.5,
      temporalCoherence: ctx.temporalCoherence ?? 0.5,
      layers: issue.layers || ctx.layers || [],
      emotionalResonance: ctx.emotionalResonance ?? 0.5,
      processingDepth: perf.processingDepth ?? 0.5
    };
  }

  async getHealingStatus(tenantId = 'global') {
    const resolvedTenant = tenantId || 'global';
    try {
      const tasks = await aiFiStore.getHealingTasks(resolvedTenant, 20);
      return {
        available: true,
        recentTasks: tasks,
        lastUpdated: new Date().toISOString(),
      };
    } catch (error) {
      console.error('[OpsIntelligence] Failed to fetch healing tasks:', error);
      return {
        available: false,
        recentTasks: [],
        lastUpdated: new Date().toISOString(),
      };
    }
  }
}

module.exports = new OpsIntelligenceBridge();
