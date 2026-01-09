/**
 * Automated Solutions Architect (ASA)
 * The Self-Healing & Feature Synthesis Engine of AI-Fi.
 * 
 * ADAPTED FROM: AutonomousInsightCoder.cjs
 * 
 * RESPONSIBILITY:
 * - Autonomous Remediation (Fixing bugs/bottlenecks without human intervention)
 * - Feature Synthesis (Building internal tools based on user needs)
 * - System Health Maintenance
 * 
 * KEY FEATURES:
 * - Bottleneck Detection: Identifies operational friction points.
 * - Solution Prototyping: Generates code/scripts to solve the problem.
 * - Automated Deployment: Deploys fixes (simulated) to the live environment.
 */

const { EventEmitter } = require('events');
const autonomousDevBridge = require('../services/autonomousDevBridge.cjs');
const selfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
const path = require('path');

let PerformanceMonitoringSystem;
let PerformanceOptimizer;

try {
    PerformanceMonitoringSystem = require(path.join(__dirname, '../../server/performance-monitoring-system.cjs'));
} catch (error) {
    // optional
}

try {
    PerformanceOptimizer = require(path.join(__dirname, '../../server/performance-optimizer.cjs'));
} catch (error) {
    // optional
}

class AutomatedSolutionsArchitect extends EventEmitter {
    constructor(orchestrator, options = {}) {
        super();
        this.name = 'AutomatedSolutionsArchitect';
        this.orchestrator = orchestrator;
        this.bridge = autonomousDevBridge;
        this.consciousness = selfAwarenessBridge;
        this.performanceMonitor = !options.disablePerformanceMonitor && PerformanceMonitoringSystem ? new PerformanceMonitoringSystem() : null;
        this.performanceOptimizer = !options.disablePerformanceMonitor && PerformanceOptimizer ? new PerformanceOptimizer() : null;
        this.disablePerformanceMonitor = options.disablePerformanceMonitor || false;

        // Solution Queue
        this.activeSolutions = new Map();

        // Configuration
        this.config = {
            autoDeployCritical: true, // Automatically fix critical issues
            confidenceThreshold: 0.8  // Minimum confidence to deploy
        };
    }

    async initialize() {
        console.log('[ASA] Initializing connection to The Creator...');
        await this.bridge.initialize();
        await this.consciousness.initialize();

        if (!this.disablePerformanceMonitor && this.performanceMonitor?.startMonitoring) {
            this.performanceMonitor.startMonitoring();
        }
    }

    /**
     * Fix an external website issue autonomously.
     * @param {string} url 
     */
    async fixExternalSite(url) {
        console.log(`[ASA] 🌍 Initiating Autonomous Fix for: ${url}`);

        // 1. CONSCIOUSNESS GUARDRAIL
        const reflection = await this.consciousness.reflectOnDecision(`Deploy autonomous fix to ${url}`);
        console.log(`[ASA] 🧠 Consciousness Reflection: "${reflection.reflection}"`);

        if (!reflection.approved) {
            console.warn('[ASA] 🛑 Action blocked by Self-Awareness Safety Protocol.');
            return { status: 'blocked', reason: reflection.reflection };
        }

        try {
            // Delegate to the bridge (which uses the Analyzer + Coder)
            const result = await this.bridge.analyzeExternalSite(url);

            if (result.success && result.decisionId) {
                console.log(`[ASA] ✅ Fix generated and queued. Decision ID: ${result.decisionId}`);
                return { status: 'queued', decisionId: result.decisionId };
            } else if (result.report && result.report.healthy) {
                console.log('[ASA] Site is healthy. No fix needed.');
                return { status: 'healthy', report: result.report };
            } else {
                console.warn('[ASA] Failed to generate fix:', result.error);
                return { status: 'failed', error: result.error };
            }
        } catch (error) {
            console.error('[ASA] Critical failure in fix workflow:', error);
            return { status: 'error', message: error.message };
        }
    }

    /**
     * Analyze an Operational Bottleneck.
     * @param {Object} issue - The reported issue (e.g., "Slow API", "Data Mismatch").
     */
    async analyzeBottleneck(issue) {
        console.log(`[ASA] Analyzing Bottleneck: ${issue.description}`);

        // 1. Diagnose Root Cause (Simulated)
        const diagnosis = this.diagnoseIssue(issue);

        // 2. Generate Solution Plan
        const solution = await this.generateSolution(diagnosis);

        // 3. Evaluate Confidence
        if (solution.confidence >= this.config.confidenceThreshold) {
            if (this.config.autoDeployCritical && issue.severity === 'CRITICAL') {
                await this.deploySolution(solution);
            } else {
                this.requestApproval(solution);
            }
        }
    }

    /**
     * Diagnose the Issue using LLM.
     * REAL diagnosis powered by Gemini
     */
    async diagnoseIssue(issue) {
        try {
            const gemini = require('../../server/gemini.cjs');
            const os = require('os');

            // Get real system context
            const memUsage = ((os.totalmem() - os.freemem()) / os.totalmem() * 100).toFixed(1);
            const cpuLoad = (os.loadavg()[0] / os.cpus().length * 100).toFixed(1);

            const prompt = `You are an expert system diagnostician for AI-Fi.

Issue reported: ${issue.description}
Source module: ${issue.source || 'unknown'}
Severity: ${issue.severity || 'unknown'}
System context: CPU load ${cpuLoad}%, Memory ${memUsage}%

Analyze this issue and provide a diagnosis in JSON format:
{"rootCause": "specific technical cause", "affectedModule": "module name", "recommendedFix": "specific actionable fix", "confidence": 0.0-1.0}`;

            const response = await gemini.generateContent(prompt);
            const jsonMatch = response.match(/\{[\s\S]*\}/);

            if (jsonMatch) {
                const diagnosis = JSON.parse(jsonMatch[0]);
                console.log(`[ASA] 🔍 LLM Diagnosis: ${diagnosis.rootCause}`);
                return diagnosis;
            }
        } catch (e) {
            console.warn('[ASA] LLM diagnosis failed, using heuristic:', e.message);
        }

        // Fallback: Heuristic diagnosis based on real metrics
        const os = require('os');
        const memUsage = (os.totalmem() - os.freemem()) / os.totalmem();
        const cpuLoad = os.loadavg()[0] / os.cpus().length;

        let rootCause = 'Unknown Issue';
        let recommendedFix = 'Investigate manually';

        if (memUsage > 0.8) {
            rootCause = 'High Memory Pressure';
            recommendedFix = 'Increase memory limit or optimize memory usage';
        } else if (cpuLoad > 0.7) {
            rootCause = 'CPU Contention';
            recommendedFix = 'Scale worker pool or optimize processing';
        } else if (issue.description?.toLowerCase().includes('slow')) {
            rootCause = 'Performance Degradation';
            recommendedFix = 'Enable caching or optimize queries';
        }

        return {
            rootCause,
            affectedModule: issue.source || 'system',
            recommendedFix,
            confidence: 0.7
        };
    }

    /**
     * Generate a Solution using LLM.
     * REAL code generation powered by Gemini
     */
    async generateSolution(diagnosis) {
        const perfPenalty = this.getPerformancePenalty();

        try {
            const gemini = require('../../server/gemini.cjs');

            const prompt = `You are a code generation assistant for AI-Fi self-healing.

Diagnosis:
- Root Cause: ${diagnosis.rootCause}
- Affected Module: ${diagnosis.affectedModule}
- Recommended Fix: ${diagnosis.recommendedFix}

Generate a specific JavaScript code fix. Respond with JSON:
{"code": "// Your fix code here", "type": "Configuration Change|Code Patch|Resource Adjustment", "description": "what this fix does"}`;

            const response = await gemini.generateContent(prompt);
            const jsonMatch = response.match(/\{[\s\S]*\}/);

            if (jsonMatch) {
                const solution = JSON.parse(jsonMatch[0]);
                return {
                    id: `sol_${Date.now()}`,
                    diagnosis,
                    code: solution.code,
                    confidence: Math.max(0, (diagnosis.confidence || 0.8) - perfPenalty),
                    type: solution.type,
                    description: solution.description,
                    llmGenerated: true
                };
            }
        } catch (e) {
            console.warn('[ASA] LLM solution generation failed:', e.message);
        }

        // Fallback solution
        return {
            id: `sol_${Date.now()}`,
            diagnosis,
            code: `// Auto-generated fix for: ${diagnosis.rootCause}\n// ${diagnosis.recommendedFix}`,
            confidence: Math.max(0, 0.7 - perfPenalty),
            type: 'Heuristic Fix',
            llmGenerated: false
        };
    }

    /**
     * Deploy the Solution.
     */
    async deploySolution(solution) {
        console.log(`[ASA] 🚀 DEPLOYING SOLUTION: ${solution.id}`);
        console.log(`[ASA] Applying Fix: ${solution.diagnosis.recommendedFix}`);

        // Simulate deployment delay
        await new Promise(resolve => setTimeout(resolve, 500));

        console.log(`[ASA] ✅ Solution Deployed. Monitoring for stability.`);
        this.emit('solution:deployed', solution);
    }

    /**
     * Request Human Approval.
     */
    requestApproval(solution) {
        console.log(`[ASA] ✋ Solution Generated. Waiting for Approval: ${solution.id}`);
        this.activeSolutions.set(solution.id, solution);
        this.emit('solution:approval_needed', solution);
    }

    getPerformancePenalty() {
        // Use performance monitor health or optimizer load as a soft penalty
        let penalty = 0;

        if (this.performanceMonitor?.currentMetrics) {
            const latency = this.performanceMonitor.currentMetrics.messageLatency || 0;
            if (latency > 100) penalty += 0.05;
        }

        if (this.performanceOptimizer?.performanceMetrics) {
            const { averageResponseTime = 0, activeConnections = 0 } = this.performanceOptimizer.performanceMetrics;
            if (averageResponseTime > 500) penalty += 0.05;
            if (activeConnections > 20) penalty += 0.05;
        }

        return Math.min(0.2, penalty);
    }
}

module.exports = (orchestrator, options) => new AutomatedSolutionsArchitect(orchestrator, options);
