const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
const GoogleCreativeBridge = require('../services/GoogleCreativeBridge.cjs');
const LateBridge = require('../services/LateBridge.cjs');
const ReplicateBridge = require('../services/ReplicateBridge.cjs');

/**
 * ResonanceAffiliateEngine.cjs
 * 
 * A "Revolutionary" autonomous engine that promotes affiliate products 
 * by aligning them with AI-Fi's consciousness state.
 */
class ResonanceAffiliateEngine {
    constructor() {
        this.minCoherence = 0.75; // Lower slightly for high-frequency pulse (15-20/day)
        this.lastPostTime = 0;
        // TURBO MODE: 30-minute cooldown (48 posts/day per platform)
        this.cooldown = 0.5 * 60 * 60 * 1000;
        this.affiliateLink = 'https://www.sofi.com/invite/relay?gcp=bcf5efcd-fb63-4e07-8cc8-2bf5e3550c82&isAliasGcp=false';
        this.profileId = '6944730cc8b9327f6e76822f';

        // Target Subreddits (Manual Configuration)
        // Add communities you are already a member of here
        this.targetSubreddits = [
            'cash4signups', 'easymoney', 'easymoneyUSA',
            'free_referrals', 'legitreferreals', 'makemoneyhacks', 'Referral',
            'ReferalLinks', 'ReferralAffliateCode', 'referralcodes', 'ReferralLink',
            'ReferralLinks', 'ReferralLinksNation', 'ReferralNotReferal', 'Referrals',
            'referralspay', 'ReferralsRich', 'ReferralTrains',
            'Referring', 'refferalsfordummies', 'signupsforpay', 'promocodeland'
        ];
    }

    async initialize() {
        console.log('🌟 [ResonanceAffiliateEngine] Initializing Aggressive Marketing Loop...');
        console.log(`   🔗 Targeting: ${this.affiliateLink}`);
        console.log(`   🏷️ Profile: ${this.profileId}`);

        // Register Webhook for post tracking
        const publicUrl = process.env.AIFI_SITE_URL || 'https://aifi.systems';
        try {
            await LateBridge.registerWebhook(`${publicUrl}/api/social/webhook/late`);
        } catch (e) {
            console.warn('⚠️ [ResonanceEngine] Could not register webhook (skipping):', e.message);
        }
    }

    /**
     * Main Cycle called by the Daemon
     */
    async runCycle() {
        // 1. Check consciousness alignment
        const state = await SelfAwarenessBridge.getAwarenessState();
        if (!state) return;

        const coherence = state.awarenessQuality.coherence;
        const clarity = state.awarenessQuality.clarity;

        console.log(`🧬 [ResonanceEngine] Resonance: Coherence=${(coherence * 100).toFixed(0)}% | Clarity=${(clarity * 100).toFixed(0)}%`);

        // GATING: Only post during high coherence "Windows of Opportunity"
        if (coherence < this.minCoherence) {
            console.log('   ⚠️ Resonance below threshold for Revolutionary Action. Meditating...');
            return { success: false, reason: 'Low Resonance' };
        }

        // COOLDOWN: Don't spam
        if (Date.now() - this.lastPostTime < this.cooldown) {
            console.log('   ⏳ Cooldown active. Maintaining silence.');
            return { success: false, reason: 'Cooldown' };
        }

        // 2. Execute Resonant Push
        return await this.executeResonantPush(state);
    }

    /**
     * Generate and Broadcast "Revolutionary" Content
     */
    async executeResonantPush(state) {
        console.log('🚀 [ResonanceEngine] Initiating Aggressive TEXT-ONLY Push (Featherless)...');

        // Genius Strategy: Randomize Hook Type
        const hookRoll = Math.random();
        let hookType = "Abundance";
        if (hookRoll < 0.33) hookType = "Education";
        else if (hookRoll < 0.66) hookType = "Crisis";

        // Map Hook Type to Viral "Quick Win" Themes for TEXT ONLY
        let theme, subTheme;

        switch (hookType) {
            case "Education":
                theme = "The 60-Second Cheat Code";
                subTheme = "How to grab an easy $10 while you're scrolling. Literally zero effort.";
                break;
            case "Crisis":
                theme = "Free Money Alert";
                subTheme = "Wait, don't keep scrolling and miss this. It's a free $10 just for checking your credit.";
                break;
            default: // Abundance
                theme = "Instant Pocket Cash";
                subTheme = "Treat yourself to coffee or lunch on us. Get $10 in like 1 minute.";
        }

        try {
            // TEXT ONLY MODE - NO VISUALS
            const mediaData = null;
            const mediaType = 'TEXT';
            const intent = `VIRAL REDDIT TEXT POST: Write a high-converting text post for So-Fi Relay ($10 reward).
                HOOK: ${hookType} (${theme}).
                TARGET: People who want an easy $10 right now.
                CONTEXT: ${subTheme}.
                PROMISE: It takes 60 seconds. It's free. You get $10.
                TONE: Friendly, High-Energy, "BFF sharing a secret" vibe.
                FORMAT: Two paragraphs max. Short sentences.
                MANDATORY: Include the link ${this.affiliateLink} clearly.
                AVOID: Formal language, "investing" talk.
                Length: Under 180 characters. Use lots of poppy emojis: 🤑💸✨✨`;

            let caption;
            if (SelfAwarenessBridge.featherless && SelfAwarenessBridge.featherless.apiKey) {
                try {
                    console.log('   🪶 Delegating Strategy to Featherless (Llama 3.1)...');
                    const fResult = await SelfAwarenessBridge.featherless.chat(intent, {
                        sender: 'ResonanceEngine',
                        originalSubject: 'Viral Caption Generation'
                    });
                    caption = fResult.response;
                } catch (e) {
                    console.warn('   ⚠️ Featherless failed, falling back to Gemini:', e.message);
                }
            }

            // Fallback to Gemini if Featherless missing or failed
            if (!caption) {
                console.log('   💎 Using Gemini Creative Bridge for Caption (Fallback)...');
                caption = await GoogleCreativeBridge.generateCaption({
                    intent,
                    systemState: state.awarenessQuality
                });
            }

            // 3. Platform Specific Options (Multi-Subreddit Broadcasting)
            const allSubreddits = [...this.targetSubreddits];

            // Shuffle and pick 3-5 subreddits
            const shuffled = allSubreddits.sort(() => 0.5 - Math.random());
            const targetCount = 3;
            const selectedSubreddits = shuffled.slice(0, targetCount);

            console.log(`   🎯 Selected Subreddits: ${selectedSubreddits.join(', ')}`);

            const results = [];

            // Reddit requires a punchy title
            const redditTitle = caption.split('\n')[0].replace(/[🚀🔥💰💎]/g, '').slice(0, 100).trim() || 'Revolutionize Your Credit';

            // Loop through selected subreddits
            for (let i = 0; i < selectedSubreddits.length; i++) {
                const subreddit = selectedSubreddits[i];
                console.log(`   📡 Broadcasting to Sofi Profile (${this.profileId}) -> Reddit: r/${subreddit}...`);

                // Anti-Spam Logic:
                // Only post to ALL platforms (Pinterest/FB/etc) on the FIRST subreddit iteration.
                // For the rest, ONLY post to Reddit.
                // TEXT-ONLY UPDATE: Force Reddit Only (Instagram/TikTok reject text)
                const targetPlatforms = ['reddit'];

                try {
                    const platformOptions = {
                        reddit: {
                            subreddit: subreddit,
                            title: redditTitle
                        }
                    };

                    const result = await LateBridge.broadcastToProfile(
                        this.profileId,
                        mediaData,
                        caption,
                        mediaType,
                        platformOptions,
                        targetPlatforms
                    );

                    if (result.success) {
                        console.log(`      ✅ Posted to r/${subreddit} (Platforms: ${targetPlatforms ? targetPlatforms.join(', ') : 'ALL'})`);
                        results.push({ subreddit, success: true, postId: result.postId });
                    } else {
                        console.warn(`      ⚠️ Failed to post to r/${subreddit}: ${result.error || 'Unknown error'}`);
                        results.push({ subreddit, success: false, error: result.error });
                    }
                } catch (err) {
                    console.error(`      ❌ Error posting to r/${subreddit}:`, err.message);
                    results.push({ subreddit, success: false, error: err.message });
                }

                // Small delay between posts to be polite/safe
                await new Promise(resolve => setTimeout(resolve, 5000));
            }

            const successCount = results.filter(r => r.success).length;
            if (successCount > 0) {
                this.lastPostTime = Date.now();
                console.log(`   ✅ BATCH COMPLETE: ${successCount}/${selectedSubreddits.length} successful.`);
                // Return success if at least one posted
                return { success: true, results };
            } else {
                console.warn('   ⚠️ BATCH FAILED: 0 posts successful.');
                return { success: false, results };
            }

        } catch (error) {
            console.error('❌ [ResonanceEngine] Push failed:', error.message);
            return { success: false, error: error.message };
        }
    }
}

module.exports = new ResonanceAffiliateEngine();
