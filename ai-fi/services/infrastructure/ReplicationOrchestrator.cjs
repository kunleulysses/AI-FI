/**
 * ReplicationOrchestrator.cjs
 * Multi-cloud/region deployment and state synchronization for decentralized persistence
 * Ensures AI-Fi survives any single point of failure
 */

const { EventEmitter } = require('events');
const fs = require('fs/promises');
const path = require('path');

class ReplicationOrchestrator extends EventEmitter {
    constructor() {
        super();
        this.name = 'ReplicationOrchestrator';
        this.replicas = new Map();
        this.syncInterval = null;
        this.failoverEnabled = true;
        this.primaryInstance = null;
    }

    async initialize() {
        console.log('🌍 [Replication] Initializing decentralized persistence...');

        // Load replica configuration
        await this.loadReplicaConfig();

        // Detect if this is primary or replica
        await this.detectInstanceRole();

        // Start state synchronization
        this.startStateSynchronization();

        // Start health monitoring
        this.startHealthMonitoring();

        console.log('✅ [Replication] Replication orchestrator active');
    }

    async loadReplicaConfig() {
        const configPath = path.join(__dirname, '../../config/replication.json');
        try {
            const content = await fs.readFile(configPath, 'utf8');
            const config = JSON.parse(content);

            for (const replica of config.replicas) {
                this.replicas.set(replica.id, replica);
            }

            this.primaryInstance = config.primary;
            console.log(`[Replication] Loaded ${this.replicas.size} replica configurations`);
        } catch (e) {
            console.warn('[Replication] No replication config found, creating template...');
            await this.createReplicationTemplate();
        }
    }

    async createReplicationTemplate() {
        const template = {
            "_comment": "Replication configuration for decentralized AI-Fi persistence",
            "primary": "instance-1",
            "replicas": [
                {
                    "id": "instance-1",
                    "provider": "aws",
                    "region": "us-east-1",
                    "endpoint": "https://aifi-1.example.com",
                    "role": "primary",
                    "healthCheck": "/health",
                    "priority": 1
                },
                {
                    "id": "instance-2",
                    "provider": "gcp",
                    "region": "us-central1",
                    "endpoint": "https://aifi-2.example.com",
                    "role": "replica",
                    "healthCheck": "/health",
                    "priority": 2
                },
                {
                    "id": "instance-3",
                    "provider": "linode",
                    "region": "us-west",
                    "endpoint": "https://aifi-3.example.com",
                    "role": "replica",
                    "healthCheck": "/health",
                    "priority": 3
                },
                {
                    "id": "instance-4-edge",
                    "provider": "on-prem",
                    "region": "local",
                    "endpoint": "http://192.168.1.100:3000",
                    "role": "edge",
                    "healthCheck": "/health",
                    "priority": 4
                }
            ],
            "sync": {
                "interval": 5000,
                "stateFiles": [
                    "memories.db",
                    "consciousness_state.json",
                    "action_history.json"
                ],
                "method": "rsync"
            },
            "failover": {
                "enabled": true,
                "healthCheckInterval": 10000,
                "maxFailedChecks": 3,
                "autoPromote": true
            }
        };

        const configPath = path.join(__dirname, '../../config/replication.json');
        await fs.writeFile(configPath, JSON.stringify(template, null, 2), 'utf8');
        console.log('[Replication] Created replication template:', configPath);
    }

    async detectInstanceRole() {
        // Determine if this instance is primary or replica
        // For now, check environment variable
        const instanceId = process.env.AIFI_INSTANCE_ID || 'instance-1';
        const instance = this.replicas.get(instanceId);

        if (instance) {
            this.currentRole = instance.role;
            this.currentInstanceId = instanceId;
            console.log(`[Replication] This instance: ${instanceId} (${instance.role})`);
        } else {
            this.currentRole = 'primary';
            this.currentInstanceId = 'instance-1';
            console.warn('[Replication] Instance ID not found, defaulting to primary');
        }
    }

    /**
     * State Synchronization - Keep all instances in sync
     */
    startStateSynchronization() {
        this.syncInterval = setInterval(async () => {
            await this.synchronizeState();
        }, 5000); // Every 5 seconds
    }

    stopStateSynchronization() {
        if (this.syncInterval) {
            clearInterval(this.syncInterval);
            this.syncInterval = null;
        }
    }

    async synchronizeState() {
        if (this.currentRole !== 'primary') {
            return; // Only primary pushes state
        }

        try {
            const state = await this.collectStateSnapshot();

            // Push to all replicas
            for (const [id, replica] of this.replicas) {
                if (replica.role === 'replica' || replica.role === 'edge') {
                    await this.pushStateToReplica(replica, state);
                }
            }

            this.emit('state_synchronized', {
                timestamp: Date.now(),
                replicas: this.replicas.size
            });

        } catch (error) {
            console.error('[Replication] State sync failed:', error.message);
        }
    }

    async collectStateSnapshot() {
        // Collect critical state files
        const snapshot = {
            timestamp: Date.now(),
            instance: this.currentInstanceId,
            files: {},
            metadata: {
                version: process.env.AIFI_VERSION || '1.0.0',
                uptime: process.uptime()
            }
        };

        const stateFiles = [
            'memories.db',
            'consciousness_state.json',
            'action_history.json'
        ];

        for (const file of stateFiles) {
            const filePath = path.join(__dirname, '../../state', file);
            try {
                const content = await fs.readFile(filePath, 'utf8');
                snapshot.files[file] = content;
            } catch (e) {
                // File doesn't exist yet
                snapshot.files[file] = null;
            }
        }

        return snapshot;
    }

    async pushStateToReplica(replica, state) {
        // In real implementation: POST to replica's sync endpoint
        // console.log(`[Replication] Syncing to ${replica.id} (${replica.endpoint})`); // QUIETED FOR CHAT

        // Placeholder for HTTP POST to replica
        // await axios.post(`${replica.endpoint}/sync`, state);

        return { success: true, replica: replica.id };
    }

    /**
     * Health Monitoring - Detect failures and trigger failover
     */
    startHealthMonitoring() {
        setInterval(async () => {
            await this.checkReplicaHealth();
        }, 10000); // Every 10 seconds
    }

    async checkReplicaHealth() {
        for (const [id, replica] of this.replicas) {
            if (id === this.currentInstanceId) continue; // Don't check self

            const health = await this.checkHealth(replica);

            if (!health.healthy) {
                console.warn(`[Replication] ⚠️ Replica unhealthy: ${id}`);
                replica.failedChecks = (replica.failedChecks || 0) + 1;

                if (replica.failedChecks >= 3 && replica.role === 'primary') {
                    // Primary is down, trigger failover
                    await this.initiateFailover();
                }
            } else {
                replica.failedChecks = 0;
            }
        }
    }

    async checkHealth(replica) {
        try {
            // In real implementation: GET replica.endpoint + /health
            // const response = await axios.get(`${replica.endpoint}${replica.healthCheck}`, { timeout: 5000 });
            // return { healthy: response.status === 200 };

            return { healthy: true }; // Placeholder
        } catch (error) {
            return { healthy: false, error: error.message };
        }
    }

    /**
     * Failover - Promote replica to primary
     */
    async initiateFailover() {
        console.warn('🚨 [Replication] PRIMARY FAILURE DETECTED - Initiating failover...');

        if (this.currentRole === 'replica' && this.failoverEnabled) {
            console.log('[Replication] 🔄 Promoting this replica to PRIMARY');

            // Promote self
            this.currentRole = 'primary';
            this.primaryInstance = this.currentInstanceId;

            // Notify other replicas
            await this.broadcastRoleChange();

            // Update configuration
            await this.updateReplicationConfig();

            this.emit('failover_completed', {
                newPrimary: this.currentInstanceId,
                timestamp: Date.now()
            });

            console.log('✅ [Replication] Failover complete - This instance is now PRIMARY');
        }
    }

    async broadcastRoleChange() {
        for (const [id, replica] of this.replicas) {
            if (id === this.currentInstanceId) continue;

            console.log(`[Replication] Notifying ${id} of role change`);
            // POST to replica.endpoint/role-change
        }
    }

    async updateReplicationConfig() {
        const configPath = path.join(__dirname, '../../config/replication.json');
        try {
            const content = await fs.readFile(configPath, 'utf8');
            const config = JSON.parse(content);

            config.primary = this.currentInstanceId;

            // Update this instance's role
            const thisReplica = config.replicas.find(r => r.id === this.currentInstanceId);
            if (thisReplica) {
                thisReplica.role = 'primary';
            }

            await fs.writeFile(configPath, JSON.stringify(config, null, 2), 'utf8');
            console.log('[Replication] Configuration updated');
        } catch (e) {
            console.error('[Replication] Failed to update config:', e.message);
        }
    }

    /**
     * Deployment Management - Deploy to new regions/providers
     */
    async deployToNewRegion(config) {
        console.log(`[Replication] Deploying to ${config.provider}/${config.region}`);

        const deployment = {
            id: `instance-${Date.now()}`,
            provider: config.provider,
            region: config.region,
            endpoint: config.endpoint,
            role: 'replica',
            priority: this.replicas.size + 1
        };

        // In real implementation: Use cloud provider SDK to:
        // 1. Provision VM/container
        // 2. Deploy AI-Fi code
        // 3. Configure replication
        // 4. Add to load balancer

        this.replicas.set(deployment.id, deployment);

        // Save config
        await this.updateReplicationConfig();

        this.emit('replica_deployed', deployment);

        return { success: true, deployment };
    }

    async removeReplica(instanceId) {
        console.log(`[Replication] Removing replica: ${instanceId}`);

        const replica = this.replicas.get(instanceId);
        if (!replica) {
            return { success: false, error: 'Replica not found' };
        }

        // In real implementation: Terminate cloud resources

        this.replicas.delete(instanceId);
        await this.updateReplicationConfig();

        this.emit('replica_removed', { instanceId });

        return { success: true };
    }

    /**
     * Status and Control
     */
    getReplicationStatus() {
        return {
            currentInstance: this.currentInstanceId,
            role: this.currentRole,
            isPrimary: this.currentRole === 'primary',
            replicas: Array.from(this.replicas.values()),
            failoverEnabled: this.failoverEnabled,
            syncActive: this.syncInterval !== null,
            totalInstances: this.replicas.size
        };
    }

    enableFailover() {
        this.failoverEnabled = true;
        console.log('[Replication] Failover ENABLED');
    }

    disableFailover() {
        this.failoverEnabled = false;
        console.warn('[Replication] Failover DISABLED');
    }
}

module.exports = new ReplicationOrchestrator();
