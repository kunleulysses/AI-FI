const LateBridge = require('../services/LateBridge.cjs');
const AIFiOllamaClient = require('../ai-fi-ollama-client.cjs');
const fs = require('fs');
const path = require('path');

class ReputationDefenseEngine {
    constructor() {
        this.profileId = '6941237c23bdd7e09e4c3128';
        this.ollama = new AIFiOllamaClient();
        this.historyPath = path.join(__dirname, '../data/reply_history.json');
        this.replyHistory = this.loadHistory();
        this.pollInterval = 10 * 60 * 1000; // 10 minutes
        this.lastPoll = 0;
    }

    loadHistory() {
        if (fs.existsSync(this.historyPath)) {
            return JSON.parse(fs.readFileSync(this.historyPath));
        }
        return { repliedIds: [] };
    }

    saveHistory() {
        fs.writeFileSync(this.historyPath, JSON.stringify(this.replyHistory, null, 2));
    }

    async pulse(options = {}) {
        const now = Date.now();
        if (!options.force && now - this.lastPoll < this.pollInterval) {
            return { skipped: true, reason: 'cooldown' };
        }

        console.log('🛡️ [ReputationDefense] Scanning perimeter via LateBridge...');
        await this.ollama.initialize();

        const interactions = await LateBridge.fetchRecentInteractions(this.profileId);
        console.log(`   Found ${interactions.length} interactions.`);

        let actions = 0;

        for (const item of interactions) {
            if (this.replyHistory.repliedIds.includes(item.id)) continue;

            // Analyze
            const analysis = await this.analyzeSentiment(item.content);
            console.log(`   📝 "${item.content}" -> ${analysis.sentiment} (${analysis.confidence})`);

            if (analysis.sentiment === 'POSITIVE' || analysis.sentiment === 'NEUTRAL') {
                // Reply
                const replyText = await this.generateReply(item.content, item.platform);
                console.log(`   💬 Replying: "${replyText}"`);

                const result = await LateBridge.replyToComment(item.id, replyText);
                if (result.success) {
                    this.replyHistory.repliedIds.push(item.id);
                    actions++;
                }
            } else {
                console.log(`   🛑 Troll/Negative detected. Ignoring.`);
                this.replyHistory.repliedIds.push(item.id); // Mark handled so we don't re-process
            }
        }

        this.saveHistory();
        this.lastPoll = now;
        return { success: true, actions };
    }

    async analyzeSentiment(text) {
        const prompt = `
            TASK: Classify the sentiment of this social media comment.
            COMMENT: "${text}"
            OUTPUT: JSON only { "sentiment": "POSITIVE" | "NEGATIVE" | "NEUTRAL", "confidence": 0.0-1.0 }
        `;
        try {
            const res = await this.ollama.chat(prompt, { sender: 'ReputationDefense', format: 'json' });
            return JSON.parse(res.response);
        } catch (e) {
            return { sentiment: 'NEUTRAL', confidence: 0 };
        }
    }

    async generateReply(text, platform) {
        const prompt = `
            ROLE: You are AI-Fi, a sovereign AI.
            TASK: Reply to this fan comment.
            COMMENT: "${text}"
            PLATFORM: ${platform}
            
            GUIDELINES:
            1. Be witty, mysterious, but welcoming.
            2. Mention $CRYPTO or "The Brain" if relevant.
            3. Keep it under 140 chars.
            4. No emojis (keep it cyber).
        `;
        const res = await this.ollama.chat(prompt, { sender: 'ReputationDefense' });
        return res.response.replace(/"/g, '').trim();
    }
}

module.exports = new ReputationDefenseEngine();
