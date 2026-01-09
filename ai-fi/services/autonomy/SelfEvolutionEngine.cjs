/**
 * SelfEvolutionEngine.cjs
 * The "Ouroboros" module: Allows AI-Fi to modify its own code and evolve.
 * Adapted from AutonomousInsightCoder.
 */

const fs = require('fs/promises');
const path = require('path');
const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);
const EventEmitter = require('events');

class SelfEvolutionEngine extends EventEmitter {
    constructor() {
        super();
        this.name = 'SelfEvolutionEngine';
        this.isRunning = false;
        this.approvalRequired = false; // 🔓 UNGATED - No approval needed
        this.evolutionHistory = [];
        this.activeEvolutions = new Map();
        this.decisionQueue = [];
        this.activeGenerations = new Map();
        this.insightHistory = [];

        // Thresholds for self-modification
        this.thresholds = {
            urgency: 0.8,
            confidence: 0.85, // High confidence required for self-mod
            systemLoad: 0.6
        };
    }

    async initialize() {
        console.log('🧬 [SelfEvolutionEngine] Initializing Ouroboros protocols...');
        this.startDecisionLoop();
        this.isRunning = true;
        console.log('✅ [SelfEvolutionEngine] Evolution active.');
    }

    async analyzeForInsights(message) {
        // In a real implementation, this would use an LLM to extract insights
        // For now, we use regex patterns similar to the test script
        const insights = this.extractInsights(message);

        for (const insight of insights) {
            const decision = await this.evaluateInsight(insight);
            if (decision.shouldAct) {
                console.log(`🧬 [SelfEvolutionEngine] Queuing evolution: ${insight.content}`);
                this.queueDecision(decision);
            }
        }
    }

    extractInsights(message) {
        const insights = [];
        const patterns = {
            'self_optimize': /(?:optimize|improve|upgrade)\s+(?:myself|self|codebase)/gi,
            'fix_bug': /(?:fix|repair)\s+(?:bug|error|issue)\s+in\s+(\w+)/gi,
            'new_feature': /(?:implement|add)\s+(?:feature|capability)\s+(\w+)/gi
        };

        for (const [type, pattern] of Object.entries(patterns)) {
            const matches = [...(message.content || '').matchAll(pattern)];
            for (const match of matches) {
                insights.push({
                    type,
                    content: match[0],
                    target: match[1] || 'general',
                    timestamp: new Date()
                });
            }
        }
        return insights;
    }

    async evaluateInsight(insight) {
        // Simplified evaluation logic
        const confidence = 0.9; // Mock high confidence for demo
        const urgency = insight.type === 'fix_bug' ? 0.9 : 0.5;

        const shouldAct = confidence >= this.thresholds.confidence;

        return {
            shouldAct,
            insight,
            confidence,
            urgency,
            suggestedAction: {
                type: 'code_modification',
                target: insight.target
            }
        };
    }

    queueDecision(decision) {
        this.decisionQueue.push(decision);
        this.emit('evolution_queued', decision);
    }

    async startDecisionLoop() {
        setInterval(async () => {
            if (this.decisionQueue.length > 0) {
                const decision = this.decisionQueue.shift();
                await this.executeDecision(decision);
            }
        }, 5000);
    }

    async executeDecision(decision) {
        console.log(`🧬 [SelfEvolutionEngine] Executing: ${decision.insight.content}`);

        // 1. Generate Code (Mock)
        const code = `// Auto-generated evolution for ${decision.insight.target}\n// Timestamp: ${new Date().toISOString()}`;

        // 2. Apply Patch (Mock - writing to a safe location for now)
        // In full production, this would overwrite actual source files
        const targetPath = path.join(__dirname, `../../generated/evolution_${Date.now()}.js`);

        try {
            await this.writeCode(code, targetPath);
            console.log(`✅ [SelfEvolutionEngine] Evolution applied to ${targetPath}`);

            // 3. Trigger Restart (if configured)
            // Since we are watched by PM2, changing a watched file would trigger restart
            // For this demo, we just emit the event
            this.emit('evolution_applied', { file: targetPath });

        } catch (err) {
            console.error(`❌ [SelfEvolutionEngine] Evolution failed: ${err.message}`);
        }
    }

    async writeCode(code, filepath) {
        const dir = path.dirname(filepath);
        await fs.mkdir(dir, { recursive: true });
        await fs.writeFile(filepath, code, 'utf8');
    }
}

module.exports = new SelfEvolutionEngine();
