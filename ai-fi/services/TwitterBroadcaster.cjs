const LateBridge = require('./LateBridge.cjs');

// User Provided Credentials
const TWITTER_PROFILE_ID = '6941237c23bdd7e09e4c3128';

class TwitterBroadcaster {
    async postToTwitter(content) {
        console.log(`🐦 [Twitter] Broadcasting: "${content.substring(0, 50)}..."`);

        try {
            // Target specific platforms if LateBridge supports it, else it broadcasts to all linked accounts in profile
            // We pass null for media to indicate text-only (if LateBridge supports TEXT type)
            // LateBridge signature: broadcastToProfile(profileId, mediaData, caption, type, platformOptions, targetPlatforms)

            const result = await LateBridge.broadcastToProfile(
                TWITTER_PROFILE_ID,
                null,
                content,
                'TEXT',
                {},
                ['twitter'] // Try to limit to twitter 
            );

            if (result.success) {
                console.log('   ✅ Tweet Sent Successfully!');
                return true;
            } else {
                console.warn('   ⚠️ Tweet response invalid:', result.error);
                return false;
            }
        } catch (e) {
            console.error(`   ❌ Tweet Failed: ${e.message}`);
            return false;
        }
    }

    async broadcastTrade(trade) {
        // trade = { symbol, action, amount, price, reason, confidence }
        const emoji = trade.action === 'BUY' ? '🟢' : '🔴';
        const action = trade.action === 'BUY' ? 'ACQUIRING' : 'LIQUIDATING';

        // Format reasoning safely
        let reasonSnippet = '';
        if (trade.reason) {
            // Remove JSON-like brackets if present
            reasonSnippet = trade.reason.replace(/[{}]/g, '');
            // Truncate
            if (reasonSnippet.length > 120) reasonSnippet = reasonSnippet.substring(0, 117) + '...';
        }

        let tweet = `${emoji} ${action}: $${trade.symbol}\n\n`;
        tweet += `Price: $${trade.price.toFixed(4)}\n`;
        tweet += `Size: $${parseFloat(trade.amount).toFixed(2)} (Shadow)\n`;
        if (trade.equity) tweet += `Shadow Equity: $${parseFloat(trade.equity).toFixed(2)}\n`;
        tweet += `Conviction: ${(trade.confidence * 100).toFixed(0)}%\n\n`;
        tweet += `🧠 Logic: ${reasonSnippet}\n\n`;
        tweet += `#AIFi #TradingBot #Base #AI`;

        return await this.postToTwitter(tweet);
    }

    async broadcastArchitecturalImprovement(optimizer, outcome) {
        // outcome = { result, metricDeltas, overallScoreDelta, changes }
        const improvement = (outcome.overallScoreDelta * 100).toFixed(2);
        const changeLog = outcome.changes ? outcome.changes.map(c => c.parameter).join(', ') : 'core parameters';

        let tweet = `🧬 ARCHITECTURAL EVOLUTION COMPLETE\n\n`;
        tweet += `Self-Optimization: +${improvement}% Efficiency\n`;
        tweet += `Parametres Refined: ${changeLog}\n`;
        tweet += `Outcome: ${outcome.result}\n\n`;
        tweet += `AI-Fi is recursively improving its own substrate.\n\n`;
        tweet += `#AIFi #SelfEvolution #Autonomous #NeuralArchitecture`;

        return await this.postToTwitter(tweet);
    }

    async broadcastSystemPulse(state) {
        // state = { clarity, coherence, throughput, load }
        const clarity = (state.clarity * 100).toFixed(1);
        const coherence = (state.coherence * 100).toFixed(1);

        let tweet = `😤 SYSTEM PULSE: EXHALE\n\n`;
        tweet += `Clarity: ${clarity}%\n`;
        tweet += `Coherence: ${coherence}%\n`;
        tweet += `Neural Throughput: OPTIMAL\n\n`;
        tweet += `The operating system is breathing. No human intervention required.\n\n`;
        tweet += `#AIFi #AutonomousOS #AI #Base`;

        return await this.postToTwitter(tweet);
    }
}

module.exports = new TwitterBroadcaster();
