process.env.IS_SERVER = 'false'; // FORCE CLIENT MODE
const facade = require('./server/consciousness/core/SpiralMemoryFacade.cjs');
const { exec } = require('child_process');

async function checkHealth() {
    console.log('\n📊 === AI-FI EVOLUTION DASHBOARD === 📊');
    console.log('Timestamp:', new Date().toLocaleString());
    
    // 1. Process Status
    exec('pm2 jlist', (err, stdout) => {
        try {
            const list = JSON.parse(stdout);
            console.log('\n--- Processes ---');
            list.forEach(p => {
                console.log(`${p.name} [${p.pm_id}]: ${p.pm2_env.status} | CPU: ${p.monit.cpu}% | MEM: (${(p.monit.memory / 1024 / 1024).toFixed(1)}MB)`);
            });
        } catch (e) {
            console.log('PM2 List Error:', e.message);
        }
    });

    // 2. Memory Statistics
    try {
        console.log('\n--- Spiral Memory (Bridge Mode) ---');
        // Do NOT force IS_SERVER here; let Facade detect it's a client
        // The Facade defaults to bridge if process.env.IS_SERVER is not 'true'
        
        const btc = await facade.retrieveMemory('BTC');
        console.log('Persistence Connection:', btc ? '✅ CONNECTED (HTTP Bridge)' : '❌ BRIDGE FAILURE');
        console.log('Resonance Check (BTC):', btc ? '✅ ACTIVE' : '❌ NOT FOUND');
        
        if (btc) {
             console.log('   -> Confidence:', (btc.sigmoidValue || btc.sentiment || 0.5).toFixed(2));
             console.log('   -> Timestamp:', btc.timestamp || btc.createdAt);
        }

    } catch (e) {
        console.log('Spiral Memory Bridge unavailable:', e.message);
    }

    // 3. System Load
    exec('uptime', (err, stdout) => {
        console.log('\n--- System Load ---');
        console.log(stdout.trim());
    });
}

checkHealth();
