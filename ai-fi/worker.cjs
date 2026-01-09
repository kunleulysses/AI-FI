/**
 * AI-Fi Autonomous Worker
 * Handles background intelligence loops:
 * - Self-Healing Scans (Daily)
 * - Evolution Strategy Updates (Weekly)
 * - Market Grid Updates (Every 30m)
 */

const cron = require('node-cron');
const autonomousDevBridge = require('./services/autonomousDevBridge.cjs');
const evolutionaryBridge = require('./services/evolutionaryBridge.cjs');
const MarketGrid = require('./engines/MarketIntelligenceGrid.cjs');

console.log('[Worker] AI-Fi Autonomous Worker starting...');

// 1. Daily Self-Healing Scan (Midnight)
cron.schedule('0 0 * * *', async () => {
    console.log('[Worker] Starting daily self-healing scan...');
    try {
        const target = process.env.AIFI_SITE_URL || 'https://aifi.systems';
        const result = await autonomousDevBridge.analyzeExternalSite(target);
        console.log('[Worker] Self-healing scan complete:', result.status);
    } catch (error) {
        console.error('[Worker] Self-healing scan failed:', error.message);
    }
});

// 2. Weekly Evolution Strategy Update (Sunday Midnight)
cron.schedule('0 0 * * 0', async () => {
    console.log('[Worker] Starting weekly evolution strategy update...');
    try {
        // Simulate feedback score (in real system, fetch from analytics)
        const feedbackScore = Math.random();
        await evolutionaryBridge.reportPerformance(feedbackScore);
        console.log('[Worker] Evolution strategy updated.');
    } catch (error) {
        console.error('[Worker] Evolution update failed:', error.message);
    }
});

// 3. Market Grid Updates (Every 30 minutes)
cron.schedule('*/30 * * * *', async () => {
    console.log('[Worker] Updating Market Intelligence Grid...');
    try {
        // In a real system, this would scrape/API fetch. 
        // Here we just refresh the gaps analysis.
        const gaps = MarketGrid.identifyGaps();
        console.log(`[Worker] Market Grid refreshed. Identified ${gaps.length} gaps.`);
    } catch (error) {
        console.error('[Worker] Market Grid update failed:', error.message);
    }
});

console.log('[Worker] Schedules active: Daily Healing (00:00), Weekly Evolution (Sun 00:00), Market Grid (30m).');
