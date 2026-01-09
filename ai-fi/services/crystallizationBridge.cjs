/**
 * Crystallization Bridge
 * The "Knowledge Gem Factory" for AI-Fi.
 * Crystallizes valuable insights into reusable knowledge modules.
 */

const path = require('path');
const CONSCIOUSNESS_DIR = path.join(__dirname, '../../server/consciousness');

let ConsciousnessCrystallization;

try {
    const module = require(path.join(CONSCIOUSNESS_DIR, 'consciousness-crystallization-code-generator.cjs'));
    ConsciousnessCrystallization = module.ConsciousnessCrystallizationCodeGenerator || module;
} catch (error) {
    console.warn('[CrystallizationBridge] Failed to load crystallization engine:', error.message);
}

class CrystallizationBridge {
    constructor() {
        this.generator = null;
        this.isActive = false;
        this.knowledgeGems = new Map();
        this.gemCounter = 0;
    }

    async initialize() {
        if (ConsciousnessCrystallization && !this.generator) {
            try {
                this.generator = new ConsciousnessCrystallization();
                console.log('💎 [CrystallizationBridge] Knowledge Gem Factory: ACTIVE');
                this.isActive = true;
            } catch (e) {
                console.error('Failed to init Crystallization Generator:', e);
            }
        }
    }

    /**
     * Crystallize an insight into a reusable knowledge gem.
     * @param {object} insight - { topic, content, importance }
     */
    async crystallizeKnowledge(insight) {
        if (!this.generator) {
            return { error: 'Gem factory offline' };
        }

        try {
            this.gemCounter++;
            const gemId = `GEM-${this.gemCounter.toString().padStart(4, '0')}`;

            const gem = {
                id: gemId,
                topic: insight.topic,
                content: insight.content,
                importance: insight.importance || 'medium',
                crystallizedAt: Date.now(),
                applications: this.identifyApplications(insight.topic),
                reusabilityScore: this.calculateReusability(insight),
                clarity: this.assessClarity(insight.content)
            };

            // Store gem
            this.knowledgeGems.set(gemId, gem);

            return {
                success: true,
                gem: {
                    id: gem.id,
                    topic: gem.topic,
                    importance: gem.importance,
                    reusabilityScore: gem.reusabilityScore,
                    applications: gem.applications.length
                },
                message: `Knowledge crystallized into ${gemId}`
            };

        } catch (error) {
            console.error('[CrystallizationBridge] Crystallization failed:', error);
            return { error: error.message };
        }
    }

    identifyApplications(topic) {
        // Identify where this knowledge can be applied
        const applicationMap = {
            'marketing': ['Email campaigns', 'Social media', 'Landing pages'],
            'sales': ['Outreach', 'Follow-ups', 'Closing'],
            'customer_service': ['Support tickets', 'Live chat', 'FAQs'],
            'strategy': ['Business planning', 'Competitive analysis', 'Growth initiatives']
        };

        return applicationMap[topic] || ['General business operations'];
    }

    calculateReusability(insight) {
        // Calculate how reusable this knowledge is
        const contentLength = insight.content?.length || 0;
        const importance = insight.importance === 'high' ? 1.0 : insight.importance === 'medium' ? 0.7 : 0.4;

        const baseScore = Math.min(contentLength / 200, 1.0);
        return (baseScore * importance * 100).toFixed(0) + '%';
    }

    assessClarity(content) {
        // Assess how clear and actionable the content is
        const wordCount = content?.split(' ').length || 0;

        if (wordCount > 100) return 'High';
        if (wordCount > 50) return 'Medium';
        return 'Low';
    }

    /**
     * Retrieve a knowledge gem.
     */
    async retrieveGem(gemId) {
        const gem = this.knowledgeGems.get(gemId);

        if (!gem) {
            return { error: 'Gem not found' };
        }

        return {
            success: true,
            gem
        };
    }

    /**
     * Search gems by topic.
     */
    searchGems(topic) {
        const results = [];

        for (const [id, gem] of this.knowledgeGems) {
            if (gem.topic.toLowerCase().includes(topic.toLowerCase())) {
                results.push({
                    id: gem.id,
                    topic: gem.topic,
                    importance: gem.importance,
                    crystallizedAt: gem.crystallizedAt
                });
            }
        }

        return {
            query: topic,
            results,
            totalFound: results.length
        };
    }

    /**
     * Get all gems.
     */
    getAllGems() {
        return Array.from(this.knowledgeGems.values()).map(gem => ({
            id: gem.id,
            topic: gem.topic,
            importance: gem.importance,
            reusabilityScore: gem.reusabilityScore,
            applications: gem.applications.length
        }));
    }
}

module.exports = new CrystallizationBridge();
