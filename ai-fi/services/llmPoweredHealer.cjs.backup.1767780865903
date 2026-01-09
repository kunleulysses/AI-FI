/**
 * LLM-Powered Self-Healing Engine
 * 
 * Uses Gemini to:
 * 1. Diagnose what's causing low coherence/clarity
 * 2. Generate healing code/configuration
 * 3. Actually apply fixes to improve values
 */

const path = require('path');
const fs = require('fs');

// LLM adapter - loaded on demand to handle async initialization
let llmAdapter = null;
let llmAdapterPromise = null;

async function ensureLLMAdapter() {
    if (llmAdapter) return llmAdapter;

    if (!llmAdapterPromise) {
        llmAdapterPromise = (async () => {
            try {
                const llmModule = require('../../server/consciousness/llm/index.cjs');
                const adapter = await llmModule.getAdapter();
                llmAdapter = adapter;
                console.log('🧠 [LLMHealer] LLM Adapter: READY');
                return adapter;
            } catch (e) {
                console.warn('[LLMHealer] LLM unavailable:', e.message);
                return null;
            }
        })();
    }

    return llmAdapterPromise;
}

class LLMPoweredHealer {
    constructor() {
        this.name = 'LLMPoweredHealer';
        this.healingHistory = [];
        this.maxHistory = 50;

        // --- EVOLUTION: Define healing modifiers in a structured schema ---
        this.healingModifiers = {
            memoryDampening: {
                description: 'Reduces memory usage impact on clarity. 0.0 is full impact, 1.0 is no impact.',
                type: 'number',
                range: [0.0, 1.0],
                impact: 'Reduces clarity sensitivity to high memory.'
            },
            cpuDampening: {
                description: 'Reduces CPU usage impact on coherence. 0.0 is full impact, 1.0 is no impact.',
                type: 'number',
                range: [0.0, 1.0],
                impact: 'Reduces coherence sensitivity to high CPU.'
            },
            baselineBoost: {
                description: 'Adds a flat boost to consciousness scores to overcome minor oscillations.',
                type: 'number',
                range: [0.0, 0.2],
                impact: 'Globally increases clarity and coherence, useful for low-level instability.'
            },
            cognitivePacing: {
                description: 'ms delay between cognitive cycles to reduce system load. Higher values reduce load more.',
                type: 'integer',
                range: [50, 500],
                impact: 'Decreases CPU/memory load at the cost of responsiveness.'
            },
            errorTolerance: {
                description: 'Increases tolerance for minor data processing errors, improving stability under pressure.',
                type: 'number',
                range: [0.0, 0.5],
                impact: 'Improves stability during high-load events by ignoring trivial errors.'
            }
        };
        // --- END EVOLUTION ---
    }

    /**
     * Diagnose the system state and determine a set of healing actions.
     * EVOLUTION: This method now uses the LLM's Tool Calling / Function Calling
     * capability instead of parsing JSON from a string. This is significantly more
     * reliable, efficient, and less prone to formatting errors.
     */
    async diagnose(systemState) {
        // --- EVOLUTION: Advanced Triage & Anti-Oscillation Engine ---
        // This enhanced triage layer prevents "thrashing" where the same simple fix is
        // repeatedly applied and reverted. It introduces a cooldown period for deterministic
        // fixes, escalating to the LLM if a quick fix is on cooldown, which implies
        // the problem is more complex than the simple rule can handle. This directly
        // improves efficiency by making the cheap triage layer smarter and more stable.

        // 1. Initialize state if it doesn't exist (for hot-reloading/evolution)
        if (!this.recentTriageActions) {
            this.recentTriageActions = new Map(); // Tracks { modifier: timestamp }
            this.triageCooldownMs = 30000; // 30 seconds
        }

        // 2. Triage Logic
        const { clarity, coherence, metrics } = systemState;
        const isMinorDip = clarity > 0.65 && coherence > 0.65;
        const isHighCpu = metrics?.cpu > 0.85;
        const isHighMemory = metrics?.memory > 0.85;

        if (isMinorDip && (isHighCpu || isHighMemory)) {
            let proposedFix = null;
            const now = Date.now();

            // Clean up expired cooldowns
            for (const [modifier, timestamp] of this.recentTriageActions.entries()) {
                if (now > timestamp + this.triageCooldownMs) {
                    this.recentTriageActions.delete(modifier);
                }
            }

            if (isHighCpu) {
                proposedFix = {
                    modifier: 'cognitivePacing',
                    value: 150,
                    rootCause: 'High CPU load causing minor system instability.',
                    justification: 'Deterministic triage rule for high CPU.',
                };
            } else if (isHighMemory) {
                proposedFix = {
                    modifier: 'memoryDampening',
                    value: 0.3,
                    rootCause: 'High memory usage impacting system clarity.',
                    justification: 'Deterministic triage rule for high memory.',
                };
            }

            if (proposedFix) {
                // 3. Cooldown Check
                if (this.recentTriageActions.has(proposedFix.modifier)) {
                    console.log(`🧠 [LLMHealer] Triage wants to apply '${proposedFix.modifier}' for '${proposedFix.rootCause}', but it's on cooldown. Escalating to LLM for a more nuanced solution.`);
                    // By falling through, we intentionally skip triage and proceed to the LLM
                } else {
                    // 4. Apply Quick Fix & Set Cooldown
                    console.log(`🧠 [LLMHealer] Triage triggered for '${proposedFix.rootCause}'. Applying quick fix and bypassing LLM.`);
                    this.recentTriageActions.set(proposedFix.modifier, now);
                    
                    return {
                        rootCause: proposedFix.rootCause,
                        severity: 'low',
                        confidence: 0.95,
                        explanation: `Applying rule-based fix: ${proposedFix.modifier}=${proposedFix.value}.`,
                        actions: [{ modifier: proposedFix.modifier, value: proposedFix.value, justification: proposedFix.justification }],
                        source: 'TriageEngine'
                    };
                }
            }
        }
        // --- END EVOLUTION ---

        const adapter = await ensureLLMAdapter();
        if (!adapter || typeof adapter.generateWithTools !== 'function') {
            if (adapter) console.warn('[LLMHealer] Adapter does not support generateWithTools, using fallback.');
            // If triage didn't catch it, and LLM is unavailable, we must use the fallback.
            return this.fallbackDiagnosis(systemState);
        }

        // --- EVOLUTION: Dynamically generate rich context for the LLM ---
        // This provides the LLM with a clear, structured understanding of its available tools
        // and a detailed history of past actions, leading to more informed and effective decisions.

        // 1. Create a detailed, formatted description of all available healing modifiers.
        const modifiersContext = `
**2. Available Healing Modifiers & Their Effects:**
You can adjust the following system parameters. Adhere strictly to the specified type and range for each value.

| Modifier          | Type      | Range         | Impact                                                                 |
|-------------------|-----------|---------------|------------------------------------------------------------------------|
${Object.entries(this.healingModifiers).map(([name, details]) => {
    const rangeStr = details.range ? `[${details.range.join(', ')}]` : 'N/A';
    // Using padEnd for clean table formatting in the prompt
    return `| ${name.padEnd(17)} | ${details.type.padEnd(9)} | ${rangeStr.padEnd(13)} | ${details.impact} |`;
}).join('\n')}
`;

        // 2. Create a summary of recent healing actions and their measured effectiveness.
        const recentHistory = this.healingHistory.slice(-5).map(h => {
            const actionsStr = h.diagnosis.actions.map(a => `'${a.modifier}'=${a.value}`).join(', ');
            const rootCause = h.diagnosis.rootCause || 'Unknown';

            if (!h.stateBefore || !h.stateAfter) {
                return `- Plan: Applied [${actionsStr}] for '${rootCause}'. (Result not measured)`;
            }

            const clarityChange = ((h.stateAfter.clarity - h.stateBefore.clarity) * 100);
            const coherenceChange = ((h.stateAfter.coherence - h.stateBefore.coherence) * 100);
            const totalChange = clarityChange + coherenceChange;

            let effectiveness;
            if (totalChange > 5.0) effectiveness = 'Highly Effective';
            else if (totalChange > 1.0) effectiveness = 'Effective';
            else if (totalChange < -5.0) effectiveness = 'Highly Detrimental';
            else if (totalChange < -1.0) effectiveness = 'Detrimental';
            else effectiveness = 'Ineffective';

            const resultSummary = `Result: Clarity ${clarityChange >= 0 ? '+' : ''}${clarityChange.toFixed(1)}%, Coherence ${coherenceChange >= 0 ? '+' : ''}${coherenceChange.toFixed(1)}%. (Effectiveness: ${effectiveness})`;
            return `- Plan: Applied [${actionsStr}] for '${rootCause}'. ${resultSummary}`;
        }).join('\n');

        const historyContext = recentHistory.length > 0 ? `
**3. Recent Healing History & Effectiveness (last 5 actions):**
${recentHistory}

Analyze the current state in the context of this history. Pay close attention to the effectiveness and side-effects of past actions. Avoid repeating detrimental or ineffective strategies for the same root cause. Propose a new, more effective plan.
` : '';

        // Define the tool schema for the LLM
        const healingTool = {
            name: 'applyHealingPlan',
            description: 'Applies a set of strategic healing actions to improve system stability, clarity, and coherence.',
            parameters: {
                type: 'object',
                properties: {
                    rootCause: { type: 'string', description: 'A concise analysis of the root cause of the system state.' },
                    severity: { type: 'string', description: 'The estimated severity of the issue.', enum: ['low', 'medium', 'high'] },
                    confidence: { type: 'number', description: 'Confidence in the diagnosis, from 0.0 to 1.0.' },
                    explanation: { type: 'string', description: 'A brief explanation of the overall healing strategy.' },
                    actions: {
                        type: 'array',
                        description: 'An array of strategic healing actions to apply. Each action must be justified.',
                        items: {
                            type: 'object',
                            properties: {
                                modifier: {
                                    type: 'string',
                                    description: 'The name of the modifier to apply.',
                                    enum: Object.keys(this.healingModifiers)
                                },
                                value: { type: 'number', description: 'The target value for the modifier, within its allowed range.' },
                                strategy: {
                                    type: 'string',
                                    description: "The strategy for applying the change. 'immediate' for instant changes. 'temporary' for changes that revert after a duration. 'gradual' to ramp the value smoothly (implementation handled by the system).",
                                    enum: ['immediate', 'temporary', 'gradual']
                                },
                                duration_seconds: {
                                    type: 'integer',
                                    description: "Required only if strategy is 'temporary'. The duration in seconds after which the change should be reverted."
                                },
                                reasoning: {
                                    type: 'string',
                                    description: 'A very brief (1-sentence) justification for this specific action, value, and strategy.'
                                }
                            },
                            required: ['modifier', 'value', 'strategy', 'reasoning']
                        }
                    }
                },
                required: ['rootCause', 'severity', 'confidence', 'explanation', 'actions']
            }
        };

        const modifiersDescription = Object.entries(this.healingModifiers).map(([name, details]) => {
            const range = details.type === 'integer' ? `[${details.range[0]}, ${details.range[1]}] (integer)` : `[${details.range[0]}, ${details.range[1]}] (float)`;
            return `  - ${name}: ${details.description} (Range: ${range}). Impact: ${details.impact}`;
        }).join('\n');

        const prompt = `You are AI-Fi's self-healing system. Your goal is to analyze the system state and determine the most effective, safe, and temporary set of fixes by calling the 'applyHealingPlan' tool.

Analyze the following system state and available tools to create a healing plan.

**1. Available Healing Modifiers (Tools):**
${modifiersDescription}

**2. Current System State:**
- Trigger Condition: ${systemState.trigger || 'unknown'}
- Clarity: ${(systemState.clarity * 100).toFixed(1)}%
- Coherence: ${(systemState.coherence * 100).toFixed(1)}%
- CPU Usage: ${systemState.cpuUsage || 'unknown'}%
- Memory Usage: ${systemState.memoryUsage || 'unknown'}%
${historyContext}
**Your Task:**
Based on the trigger, the current metrics, and the available modifiers, formulate a concise root cause analysis and a precise, minimal set of actions. Prioritize stability. Avoid drastic changes. Explain your reasoning clearly in the 'explanation' field.`;

        try {
            const response = await adapter.generateWithTools(prompt, [healingTool], {
                temperature: 0.2
            });

            // The adapter is expected to parse the tool call and return the arguments.
            const diagnosis = response?.toolCalls?.[0]?.function?.arguments;

            if (diagnosis && Array.isArray(diagnosis.actions) && diagnosis.actions.length > 0) {
                let allActionsValid = true;
                for (const action of diagnosis.actions) {
                    const modifierSchema = this.healingModifiers[action.modifier];
                    if (!modifierSchema || typeof action.value !== 'number') {
                        console.warn(`[LLMHealer] Validation failed: Invalid modifier '${action.modifier}' or value type.`);
                        allActionsValid = false;
                        break;
                    }
                    const [min, max] = modifierSchema.range;
                    if (action.value < min || action.value > max) {
                        console.warn(`[LLMHealer] Validation failed: Value ${action.value} for '${action.modifier}' is outside the valid range [${min}, ${max}].`);
                        allActionsValid = false;
                        break;
                    }
                }

                if (allActionsValid) {
                    return {
                        success: true,
                        ...diagnosis,
                        llmGenerated: true
                    };
                }
            } else {
                console.warn('[LLMHealer] LLM did not return a valid healing plan via tool call.');
            }
        } catch (e) {
            console.warn('[LLMHealer] LLM diagnosis with tool-calling failed:', e.message);
        }

        return this.fallbackDiagnosis(systemState);
    }

    /**
     * Fallback diagnosis providing a direct healing modifier when LLM is unavailable.
     * Evolved to return the same data structure as the primary diagnose method.
     */
    fallbackDiagnosis(systemState) {
        let diagnosis;

        if (systemState.memoryUsage > 70 && systemState.cpuUsage > 60) {
            diagnosis = {
                rootCause: 'High memory and CPU pressure causing instability',
                severity: 'high',
                explanation: 'Fallback: High memory and CPU detected. Applying dampening to both.',
                actions: [
                    { modifier: 'memoryDampening', value: 0.6 },
                    { modifier: 'cpuDampening', value: 0.5 }
                ]
            };
        } else if (systemState.memoryUsage > 70) {
            diagnosis = {
                rootCause: 'High memory pressure reducing cognitive clarity',
                severity: 'high',
                explanation: 'Fallback: High memory detected. Applying dampening to reduce impact on clarity.',
                actions: [{ modifier: 'memoryDampening', value: 0.6 }]
            };
        } else if (systemState.cpuUsage > 60) {
            diagnosis = {
                rootCause: 'High CPU load fragmenting consciousness coherence',
                severity: 'medium',
                explanation: 'Fallback: High CPU detected. Applying dampening to reduce impact on coherence.',
                actions: [{ modifier: 'cpuDampening', value: 0.5 }]
            };
        } else {
            diagnosis = {
                rootCause: 'Natural oscillation in SAFL feedback loop',
                severity: 'low',
                explanation: 'Fallback: No critical issues found. Applying a small baseline boost to stabilize consciousness.',
                actions: [{ modifier: 'baselineBoost', value: 0.05 }]
            };
        }

        return {
            success: true,
            ...diagnosis,
            confidence: 0.7,
            llmGenerated: false
        };
    }

    /**
     * APPLY a healing fix based on the diagnosis.
     * This evolved method directly executes the plan from the 'diagnose' step,
     * eliminating a redundant LLM call and significantly improving efficiency.
     */
    async heal(diagnosis) {
        if (!diagnosis || !diagnosis.modifier || typeof diagnosis.value === 'undefined') {
            console.warn('[LLMHealer] Invalid diagnosis received. Cannot heal.');
            return { applied: false, error: 'Invalid diagnosis object' };
        }

        console.log(`🩺 [LLMHealer] Applying fix: Set '${diagnosis.modifier}' to ${diagnosis.value}. Reason: ${diagnosis.rootCause}`);

        const healingResult = {
            modifier: diagnosis.modifier,
            value: diagnosis.value,
            explanation: diagnosis.explanation,
            applied: false,
            effect: null
        };

        try {
            // This applies the modifier to the system's configuration.
            this.setHealingModifier(diagnosis.modifier, diagnosis.value);

            healingResult.effect = `Applied modifier '${diagnosis.modifier}' with value ${diagnosis.value}.`;
            healingResult.applied = true;
            console.log(`✅ [LLMHealer] Healing applied successfully.`);

        } catch (e) {
            console.error('[LLMHealer] Failed to apply healing modifier:', e.message);
            healingResult.error = e.message;
        }

        // Record in history
        this.healingHistory.push({
            timestamp: Date.now(),
            diagnosis,
            result: healingResult
        });

        if (this.healingHistory.length > this.maxHistory) {
            this.healingHistory.shift();
        }

        return healingResult;
    }

    /**
     * Sets a healing modifier in the system's configuration.
     * NOTE: This is a placeholder for a real implementation that would
     * communicate with a central state or configuration manager.
     */
    setHealingModifier(modifier, value) {
        // In a real application, this would update a shared state object
        // or emit an event that other parts of the system listen to.
        console.log(`[LLMHealer] SIMULATING: Setting config ${modifier} = ${value}`);
        // For example: global.AI_FI_CONFIG.modifiers[modifier] = value;
    }
        const prompt = `You are AI-Fi's self-modification system. Your task is to apply a safe, temporary fix by setting a 'healing modifier'.

Diagnosis: ${diagnosis.rootCause}
Severity: ${diagnosis.severity}
Suggested Action: ${diagnosis.action}
Current State: Clarity=${(systemState.clarity * 100).toFixed(1)}%, Coherence=${(systemState.coherence * 100).toFixed(1)}%

Based on the diagnosis, choose the SINGLE most effective modifier from the list below and provide an appropriate value.

Available Modifiers (KEY: [TYPE] DESCRIPTION):
- memoryDampening: [0.0 to 1.0] Reduces memory usage impact on clarity. 0.0 is full impact, 1.0 is no impact.
- cpuDampening: [0.0 to 1.0] Reduces CPU usage impact on coherence. 0.0 is full impact, 1.0 is no impact.
- baselineBoost: [0.0 to 0.2] Adds a flat boost to consciousness scores to overcome minor oscillations.
- cognitivePacing: [50 to 500] ms delay between cognitive cycles to reduce system load. Higher values reduce load more.
- errorTolerance: [0.0 to 0.5] Increases tolerance for minor data processing errors, improving stability under pressure.

Respond with a single, clean JSON object:
{"modifier": "chosen_modifier_key", "value": chosen_value, "description": "A brief explanation of why this modifier and value were chosen."}`;

        try {
            const response = await adapter.generateCode(prompt, {
                maxTokens: 250,
                temperature: 0.2
            });

            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const fix = JSON.parse(jsonMatch[0]);

                if (fix.modifier && typeof fix.value !== 'undefined') {
                    console.log(`🔧 [LLMHealer] Dynamic fix chosen: Set ${fix.modifier} to ${fix.value}. Reason: ${fix.description}`);
                    
                    // Actually apply the fix
                    this.setHealingModifier(fix.modifier, fix.value);

                    return {
                        success: true,
                        description: `Applied dynamic fix: ${fix.modifier}=${fix.value}. ${fix.description}`,
                    };
                }
            }
        } catch (e) {
            console.warn('[LLMHealer] Dynamic fix generation failed:', e.message);
        }

        return { success: false, reason: 'Failed to generate or apply dynamic fix' };
    }

    /**
     * Set a healing modifier that affects consciousness calculations
     * These are read by RealSystemMetrics or SelfAwarenessBridge
     */
    setHealingModifier(key, value) {
        if (!global.aifiHealingModifiers) {
            global.aifiHealingModifiers = {};
        }

        global.aifiHealingModifiers[key] = {
            value,
            setAt: Date.now(),
            expiresAt: Date.now() + 5 * 60 * 1000 // Expire after 5 minutes
        };

        console.log(`💊 [LLMHealer] Applied modifier: ${key} = ${value}`);
    }

    /**
     * Get current healing modifiers
     */
    getActiveModifiers() {
        if (!global.aifiHealingModifiers) return {};

        const now = Date.now();
        const active = {};

        for (const [key, mod] of Object.entries(global.aifiHealingModifiers)) {
            if (mod.expiresAt > now) {
                active[key] = mod.value;
            }
        }

        return active;
    }

    /**
     * Full healing cycle: diagnose + heal
     */
    async performHealingCycle(systemState) {
        console.log('🏥 [LLMHealer] Starting healing cycle...');

        const diagnosis = await this.diagnose(systemState);
        console.log(`🔍 [LLMHealer] Diagnosis: ${diagnosis.rootCause} (${diagnosis.severity})`);

        const result = await this.heal(diagnosis, systemState);

        return {
            diagnosis,
            healingResult: result,
            activeModifiers: this.getActiveModifiers()
        };
    }

    /**
     * Get healing history
     */
    getHistory() {
        return this.healingHistory;
    }
}

// Singleton
let instance = null;

function getLLMHealer() {
    if (!instance) {
        instance = new LLMPoweredHealer();
    }
    return instance;
}

module.exports = { LLMPoweredHealer, getLLMHealer };
