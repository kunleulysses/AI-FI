/**
 * Autonomous Content Engine (ACE)
 * The 24/7 Production Service of AI-Fi.
 * 
 * ADAPTED FROM: VeniceAIShadowProcess.ts
 * 
 * RESPONSIBILITY:
 * - Continuous Ideation (Generating concepts in the background)
 * - Content Drafting (Marketing copy, reports, social posts)
 * - Trend Integration (Adapting to market signals)
 * 
 * KEY FEATURES:
 * - Ideation Cycle (formerly Dreaming): Runs background loops to generate new ideas.
 * - Production Queue: Manages drafts and approvals.
 * - Strategic Alignment: Ensures all content matches the Brand Protocol.
 */

const { EventEmitter } = require('events');

class AutonomousContentEngine extends EventEmitter {
    constructor(brandProtocol, knowledgeCore) {
        super();
        this.name = 'AutonomousContentEngine';

        // Dependencies
        this.brandProtocol = brandProtocol;
        this.knowledgeCore = knowledgeCore;

        // State
        this.isProducing = false;
        this.contentQueue = [];
        this.productionHistory = [];

        // Configuration
        this.config = {
            productionInterval: 5000, // Check for new tasks every 5s
            maxQueueSize: 50,
            creativityLevel: 0.7 // 0.0 (Conservative) - 1.0 (Disruptive)
        };
    }

    /**
     * Start the Production Service.
     */
    startProduction() {
        console.log('[ACE] Starting Autonomous Content Production...');
        this.isProducing = true;

        // Start the Ideation Loop
        this.productionLoop = setInterval(() => {
            this.runIdeationCycle();
        }, this.config.productionInterval);
    }

    /**
     * Stop Production.
     */
    stopProduction() {
        console.log('[ACE] Stopping Production Service.');
        this.isProducing = false;
        if (this.productionLoop) clearInterval(this.productionLoop);
    }

    /**
     * Run a single Ideation Cycle.
     * "What should we create right now?"
     */
    async runIdeationCycle() {
        if (this.contentQueue.length >= this.config.maxQueueSize) return;

        // 1. Generate a Concept based on current context
        const concept = await this.generateConcept();

        // 2. Draft the Content
        if (concept) {
            const draft = await this.draftContent(concept);

            // 3. Validate against Brand Protocol
            const validation = this.brandProtocol.validateContent(draft);

            if (validation.isCompliant) {
                this.addToQueue(draft);
                console.log(`[ACE] New Draft Produced: "${draft.title}" (Score: ${validation.alignmentScore.toFixed(2)})`);
            } else {
                console.log(`[ACE] Draft Rejected: "${draft.title}" (Violations: ${validation.violations.join(', ')})`);
            }
        }
    }

    /**
     * Generate a Content Concept using LLM.
     * REAL ideation powered by Gemini
     */
    async generateConcept() {
        try {
            const gemini = require('../../server/gemini.cjs');

            // Get real context from knowledge core if available
            const recentTopics = this.productionHistory.slice(-5).map(h => h.topic || 'general').join(', ');
            const queueTopics = this.contentQueue.slice(-3).map(c => c.title).join(', ');

            const prompt = `You are a content strategist for AI-Fi, an autonomous AI operations platform.

Recent content topics: ${recentTopics || 'none yet'}
Current queue: ${queueTopics || 'empty'}
Creativity level: ${this.config.creativityLevel} (0=conservative, 1=disruptive)

Generate a fresh content concept that hasn't been covered recently. Respond in JSON:
{"topic": "specific topic", "format": "Social Post|Blog Article|Case Study|Tutorial", "targetAudience": "audience description", "angle": "unique perspective", "keyMessage": "main takeaway"}`;

            const response = await gemini.generateContent(prompt);
            const jsonMatch = response.match(/\{[\s\S]*\}/);

            if (jsonMatch) {
                const concept = JSON.parse(jsonMatch[0]);
                console.log(`[ACE] 💡 LLM Generated Concept: ${concept.topic}`);
                return concept;
            }
        } catch (e) {
            console.warn('[ACE] LLM concept generation failed:', e.message);
        }

        // Fallback: Use knowledge core or trending data if available
        const topics = ['AI Automation', 'Self-Healing Systems', 'Operational Intelligence', 'Business Optimization'];
        const formats = ['Social Post', 'Blog Article', 'Case Study'];

        return {
            topic: topics[Date.now() % topics.length], // Deterministic rotation
            format: formats[Math.floor(Date.now() / 10000) % formats.length],
            targetAudience: 'Enterprise Technology Leaders',
            angle: 'ROI focused',
            llmGenerated: false
        };
    }

    /**
     * Draft Content based on a Concept using LLM.
     * REAL content generation powered by Gemini
     */
    async draftContent(concept) {
        try {
            const gemini = require('../../server/gemini.cjs');

            const prompt = `You are a professional content writer for AI-Fi.

Create a ${concept.format} about: ${concept.topic}
Target audience: ${concept.targetAudience}
Angle: ${concept.angle || 'informative'}
Key message: ${concept.keyMessage || 'AI-Fi transforms operations'}

Write engaging, professional content. Respond in JSON:
{"title": "compelling title", "text": "the full content", "callToAction": "CTA if applicable"}`;

            const response = await gemini.generateContent(prompt);
            const jsonMatch = response.match(/\{[\s\S]*\}/);

            if (jsonMatch) {
                const draft = JSON.parse(jsonMatch[0]);
                console.log(`[ACE] 📝 LLM Drafted: "${draft.title}"`);
                return {
                    id: `draft_${Date.now()}`,
                    title: draft.title,
                    text: draft.text,
                    callToAction: draft.callToAction,
                    format: concept.format,
                    concept,
                    created: Date.now(),
                    status: 'DRAFT',
                    llmGenerated: true
                };
            }
        } catch (e) {
            console.warn('[ACE] LLM draft generation failed:', e.message);
        }

        // Fallback draft
        return {
            id: `draft_${Date.now()}`,
            title: `${concept.topic}: A Strategic Guide for ${concept.targetAudience}`,
            text: `Explore how ${concept.topic} is reshaping modern business operations. Key insights for ${concept.targetAudience}.`,
            format: concept.format,
            concept,
            created: Date.now(),
            status: 'DRAFT',
            llmGenerated: false
        };
    }

    /**
     * Add approved draft to the Production Queue.
     */
    addToQueue(draft) {
        this.contentQueue.push(draft);
        this.productionHistory.push({ id: draft.id, timestamp: Date.now() });
        this.emit('content:produced', draft);
    }

    /**
     * Get the current Content Queue.
     */
    getQueue() {
        return this.contentQueue;
    }
}

// Export a factory function since it needs dependencies
module.exports = (brandProtocol, knowledgeCore) => new AutonomousContentEngine(brandProtocol, knowledgeCore);
