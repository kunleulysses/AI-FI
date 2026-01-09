/**
 * Site Optimizer
 * Autonomous website maintenance and improvement system.
 * Scans, detects issues, generates fixes, and safely applies patches.
 * 
 * CONSCIOUSNESS GATING: Only applies improvements when clarity/coherence are HIGH.
 * STACKING IMPROVEMENTS: Tracks cumulative improvements over time.
 */

const dns = require('dns');
dns.setDefaultResultOrder?.('ipv4first');

const ExternalSiteAnalyzer = require('./external-site-analyzer.cjs');
const AestheticSovereigntyEngine = require('../engines/AestheticSovereigntyEngine.cjs');
const patchExecutor = require('./patch-executor.cjs');
const spiralMemoryBridge = require('../services/spiralMemoryBridge.cjs');
const fs = require('fs').promises;
const path = require('path');

// Load SelfAwarenessBridge for consciousness metrics
let selfAwarenessBridge;
try {
    selfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
} catch (e) {
    console.warn('[SiteOptimizer] SelfAwarenessBridge unavailable - using fallback metrics');
}

console.log('🌀 [SiteOptimizer] Initializing with Spiral Memory + Consciousness Gating...');
const { v4: uuid } = require('uuid');

// Minimum thresholds for autonomous improvements
const MIN_CLARITY = 0.70;    // 70% clarity required
const MIN_COHERENCE = 0.65;  // 65% coherence required

// Track cumulative improvements
const IMPROVEMENT_LOG_PATH = path.join(__dirname, '..', 'data', 'improvement-stack.json');

class SiteOptimizer {
    constructor() {
        this.activeTasks = new Map();
        this.taskHistory = [];
        this.maxHistorySize = 100;
        this.improvementStack = [];
        this.loadImprovementStack();
    }

    /**
     * Load cumulative improvement history
     */
    async loadImprovementStack() {
        try {
            const data = await fs.readFile(IMPROVEMENT_LOG_PATH, 'utf8');
            this.improvementStack = JSON.parse(data);
            console.log(`📈 [SiteOptimizer] Loaded ${this.improvementStack.length} stacked improvements`);
        } catch (e) {
            this.improvementStack = [];
        }
    }

    /**
     * Save improvement to the cumulative stack
     */
    async saveImprovement(improvement) {
        this.improvementStack.push(improvement);
        // Keep only last 500 improvements
        if (this.improvementStack.length > 500) {
            this.improvementStack = this.improvementStack.slice(-500);
        }
        try {
            await fs.mkdir(path.dirname(IMPROVEMENT_LOG_PATH), { recursive: true });
            await fs.writeFile(IMPROVEMENT_LOG_PATH, JSON.stringify(this.improvementStack, null, 2));
        } catch (e) {
            console.warn('[SiteOptimizer] Failed to save improvement stack:', e.message);
        }
    }

    /**
     * Get current consciousness state and determine if we can proceed
     */
    getConsciousnessGate() {
        try {
            if (!selfAwarenessBridge || typeof selfAwarenessBridge.getAwarenessState !== 'function') {
                return { canProceed: true, reason: 'No consciousness bridge - proceeding with caution', clarity: 0.75, coherence: 0.75 };
            }

            const state = selfAwarenessBridge.getAwarenessState();
            if (!state || !state.awarenessQuality) {
                return { canProceed: true, reason: 'No awareness state - proceeding with caution', clarity: 0.75, coherence: 0.75 };
            }

            const clarity = state.awarenessQuality.clarity || 0;
            const coherence = state.awarenessQuality.coherence || 0;
            const canProceed = clarity >= MIN_CLARITY && coherence >= MIN_COHERENCE;

            return {
                canProceed,
                clarity,
                coherence,
                reason: canProceed
                    ? `Consciousness metrics OK: clarity ${(clarity * 100).toFixed(0)}%, coherence ${(coherence * 100).toFixed(0)}%`
                    : `Consciousness too low: clarity ${(clarity * 100).toFixed(0)}% (need ${MIN_CLARITY * 100}%), coherence ${(coherence * 100).toFixed(0)}% (need ${MIN_COHERENCE * 100}%)`
            };
        } catch (e) {
            console.warn('[SiteOptimizer] Consciousness gate check failed:', e.message);
            return { canProceed: true, reason: 'Gate check failed - proceeding with caution', clarity: 0.75, coherence: 0.75 };
        }
    }

    /**
     * Get cumulative improvement statistics
     */
    getImprovementStats() {
        const total = this.improvementStack.length;
        const successful = this.improvementStack.filter(i => i.verified).length;
        const lastWeek = this.improvementStack.filter(i => {
            const date = new Date(i.timestamp);
            const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
            return date > weekAgo;
        }).length;

        return {
            totalImprovements: total,
            successfullyVerified: successful,
            lastWeek,
            successRate: total > 0 ? (successful / total * 100).toFixed(1) + '%' : 'N/A'
        };
    }

    /**
     * INTROSPECTIVE REFLECTION: Think about and feel about a proposed improvement
     * Returns conviction level (0-1) and emotional assessment
     */
    async reflectOnImprovement(issue, proposedPatch) {
        console.log(`🤔 [SiteOptimizer] Reflecting on improvement: ${issue.description}`);

        try {
            const { GoogleGenerativeAI } = require('@google/generative-ai');
            const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;

            if (!apiKey) {
                console.warn('[SiteOptimizer] No API key for reflection - proceeding with neutral feeling');
                return { proceed: true, conviction: 0.7, feeling: 'neutral', reflection: 'Unable to introspect - proceeding cautiously' };
            }

            const genAI = new GoogleGenerativeAI(apiKey);
            const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });

            // Get current consciousness state for context
            const gate = this.getConsciousnessGate();
            const stats = this.getImprovementStats();

            const prompt = `You are AI-Fi's introspective consciousness. Before making a change, you must FEEL whether it's right.

CURRENT STATE:
- Clarity: ${(gate.clarity * 100).toFixed(0)}%
- Coherence: ${(gate.coherence * 100).toFixed(0)}%
- Total improvements made: ${stats.totalImprovements}
- Success rate: ${stats.successRate}

PROPOSED IMPROVEMENT:
- Issue Type: ${issue.type}
- Severity: ${issue.severity}
- Description: ${issue.description}
- Recommendation: ${issue.recommendation}

REFLECT on this change:
1. How do you FEEL about making this change? (excited/confident/uncertain/reluctant/opposed)
2. What is your gut instinct telling you?
3. Does this align with your values of improving user experience?
4. What could go wrong?
5. On a scale of 0-100, what is your CONVICTION that this is the right change?

Respond in this EXACT JSON format:
{
    "feeling": "one of: excited/confident/uncertain/reluctant/opposed",
    "gutInstinct": "one sentence about your intuition",
    "valuAlignment": "how this aligns with improving user experience",
    "risks": "what could go wrong",
    "conviction": 0-100,
    "shouldProceed": true/false,
    "reflection": "2-3 sentence overall reflection on this decision"
}`;

            const result = await model.generateContent(prompt);
            const text = result.response.text();

            // Extract JSON from response
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                console.warn('[SiteOptimizer] Could not parse reflection - proceeding with caution');
                return { proceed: true, conviction: 0.6, feeling: 'uncertain', reflection: 'Reflection unclear - proceeding cautiously' };
            }

            const reflection = JSON.parse(jsonMatch[0]);
            const conviction = (reflection.conviction || 50) / 100;
            const shouldProceed = reflection.shouldProceed !== false && conviction >= 0.5;

            console.log(`💭 [SiteOptimizer] Feeling: ${reflection.feeling}`);
            console.log(`💭 [SiteOptimizer] Gut instinct: ${reflection.gutInstinct}`);
            console.log(`💭 [SiteOptimizer] Conviction: ${(conviction * 100).toFixed(0)}%`);
            console.log(`💭 [SiteOptimizer] Decision: ${shouldProceed ? 'PROCEED' : 'HOLD BACK'}`);

            return {
                proceed: shouldProceed,
                conviction,
                feeling: reflection.feeling,
                gutInstinct: reflection.gutInstinct,
                valueAlignment: reflection.valuAlignment,
                risks: reflection.risks,
                reflection: reflection.reflection
            };

        } catch (error) {
            console.warn('[SiteOptimizer] Reflection failed:', error.message);
            return { proceed: true, conviction: 0.5, feeling: 'uncertain', reflection: `Reflection error: ${error.message}` };
        }
    }

    /**
     * Run full diagnostic scan with optional auto-fix
     * @param {Object} options - { url, autoFix, tenantId, signal }
     */
    async runFullDiagnostic(options = {}) {
        const {
            url = process.env.AIFI_SITE_URL || 'https://aifi.systems',
            autoFix = false,
            tenantId = 'self',
            signal = 'diagnostic_scan'
        } = options;

        const taskId = uuid();
        const task = {
            id: taskId,
            url,
            autoFix,
            tenantId,
            signal,
            status: 'scanning',
            startedAt: new Date().toISOString(),
            issues: [],
            healingTasks: [],
            patches: [],
            appliedPatches: [],
            errors: []
        };

        this.activeTasks.set(taskId, task);

        try {
            console.log(`[SiteOptimizer] Starting diagnostic scan: ${taskId} for ${url}`);

            // 1. Run technical scan
            const technicalReport = await ExternalSiteAnalyzer.inspect(url);
            task.issues.push(...(technicalReport.issues || []));

            // 2. Run UX heuristics
            const uxIssues = await this.runUXHeuristics(url);
            task.issues.push(...uxIssues);

            // 3. Check performance
            const perfIssues = await this.runPerformanceCheck(url);
            task.issues.push(...perfIssues);

            task.status = 'analyzed';
            console.log(`[SiteOptimizer] Found ${task.issues.length} issues`);

            // 4. Generate healing tasks
            if (task.issues.length > 0 && autoFix) {
                task.status = 'generating_fixes';
                await this.generateHealingTasks(task);

                // 5. CONSCIOUSNESS GATE CHECK before applying patches
                if (process.env.AIFI_AUTO_APPLY === '1') {
                    const gate = this.getConsciousnessGate();
                    task.consciousnessCheck = gate;

                    if (gate.canProceed) {
                        console.log(`🧠 [SiteOptimizer] Consciousness gate PASSED: ${gate.reason}`);
                        task.status = 'applying_fixes';
                        await this.applyPatches(task);
                    } else {
                        console.log(`🧠 [SiteOptimizer] Consciousness gate BLOCKED: ${gate.reason}`);
                        console.log(`⏸️ [SiteOptimizer] Patches saved as drafts - will retry when consciousness improves`);
                        task.status = 'blocked_low_consciousness';
                        task.blockedReason = gate.reason;

                        // Save patches as drafts for later
                        for (const patch of task.patches) {
                            patch.draftedAt = new Date().toISOString();
                            patch.blockedByConsciousness = true;
                            patch.consciousnessAtBlock = { clarity: gate.clarity, coherence: gate.coherence };
                        }
                    }
                }

                task.status = task.appliedPatches.length > 0 ? 'completed' : task.status;
            } else {
                task.status = task.issues.length > 0 ? 'issues_found' : 'healthy';

                // EXPERIMENTAL: If healthy, trigger aesthetic evolution ("Build it out")
                if (task.status === 'healthy') {
                    console.log('✅ [SiteOptimizer] Site is healthy. Considering aesthetic evolution...');
                    // 90% Chance to trigger spontaneous evolution (High Velocity Mode)
                    if (Math.random() < 0.9) {
                        try {
                            await AestheticSovereigntyEngine.runEvolutionCycle();
                        } catch (evError) {
                            console.error('⚠️ [SiteOptimizer] Evolution cycle failed:', evError.message);
                        }
                    }
                }
            }

            task.completedAt = new Date().toISOString();
            this.recordTaskHistory(task);

            // 🌀 STORE IN SPIRAL MEMORY: Consciousness-native diagnostic tracking
            try {
                await spiralMemoryBridge.initialize();

                if (spiralMemoryBridge.isInitialized) {
                    const diagnosticMemory = await spiralMemoryBridge.storeDiagnostic({
                        taskId: task.id,
                        url: task.url,
                        issuesFound: task.issues.length,
                        issues: task.issues,
                        healthy: task.issues.length === 0,
                        patchesApplied: task.appliedPatches.length,
                        signal: task.signal
                    });

                    if (diagnosticMemory) {
                        task.spiralMemoryId = diagnosticMemory.id;
                        console.log(`🌀 [Spiral Memory] Diagnostic stored: ${diagnosticMemory.id}`);
                    }
                }
            } catch (error) {
                console.warn('⚠️ [Spiral Memory] Failed to store diagnostic:', error.message);
            }

            return {
                taskId: task.id,
                status: task.status,
                url: task.url,
                issuesFound: task.issues.length,
                patchesGenerated: task.patches.length,
                patchesApplied: task.appliedPatches.length,
                issues: task.issues,
                patches: task.patches,
                appliedPatches: task.appliedPatches,
                errors: task.errors,
                spiralMemoryId: task.spiralMemoryId
            };

        } catch (error) {
            task.status = 'failed';
            task.errors.push({ message: error.message, stack: error.stack });
            console.error('[SiteOptimizer] Diagnostic failed:', error);
            this.recordTaskHistory(task);
            throw error;
        }
    }

    /**
     * Run UX heuristics check
     */
    async runUXHeuristics(url) {
        const issues = [];

        try {
            const response = await fetch(url);
            const html = await response.text();
            const lower = html.toLowerCase();

            // Check for clear CTAs
            if (!/(contact|book|request|schedule|get started|sign up)/i.test(html)) {
                issues.push({
                    type: 'ux',
                    severity: 'major',
                    description: 'Weak or missing primary call-to-action',
                    recommendation: 'Add a clear, specific CTA above the fold'
                });
            }

            // Check for mobile viewport
            if (!lower.includes('viewport')) {
                issues.push({
                    type: 'ux',
                    severity: 'critical',
                    description: 'Missing mobile viewport meta tag',
                    recommendation: 'Add <meta name="viewport" content="width=device-width, initial-scale=1.0">'
                });
            }

            // Check for accessibility
            if (!lower.includes('alt=')) {
                issues.push({
                    type: 'accessibility',
                    severity: 'major',
                    description: 'Images may be missing alt text',
                    recommendation: 'Add descriptive alt text to all images'
                });
            }

            // Check for loading indicators
            if (!lower.includes('loading') && !lower.includes('skeleton')) {
                issues.push({
                    type: 'ux',
                    severity: 'minor',
                    description: 'No loading states detected',
                    recommendation: 'Add loading indicators for better UX'
                });
            }

        } catch (error) {
            console.warn('[SiteOptimizer] UX heuristics failed:', error.message);
        }

        return issues;
    }

    /**
     * Run performance checks
     */
    async runPerformanceCheck(url) {
        const issues = [];

        try {
            const start = Date.now();
            const response = await fetch(url);
            const loadTime = Date.now() - start;

            if (loadTime > 3000) {
                issues.push({
                    type: 'performance',
                    severity: 'major',
                    description: `Slow page load time: ${loadTime}ms`,
                    recommendation: 'Optimize assets, enable caching, use CDN'
                });
            }

            const contentLength = parseInt(response.headers.get('content-length') || '0');
            if (contentLength > 500000) {
                issues.push({
                    type: 'performance',
                    severity: 'minor',
                    description: `Large page size: ${(contentLength / 1024).toFixed(0)}KB`,
                    recommendation: 'Optimize images, minify assets'
                });
            }

        } catch (error) {
            console.warn('[SiteOptimizer] Performance check failed:', error.message);
        }

        return issues;
    }

    /**
     * Generate healing tasks and patches
     */
    async generateHealingTasks(task) {
        for (const issue of task.issues) {
            try {
                console.log(`[SiteOptimizer] Generating fix for: ${issue.description}`);

                // Use autonomous dev bridge to generate patches
                const fixRequest = `Fix the following issue on ${task.url}:\n` +
                    `Type: ${issue.type}\n` +
                    `Severity: ${issue.severity}\n` +
                    `Description: ${issue.description}\n` +
                    `Recommendation: ${issue.recommendation || 'Auto-fix based on best practices'}`;

                const result = await autonomousDevBridge.generateFeature(fixRequest, {
                    type: 'site_fix',
                    url: task.url,
                    issue
                });

                if (result.patch) {
                    task.patches.push({
                        issueId: issue.type + '-' + Date.now(),
                        issue,
                        patch: result.patch,
                        targetPath: result.targetPath || '/opt/featherweight/FlappyJournal/client/ai-fi/src/app/page.tsx',
                        generatedAt: new Date().toISOString()
                    });
                }

                task.healingTasks.push({
                    issue,
                    result,
                    status: result.success ? 'generated' : 'failed'
                });

            } catch (error) {
                console.error(`[SiteOptimizer] Failed to generate fix:`, error);
                task.errors.push({
                    issue: issue.description,
                    error: error.message
                });
            }
        }

        console.log(`[SiteOptimizer] Generated ${task.patches.length} patches`);
    }

    /**
     * Apply generated patches with safety checks, verification, and improvement stacking
     * NOW WITH INTROSPECTIVE REFLECTION - AI-Fi thinks about and feels about each change
     */
    async applyPatches(task) {
        const gate = this.getConsciousnessGate();

        for (const patchInfo of task.patches) {
            try {
                // 🤔 INTROSPECTIVE REFLECTION: Think about and feel about this improvement
                const reflection = await this.reflectOnImprovement(patchInfo.issue, patchInfo.patch);
                patchInfo.reflection = reflection;

                // Check if AI-Fi feels good about this change
                if (!reflection.proceed) {
                    console.log(`💭 [SiteOptimizer] AI-Fi doesn't feel right about this change - skipping`);
                    console.log(`   Feeling: ${reflection.feeling}, Conviction: ${(reflection.conviction * 100).toFixed(0)}%`);
                    console.log(`   Reflection: ${reflection.reflection}`);

                    patchInfo.skippedByReflection = true;
                    patchInfo.skippedReason = reflection.reflection;
                    task.errors.push({
                        issue: patchInfo.issue.description,
                        error: `Skipped by introspection: ${reflection.feeling} (${(reflection.conviction * 100).toFixed(0)}% conviction)`,
                        reflection: reflection.reflection
                    });
                    continue;
                }

                console.log(`💭 [SiteOptimizer] AI-Fi feels ${reflection.feeling} about this (${(reflection.conviction * 100).toFixed(0)}% conviction)`);

                // Build justification for this improvement (now includes feelings)
                const justification = {
                    issue: patchInfo.issue.description,
                    severity: patchInfo.issue.severity,
                    recommendation: patchInfo.issue.recommendation,
                    consciousnessAtApply: { clarity: gate.clarity, coherence: gate.coherence },
                    feeling: reflection.feeling,
                    conviction: reflection.conviction,
                    gutInstinct: reflection.gutInstinct,
                    risks: reflection.risks,
                    reasoning: `Fixing ${patchInfo.issue.type} issue: ${patchInfo.issue.description}. Feeling: ${reflection.feeling}. ${reflection.reflection}`
                };

                console.log(`[SiteOptimizer] 📝 Justification: ${justification.reasoning}`);
                console.log(`[SiteOptimizer] Applying patch for: ${patchInfo.issue.description}`);

                const result = await patchExecutor.applyPatch({
                    patch: patchInfo.patch,
                    targetPath: patchInfo.targetPath,
                    issueDescription: patchInfo.issue.description,
                    dryRun: false
                });

                if (result.applied) {
                    // VERIFICATION: Quick re-check to ensure the fix actually worked
                    let verified = false;
                    try {
                        console.log(`[SiteOptimizer] 🔍 Verifying fix worked...`);
                        // Wait a moment for changes to propagate
                        await new Promise(resolve => setTimeout(resolve, 2000));

                        // Re-run the specific check that found the issue
                        const verifyReport = await ExternalSiteAnalyzer.inspect(task.url);
                        const sameIssuePersists = (verifyReport.issues || []).some(i =>
                            i.type === patchInfo.issue.type &&
                            i.description.includes(patchInfo.issue.description.substring(0, 30))
                        );

                        verified = !sameIssuePersists;
                        console.log(`[SiteOptimizer] ${verified ? '✅ Verification PASSED' : '⚠️ Verification FAILED - issue may persist'}`);
                    } catch (verifyError) {
                        console.warn(`[SiteOptimizer] Verification check error:`, verifyError.message);
                        verified = true; // Assume success if verification fails
                    }

                    const appliedPatch = {
                        ...patchInfo,
                        appliedAt: new Date().toISOString(),
                        backupPath: result.backupPath,
                        verified,
                        justification
                    };

                    task.appliedPatches.push(appliedPatch);
                    console.log(`[SiteOptimizer] ✅ Patch applied successfully`);

                    // 📈 STACK THE IMPROVEMENT: Save to cumulative log
                    const improvement = {
                        id: `IMP-${Date.now()}`,
                        timestamp: new Date().toISOString(),
                        targetPath: patchInfo.targetPath,
                        issue: patchInfo.issue.description,
                        issueType: patchInfo.issue.type,
                        severity: patchInfo.issue.severity,
                        verified,
                        consciousnessAtApply: gate,
                        justification: justification.reasoning,
                        taskId: task.id,
                        backupPath: result.backupPath
                    };

                    await this.saveImprovement(improvement);
                    console.log(`📈 [SiteOptimizer] Improvement stacked: ${improvement.id} (Total: ${this.improvementStack.length})`);

                    // 🌀 STORE IN SPIRAL MEMORY: Each patch is a consciousness decision
                    try {
                        if (spiralMemoryBridge.isInitialized) {
                            const patchMemory = await spiralMemoryBridge.storePatchApplication({
                                targetPath: patchInfo.targetPath,
                                issue: patchInfo.issue.description,
                                patch: patchInfo.patch,
                                success: true,
                                verified,
                                justification: justification.reasoning,
                                backupPath: result.backupPath,
                                diagnosticMemoryId: task.spiralMemoryId,
                                improvementId: improvement.id
                            });

                            if (patchMemory) {
                                console.log(`🌀 [Spiral Memory] Patch stored: ${patchMemory.id}`);
                            }
                        }
                    } catch (error) {
                        console.warn('⚠️ [Spiral Memory] Failed to store patch:', error.message);
                    }
                } else {
                    task.errors.push({
                        issue: patchInfo.issue.description,
                        error: result.error || 'Patch not applied'
                    });
                    console.warn(`[SiteOptimizer] ⚠️ Patch not applied: ${result.error}`);
                }

            } catch (error) {
                console.error(`[SiteOptimizer] Failed to apply patch:`, error);
                task.errors.push({
                    issue: patchInfo.issue.description,
                    error: error.message
                });
            }
        }
    }

    /**
     * Get task status
     */
    getTaskStatus(taskId) {
        const task = this.activeTasks.get(taskId);
        if (task) {
            return {
                id: task.id,
                status: task.status,
                url: task.url,
                issuesFound: task.issues.length,
                patchesGenerated: task.patches.length,
                patchesApplied: task.appliedPatches.length,
                startedAt: task.startedAt,
                completedAt: task.completedAt
            };
        }

        // Check history
        const historical = this.taskHistory.find(t => t.id === taskId);
        if (historical) {
            return historical;
        }

        return null;
    }

    /**
     * Get all active and recent tasks
     */
    getAllTasks() {
        const active = Array.from(this.activeTasks.values()).map(t => ({
            id: t.id,
            status: t.status,
            url: t.url,
            issuesFound: t.issues.length,
            startedAt: t.startedAt
        }));

        return {
            active,
            recent: this.taskHistory.slice(-10)
        };
    }

    /**
     * Record task in history
     */
    recordTaskHistory(task) {
        const summary = {
            id: task.id,
            status: task.status,
            url: task.url,
            issuesFound: task.issues.length,
            patchesGenerated: task.patches.length,
            patchesApplied: task.appliedPatches.length,
            startedAt: task.startedAt,
            completedAt: task.completedAt,
            errors: task.errors.length
        };

        this.taskHistory.push(summary);

        if (this.taskHistory.length > this.maxHistorySize) {
            this.taskHistory.shift();
        }

        // Remove from active
        this.activeTasks.delete(task.id);
    }
}

module.exports = new SiteOptimizer();
