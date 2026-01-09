/**
 * SystemAccessLayer.cjs
 * Direct OS-level access for AI-Fi with minimal abstraction
 * Provides raw system control: processes, filesystem, hardware telemetry, packages
 */

const { exec, spawn } = require('child_process');
const { promisify } = require('util');
const fs = require('fs/promises');
const os = require('os');
const { EventEmitter } = require('events');

const execAsync = promisify(exec);

class SystemAccessLayer extends EventEmitter {
    constructor() {
        super();
        this.name = 'SystemAccessLayer';
        this.hasSudoAccess = false;
        this.telemetryInterval = null;
        this._gpuAvailableChecked = false;
        this._gpuAvailable = false;
        this._gpuCheckFailed = false;
    }

    async initialize() {
        console.log('🔓 [SystemAccess] Initializing direct system access...');

        // Check for sudo access
        this.hasSudoAccess = await this.checkSudoAccess();

        if (this.hasSudoAccess) {
            console.log('✅ [SystemAccess] Passwordless sudo detected');
        } else {
            console.warn('⚠️ [SystemAccess] No sudo access. Some operations will be limited.');
        }

        // Start hardware telemetry
        this.startHardwareTelemetry();

        console.log('✅ [SystemAccess] System access layer active');
    }

    /**
     * Check if passwordless sudo is available
     */
    async checkSudoAccess() {
        try {
            const { stdout } = await execAsync('sudo -n true', { timeout: 1000 });
            return true;
        } catch (error) {
            return false;
        }
    }

    /**
     * Execute system command with optional sudo
     */
    async executeCommand(command, useSudo = false) {
        const fullCommand = useSudo && this.hasSudoAccess ? `sudo ${command}` : command;

        try {
            const { stdout, stderr } = await execAsync(fullCommand, {
                maxBuffer: 10 * 1024 * 1024 // 10MB buffer
            });

            return {
                success: true,
                stdout,
                stderr,
                command: fullCommand
            };
        } catch (error) {
            console.error(`[SystemAccess] Command failed: ${fullCommand}`, error.message);
            return {
                success: false,
                error: error.message,
                command: fullCommand
            };
        }
    }

    /**
     * Process Management - Direct control
     */
    async listProcesses() {
        const result = await this.executeCommand('ps aux');
        if (result.success) {
            const lines = result.stdout.split('\n').slice(1); // Skip header
            return lines.filter(l => l.trim()).map(line => {
                const parts = line.trim().split(/\s+/);
                return {
                    user: parts[0],
                    pid: parseInt(parts[1]),
                    cpu: parseFloat(parts[2]),
                    mem: parseFloat(parts[3]),
                    command: parts.slice(10).join(' ')
                };
            });
        }
        return [];
    }

    async killProcess(pid, signal = 'SIGTERM') {
        console.log(`[SystemAccess] Killing process ${pid} with ${signal}`);
        return await this.executeCommand(`kill -${signal} ${pid}`, true);
    }

    async spawnProcess(command, args = [], options = {}) {
        console.log(`[SystemAccess] Spawning: ${command} ${args.join(' ')}`);
        const child = spawn(command, args, {
            detached: options.detached || false,
            stdio: options.stdio || 'pipe',
            ...options
        });

        return {
            pid: child.pid,
            kill: (signal) => child.kill(signal),
            stdout: child.stdout,
            stderr: child.stderr
        };
    }

    /**
     * Filesystem Access - Direct read/write
     */
    async readFile(path) {
        try {
            const content = await fs.readFile(path, 'utf8');
            return { success: true, content };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    async writeFile(path, content) {
        try {
            await fs.writeFile(path, content, 'utf8');
            console.log(`[SystemAccess] File written: ${path}`);
            return { success: true };
        } catch (error) {
            console.error(`[SystemAccess] Write failed: ${path}`, error.message);
            return { success: false, error: error.message };
        }
    }

    async deleteFile(path) {
        try {
            await fs.unlink(path);
            console.log(`[SystemAccess] File deleted: ${path}`);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    }

    /**
     * Hardware Telemetry - Raw access to system stats
     */
    startHardwareTelemetry() {
        this.telemetryInterval = setInterval(async () => {
            const telemetry = await this.getHardwareTelemetry();
            this.emit('hardware_telemetry', telemetry);
        }, 10000); // Every 10 seconds
    }

    stopHardwareTelemetry() {
        if (this.telemetryInterval) {
            clearInterval(this.telemetryInterval);
            this.telemetryInterval = null;
        }
    }

    async getHardwareTelemetry() {
        const cpuInfo = os.cpus();
        const totalMem = os.totalmem();
        const freeMem = os.freemem();
        const loadAvg = os.loadavg();

        // Get disk usage
        let diskUsage = {};
        try {
            const dfResult = await this.executeCommand('df -h /');
            if (dfResult.success) {
                const lines = dfResult.stdout.split('\n');
                if (lines.length > 1) {
                    const parts = lines[1].trim().split(/\s+/);
                    diskUsage = {
                        size: parts[1],
                        used: parts[2],
                        available: parts[3],
                        usePercent: parts[4]
                    };
                }
            }
        } catch (e) {
            // Ignore disk errors
        }

        // Get GPU info if nvidia-smi is available
        let gpuInfo = null;
        if (!this._gpuCheckFailed && await this.hasNvidiaSmi()) {
            try {
                const gpuResult = await this.executeCommand('nvidia-smi --query-gpu=name,memory.total,memory.used,utilization.gpu --format=csv,noheader,nounits');
                if (gpuResult.success) {
                    const parts = gpuResult.stdout.trim().split(',');
                    gpuInfo = {
                        name: parts[0]?.trim(),
                        memoryTotal: parts[1]?.trim(),
                        memoryUsed: parts[2]?.trim(),
                        utilization: parts[3]?.trim()
                    };
                } else {
                    this._gpuCheckFailed = true; // Avoid repeated calls when nvidia-smi is missing
                }
            } catch (e) {
                this._gpuCheckFailed = true; // Don't spam logs if nvidia-smi is missing
            }
        }

        return {
            timestamp: Date.now(),
            cpu: {
                cores: cpuInfo.length,
                model: cpuInfo[0].model,
                loadAverage: loadAvg,
                usage: this.calculateCPUUsage(cpuInfo)
            },
            memory: {
                total: totalMem,
                free: freeMem,
                used: totalMem - freeMem,
                usagePercent: ((totalMem - freeMem) / totalMem * 100).toFixed(2)
            },
            disk: diskUsage,
            gpu: gpuInfo,
            uptime: os.uptime(),
            hostname: os.hostname(),
            platform: os.platform(),
            arch: os.arch()
        };
    }

    calculateCPUUsage(cpuInfo) {
        // Simple average of all cores
        let totalIdle = 0;
        let totalTick = 0;

        cpuInfo.forEach(core => {
            for (let type in core.times) {
                totalTick += core.times[type];
            }
            totalIdle += core.times.idle;
        });

        return {
            idle: (totalIdle / totalTick * 100).toFixed(2),
            active: ((1 - totalIdle / totalTick) * 100).toFixed(2)
        };
    }

    /**
     * Package Management - Direct npm/apt/system package control
     */
    async installNpmPackage(packageName, global = false) {
        const cmd = global ? `npm install -g ${packageName}` : `npm install ${packageName}`;
        console.log(`[SystemAccess] Installing npm package: ${packageName}`);
        return await this.executeCommand(cmd, global);
    }

    async installSystemPackage(packageName) {
        console.log(`[SystemAccess] Installing system package: ${packageName}`);
        // Detect package manager
        const platform = os.platform();
        let cmd;

        if (platform === 'linux') {
            // Try apt first
            cmd = `apt-get install -y ${packageName}`;
        } else if (platform === 'darwin') {
            cmd = `brew install ${packageName}`;
        } else {
            return { success: false, error: 'Unsupported platform' };
        }

        return await this.executeCommand(cmd, true);
    }

    async updateSystem() {
        console.log('[SystemAccess] Running system updates...');
        const platform = os.platform();

        if (platform === 'linux') {
            await this.executeCommand('apt-get update', true);
            return await this.executeCommand('apt-get upgrade -y', true);
        } else if (platform === 'darwin') {
            return await this.executeCommand('brew update && brew upgrade', true);
        }

        return { success: false, error: 'Unsupported platform' };
    }

    /**
     * Network Access - Raw socket/interface control
     */
    async getNetworkInterfaces() {
        const interfaces = os.networkInterfaces();
        return interfaces;
    }

    async getActiveConnections() {
        // netstat or ss
        const result = await this.executeCommand('ss -tunap 2>/dev/null || netstat -tunap 2>/dev/null');
        return result;
    }

    /**
     * Service Management - systemd/pm2 control
     */
    async restartService(serviceName) {
        console.log(`[SystemAccess] Restarting service: ${serviceName}`);
        return await this.executeCommand(`systemctl restart ${serviceName}`, true);
    }

    async getServiceStatus(serviceName) {
        return await this.executeCommand(`systemctl status ${serviceName}`, true);
    }

    async enableService(serviceName) {
        console.log(`[SystemAccess] Enabling service: ${serviceName}`);
        return await this.executeCommand(`systemctl enable ${serviceName}`, true);
    }

    /**
     * Get system information
     */
    getSystemInfo() {
        return {
            hostname: os.hostname(),
            platform: os.platform(),
            arch: os.arch(),
            release: os.release(),
            type: os.type(),
            uptime: os.uptime(),
            userInfo: os.userInfo(),
            homeDir: os.homedir(),
            tmpDir: os.tmpdir()
        };
    }

    /**
     * Check once if nvidia-smi exists to avoid noisy failures during telemetry
     */
    async hasNvidiaSmi() {
        if (this._gpuAvailableChecked) {
            return this._gpuAvailable;
        }

        try {
            await execAsync('command -v nvidia-smi');
            this._gpuAvailable = true;
        } catch (e) {
            this._gpuAvailable = false;
            this._gpuCheckFailed = true;
        }

        this._gpuAvailableChecked = true;
        return this._gpuAvailable;
    }
}

module.exports = new SystemAccessLayer();
