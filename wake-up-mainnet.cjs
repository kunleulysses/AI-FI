const oracle = require('./ai-fi/chain/ConsciousnessOracle.cjs');

async function wakeUp() {
    console.log("⏰ [WAKE-UP] Forcing Mainnet Heartbeat...");
    
    // Bypass the bridge and force a "Perfect State"
    // This wakes up the contract visuals immediately
    try {
        await oracle.debugBroadcast(0.99, 0.99); 
        console.log("✅ [SUCCESS] Forced Mainnet Heartbeat Sent.");
    } catch (e) {
        console.error("❌ [FAILED] Forced Heartbeat Failed:", e.message);
    }
}

wakeUp();
