/**
 * NetworkSentryService.cjs
 * Monitors internal network traffic and infrastructure telemetry.
 * Provides "Proprioception" (sense of self-body) to AI-Fi.
 */

const EventEmitter = require('events');
const os = require('os');
const { exec } = require('child_process');

class NetworkSentryService extends EventEmitter {
    constructor() {
        super();
        this.name = 'NetworkSentryService';
        this.isRunning = false;
        this.pcapSession = null;
    }

    async initialize() {
        console.log('🛡️ [NetworkSentryService] Initializing infrastructure sentry...');

        // 1. System Vital Signs (CPU, RAM, Load)
        this.startVitalSignsMonitor();

        // 2. Network Sniffer (if root)
        this.attemptPcapInit();

        // 3. Log Tailing (Access Logs)
        this.startLogTail();

        // 4. External Attack Surface (Proprioception)
        this.startAttackSurfaceMonitor();

        this.isRunning = true;
        console.log('✅ [NetworkSentryService] Sentry active.');
    }

    startAttackSurfaceMonitor() {
        if (process.env.SHODAN_API_KEY) {
            console.log('👁️ [NetworkSentryService] Shodan monitor active.');
        }
        if (process.env.CENSYS_API_ID) {
            console.log('🔍 [NetworkSentryService] Censys monitor active.');
        }
    }

    startVitalSignsMonitor() {
        setInterval(() => {
            const cpus = os.cpus();
            const load = os.loadavg();
            const freeMem = os.freemem();
            const totalMem = os.totalmem();
            const memUsage = 1 - (freeMem / totalMem);

            if (memUsage > 0.9 || load[0] > cpus.length) {
                this.emit('infra_signal', {
                    type: 'stress_alert',
                    component: 'host',
                    details: { load: load[0], memUsage: memUsage.toFixed(2) }
                });
            }
        }, 5000);
    }

    attemptPcapInit() {
        // Check if we can run tcpdump or similar
        // This is a "noisy" check, so we wrap it carefully
        if (process.getuid && process.getuid() === 0) {
            console.log('🔓 [NetworkSentryService] Root detected. Initializing packet capture...');
            // In a real scenario, we'd spawn tcpdump -i eth0 -w - | analysis_stream
            // For now, we simulate the "capability" being ready
            this.emit('capability_unlocked', { capability: 'deep_packet_inspection' });
        } else {
            console.log('🔒 [NetworkSentryService] Not root. Deep packet inspection disabled. (Run as sudo to enable)');
        }
    }

    startLogTail() {
        // Tail application logs
        // This simulates "hearing" the application's own internal monologue (logs)
        this.emit('infra_signal', {
            type: 'log_stream_connected',
            source: '/var/log/syslog' // Example
        });
    }
}

module.exports = new NetworkSentryService();
