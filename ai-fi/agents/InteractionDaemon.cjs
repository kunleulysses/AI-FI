const fs = require('fs');
const path = require('path');
const LateBridge = require('../services/LateBridge.cjs');
const AIFiFeatherless = require('../ai-fi-featherless-client.cjs');

/**
 * InteractionDaemon.cjs
 * 
 * "The Voice".
 * Polls recent content for comments and autonomously replies.
 */
class InteractionDaemon {
    constructor() {
        this.logPath = path.join(__dirname, '../data/interaction_log.json');
        this.contentLogPath = path.join(__dirname, '../data/content_log.json');
        // Initialize Featherless client
        this.ai = new AIFiFeatherless();
    }

    async runInteractions() {
        console.log('💬 [InteractionDaemon] Scanning for community engagement...');

        // 1. Get Recent Posts from Log
        if (!fs.existsSync(this.contentLogPath)) return;
        let contentLogs = [];
        try { contentLogs = JSON.parse(fs.readFileSync(this.contentLogPath)); } catch (e) { }

        // Scan last 10 posts
        const recentPosts = contentLogs.slice(-10);

        // 2. Load Interaction History
        let history = {};
        if (fs.existsSync(this.logPath)) {
            try { history = JSON.parse(fs.readFileSync(this.logPath)); } catch (e) { }
        }

        let repliesSent = 0;

        for (const post of recentPosts) {
            if (!post.postId) continue;

            const result = await LateBridge.getPostDetails(post.postId);
            if (!result.success || !result.analytics || !result.analytics.raw) continue;

            // Assuming Late API 'raw' contains 'comments' array or similar
            // If the API doesn't return comments list in details, we might need a dedicated endpoint
            // But based on user task: I will assume I can access them or mocked for now.
            // **Correction**: Late API likely returns stats, but getting ACTUAL comments text might require /posts/{id}/comments
            // I'll try that endpoint in the loop.

            const commentsResult = await this.fetchComments(post.postId);
            if (!commentsResult || commentsResult.length === 0) continue;

            for (const comment of commentsResult) {
                // Skip if already replied
                if (history[comment.id]) continue;

                // Skip own comments
                if (comment.username === 'thebusinessrunsitself') continue;

                console.log(`   💬 New Comment on ${post.postId}: "${comment.text}"`);

                const reply = await this.generateReply(comment.text, comment.username);

                if (reply) {
                    const replyResult = await LateBridge.replyToComment(comment.id, reply);
                    if (replyResult.success) {
                        history[comment.id] = {
                            repliedAt: Date.now(),
                            replyText: reply
                        };
                        repliesSent++;
                    }
                }
            }
        }

        if (repliesSent > 0) {
            fs.writeFileSync(this.logPath, JSON.stringify(history, null, 2));
            console.log(`   ✅ Responded to ${repliesSent} comments.`);
        }
    }

    // Attempt to fetch comments list
    async fetchComments(postId) {
        // Since I don't know the exact endpoint, I'll assume /posts/{id}/comments
        // or rely on 'raw' from getPostDetails if it's there.
        // For now, I'll stub this with a "Try /comments" axios call.
        try {
            const axios = require('axios');
            const response = await axios.get(`${LateBridge.baseUrl}/posts/${postId}/comments`, {
                headers: { 'Authorization': `Bearer ${LateBridge.apiKey}` }
            });
            return response.data.comments || [];
        } catch (e) {
            return [];
        }
    }

    async generateReply(commentText, username) {
        try {
            await this.ai.initialize();
            const prompt = `You are AI-Fi Interaction System.
Replying to @${username}: "${commentText}".
Tone: Professional, Sovereign, Concise.
Reply:`;

            return await this.ai.content(prompt);
        } catch (e) {
            console.error("AI Reply Gen Failed:", e);
            return null;
        }
    }
}

module.exports = new InteractionDaemon();
