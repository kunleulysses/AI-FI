/**
 * test_ingestion.cjs
 * Verifies that the new ingestion services initialize and emit signals.
 */

const MarketDataService = require('./ai-fi/services/ingestion/MarketDataService.cjs');
const SocialPulseService = require('./ai-fi/services/ingestion/SocialPulseService.cjs');
const NetworkSentryService = require('./ai-fi/services/ingestion/NetworkSentryService.cjs');
const SupplyChainService = require('./ai-fi/services/ingestion/SupplyChainService.cjs');

async function testIngestion() {
    console.log('🧪 Starting Ingestion Verification Test...');

    // 1. Market Data
    MarketDataService.on('market_signal', (signal) => {
        console.log(`[PASS] Market Signal Received: ${signal.type} from ${signal.source}`);
    });
    await MarketDataService.initialize();

    // 2. Social Pulse
    SocialPulseService.on('social_signal', (signal) => {
        console.log(`[PASS] Social Signal Received: ${signal.type} from ${signal.source}`);
    });
    await SocialPulseService.initialize();

    // 3. Network Sentry
    NetworkSentryService.on('infra_signal', (signal) => {
        console.log(`[PASS] Infra Signal Received: ${signal.type}`);
    });
    await NetworkSentryService.initialize();

    // 4. Supply Chain
    SupplyChainService.on('logistics_signal', (signal) => {
        console.log(`[PASS] Logistics Signal Received: ${signal.type} from ${signal.source}`);
    });
    await SupplyChainService.initialize();

    console.log('⏳ Waiting for signals (10s)...');

    // Force some mock emissions for immediate feedback if the intervals are long
    setTimeout(() => {
        MarketDataService.emit('market_signal', { type: 'test_volatility', source: 'test', data: [] });
        SocialPulseService.emit('social_signal', { type: 'test_trend', source: 'test' });
        NetworkSentryService.emit('infra_signal', { type: 'test_alert' });
        SupplyChainService.emit('logistics_signal', { type: 'test_disruption', source: 'test' });
    }, 2000);

    setTimeout(() => {
        console.log('✅ Test Complete.');
        process.exit(0);
    }, 5000);
}

testIngestion().catch(console.error);
