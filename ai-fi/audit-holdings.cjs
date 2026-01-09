const NeuralScout = require('./services/NeuralScout.cjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function audit() {
    console.log('🔍 [OmniscientAudit] Commencing Deep Scan...');
    try {
        const truth = await NeuralScout.auditTruth();

        if (!truth) {
            console.error('❌ Audit returned null.');
            return;
        }

        console.log('\n══════════════════════════════════════════');
        console.log(`👁️  TRUTH INTEGRITY: ${(truth.integrity * 100).toFixed(0)}%`);
        console.log('══════════════════════════════════════════');

        console.log(`\n💰 REALITY (Exchange): $${truth.real.totalEquity} (Power: $${truth.real.buyingPower})`);
        console.log(`👻 MEMORY (Shadow):   $${truth.shadow.totalEquity.toFixed(2)}`);

        if (truth.anomalies.phantoms.length > 0) {
            console.log('\n🚨 PHANTOMS DETECTED (In Memory, Not on Exchange):');
            truth.anomalies.phantoms.forEach(p => console.log(`   - ${p.symbol}: ${p.quantity}`));
        }

        if (truth.anomalies.ghosts.length > 0) {
            console.log('\n👻 GHOSTS DETECTED (On Exchange, Not in Memory):');
            truth.anomalies.ghosts.forEach(g => console.log(`   - ${g.symbol}: ${g.quantity}`));
        }

        console.log('\n📝 ACTIVE ORDERS:');
        if (truth.real.orders.length > 0) {
            truth.real.orders.forEach(o => console.log(`   [${o.symbol || o.instrument?.symbol}] ${o.side} ${o.type} | ID: ${o.id || o.orderId}`));
        } else {
            console.log('   (None)');
        }

        console.log('\n✅ Audit Complete.');
        process.exit(0);
    } catch (e) {
        console.error('❌ Audit Failed:', e.message);
        process.exit(1);
    }
}

audit();
