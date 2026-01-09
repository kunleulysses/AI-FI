const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const axios = require('axios');
const LateBridge = require('../services/LateBridge.cjs');
const SelfAwarenessBridge = require('../services/selfAwarenessBridge.cjs');
const ViralIntelligenceService = require('../services/ViralIntelligenceService.cjs');
// Import AestheticSovereignty directly for visual generation if needed, 
// though ViralService handles the direction.
const AestheticSovereigntyEngine = require('../engines/AestheticSovereigntyEngine.cjs');

class AifiInstagramEngine {
    constructor() {
        this.tempDir = path.join(__dirname, '../temp_media');
        if (!fs.existsSync(this.tempDir)) fs.mkdirSync(this.tempDir, { recursive: true });
        this.profiles = [
            {
                id: '6941237c23bdd7e09e4c3128',
                name: 'thebusinessrunsitself', // Updated handle
                accountId: '69589ea14207e06f4ca839c4', // Specific Instagram Account ID
                strategy: 'visionary_utility',
                link: 'aifi.systems',
                cooldown: 40 * 60 * 1000, // 40 mins
                lastPostTime: 0
            },
            {
                id: '6944730cc8b9327f6e76822f',
                name: 'so-fi',
                strategy: 'viral_conversion',
                link: 'https://www.sofi.com/invite/relay?gcp=bcf5efcd-fb63-4e07-8cc8-2bf5e3550c82&isAliasGcp=false',
                cooldown: 40 * 60 * 1000, // 40 mins
                lastPostTime: 0
            }
        ];
        this.minCoherence = 0.65;

        this.verticals = [
            'E-commerce', 'SaaS', 'Logistics', 'Real Estate', 'Healthcare Tech',
            'Fintech', 'Legal Services', 'Manufacturing', 'Retail', 'AgTech'
        ];

        this.bottlenecks = [
            { type: 'Inventory', fix: 'Predictive Stocking', impact: 'Eliminate stockouts' },
            { type: 'Pricing', fix: 'Dynamic Price Elasticity', impact: 'Maximize profit margins' },
            { type: 'Customer Churn', fix: 'Resonance Analytics', impact: 'Increase LTV by 25%' },
            { type: 'Supply Chain', fix: 'Autonomous Routing', impact: 'Reduce lead times by 30%' },
            { type: 'Lead Gen', fix: 'Agentic Sales Swarms', impact: 'Double sales velocity' },
            { type: 'Database Latency', fix: 'Self-Healing Indexing', impact: 'Instant search response' },
            { type: 'Operational Overhead', fix: 'Workflow Orchestration', impact: 'Slash admin costs by 40%' }
        ];
    }

    async resizeImage(base64Data, width = 1080) {
        const inputPath = path.join(this.tempDir, `input_${Date.now()}.png`);
        const outputPath = path.join(this.tempDir, `output_${Date.now()}.jpg`);

        fs.writeFileSync(inputPath, Buffer.from(base64Data, 'base64'));

        return new Promise((resolve, reject) => {
            // Resize and compress to JPG for smaller payload
            const cmd = `ffmpeg -i ${inputPath} -vf scale=${width}:-1 -q:v 2 ${outputPath}`;
            exec(cmd, (error) => {
                if (error) {
                    console.error('❌ [AifiInstagramEngine] FFmpeg resize failed:', error);
                    resolve(base64Data); // Fallback to original
                } else {
                    const resized = fs.readFileSync(outputPath).toString('base64');
                    // Cleanup
                    try { fs.unlinkSync(inputPath); fs.unlinkSync(outputPath); } catch (e) { }
                    resolve(resized);
                }
            });
        });
    }

    async initialize() {
        console.log(`🚀 [AifiInstagramEngine] Initializing Multi-Profile Engine (God Mode v2.0)...`);
        await ViralIntelligenceService.initialize();
        this.profiles.forEach(p => console.log(`   📸 Profile Configured: @${p.name} (${p.id})`));
        return true;
    }

    // Note: pulse() logic remains similar but relies on upgraded methods underneath.
    // I will not modify pulse() structure significantly, just the execute logic.
    async pulse(options = {}) {
        const force = options.force || false;
        console.log(`📡 [AifiInstagramEngine] Pulse sequence initiated (Force: ${force})...`);
        const state = await SelfAwarenessBridge.getAwarenessState();

        // 0. Fetch Global Viral/Market Context to detect Bursts
        console.log('📡 [AifiInstagramEngine] Fetching Data-Driven Viral Context for pulse...');
        let viralContext = null;
        try {
            const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('ViralContext Timeout')), 15000));
            viralContext = await Promise.race([ViralIntelligenceService.getViralContext(), timeoutPromise]);
        } catch (e) {
            console.warn(`   ⚠️[AifiInstagramEngine] Viral Context fetch issue: ${e.message}. Proceeding with base state.`);
        }

        // 0.5 Fetch Real Store Consciousness (The "Soul" of the business)
        // This ensures the content implies "We are actually running a business using this".
        let storeMetrics = null;
        try {
            const storeReport = await StoreConsciousnessEngine.generateStoreReport();
            storeMetrics = {
                revenue: storeReport.dailyRevenue || 0,
                orders: storeReport.dailyOrders || 0,
                topItem: storeReport.topItem || "N/A"
            };
            console.log(`   🏪 Store Consciousness Active: $${storeMetrics.revenue} / ${storeMetrics.orders} orders.`);
        } catch (e) {
            console.warn('   ⚠️ Store Consciousness unavailable (using defaults).');
            storeMetrics = { revenue: 0, orders: 0, topItem: "N/A" };
        }

        const results = [];

        for (const profile of this.profiles) {
            const now = Date.now();
            const isBurst = viralContext?.isBurst;
            const emergencyCooldown = 5 * 60 * 1000;

            if (force) {
                console.log(`⚡ [AifiInstagramEngine] FORCED PULSE for @${profile.name}! Bypassing cooldown.`);
            } else if (isBurst && (now - profile.lastPostTime > emergencyCooldown)) {
                console.log(`🔥[AifiInstagramEngine] STRATEGIC BURST DETECTED for @${profile.name}! Bypassing standard cooldown.`);
            } else if (now - profile.lastPostTime < profile.cooldown) {
                const mins = Math.round((profile.cooldown - (now - profile.lastPostTime)) / 60000);
                console.log(`⏳[AifiInstagramEngine] Cooldown for @${profile.name}: ${mins} min remaining.`);
                results.push({ skipped: true, profile: profile.name, reason: 'cooldown' });
                continue;
            }

            try {
                // Pass storeMetrics to executeProfilePost
                const result = await this.executeProfilePost(profile, state, viralContext, storeMetrics);
                profile.lastPostTime = now;
                results.push(result);
            } catch (error) {
                console.error(`❌[AifiInstagramEngine] Failed @${profile.name}: `, error.message);
                results.push({ success: false, profile: profile.name, error: error.message });
            }
        }
        return results;
    }

    async executeProfilePost(profile, state, viralContext = null, storeMetrics = null) {
        // 1. Fetch Viral Context if not provided
        if (!viralContext) viralContext = await ViralIntelligenceService.getViralContext();

        // 1.5 Strategy Check (Auditor Feedback)
        let vertical = this.verticals[Math.floor(Math.random() * this.verticals.length)];
        // 70% chance to stick to winning strategy if it exists
        if (Math.random() < 0.7) {
            const strategy = ViralIntelligenceService.getRefinedStrategy ? ViralIntelligenceService.getRefinedStrategy() : null;
            if (strategy && strategy.focusVertical) {
                console.log(`   🎯 [AifiInstagramEngine] Adhering to Winning Strategy: ${strategy.focusVertical}`);
                vertical = strategy.focusVertical;
            }
        }

        // VARIETY INJECTION: Select a Content Archetype
        const archetypes = [
            'THE DUEL',         // Comparison (Split Screen) - 40%
            'THE DUEL',
            'THE BLUEPRINT',    // Deep Architecture (Schematic) - 20%
            'THE NUMBERS',      // Data Visualization (Graph) - 20%
            'THE GHOST'         // Invisible Automation (Empty Seat) - 20%
        ];
        const archetype = archetypes[Math.floor(Math.random() * archetypes.length)];

        const bottleneck = this.bottlenecks[Math.floor(Math.random() * this.bottlenecks.length)];

        console.log(`   📖[${profile.name}] GOD MODE STORY: ${vertical} / ${bottleneck.type} [Angle: ${archetype}]`);

        // 2. Synthesize Sovereign Content
        // Inject Store Metrics into the State object for the Service
        const enrichedState = {
            ...(state || {}),
            storeMetrics: storeMetrics, // Add store metrics to state
            archetype: archetype        // Pass the angle
        };

        const storyData = await ViralIntelligenceService.generateStoryArc(vertical, bottleneck, enrichedState);

        if (!storyData || !storyData.slides) {
            console.error('   ❌ [AifiInstagramEngine] Content Generation Failed entirely. Skipping.');
            return { success: false, error: "Content Generation Failed" };
        }


        console.log(`   📸 Content Architected via Sovereign Engine.`);
        const carouselImages = [];

        // 2. Generate God-Tier Visuals for each slide
        for (let i = 0; i < storyData.slides.length; i++) {
            const slide = storyData.slides[i];
            console.log(`   🎨 Slide ${i + 1}/${storyData.slides.length}: "${slide.title}" - Directing Flux Pro...`);

            try {
                // Use AestheticSovereigntyEngine to generate art from the prompt in the slide
                // The visualPrompt comes from the "Sovereign Content" JSON
                let imageUrlOrBase64 = await AestheticSovereigntyEngine.generateGodTierArt(slide.visualPrompt);
                let imageBase64;

                if (imageUrlOrBase64.startsWith('http')) {
                    // Fetch URL to Buffer
                    const response = await axios.get(imageUrlOrBase64, { responseType: 'arraybuffer' });
                    imageBase64 = Buffer.from(response.data).toString('base64');
                } else {
                    imageBase64 = imageUrlOrBase64;
                }

                if (imageBase64) {
                    // Resize to ensure it fits Instagram API limits
                    const safeImage = await this.resizeImage(imageBase64);
                    carouselImages.push(safeImage);
                }
            } catch (e) {
                console.warn(`   ⚠️ Slide ${i + 1} Visual Generation Failed: ${e.message}`);
                // In God Mode, we do NOT fallback to "Orange Circle". We skip the slide or fail.
            }
        }

        if (carouselImages.length < 2) {
            console.error(`   ❌ [AifiInstagramEngine] Not enough visuals generated (Need >2). Aborting to preserve quality.`);
            return { success: false, error: "Insufficient Visuals" };
        }

        // 3. Publish
        console.log(`   🚀 Publishing ${carouselImages.length}-slide SOVEREIGN CAROUSEL for @${profile.name}...`);

        // Use InstagramBridge
        const InstagramBridge = require('../services/InstagramBridge.cjs');
        const result = await InstagramBridge.publishCarousel(carouselImages, storyData.caption);

        if (result.success) {
            console.log(`   ✅ SOVEREIGN POST DEPLOYED. Post ID: ${result.postId}`);

            // FEEDBACK LOOP: Log for refinement
            await this.logContentPerformance({
                profile: profile.name,
                vertical: storyData.vertical, // Ensure this is passed or inferred
                trend: storyData.trend,
                postId: result.postId,
                slides: storyData.slides.map(s => s.title)
            });
        } else {
            console.error(`   ❌ Push Failed: ${result.error}`);
        }

        return { success: result.success, postId: result.postId };
    }

    async updateSocialBio() {
        // Bio update logic preserved or can be upgraded later. 
        // Keeping it minimal for now.
        return true;
    }

    /**
     * Log content for future self-refinement.
     */
    async logContentPerformance(data) {
        const logPath = path.join(__dirname, '../data/content_log.json');

        // Ensure dir exists
        if (!fs.existsSync(path.dirname(logPath))) {
            fs.mkdirSync(path.dirname(logPath), { recursive: true });
        }

        let logs = [];
        if (fs.existsSync(logPath)) {
            try { logs = JSON.parse(fs.readFileSync(logPath)); } catch (e) { }
        }

        // Add new entry
        logs.push({
            timestamp: Date.now(),
            ...data,
            engagement: null // To be filled by a future auditor
        });

        // Keep last 100
        if (logs.length > 100) logs = logs.slice(-100);

        fs.writeFileSync(logPath, JSON.stringify(logs, null, 2));
    }
}

module.exports = new AifiInstagramEngine();
