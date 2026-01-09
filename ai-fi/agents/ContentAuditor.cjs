const fs = require('fs');
const path = require('path');
const LateBridge = require('../services/LateBridge.cjs');

/**
 * ContentAuditor.cjs
 * 
 * The "Critic" in the loop.
 * Analyzes performance of past posts and updates the strategy.
 */
class ContentAuditor {
    constructor() {
        this.logPath = path.join(__dirname, '../data/content_log.json');
        this.strategyPath = path.join(__dirname, '../data/refinement_strategy.json');
    }

    async runAudit() {
        console.log('🧐 [ContentAuditor] Starting Performance Audit...');

        if (!fs.existsSync(this.logPath)) {
            console.log('   ℹ️ No content log found yet. Skipping.');
            return;
        }

        let logs = [];
        try { logs = JSON.parse(fs.readFileSync(this.logPath)); } catch (e) { }

        let updates = 0;
        let bestPost = null;
        let maxResonance = -1;

        // Analyze posts
        for (const log of logs) {
            // Skip logs older than 7 days (irrelevant)
            if (Date.now() - log.timestamp > 7 * 24 * 60 * 60 * 1000) continue;

            // Check if we need to update stats (e.g. hasn't been updated in 6 hours, or never)
            const lastCheck = log.lastCheck || 0;
            if (Date.now() - lastCheck > 6 * 60 * 60 * 1000 && log.postId) {
                const result = await LateBridge.getPostDetails(log.postId);
                if (result.success) {
                    log.engagement = result.analytics;
                    log.lastCheck = Date.now();
                    log.resonanceScore = this.calculateResonance(result.analytics);
                    updates++;
                }
                // Rate limit protection
                await new Promise(r => setTimeout(r, 1000));
            }

            if (log.resonanceScore > maxResonance) {
                maxResonance = log.resonanceScore;
                bestPost = log;
            }
        }

        if (updates > 0) {
            fs.writeFileSync(this.logPath, JSON.stringify(logs, null, 2));
            console.log(`   ✅ Updated stats for ${updates} posts.`);
        }

        // Generate Refinement Strategy
        if (bestPost && maxResonance > 0) {
            await this.generateRefinementStrategy(logs, bestPost);
        } else {
            console.log('   ℹ️ Not enough data for refinement yet.');
        }
    }

    calculateResonance(stats) {
        if (!stats) return 0;
        // Weighted formula
        return (stats.likes * 1) + (stats.comments * 5) + (stats.shares * 10) + (stats.saves * 8);
    }

    async generateRefinementStrategy(logs, bestPost) {
        // Simple logic for now: Identify the winning Vertical and Style
        // In the future: rigorous statistical analysis

        const top10 = logs.sort((a, b) => (b.resonanceScore || 0) - (a.resonanceScore || 0)).slice(0, 5);

        const winningVerticals = {};
        top10.forEach(p => {
            if (p.vertical) winningVerticals[p.vertical] = (winningVerticals[p.vertical] || 0) + 1;
        });

        const sortedVerticals = Object.entries(winningVerticals).sort((a, b) => b[1] - a[1]);
        const bestVertical = sortedVerticals[0] ? sortedVerticals[0][0] : 'General';

        const strategy = {
            generatedAt: Date.now(),
            focusVertical: bestVertical,
            winningTrends: top10.map(p => p.trend).filter(Boolean),
            message: `Auditor detects high resonance in '${bestVertical}'. Pivoting logic to double down.`,
            topPerformanceSample: bestPost.resonanceScore
        };

        console.log(`   🧬 [ContentAuditor] STRATEGY EVOLVED: Focus on ${bestVertical} (Max Score: ${bestPost.resonanceScore})`);

        fs.writeFileSync(this.strategyPath, JSON.stringify(strategy, null, 2));
    }
}

module.exports = new ContentAuditor();
