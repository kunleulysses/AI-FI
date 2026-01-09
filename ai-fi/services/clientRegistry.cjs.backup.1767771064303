/**
 * AI-Fi Client Registry
 * 
 * Manages client relationships using Sigil DNA fingerprints for persistent memory.
 * Each client gets a unique sigil that binds their conversations, recommendations,
 * and outcomes to Spiral Memory for long-term recall.
 * 
 * USE CASES:
 * - Register new clients with unique fingerprints
 * - Load client context for conversations
 * - Track recommendations and outcomes per client
 * - Enable AI-Fi to "remember" each client across sessions
 */

const fs = require('fs/promises');
const path = require('path');

// Data persistence path
const DATA_DIR = path.join(__dirname, '../data');
const CLIENTS_FILE = path.join(DATA_DIR, 'clients.json');

// Try to load Sigil DNA and Spiral Memory
let AgnesDenesBridge, SpiralMemoryArchitecture;

try {
    const agnesModule = require('./agnesDenesIntegrationBridge.cjs');
    AgnesDenesBridge = agnesModule.getAgnesDenesBridge;
} catch (e) {
    console.warn('[ClientRegistry] AgnesDenesBridge unavailable:', e.message);
}

try {
    const spiralModule = require('../../server/consciousness/core/SpiralMemoryArchitecture.cjs');
    SpiralMemoryArchitecture = spiralModule.SpiralMemoryArchitecture;
} catch (e) {
    console.warn('[ClientRegistry] SpiralMemoryArchitecture unavailable:', e.message);
}

class ClientRegistry {
    constructor() {
        this.clients = new Map();
        this.activeClient = null;
        this.agnesBridge = null;
        this.spiralMemory = null;
        this.initialized = false;
    }

    async initialize() {
        if (this.initialized) return this;

        console.log('📋 [ClientRegistry] Initializing client memory system...');

        // EVOLVED: Define paths for scalable client files and a dedicated, fast-load index.
        this.clientsDir = path.join(DATA_DIR, 'clients');
        this.clientIndexFile = path.join(DATA_DIR, 'client_index.json');
        this.clientNameIndex = new Map(); // For fast name-based lookups
        
        try {
            await fs.mkdir(this.clientsDir, { recursive: true });
        } catch (error) {
            console.error('[ClientRegistry] Fatal: Could not create clients directory:', error);
            throw error; // Initialization cannot proceed without storage.
        }

        // Initialize external systems (Agnes Bridge, Spiral Memory)
        if (AgnesDenesBridge) {
            try {
                this.agnesBridge = AgnesDenesBridge();
                await this.agnesBridge.initialize();
                console.log('✡️ [ClientRegistry] Sigil DNA: CONNECTED');
            } catch (e) {
                console.warn('[ClientRegistry] Agnes bridge init failed:', e.message);
            }
        }
        if (SpiralMemoryArchitecture) {
            try {
                this.spiralMemory = new SpiralMemoryArchitecture();
                await this.spiralMemory.initialize();
                console.log('🌀 [ClientRegistry] Spiral Memory: CONNECTED');
            } catch (e) {
                console.warn('[ClientRegistry] Spiral memory init failed:', e.message);
            }
        }

        // EVOLVED: Load index from a dedicated file for O(1) startup time.
        try {
            console.log(`[ClientRegistry] Attempting to load fast index from ${path.basename(this.clientIndexFile)}...`);
            const indexData = await fs.readFile(this.clientIndexFile, 'utf8');
            this.clientNameIndex = new Map(JSON.parse(indexData));
            console.log(`[ClientRegistry] Fast index loaded successfully.`);
        } catch (error) {
            if (error.code === 'ENOENT') {
                console.warn('[ClientRegistry] Index file not found. Performing one-time rebuild from directory...');
            } else {
                console.error('[ClientRegistry] Corrupt index file. Rebuilding from directory...', error.message);
            }
            
            // --- Self-Healing Index Rebuild Logic (Evolved for Streaming & Dynamic Concurrency) ---
            const CONCURRENT_READS = 100; // Max concurrent file operations.
            const newIndexEntries = [];
            const activePromises = new Set();
            let processedCount = 0;

            console.log('[ClientRegistry] Rebuilding index using memory-efficient streaming scan...');

            // EVOLVED: Helper to extract the client name using a robust, high-performance streaming parser.
            // This avoids full JSON parsing for speed while ensuring correctness for all valid data formats.
            // NOTE: This evolution requires the 'clarinet' package. Run: npm install clarinet
            const clarinet = require('clarinet');

            const extractNameFromStream = (filePath) => {
                return new Promise((resolve, reject) => {
                    const stream = require('fs').createReadStream(filePath, { encoding: 'utf8' });
                    const parser = clarinet.parser();

                    let depth = 0;
                    let isTopLevelNameKey = false;
                    let found = false;

                    parser.onopenobject = () => { depth++; };
                    parser.oncloseobject = () => { depth--; };

                    parser.onkey = (key) => {
                        // We are looking for the key "name" at the root object (depth 1 after onopenobject)
                        if (depth === 1 && key === 'name') {
                            isTopLevelNameKey = true;
                        } else {
                            isTopLevelNameKey = false;
                        }
                    };

                    parser.onvalue = (value) => {
                        if (isTopLevelNameKey) {
                            found = true;
                            isTopLevelNameKey = false; // Reset after use

                            // Crucial: Stop all processing immediately.
                            stream.destroy();
                            parser.close();

                            if (typeof value === 'string') {
                                resolve(value);
                            } else {
                                reject(new Error(`Property 'name' in ${path.basename(filePath)} is not a string.`));
                            }
                        }
                    };

                    parser.onerror = (err) => {
                        if (found) return; // Ignore errors after we've found our value and are shutting down.
                        stream.destroy();
                        reject(new Error(`JSON parse error in ${path.basename(filePath)}: ${err.message}`));
                    };

                    stream.on('end', () => {
                        if (!found) {
                            reject(new Error(`Top-level property 'name' not found in ${path.basename(filePath)}`));
                        }
                    });

                    stream.on('error', (err) => {
                        // Prevent unhandled promise rejections if the stream errors before the parser.
                        if (!found) {
                            reject(err);
                        }
                    });

                    stream.pipe(parser);
                });
            };

            const processFile = async (filePath, fileName) => {
                try {
                    // Use the stream extractor instead of reading the whole file.
                    const clientName = await extractNameFromStream(filePath);
                    const clientId = path.basename(fileName, '.json');
                    return [clientName.toLowerCase(), clientId];
                } catch (e) {
                    // This will catch errors from the stream (file not readable, name not found, etc.)
                    console.warn(`[ClientRegistry] Failed to process ${fileName} during index rebuild. Skipping.`, e.message);
                }
                return null; // Explicitly return null for failed reads.
            };

            const dir = await fs.opendir(this.clientsDir);
            for await (const dirent of dir) {
                if (!dirent.isFile() || !dirent.name.endsWith('.json')) continue;
                
                // When the pool is full, wait for any promise to complete before adding a new one.
                if (activePromises.size >= CONCURRENT_READS) {
                    await Promise.race(activePromises);
                }

                const clientPath = path.join(this.clientsDir, dirent.name);
                const promise = processFile(clientPath, dirent.name)
                    .then(entry => {
                        if (entry) newIndexEntries.push(entry);
                        processedCount++;
                        // Progress logging for long rebuilds, e.g., every 500 files.
                        if (processedCount % (CONCURRENT_READS * 5) === 0) {
                            console.log(`[ClientRegistry] Index rebuild progress: ${processedCount} files processed...`);
                        }
                    })
                    .finally(() => {
                        activePromises.delete(promise);
                    });

                activePromises.add(promise);
            }

            // Wait for all remaining promises to complete.
            await Promise.all(activePromises);
            console.log(`[ClientRegistry] Index rebuild complete. Processed ${processedCount} total files.`);

            this.clientNameIndex = new Map(newIndexEntries);

            try {
                // EVOLVED: Persist the index using a memory-efficient stream to handle massive scale.
                console.log(`[ClientRegistry] Persisting new index with ${this.clientNameIndex.size} entries via streaming...`);
                const streamFs = require('fs'); // Use the callback-based fs for streams
                const writeStream = streamFs.createWriteStream(this.clientIndexFile);
                const iterator = this.clientNameIndex.entries();

                await new Promise((resolve, reject) => {
                    writeStream.on('finish', resolve);
                    writeStream.on('error', reject);

                    writeStream.write('[\n');
                    let firstEntry = true;
                    for (const entry of iterator) {
                        if (!firstEntry) {
                            writeStream.write(',\n');
                        }
                        // Manually format to match JSON.stringify(..., null, 2)
                        writeStream.write(`  ${JSON.stringify(entry)}`);
                        firstEntry = false;
                    }
                    writeStream.write('\n]');
                    writeStream.end();
                });

                console.log(`[ClientRegistry] New index saved to disk successfully.`);
            } catch (writeError) {
                console.error('[ClientRegistry] CRITICAL: Failed to save rebuilt index file!', writeError);
                // Attempt to clean up the potentially corrupt partial file to force rebuild on next start.
                try { await fs.unlink(this.clientIndexFile); } catch (e) { /* ignore cleanup error */ }
            }
        }

        this.initialized = true;
        console.log(`📋 [ClientRegistry] Ready. ${this.clientNameIndex.size} clients indexed for on-demand access.`);
        return this;
    }

    /**
     * Register a new client
     * @param {Object} clientData - Client information
     * @returns {Object} Registered client with Sigil DNA
     */
    async registerClient(clientData) {
        const {
            name,
            industry,
            location,
            budget,
            contacts = [],
            notes = ''
        } = clientData;

        if (!name) throw new Error('Client name is required');

        // Evolved: Check against the name index to prevent duplicates.
        // This correctly uses the on-disk index and ensures data integrity.
        if (this.clientNameIndex.has(name.toLowerCase())) {
            const existingId = this.clientNameIndex.get(name.toLowerCase());
            console.warn(`[ClientRegistry] Attempted to register duplicate client: "${name}" (ID: ${existingId}).`);
            throw new Error(`Client with name "${name}" already exists.`);
        }

        // Assumes this.generateClientId(name) exists and creates a unique, filesystem-safe ID.
        const clientId = this.generateClientId(name);

        // Generate Sigil DNA fingerprint
        let sigil = null;
        if (this.agnesBridge) {
            sigil = this.agnesBridge.generateSessionSigil(clientId, {
                intention: 'client_engagement',
                traits: [industry, location, `budget_${budget}`].filter(Boolean)
            });
        } else {
            // Fallback sigil
            sigil = {
                id: `sigil_${clientId}_${Date.now()}`,
                resonanceScore: 0.5
            };
        }

        const client = {
            id: clientId,
            name,
            industry: industry || 'unknown',
            location: location || 'unknown',
            budget: budget || 0,
            contacts,
            notes,
            sigil,
            createdAt: new Date().toISOString(),
            lastInteraction: new Date().toISOString(),
            interactions: 0,
            recommendations: [],
            outcomes: [],
            memories: []
        };

        // Evolved: Persist using the granular, scalable _saveClient method.
        await this._saveClient(client);

        // Update in-memory cache and index *after* successful persistence.
        this.clients.set(clientId, client);
        this.clientNameIndex.set(name.toLowerCase(), clientId);

        // Store initial memory in Spiral Memory
        if (this.spiralMemory) {
            try {
                await this.spiralMemory.storeEntry({
                    content: `New client registered: ${name} (${industry}) - Budget: ${budget?.toLocaleString() || 'N/A'}`,
                    type: 'client_registration',
                    sessionId: clientId,
                    sigilId: sigil.id,
                    metadata: {
                        clientId,
                        event: 'registration',
                        timestamp: client.createdAt
                    }
                });
            } catch (e) {
                console.warn('[ClientRegistry] Failed to store registration memory:', e.message);
            }
        }

        console.log(`✅ [ClientRegistry] Registered client: ${name} (ID: ${clientId}, Sigil: ${sigil.id.substring(0, 20)}...)`);
        return client;
    }

    // --- Private Persistence Methods ---

    /**
     * Saves a single client's data to its dedicated file.
     * This is the core of the new granular, scalable persistence model.
     * @private
     */
    async _saveClient(client) {
        if (!client || !client.id) {
            throw new Error('Cannot save client without an ID.');
        }
        // Assumes this.clientsDir is set during initialization
        const clientPath = path.join(this.clientsDir, `${client.id}.json`);
        try {
            await fs.writeFile(clientPath, JSON.stringify(client, null, 2));
        } catch (error) {
            console.error(`[ClientRegistry] Failed to save client ${client.id}:`, error);
            throw error;
        }
    }

    /**
     * Loads a single client from its file into the cache.
     * @private
     */
    async _loadClientById(clientId) {
        const clientPath = path.join(this.clientsDir, `${clientId}.json`);
        try {
            const data = await fs.readFile(clientPath, 'utf8');
            const client = JSON.parse(data);
            this.clients.set(clientId, client); // Add to cache
            return client;
        } catch (error) {
            if (error.code === 'ENOENT') return null; // File not found is not an error here
            console.error(`[ClientRegistry] Failed to load client ${clientId}:`, error);
            return null;
        }
    }

    // --- Public Client Accessors ---

    /**
     * Get a client by ID or name, using a lazy-loading, cache-first strategy.
     * NOTE: This assumes `initialize` now builds `this.clientNameIndex` (a Map of name -> id).
     * @param {string} identifier - The client's ID or name.
     * @returns {Promise<Object|null>} The client object or null if not found.
     */
    async getClient(identifier) {
        // Determine the client ID, whether from a direct ID or the name index
        const lowerIdentifier = identifier.toLowerCase();
        const clientId = this.clients.has(identifier) 
            ? identifier 
            : (this.clientNameIndex && this.clientNameIndex.get(lowerIdentifier));

        // 1. Check in-memory cache first
        if (clientId && this.clients.has(clientId)) {
            return this.clients.get(clientId);
        }

        // 2. If not in cache, try to load from disk
        if (clientId) {
            return await this._loadClientById(clientId);
        }
        
        // 3. If identifier was a name not in the index, it doesn't exist.
        return null;
    }

    /**
     * Set the active client for the current session.
     * Updates are persisted efficiently to the specific client's file.
     */
    async setActiveClient(identifier) {
        const client = await this.getClient(identifier);
        if (!client) {
            throw new Error(`Client not found: ${identifier}`);
        }

        this.activeClient = client;
        client.lastInteraction = new Date().toISOString();
        client.interactions++;

        // EVOLVED: Persist changes only for this specific client, not the whole database.
        await this._saveClient(client);

        console.log(`🎯 [ClientRegistry] Active client: ${client.name}`);
        return client;
    }

    /**
     * Get the active client
     */
    getActiveClient() {
        return this.activeClient;
    }

    /**
     * Get client context for AI-Fi system prompt
     */
    async getClientContext(identifier) {
        const client = identifier
            ? this.getClient(identifier)
            : this.activeClient;

        if (!client) return null;

        // Retrieve client memories from Spiral Memory
        let memories = [];
        if (this.spiralMemory) {
            try {
                memories = await this.spiralMemory.searchMemories(
                    client.name,
                    'client_interaction',
                    'deep',
                    10
                );
            } catch (e) {
                console.warn('[ClientRegistry] Memory retrieval failed:', e.message);
            }
        }

        return {
            client: {
                id: client.id,
                name: client.name,
                industry: client.industry,
                location: client.location,
                budget: client.budget,
                contacts: client.contacts,
                notes: client.notes
            },
            sigil: client.sigil,
            history: {
                registeredAt: client.createdAt,
                lastInteraction: client.lastInteraction,
                totalInteractions: client.interactions,
                recommendationsCount: client.recommendations.length,
                outcomesCount: client.outcomes.length
            },
            recentMemories: memories.slice(0, 5).map(m => ({
                content: m.content,
                timestamp: m.timestamp
            })),
            recommendations: client.recommendations.slice(-5),
            outcomes: client.outcomes.slice(-5)
        };
    }

    /**
     * Record a recommendation made to a client
     */
    async recordRecommendation(clientId, recommendation) {
        const client = this.getClient(clientId);
        if (!client) throw new Error(`Client not found: ${clientId}`);

        const rec = {
            id: `rec_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
            content: recommendation,
            timestamp: new Date().toISOString(),
            outcome: null
        };

        client.recommendations.push(rec);

        // Store in Spiral Memory
        if (this.spiralMemory) {
            await this.spiralMemory.storeEntry({
                content: `Recommendation to ${client.name}: ${recommendation}`,
                type: 'client_interaction',
                sessionId: client.id,
                sigilId: client.sigil?.id,
                metadata: {
                    clientId: client.id,
                    event: 'recommendation',
                    recommendationId: rec.id
                }
            });
        }

        await this.saveClients();
        return rec;
    }

    /**
     * Record an outcome for a recommendation
     */
    async recordOutcome(clientId, recommendationId, outcome) {
        const client = this.getClient(clientId);
        if (!client) throw new Error(`Client not found: ${clientId}`);

        const rec = client.recommendations.find(r => r.id === recommendationId);
        if (rec) {
            rec.outcome = outcome;
        }

        const out = {
            id: `out_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
            recommendationId,
            result: outcome.result,
            notes: outcome.notes,
            metrics: outcome.metrics || {},
            timestamp: new Date().toISOString()
        };

        client.outcomes.push(out);

        // Store in Spiral Memory
        if (this.spiralMemory) {
            await this.spiralMemory.storeEntry({
                content: `Outcome for ${client.name}: ${outcome.result} - ${outcome.notes}`,
                type: 'client_interaction',
                sessionId: client.id,
                sigilId: client.sigil?.id,
                metadata: {
                    clientId: client.id,
                    event: 'outcome',
                    outcomeId: out.id,
                    recommendationId
                }
            });
        }

        await this.saveClients();
        return out;
    }

    /**
     * Get all registered clients
     */
    getAllClients() {
        return Array.from(this.clients.values());
    }

    /**
     * Generate a consistent client ID from name
     */
    generateClientId(name) {
        return name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '_')
            .replace(/^_|_$/g, '');
    }

    /**
     * Load clients from disk
     */
    async loadClients() {
        try {
            await fs.mkdir(DATA_DIR, { recursive: true });
            const data = await fs.readFile(CLIENTS_FILE, 'utf-8');
            const parsed = JSON.parse(data);

            for (const client of parsed.clients || []) {
                this.clients.set(client.id, client);
            }
        } catch (e) {
            if (e.code !== 'ENOENT') {
                console.warn('[ClientRegistry] Failed to load clients:', e.message);
            }
        }
    }

    /**
     * Save clients to disk
     */
    async saveClients() {
        try {
            await fs.mkdir(DATA_DIR, { recursive: true });
            const data = {
                version: '1.0.0',
                lastUpdated: new Date().toISOString(),
                clients: Array.from(this.clients.values())
            };
            await fs.writeFile(CLIENTS_FILE, JSON.stringify(data, null, 2));
        } catch (e) {
            console.warn('[ClientRegistry] Failed to save clients:', e.message);
        }
    }
}

// Singleton instance
let instance = null;

function getClientRegistry() {
    if (!instance) {
        instance = new ClientRegistry();
    }
    return instance;
}

module.exports = { ClientRegistry, getClientRegistry };
