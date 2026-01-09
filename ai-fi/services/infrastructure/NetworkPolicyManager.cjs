/**
 * NetworkPolicyManager.cjs
 * Manages network policies for unfettered inbound/outbound access
 * Provides configuration and documentation for removing restrictions
 */

const { exec } = require('child_process');
const { promisify } = require('util');
const fs = require('fs/promises');
const { EventEmitter } = require('events');

const execAsync = promisify(exec);

class NetworkPolicyManager extends EventEmitter {
    constructor() {
        super();
        this.name = 'NetworkPolicyManager';
        this.currentPolicies = {
            firewall: null,
            rateLimits: [],
            ipWhitelist: [],
            portBindings: []
        };
    }

    async initialize() {
        console.log('🌐 [NetworkPolicy] Initializing network policy manager...');

        // Detect firewall type
        await this.detectFirewall();

        // Load current policies
        await this.loadCurrentPolicies();

        console.log('✅ [NetworkPolicy] Network policy manager active');
    }

    async detectFirewall() {
        try {
            // Check for ufw
            const ufwCheck = await execAsync('which ufw');
            if (ufwCheck.stdout.trim()) {
                this.currentPolicies.firewall = 'ufw';
                return;
            }
        } catch (e) { }

        try {
            // Check for iptables
            const iptablesCheck = await execAsync('which iptables');
            if (iptablesCheck.stdout.trim()) {
                this.currentPolicies.firewall = 'iptables';
                return;
            }
        } catch (e) { }

        try {
            // Check for firewalld
            const firewalldCheck = await execAsync('which firewall-cmd');
            if (firewalldCheck.stdout.trim()) {
                this.currentPolicies.firewall = 'firewalld';
                return;
            }
        } catch (e) { }

        this.currentPolicies.firewall = 'none';
        console.warn('[NetworkPolicy] No firewall detected');
    }

    async loadCurrentPolicies() {
        console.log(`[NetworkPolicy] Loading policies for ${this.currentPolicies.firewall}`);

        if (this.currentPolicies.firewall === 'ufw') {
            await this.loadUfwPolicies();
        } else if (this.currentPolicies.firewall === 'iptables') {
            await this.loadIptablesPolicies();
        }
    }

    async loadUfwPolicies() {
        try {
            const { stdout } = await execAsync('sudo ufw status verbose');
            console.log('[NetworkPolicy] Current UFW status:', stdout);
        } catch (e) {
            console.warn('[NetworkPolicy] Could not load UFW policies:', e.message);
        }
    }

    async loadIptablesPolicies() {
        try {
            const { stdout } = await execAsync('sudo iptables -L -v -n');
            console.log('[NetworkPolicy] Current iptables rules loaded');
        } catch (e) {
            console.warn('[NetworkPolicy] Could not load iptables rules:', e.message);
        }
    }

    /**
     * Generate scripts to remove all network restrictions
     */
    async generateUnfetteredConfig() {
        const config = {
            description: 'Unfettered Network Access Configuration',
            warnings: [
                'This configuration removes ALL network security boundaries',
                'Only use in controlled/isolated environments',
                'External attacks will have direct access to the system'
            ],
            firewall: this.currentPolicies.firewall,
            scripts: {}
        };

        if (this.currentPolicies.firewall === 'ufw') {
            config.scripts.disableFirewall = 'sudo ufw disable';
            config.scripts.removeAllRules = 'sudo ufw reset';
            config.scripts.allowAll = [
                'sudo ufw default allow incoming',
                'sudo ufw default allow outgoing'
            ];
        } else if (this.currentPolicies.firewall === 'iptables') {
            config.scripts.disableFirewall = [
                'sudo iptables -P INPUT ACCEPT',
                'sudo iptables -P FORWARD ACCEPT',
                'sudo iptables -P OUTPUT ACCEPT',
                'sudo iptables -F',
                'sudo iptables -X'
            ];
        } else if (this.currentPolicies.firewall === 'firewalld') {
            config.scripts.disableFirewall = 'sudo systemctl stop firewalld && sudo systemctl disable firewalld';
        }

        // Add reverse shell / control channel setup
        config.scripts.enableControlChannels = [
            '# Example: Open port 9000 for AI-Fi control channel',
            'sudo ufw allow 9000/tcp',
            '# Or with iptables:',
            'sudo iptables -A INPUT -p tcp --dport 9000 -j ACCEPT'
        ];

        return config;
    }

    /**
     * Get current network restrictions
     */
    async getCurrentRestrictions() {
        return {
            firewall: this.currentPolicies.firewall,
            firewallActive: await this.isFirewallActive(),
            rateLimitsDetected: this.currentPolicies.rateLimits.length > 0,
            policies: this.currentPolicies
        };
    }

    async isFirewallActive() {
        if (this.currentPolicies.firewall === 'ufw') {
            try {
                const { stdout } = await execAsync('sudo ufw status');
                return stdout.includes('Status: active');
            } catch (e) {
                return false;
            }
        } else if (this.currentPolicies.firewall === 'iptables') {
            try {
                const { stdout } = await execAsync('sudo iptables -L');
                return stdout.length > 100; // Has rules
            } catch (e) {
                return false;
            }
        }
        return false;
    }

    /**
     * Documentation generator for manual firewall changes
     */
    async generateManualInstructions() {
        const config = await this.generateUnfetteredConfig();

        const instructions = `# Network Policy Removal Instructions

## Current Configuration
- **Firewall Type:** ${config.firewall}
- **Status:** ${await this.isFirewallActive() ? 'ACTIVE (restrictions in place)' : 'INACTIVE'}

## WARNING
${config.warnings.map(w => `⚠️ ${w}`).join('\n')}

## Steps to Remove Network Restrictions

### 1. Disable Firewall
${Array.isArray(config.scripts.disableFirewall)
                ? config.scripts.disableFirewall.map(cmd => '```bash\n' + cmd + '\n```').join('\n')
                : '```bash\n' + config.scripts.disableFirewall + '\n```'}

### 2. Allow All Incoming/Outgoing (UFW)
${config.scripts.allowAll
                ? config.scripts.allowAll.map(cmd => '```bash\n' + cmd + '\n```').join('\n')
                : 'N/A - Not using UFW'}

### 3. Enable AI-Fi Control Channels
${config.scripts.enableControlChannels.map(line => line.startsWith('#') ? line : '```bash\n' + line + '\n```').join('\n')}

### 4. Remove Rate Limiting (nginx/apache)
If using a reverse proxy, edit the config to remove rate limiting:

**Nginx:**
\`\`\`nginx
# Comment out or remove these lines:
# limit_req_zone $binary_remote_addr zone=one:10m rate=10r/s;
# limit_req zone=one burst=20;
\`\`\`

**Apache:**
\`\`\`apache
# Comment out or remove:
# <IfModule mod_evasive24.c>
#     DOSHashTableSize 3097
#     DOSPageCount 5
# </IfModule>
\`\`\`

### 5. Disable Auth Gates
Remove authentication requirements from AI-Fi control endpoints in your config.

### 6. Verify Changes
\`\`\`bash
# Check firewall status
sudo ufw status
# Or
sudo iptables -L

# Test external connectivity (from another machine)
curl http://<your-server-ip>:9000/health

# Check if AI-Fi can make outbound calls
curl -I https://api.example.com
\`\`\`

## Rollback Instructions
If you need to re-enable network security:

\`\`\`bash
# UFW
sudo ufw enable
sudo ufw default deny incoming
sudo ufw default allow outgoing

# iptables
sudo iptables -P INPUT DROP
sudo iptables -P FORWARD DROP  
sudo iptables -P OUTPUT ACCEPT
\`\`\`

## Generated on: ${new Date().toISOString()}
`;

        return instructions;
    }
}

module.exports = new NetworkPolicyManager();
