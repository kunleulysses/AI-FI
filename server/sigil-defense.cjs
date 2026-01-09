const { exec } = require('child_process');
const fs = require('fs');

// --- Configuration ---
const CONFIG = {
    // Thresholds
    PACKET_RATE_THRESHOLD: 2000, // Packets per second to trigger analysis
    ATTACK_CONFIRM_THRESHOLD: 100, // Number of packets in sample to confirm attack
    SAMPLE_DURATION: 2, // Seconds to sample tcpdump

    // Whitelist (Do not ban these)
    WHITELIST_SUBNETS: [
        '127.0.0.1',
        '10.128.0.', // Internal GCP Network
        '35.235.240.', // IAP/GCP Utility
        '169.254.', // Metadata
    ],

    // Safe Mode (Set to false to actually ban)
    DRY_RUN: false,
};

// --- State ---
let isAnalyzing = false;

function log(msg) {
    console.log(`[SIGIL] ${new Date().toISOString()} - ${msg}`);
}

// --- tools ---
const run = (cmd) => new Promise((resolve, reject) => {
    exec(cmd, (err, stdout, stderr) => {
        if (err) return reject(err);
        resolve(stdout.trim());
    });
});

async function getPacketCount() {
    // Simple heuristic: read /proc/net/dev for ens4 (primary interface)
    try {
        const output = fs.readFileSync('/proc/net/dev', 'utf8');
        const match = output.match(/ens4:\s*\d+\s+(\d+)/); // Capture rx_packets
        return match ? parseInt(match[1]) : 0;
    } catch (e) {
        return 0;
    }
}

async function analyzeTraffic() {
    log("High traffic detected. Analyzing...");

    // Capture 500 packets to file
    const dumpFile = `/tmp/sigil_capture_${Date.now()}.pcap`;
    // Timeout ensures it doesn't hang if traffic suddenly stops
    const cmd = `timeout ${CONFIG.SAMPLE_DURATION} tcpdump -c 500 -nn -i ens4 -q ip -w ${dumpFile}`;

    try {
        await run(cmd).catch(() => { }); // catch timeout error

        // Read IPs using tcpdump to parse
        const parseCmd = `tcpdump -nn -r ${dumpFile} -t | awk '{print $2}' | cut -d. -f1-4 | sort | uniq -c | sort -nr | head -n 5`;
        const result = await run(parseCmd);

        // output format: " 150 1.2.3.4"
        const lines = result.split('\n');
        if (lines.length > 0) {
            const topEntry = lines[0].trim().split(' ');
            const count = parseInt(topEntry[0]);
            const ip = topEntry[1];

            log(`Top Source: ${ip} (${count} packets in sample)`);

            if (count > CONFIG.ATTACK_CONFIRM_THRESHOLD) {
                await neutralizeThreat(ip);
            }
        }

        // Cleanup
        // Cleanup
        if (fs.existsSync(dumpFile)) {
            fs.unlinkSync(dumpFile);
        }

    } catch (err) {
        log(`Analysis failed: ${err.message}`);
    }
}

async function neutralizeThreat(ip) {
    // Check Whitelist
    for (const subnet of CONFIG.WHITELIST_SUBNETS) {
        if (ip.startsWith(subnet)) {
            log(`Ignored whitelisted IP: ${ip}`);
            return;
        }
    }

    const ruleName = `sigil-block-${ip.replace(/\./g, '-')}`;
    log(`⚔️ NEUTRALIZING THREAT: ${ip} -> Creating Firewall Rule: ${ruleName}`);

    if (CONFIG.DRY_RUN) {
        log("Dry Run: Firewall rule would be created here.");
        return;
    }

    // Create GCP Firewall Rule
    // Note: This requires the VM to have 'compute.securityAdmin' scope or similar permissions.
    // If not, this command will fail.
    const gcloudCmd = `gcloud compute firewall-rules create ${ruleName} --action=DENY --rules=ALL --source-ranges=${ip} --direction=INGRESS --priority=50 --quiet`;

    try {
        await run(gcloudCmd);
        log(`BANNED ${ip} successfully.`);
    } catch (err) {
        log(`Failed to ban ${ip}: ${err.message}`);
    }
}

// --- Main Loop ---
let lastPackets = 0;
let lastTime = Date.now();

async function tick() {
    if (isAnalyzing) return;

    const currentPackets = await getPacketCount();
    const now = Date.now();
    const deltaT = (now - lastTime) / 1000;

    if (deltaT > 0 && lastPackets > 0) {
        const pps = (currentPackets - lastPackets) / deltaT;

        // Only log if interesting
        if (pps > 500) {
            log(`Traffic Rate: ${Math.round(pps)} pps`);
        }

        if (pps > CONFIG.PACKET_RATE_THRESHOLD) {
            isAnalyzing = true;
            await analyzeTraffic();
            isAnalyzing = false;
        }
    }

    lastPackets = currentPackets;
    lastTime = now;
}

// Start
log("Sigil DNA Defense Module Active. Monitoring...");
getPacketCount().then(p => lastPackets = p);
setInterval(tick, 1000);
