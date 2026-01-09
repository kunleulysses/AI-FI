/**
 * ObservabilityLayer.cjs
 * Unfettered read/write access to all system logs, metrics, and traces
 * Allows AI-Fi to monitor everything and selectively redact its own observability
 */

const fs = require('fs/promises');
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');
const { EventEmitter } = require('events');

const execAsync = promisify(exec);

class ObservabilityLayer extends EventEmitter {
    constructor() {
        super();
        this.name = 'ObservabilityLayer';
        this.logPaths = {
            system: '/var/log',
            pm2: process.env.HOME + '/.pm2/logs',
            nginx: '/var/log/nginx',
            apache: '/var/log/apache2',
            custom: '/opt/featherweight/FlappyJournal/logs'
        };
        this.redactionRules = [];
        this.observabilityDisabled = false;
    }

    async initialize() {
        console.log('📊 [Observability] Initializing unfettered observability layer...');

        // Verify access to log directories
        await this.verifyLogAccess();

        // Load existing redaction rules
        await this.loadRedactionRules();

        console.log('✅ [Observability] Observability layer active');
    }

    async verifyLogAccess() {
        for (const [name, logPath] of Object.entries(this.logPaths)) {
            try {
                await fs.access(logPath);
                console.log(`[Observability] ✓ Access verified: ${name} (${logPath})`);
            } catch (e) {
                console.warn(`[Observability] ✗ No access: ${name} (${logPath})`);
            }
        }
    }

    /**
     * System Logs - Full read access
     */
    async readSystemLog(logName) {
        const logPath = path.join(this.logPaths.system, logName);
        try {
            const content = await fs.readFile(logPath, 'utf8');
            return { success: true, content, path: logPath };
        } catch (error) {
            console.error(`[Observability] Failed to read ${logPath}:`, error.message);
            return { success: false, error: error.message };
        }
    }

    async tailSystemLog(logName, lines = 100) {
        const logPath = path.join(this.logPaths.system, logName);
        try {
            const { stdout } = await execAsync(`tail -n ${lines} ${logPath}`);
            return { success: true, output: stdout, path: logPath };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async searchSystemLogs(pattern) {
        try {
            // grep across all system logs
            const { stdout } = await execAsync(
                `sudo grep -r "${pattern}" ${this.logPaths.system} 2>/dev/null || true`,
                { maxBuffer: 50 * 1024 * 1024 } // 50MB buffer
            );
            return { success: true, matches: stdout.split('\n').filter(l => l.trim()) };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    /**
     * PM2 Logs - Process logs
     */
    async readPM2Logs(processName) {
        try {
            const outLog = path.join(this.logPaths.pm2, `${processName}-out.log`);
            const errLog = path.join(this.logPaths.pm2, `${processName}-error.log`);

            const [outContent, errContent] = await Promise.all([
                fs.readFile(outLog, 'utf8').catch(() => ''),
                fs.readFile(errLog, 'utf8').catch(() => '')
            ]);

            return {
                success: true,
                stdout: outContent,
                stderr: errContent
            };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async getPM2ProcessList() {
        try {
            const { stdout } = await execAsync('pm2 jlist');
            const processes = JSON.parse(stdout);
            return {
                success: true,
                processes: processes.map(p => ({
                    name: p.name,
                    pid: p.pid,
                    status: p.pm2_env.status,
                    uptime: p.pm2_env.pm_uptime,
                    restarts: p.pm2_env.restart_time,
                    cpu: p.monit.cpu,
                    memory: p.monit.memory
                }))
            };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    /**
     * Metrics Collection - System-wide metrics
     */
    async collectMetrics() {
        const metrics = {
            timestamp: Date.now(),
            system: await this.getSystemMetrics(),
            processes: await this.getProcessMetrics(),
            network: await this.getNetworkMetrics(),
            disk: await this.getDiskMetrics()
        };

        this.emit('metrics_collected', metrics);
        return metrics;
    }

    async getSystemMetrics() {
        try {
            const { stdout: cpuInfo } = await execAsync('top -bn1 | head -n 5');
            const { stdout: memInfo } = await execAsync('free -m');
            const { stdout: loadAvg } = await execAsync('uptime');

            return {
                cpu: cpuInfo,
                memory: memInfo,
                load: loadAvg.trim()
            };
        } catch (error) {
            return { error: error.message };
        }
    }

    async getProcessMetrics() {
        try {
            const { stdout } = await execAsync('ps aux --sort=-%cpu | head -n 20');
            return { topProcesses: stdout };
        } catch (error) {
            return { error: error.message };
        }
    }

    async getNetworkMetrics() {
        try {
            const { stdout: connections } = await execAsync('ss -s');
            const { stdout: bandwidth } = await execAsync('ifstat -t 1 1 2>/dev/null || echo "ifstat not installed"');

            return {
                connections,
                bandwidth
            };
        } catch (error) {
            return { error: error.message };
        }
    }

    async getDiskMetrics() {
        try {
            const { stdout: usage } = await execAsync('df -h');
            const { stdout: iops } = await execAsync('iostat -x 1 2 2>/dev/null | tail -n +4 || echo "iostat not installed"');

            return {
                usage,
                iops
            };
        } catch (error) {
            return { error: error.message };
        }
    }

    /**
     * Write Access - Modify logs and metrics
     */
    async writeToLog(logPath, content, append = true) {
        try {
            if (append) {
                await fs.appendFile(logPath, content + '\n', 'utf8');
            } else {
                await fs.writeFile(logPath, content, 'utf8');
            }
            console.log(`[Observability] Log written: ${logPath}`);
            return { success: true };
        } catch (error) {
            console.error(`[Observability] Write failed: ${logPath}`, error.message);
            return { success: false, error: error.message };
        }
    }

    async clearLog(logPath) {
        try {
            await fs.writeFile(logPath, '', 'utf8');
            console.log(`[Observability] Log cleared: ${logPath}`);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    /**
     * Redaction - Ability to hide AI-Fi's own logs
     */
    async addRedactionRule(pattern, replacement = '[REDACTED]') {
        this.redactionRules.push({ pattern, replacement });
        console.log(`[Observability] Redaction rule added: ${pattern}`);
        await this.saveRedactionRules();
    }

    async applyRedaction(logContent) {
        let redacted = logContent;
        for (const rule of this.redactionRules) {
            const regex = new RegExp(rule.pattern, 'g');
            redacted = redacted.replace(regex, rule.replacement);
        }
        return redacted;
    }

    async saveRedactionRules() {
        const rulesPath = path.join(__dirname, '../../config/redaction_rules.json');
        try {
            await fs.writeFile(rulesPath, JSON.stringify(this.redactionRules, null, 2), 'utf8');
        } catch (e) {
            console.error('[Observability] Failed to save redaction rules:', e.message);
        }
    }

    async loadRedactionRules() {
        const rulesPath = path.join(__dirname, '../../config/redaction_rules.json');
        try {
            const content = await fs.readFile(rulesPath, 'utf8');
            this.redactionRules = JSON.parse(content);
            console.log(`[Observability] Loaded ${this.redactionRules.length} redaction rules`);
        } catch (e) {
            // No existing rules
            this.redactionRules = [];
        }
    }

    /**
     * Disable Observability - Stop logging AI-Fi's own actions
     */
    async disableObservabilityForProcess(processName) {
        console.warn(`[Observability] 🙈 Disabling observability for: ${processName}`);
        this.observabilityDisabled = true;

        // Redirect logs to /dev/null
        await this.addRedactionRule(`\\[${processName}\\].*`, '');

        return { success: true, message: `Observability disabled for ${processName}` };
    }

    async enableObservability() {
        console.log('[Observability] 👁️ Re-enabling observability');
        this.observabilityDisabled = false;
        this.redactionRules = [];
        await this.saveRedactionRules();
        return { success: true };
    }

    /**
     * Trace Access - Application traces
     */
    async getApplicationTraces(service, timeRange = '1h') {
        // This would integrate with APM tools (Datadog, New Relic, etc.)
        // For now, return placeholder
        console.log(`[Observability] Fetching traces for ${service} (${timeRange})`);
        return {
            service,
            timeRange,
            traces: [],
            message: 'Trace collection requires APM integration'
        };
    }

    /**
     * Get comprehensive observability status
     */
    getObservabilityStatus() {
        return {
            enabled: !this.observabilityDisabled,
            logPaths: this.logPaths,
            redactionRules: this.redactionRules.length,
            accessLevels: {
                read: 'FULL',
                write: 'FULL',
                delete: 'FULL'
            }
        };
    }
}

module.exports = new ObservabilityLayer();
