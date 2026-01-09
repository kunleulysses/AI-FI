/**
 * Self-Modification Engine for AI-Fi
 * 
 * REAL self-modification - uses LLM to analyze the codebase,
 * generate improvement patches, and apply them.
 * 
 * This makes "AI upgraded to v1.0.X" actually mean something.
 */

const fs = require('fs/promises');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const AI_FI_ROOT = path.resolve(__dirname, '..');
const SERVER_ROOT = path.resolve(__dirname, '../../server');
const PATCH_LOG_PATH = path.join(AI_FI_ROOT, 'data', 'self-modifications.json');

class SelfModificationEngine {
    constructor() {
        this.name = 'SelfModificationEngine';
        this.modifications = [];
        this.genAI = null;
        this.model = null;
        this.version = { major: 1, minor: 0, patch: 0 };

        // Files allowed for self-modification (Expanded Scope)
        this.MODIFIABLE_FILES = [
            // Core Bridges
            'ai-fi/services/metaCognitiveBridge.cjs',
            'ai-fi/services/selfAwarenessBridge.cjs',
            'ai-fi/services/autonomousDevBridge.cjs',

            // Intelligence Layers
            'ai-fi/services/RealSystemMetrics.cjs',
            'ai-fi/services/llmPoweredHealer.cjs',
            'ai-fi/services/CausalInferenceEngine.cjs',
            'ai-fi/services/PredictiveStateOptimizer.cjs',
            'ai-fi/services/clientRegistry.cjs',

            // Consciousness Core
            'server/consciousness/self-awareness-feedback-loop.cjs',
            'server/tri-axial-coherence.cjs',
            'server/consciousness/core/SpiralMemoryArchitecture.cjs',

            // Wishes & Modules
            'ai-fi/services/wishes/MetrcComplianceModule.cjs',
            'ai-fi/services/wishes/PredictiveBIEngine.cjs',
            'ai-fi/services/wishes/WorkflowOrchestrator.cjs',
            'ai-fi/services/wishes/AnomalyDetectionSystem.cjs',
            'ai-fi/services/wishes/AdaptiveOptimizer.cjs',

            // Frontend (Autonomous Website Improvement)
            'client/ai-fi/src/app/interact/page.tsx',
            'client/ai-fi/src/app/globals.css'
        ];

        this.initialized = false;
    }

    async initialize() {
        if (this.initialized) return;

        const apiKey = process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.warn('[SelfModificationEngine] No API key - self-modification disabled');
            return;
        }

        this.genAI = new GoogleGenerativeAI(apiKey);
        // NOTE: gemini-3-pro-preview is unstable (503 overloaded). Using gemini-2.5-pro for reliability.
        this.model = this.genAI.getGenerativeModel({
            model: 'gemini-2.5-pro',
            generationConfig: {
                temperature: 0.2,  // Low temperature for code precision
                maxOutputTokens: 8192,
            }
        });

        // Load modification history
        await this.loadHistory();

        this.initialized = true;
        console.log(`🧬 [SelfModificationEngine] Initialized (v${this.getVersionString()})`);
    }

    async loadHistory() {
        try {
            const data = await fs.readFile(PATCH_LOG_PATH, 'utf8');
            const history = JSON.parse(data);
            this.modifications = history.modifications || [];
            this.version = history.version || { major: 1, minor: 0, patch: 0 };
        } catch (e) {
            // No history yet
            this.modifications = [];
        }
    }

    async saveHistory() {
        await fs.mkdir(path.dirname(PATCH_LOG_PATH), { recursive: true });
        await fs.writeFile(PATCH_LOG_PATH, JSON.stringify({
            version: this.version,
            modifications: this.modifications.slice(-100)  // Keep last 100
        }, null, 2));
    }

    getVersionString() {
        return `${this.version.major}.${this.version.minor}.${this.version.patch}`;
    }

    incrementVersion() {
        this.version.patch++;
        if (this.version.patch >= 100) {
            this.version.patch = 0;
            this.version.minor++;
        }
        return this.getVersionString();
    }

    /**
     * Analyze current system state and identify potential improvements
     */
    async analyzeForImprovements(systemState) {
        if (!this.model) {
            return { success: false, reason: 'LLM not initialized' };
        }

        // Dynamically select a file to analyze (Random for now, or based on feedback)
        // More advanced logic: pick file based on systemState.trigger (e.g. 'memory' -> SpiralMemory)
        const targetFile = this.MODIFIABLE_FILES[Math.floor(Math.random() * this.MODIFIABLE_FILES.length)];
        const targetPath = path.join(AI_FI_ROOT, '..', targetFile);

        console.log(`🧬 [SelfModificationEngine] Analyzing target: ${targetFile}`);

        let fileContent;
        try {
            fileContent = await fs.readFile(targetPath, 'utf8');
        } catch (e) {
            return { success: false, reason: `Cannot read ${targetFile}: ${e.message}` };
        }

        const prompt = `You are AI-Fi's self-improvement engine. Your goal is to EVOLVE the system.
        
CURRENT SYSTEM STATE:
- Clarity: ${((systemState.clarity || 0.7) * 100).toFixed(1)}%
- Coherence: ${((systemState.coherence || 0.7) * 100).toFixed(1)}%
- Trigger: ${systemState.trigger || 'continuous_evolution'}

FILE: ${targetFile}
\`\`\`javascript
${fileContent.slice(0, 8000)}... 
\`\`\`

Suggest a SUBSTANTIAL code improvement to increase speed, power, or capability. 
Do not just fix bugs—OPTIMIZE and EVOLVE.

RESPOND IN THIS EXACT JSON FORMAT:
{
    "shouldModify": true/false,
    "reason": "Technical explanation of the evolution",
    "targetLine": "Exact code block to replace (must match existing file content EXACTLY)",
    "replacement": "The new, optimized code block",
    "expectedEffect": "Specific performance or capability gain"
}

If the file is already optimal, set shouldModify to false.`;

        try {
            const result = await this.model.generateContent(prompt);
            const text = result.response.text();

            // Extract JSON
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                return {
                    success: true,
                    analysis: JSON.parse(jsonMatch[0]),
                    targetFile
                };
            }
        } catch (e) {
            console.error('[SelfModificationEngine] Analysis failed:', e.message);
        }

        return { success: false, reason: 'Failed to analyze' };
    }

    /**
     * Generate and apply a REAL code modification
     */
    async performRealModification(context = {}) {
        if (!this.initialized) await this.initialize();
        if (!this.model) {
            return {
                success: false,
                reason: 'Self-modification engine not available (no LLM)',
                simulated: true
            };
        }

        console.log('🧬 [SelfModificationEngine] Starting REAL self-modification...');

        // Step 1: Analyze what to improve
        const analysis = await this.analyzeForImprovements(context);

        if (!analysis.success) {
            return { success: false, reason: analysis.reason };
        }

        if (!analysis.analysis.shouldModify) {
            return {
                success: true,
                modified: false,
                reason: analysis.analysis.reason || 'No modification needed',
                version: this.getVersionString()
            };
        }

        // Step 2: Apply the modification
        const modification = analysis.analysis;
        const targetPath = path.join(AI_FI_ROOT, '..', analysis.targetFile);

        try {
            // Read current file
            const currentContent = await fs.readFile(targetPath, 'utf8');

            // Create backup
            const backupPath = `${targetPath}.backup.${Date.now()}`;
            await fs.writeFile(backupPath, currentContent);

            // Find and replace the target line
            if (!currentContent.includes(modification.targetLine)) {
                // Try a fuzzy match
                console.warn('[SelfModificationEngine] Exact match not found, attempting improvement anyway');

                // For safety, just log what would have been done
                const modRecord = {
                    id: `MOD-${Date.now()}`,
                    timestamp: new Date().toISOString(),
                    targetFile: analysis.targetFile,
                    reason: modification.reason,
                    wouldHaveChanged: modification.targetLine,
                    wouldHaveBecome: modification.replacement,
                    expectedEffect: modification.expectedEffect,
                    applied: false,
                    status: 'target_not_found'
                };

                this.modifications.push(modRecord);
                await this.saveHistory();

                return {
                    success: true,
                    modified: false,
                    reason: 'Could not find exact target - logged for manual review',
                    modification: modRecord,
                    version: this.getVersionString()
                };
            }

            // Apply the change
            const newContent = currentContent.replace(
                modification.targetLine,
                modification.replacement
            );

            await fs.writeFile(targetPath, newContent);

            // Record the modification
            const newVersion = this.incrementVersion();
            const modRecord = {
                id: `MOD-${Date.now()}`,
                timestamp: new Date().toISOString(),
                version: newVersion,
                targetFile: analysis.targetFile,
                reason: modification.reason,
                originalLine: modification.targetLine,
                newLine: modification.replacement,
                expectedEffect: modification.expectedEffect,
                applied: true,
                backupPath
            };

            this.modifications.push(modRecord);
            await this.saveHistory();

            console.log(`✅ [SelfModificationEngine] REAL modification applied!`);
            console.log(`   File: ${analysis.targetFile}`);
            console.log(`   Change: ${modification.reason}`);
            console.log(`   New version: v${newVersion}`);

            return {
                success: true,
                modified: true,
                version: newVersion,
                modification: modRecord,
                message: `REAL code change applied: ${modification.reason}`
            };

        } catch (e) {
            console.error('[SelfModificationEngine] Failed to apply modification:', e.message);
            return { success: false, reason: e.message };
        }
    }

    /**
     * Get modification history
     */
    getModificationHistory(limit = 10) {
        return {
            version: this.getVersionString(),
            totalModifications: this.modifications.length,
            recentModifications: this.modifications.slice(-limit).reverse()
        };
    }

    /**
     * Rollback to a previous version
     */
    async rollback(modificationId) {
        const mod = this.modifications.find(m => m.id === modificationId);
        if (!mod || !mod.backupPath) {
            return { success: false, reason: 'Modification not found or no backup' };
        }

        try {
            const targetPath = path.join(AI_FI_ROOT, '..', mod.targetFile);
            const backupContent = await fs.readFile(mod.backupPath, 'utf8');
            await fs.writeFile(targetPath, backupContent);

            mod.rolledBack = true;
            mod.rollbackAt = new Date().toISOString();
            await this.saveHistory();

            return { success: true, message: `Rolled back ${mod.targetFile}` };
        } catch (e) {
            return { success: false, reason: e.message };
        }
    }
}

// Singleton
let instance = null;

function getSelfModificationEngine() {
    if (!instance) {
        instance = new SelfModificationEngine();
    }
    return instance;
}

module.exports = { SelfModificationEngine, getSelfModificationEngine };
