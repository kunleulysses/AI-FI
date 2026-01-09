/**
 * Brand Identity Protocol (BIP)
 * The Identity Validation Engine of AI-Fi.
 * 
 * ADAPTED FROM: SigilDNAField.cjs
 * 
 * RESPONSIBILITY:
 * - Brand DNA Encoding (The "Source of Truth")
 * - Output Validation (Ensuring consistency)
 * - Universal Brand Language (Translating values to rules)
 * 
 * KEY FEATURES:
 * - Identity Signature (formerly Sigil): A cryptographic-like hash of the brand's core values.
 * - Brand Archetypes: Standardized personality models (Hero, Sage, Jester, etc.).
 * - Alignment Scoring: Validates every piece of content against the Identity Signature.
 */

const { EventEmitter } = require('events');

class BrandIdentityProtocol extends EventEmitter {
    constructor() {
        super();
        this.name = 'BrandIdentityProtocol';

        // The Active Brand Configuration
        this.activeIdentity = null;

        // Standard Brand Archetypes (The "Alphabet" of Branding)
        this.archetypes = {
            INNOVATOR: { traits: ['Visionary', 'Modern', 'Disruptive'], tone: 'Confident' },
            SAGE: { traits: ['Wise', 'Analytical', 'Trusted'], tone: 'Professional' },
            CAREGIVER: { traits: ['Supportive', 'Warm', 'Reliable'], tone: 'Empathetic' },
            MAVERICK: { traits: ['Bold', 'Rebellious', 'Freedom-loving'], tone: 'Provocative' }
        };
    }

    /**
     * Initialize the Brand Identity.
     * This is the "Genesis" step for a client.
     * @param {Object} config - { name, mission, coreValues, archetype }
     */
    initializeIdentity(config) {
        console.log(`[BIP] Initializing Brand Identity for: ${config.name}`);

        // Generate the "Identity Signature" (The unique DNA)
        const signature = this.generateIdentitySignature(config);

        this.activeIdentity = {
            ...config,
            signature: signature,
            rules: this.generateValidationRules(config, signature),
            initializedAt: Date.now()
        };

        console.log(`[BIP] Identity Established. Signature: ${signature.hash}`);
        this.emit('identity:established', { name: config.name, signature: signature.hash });
        return this.activeIdentity;
    }

    /**
     * Validate Content against the Brand Protocol.
     * "Does this email sound like us?"
     * @param {Object} content - The content to validate.
     */
    async validateContent(content) {
        if (!this.activeIdentity) {
            throw new Error('[BIP] No active identity. Initialize protocol first.');
        }

        const report = {
            isCompliant: false,
            alignmentScore: 0, // 0.0 - 1.0
            violations: [],
            suggestions: []
        };

        // 1. Archetype Alignment Check (LLM-powered)
        const archetypeScore = await this.checkArchetypeAlignment(content, this.activeIdentity.archetype);

        // 2. Tone Check (LLM-powered)
        const toneScore = await this.checkTone(content, this.archetypes[this.activeIdentity.archetype].tone);

        // Calculate Final Score
        report.alignmentScore = (archetypeScore + toneScore) / 2;
        report.isCompliant = report.alignmentScore > 0.8; // Strict threshold

        if (!report.isCompliant) {
            report.violations.push('Content does not meet the minimum Brand Alignment Threshold.');
            report.suggestions.push(`Adjust tone to be more ${this.archetypes[this.activeIdentity.archetype].tone}.`);
        }

        this.emit('content:validated', { score: report.alignmentScore, compliant: report.isCompliant });
        return report;
    }

    /**
     * Generate the Identity Signature.
     * A unique hash derived from the mission and values.
     */
    generateIdentitySignature(config) {
        const seed = `${config.name}:${config.mission}:${config.coreValues.join(',')}`;
        const hash = this.hashString(seed);

        return {
            hash: `BIP-${hash.toString(16).toUpperCase()}`,
            seed: seed,
            complexity: config.coreValues.length
        };
    }

    /**
     * Generate Validation Rules based on the signature.
     * Translates abstract values into concrete checks.
     */
    generateValidationRules(config, signature) {
        // In a real system, this would generate regex patterns or LLM prompts.
        return {
            forbiddenWords: [], // e.g., "cheap" for a luxury brand
            requiredKeywords: config.coreValues,
            minSentenceLength: config.archetype === 'SAGE' ? 15 : 5, // Sages speak in depth
            maxSentenceLength: config.archetype === 'MAVERICK' ? 10 : 30 // Mavericks are punchy
        };
    }

    /**
     * Check alignment with Brand Archetype using LLM.
     * REAL analysis powered by Gemini
     */
    async checkArchetypeAlignment(content, archetypeKey) {
        const archetype = this.archetypes[archetypeKey];
        if (!archetype) return 0.5;

        try {
            const gemini = require('../../server/gemini.cjs');

            const prompt = `Analyze this content for brand archetype alignment.

Content: "${content.text?.substring(0, 500) || content.title || ''}"

Target Archetype: ${archetypeKey}
Expected Traits: ${archetype.traits.join(', ')}
Expected Tone: ${archetype.tone}

Rate how well this content matches the archetype on a scale of 0.0 to 1.0.
Respond with just a JSON: {"score": 0.0-1.0, "reason": "brief explanation"}`;

            const response = await gemini.generateContent(prompt);
            const jsonMatch = response.match(/\{[\s\S]*\}/);

            if (jsonMatch) {
                const result = JSON.parse(jsonMatch[0]);
                console.log(`[BIP] LLM Archetype Score: ${result.score} - ${result.reason}`);
                return Math.max(0, Math.min(1, result.score));
            }
        } catch (e) {
            console.warn('[BIP] LLM archetype check failed:', e.message);
        }

        // Fallback: Keyword-based scoring
        let score = 0.5;
        const text = (content.text || content.title || '').toLowerCase();

        archetype.traits.forEach(trait => {
            if (text.includes(trait.toLowerCase())) {
                score += 0.15;
            }
        });

        return Math.min(1.0, score);
    }

    /**
     * Check Tone consistency using LLM.
     * REAL sentiment analysis powered by Gemini
     */
    async checkTone(content, targetTone) {
        try {
            const gemini = require('../../server/gemini.cjs');

            const prompt = `Analyze the tone of this content.

Content: "${content.text?.substring(0, 500) || content.title || ''}"

Target Tone: ${targetTone}

Rate how well the content's tone matches the target on a scale of 0.0 to 1.0.
Respond with just a JSON: {"score": 0.0-1.0, "detectedTone": "the actual tone", "matches": true/false}`;

            const response = await gemini.generateContent(prompt);
            const jsonMatch = response.match(/\{[\s\S]*\}/);

            if (jsonMatch) {
                const result = JSON.parse(jsonMatch[0]);
                console.log(`[BIP] LLM Tone Analysis: ${result.detectedTone} (target: ${targetTone}) - Score: ${result.score}`);
                return Math.max(0, Math.min(1, result.score));
            }
        } catch (e) {
            console.warn('[BIP] LLM tone check failed:', e.message);
        }

        // Fallback: Basic heuristic analysis
        const text = (content.text || '').toLowerCase();
        const toneIndicators = {
            'Confident': ['confident', 'sure', 'definitely', 'will', 'leading'],
            'Professional': ['professional', 'enterprise', 'solution', 'strategic'],
            'Empathetic': ['care', 'support', 'help', 'understand', 'together'],
            'Provocative': ['challenge', 'disrupt', 'break', 'bold', 'dare']
        };

        const indicators = toneIndicators[targetTone] || [];
        let matches = 0;
        indicators.forEach(word => {
            if (text.includes(word)) matches++;
        });

        return Math.min(1.0, 0.5 + (matches / indicators.length) * 0.5);
    }

    hashString(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = ((hash << 5) - hash) + str.charCodeAt(i);
            hash |= 0;
        }
        return Math.abs(hash);
    }
}

module.exports = new BrandIdentityProtocol();
