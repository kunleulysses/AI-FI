/**
 * Client Sigil Registry
 * Manages client-specific Sigil DNA for authentication and personalization.
 * 
 * Each client gets a unique "DNA" signature that:
 * 1. Identifies them uniquely across all sessions
 * 2. Enables personalized AI-Fi behavior
 * 3. Provides cryptographic authentication without passwords
 * 
 * "It records your sessions with it every single time and creates a sort of 
 * profile on you, on your business... and stores it as a thought."
 */

const { EventEmitter } = require('events');
const path = require('path');
const fs = require('fs').promises;
const crypto = require('crypto');
const Storage = require('../../../ai-fi/utils/storage.cjs');

// Import SigilDNAField
let SigilDNAField;
try {
    SigilDNAField = require('./SigilDNAField.cjs');
} catch (error) {
    console.error('[ClientSigilRegistry] Failed to load SigilDNAField:', error.message);
}

// Storage path for persistence (fallback)
const DATA_DIR = path.join(__dirname, '../../../data/sigils');

class ClientSigilRegistry extends EventEmitter {
    constructor() {
        super();
        this.name = 'ClientSigilRegistry';
        this.goldenRatio = 1.618033988749895;

        // In-memory registry
        this.clients = new Map();      // clientId -> ClientRecord
        this.tokenIndex = new Map();   // token -> clientId (for fast lookup)

        // System reference sigil (for resonance checks)
        this.systemSigil = null;

        // Sigil generator
        this.sigilField = SigilDNAField ? new SigilDNAField() : null;

        // Stats
        this.stats = {
            registered: 0,
            verified: 0,
            rejected: 0,
            lastActivity: null
        };

        this.isInitialized = false;
    }

    /**
     * Initialize the registry
     */
    async initialize() {
        console.log('🧬 [ClientSigilRegistry] Initializing...');

        try {
            // Ensure data directory exists
            await fs.mkdir(DATA_DIR, { recursive: true });

            // Load existing registrations
            await this._loadFromDisk();

            // Create system reference sigil
            if (this.sigilField) {
                this.systemSigil = this.sigilField.generateSigil(
                    { id: 'system_core', name: 'AI-Fi Core System' },
                    'Authenticate and protect all client interactions',
                    ['security', 'authentication', 'trust'],
                    { shape: 'TORUS', phi: this.goldenRatio }
                );
                console.log(`🧬 [ClientSigilRegistry] System Sigil created: ${this.systemSigil.harmonics.soulprint}`);
            }

            this.isInitialized = true;
            console.log(`✅ [ClientSigilRegistry] Initialized with ${this.clients.size} clients`);

            return true;
        } catch (error) {
            console.error('❌ [ClientSigilRegistry] Initialization failed:', error.message);
            return false;
        }
    }

    /**
     * Register a new client and generate their unique DNA
     * 
     * @param {Object} clientInfo - Client information
     * @param {string} clientInfo.id - Unique client identifier
     * @param {string} clientInfo.name - Business/Client name
     * @param {string} clientInfo.industry - Industry/vertical
     * @param {string} clientInfo.intention - What they want to achieve
     * @returns {Object} Client record with token
     */
    async registerClient(clientInfo) {
        const { id, name, industry, intention } = clientInfo;

        if (!id || !name) {
            throw new Error('Client ID and name are required');
        }

        // Check if already registered
        if (this.clients.has(id)) {
            console.log(`🧬 [ClientSigilRegistry] Client ${id} already registered, returning existing record`);
            return this.clients.get(id);
        }

        console.log(`🧬 [ClientSigilRegistry] Registering new client: ${name} (${id})`);

        // Generate unique Sigil DNA with Waveform harmonics
        let sigil = null;
        if (this.sigilField) {
            sigil = this.sigilField.generateSigil(
                { id, name, type: 'client' },
                intention || `Optimize and grow ${name}`,
                [industry || 'business', 'client', 'growth'],
                { shape: 'SPIRAL' }  // Clients get SPIRAL archetype by default
            );
        }

        // NEW: Generate Waveform DNA (Dynamic Signature)
        const goldenRatio = 1.618033988749;
        const waveform = {
            frequency: 432 * goldenRatio * (id.length % 5 + 1),
            amplitude: 0.5 + (Math.random() * 0.5),
            phase: (id.charCodeAt(0) % 360) * (Math.PI / 180),
            harmonics: [3, 5, 8, 13, 21].map(f => f * goldenRatio)
        };

        // Generate authentication token (derived from soulprint + random salt)
        const salt = crypto.randomBytes(16).toString('hex');
        const tokenBase = sigil ? sigil.harmonics.soulprint : crypto.randomBytes(32).toString('hex');
        const token = crypto.createHash('sha256')
            .update(tokenBase + salt + Date.now())
            .digest('hex')
            .substring(0, 48);  // 48 char token

        // Create client record
        const clientRecord = {
            id,
            name,
            industry: industry || 'general',
            intention: intention || '',
            sigil,
            waveform, // Dynamic Waveform DNA
            token,
            tokenSalt: salt,
            createdAt: new Date().toISOString(),
            lastActivity: new Date().toISOString(),
            sessions: [],
            metrics: {
                totalRequests: 0,
                averageResonance: 0,
                lastResonance: 0
            }
        };

        // Store in maps
        this.clients.set(id, clientRecord);
        this.tokenIndex.set(token, id);

        // Also index by sigil ID if available
        if (sigil) {
            this.tokenIndex.set(sigil.id, id);
            this.tokenIndex.set(sigil.harmonics.soulprint, id);
        }

        // Persist to disk
        await this._saveToDisk();

        // Update stats
        this.stats.registered++;
        this.stats.lastActivity = new Date().toISOString();

        // Emit event
        this.emit('client:registered', { clientId: id, name, archetype: sigil?.archetype });

        console.log(`✅ [ClientSigilRegistry] Client registered: ${name} | Token: ${token.substring(0, 16)}...`);

        return {
            clientId: id,
            name,
            token,
            sigil: sigil ? {
                id: sigil.id,
                archetype: sigil.archetype,
                soulprint: sigil.harmonics.soulprint,
                resonanceField: sigil.resonanceField
            } : null,
            createdAt: clientRecord.createdAt
        };
    }

    /**
     * Get client record by token
     */
    async getSigilByToken(token) {
        const clientId = this.tokenIndex.get(token);
        if (!clientId) return null;

        const client = this.clients.get(clientId);
        return client ? client.sigil : null;
    }

    /**
     * Get client record by ID
     */
    getClient(clientId) {
        return this.clients.get(clientId) || null;
    }

    /**
     * Get system sigil for resonance checks
     */
    getSystemSigil() {
        return this.systemSigil;
    }

    /**
     * Validate a token and return client info
     */
    async validateToken(token) {
        const clientId = this.tokenIndex.get(token);
        if (!clientId) {
            this.stats.rejected++;
            return { valid: false, reason: 'Unknown token' };
        }

        const client = this.clients.get(clientId);
        if (!client) {
            this.stats.rejected++;
            return { valid: false, reason: 'Client not found' };
        }

        // Update activity
        client.lastActivity = new Date().toISOString();
        client.metrics.totalRequests++;

        this.stats.verified++;
        this.stats.lastActivity = new Date().toISOString();

        return {
            valid: true,
            clientId: client.id,
            name: client.name,
            archetype: client.sigil?.archetype,
            soulprint: client.sigil?.harmonics?.soulprint
        };
    }

    /**
     * Record a session for spiral memory integration
     */
    async recordSession(clientId, sessionData) {
        const client = this.clients.get(clientId);
        if (!client) return false;

        client.sessions.push({
            timestamp: new Date().toISOString(),
            ...sessionData
        });

        // Keep only last 100 sessions in memory
        if (client.sessions.length > 100) {
            client.sessions = client.sessions.slice(-100);
        }

        await this._saveToDisk();
        return true;
    }

    /**
     * Get all registered clients (for admin)
     */
    listClients() {
        return Array.from(this.clients.values()).map(c => ({
            id: c.id,
            name: c.name,
            industry: c.industry,
            archetype: c.sigil?.archetype,
            createdAt: c.createdAt,
            lastActivity: c.lastActivity,
            totalRequests: c.metrics.totalRequests
        }));
    }

    /**
     * Revoke a client's access
     */
    async revokeClient(clientId) {
        const client = this.clients.get(clientId);
        if (!client) return false;

        // Remove from indexes
        this.tokenIndex.delete(client.token);
        if (client.sigil) {
            this.tokenIndex.delete(client.sigil.id);
            this.tokenIndex.delete(client.sigil.harmonics?.soulprint);
        }

        // Remove client
        this.clients.delete(clientId);

        await this._saveToDisk();

        this.emit('client:revoked', { clientId });
        console.log(`🚫 [ClientSigilRegistry] Client revoked: ${clientId}`);

        return true;
    }

    /**
     * Load registry from disk
     */
    async _loadFromDisk() {
        // Try loading from Database first (Production)
        try {
            const dbClients = await Storage.getAllSigilClients();
            if (dbClients && dbClients.length > 0) {
                console.log(`🧬 [ClientSigilRegistry] Loaded ${dbClients.length} clients from Database`);
                for (const record of dbClients) {
                    this._restoreClient(record);
                }
                return; // If DB works, we skip file fallback
            }
        } catch (dbError) {
            console.warn('[ClientSigilRegistry] Database load failed, falling back to disk:', dbError.message);
        }

        const filePath = path.join(DATA_DIR, 'registry.json');

        try {
            const data = await fs.readFile(filePath, 'utf8');
            const parsed = JSON.parse(data);

            for (const record of parsed.clients || []) {
                this._restoreClient(record);
            }

            console.log(`🧬 [ClientSigilRegistry] Loaded ${this.clients.size} clients from disk fallback`);
        } catch (error) {
            if (error.code !== 'ENOENT') {
                console.warn('[ClientSigilRegistry] Failed to load from disk:', error.message);
            }
        }
    }

    _restoreClient(record) {
        this.clients.set(record.id, record);
        if (record.token) this.tokenIndex.set(record.token, record.id);
        // Rename 'current_token' to 'token' for consistency if coming from DB/snake_case
        if (record.current_token) {
            record.token = record.current_token;
            this.tokenIndex.set(record.token, record.id);
        }

        if (record.sigil) {
            this.tokenIndex.set(record.sigil.id, record.id);
            if (record.sigil.harmonics?.soulprint) {
                this.tokenIndex.set(record.sigil.harmonics.soulprint, record.id);
            }
        }
    }

    /**
     * Save registry to disk
     */
    async _saveToDisk() {
        // Persist to Database (Production)
        try {
            const saves = Array.from(this.clients.values()).map(client => Storage.saveSigilClient(client));
            await Promise.all(saves);
        } catch (dbError) {
            console.warn('[ClientSigilRegistry] Database save failed:', dbError.message);
        }

        // Persist to Disk (Backup/Dev)
        const filePath = path.join(DATA_DIR, 'registry.json');

        try {
            const data = {
                version: '1.0',
                savedAt: new Date().toISOString(),
                clients: Array.from(this.clients.values())
            };

            await fs.writeFile(filePath, JSON.stringify(data, null, 2));
        } catch (error) {
            console.error('[ClientSigilRegistry] Failed to save to disk:', error.message);
        }
    }

    /**
     * Get registry stats
     */
    getStats() {
        return {
            ...this.stats,
            totalClients: this.clients.size,
            systemSigilActive: !!this.systemSigil
        };
    }
}

// Singleton export
const instance = new ClientSigilRegistry();

// Auto-initialize if loaded as module
setImmediate(async () => {
    if (!instance.isInitialized) {
        await instance.initialize();
    }
});

module.exports = instance;
module.exports.ClientSigilRegistry = ClientSigilRegistry;
