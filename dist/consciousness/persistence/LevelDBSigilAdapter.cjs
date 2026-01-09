const { Level } = require('level');
const { Gauge } = require('prom-client');

const leveldb_open_files = new Gauge({
  name: 'leveldb_open_files',
  help: 'Number of open file handles by LevelDB',
});

class LevelDBSigilAdapter {
  constructor(dbPath = process.env.SIGIL_DB_PATH || './sigil-leveldb') {
    this.name = 'LevelDBSigilAdapter';
    this.isServer = process.env.IS_SERVER === 'true';

    // SINGLE OWNERSHIP RULE: Only the primary server instance locks the physical database.
    // This prevents "IO error: lock already held by process" in multi-process deployments.
    if (this.isServer) {
      console.log(`[${this.name}] 🛡️ SINGLE OWNERSHIP: Locking physical DB at ${dbPath}`);
      this.db = new Level(dbPath, { valueEncoding: 'json' });
      this.fallback = false;
    } else {
      console.log(`[${this.name}] 🍃 ADAPTIVE MODE: Using InMemorySigil cache for non-server process.`);
      this.db = this.createInMemoryStore();
      this.fallback = true;
    }

    this.defaultTenant = process.env.DEFAULT_TENANT || 'public';
    this.trackOpenFiles();
  }

  createInMemoryStore() {
    const data = new Map();
    return {
      status: 'open',
      open: async () => { },
      close: async () => { },
      put: async (key, val) => data.set(key, val),
      get: async (key) => {
        if (!data.has(key)) throw { notFound: true };
        return data.get(key);
      },
      del: async (key) => data.delete(key),
      iterator: (options = {}) => {
        const sortedKeys = Array.from(data.keys()).sort();
        let filteredKeys = sortedKeys;
        if (options.gte) filteredKeys = filteredKeys.filter(k => k >= options.gte);
        if (options.lt) filteredKeys = filteredKeys.filter(k => k < options.lt);

        let index = 0;
        return {
          [Symbol.asyncIterator]: async function* () {
            for (const key of filteredKeys) {
              yield [key, data.get(key)];
            }
          }
        };
      }
    };
  }

  async open() {
    // Explicitly open the database to ensure it's ready before use.
    if (this.db.status === 'open') return;

    const MAX_RETRIES = 10;
    const RETRY_BASE_DELAY = 1000;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        await this.db.open();
        console.log('[LevelDBSigilAdapter] Database opened successfully.');
        return;
      } catch (error) {
        // Check for lock errors or generic open errors typical of contention
        const isLockError = error.message.includes('lock') || error.code === 'LEVEL_DATABASE_NOT_OPEN' || error.cause?.code === 'LEVEL_DATABASE_NOT_OPEN';

        if (isLockError && attempt < MAX_RETRIES) {
          const delay = RETRY_BASE_DELAY * attempt + Math.random() * 500; // Linear backoff + jitter
          console.warn(`[LevelDBSigilAdapter] Database locked/busy. Retrying in ${Math.round(delay)}ms (Attempt ${attempt}/${MAX_RETRIES})...`);
          await new Promise(resolve => setTimeout(resolve, delay));
        } else {
          console.error(`[LevelDBSigilAdapter] Fatal: Failed to open database after ${MAX_RETRIES} attempts.`);
          throw error;
        }
      }
    }
  }

  trackOpenFiles() {
    // This is a mock implementation. Actually tracking open file handles
    // would require deeper integration with LevelDB's internal state,
    // possibly through native bindings or debug features not exposed
    // by the `level` package.
    // As a proxy, we can increment on open and decrement on close.
    leveldb_open_files.inc();
  }

  async setSigilRecord(tenantId, symbol, authHash, record) {
    // Backward-compatibility overload:
    // - 4 args: (tenantId, symbol, authHash, record) → sigil registry
    // - 3 args: (namespace='sigil-memory', id, recordObj) → memory record
    if (record === undefined && authHash && typeof authHash === 'object') {
      const id = symbol;
      const value = authHash;
      const ns = tenantId || 'sigil-memory';
      const key = `sigil:${ns}:${id}`;
      await this.db.put(key, value);
      return;
    }

    tenantId = tenantId || this.defaultTenant;
    // B4: Tenant namespace key schema
    const key = `${tenantId}!sigil!${symbol}!${authHash}`;
    const enrichedRecord = {
      ...record,
      tenantId,
      symbol,
      authHash,
      updatedAt: new Date().toISOString()
    };
    await this.db.put(key, enrichedRecord);
  }

  async getSigilRecord(tenantId, symbol, authHash) {
    tenantId = tenantId || this.defaultTenant;
    try {
      const key = `${tenantId}!sigil!${symbol}!${authHash}`;
      return await this.db.get(key);
    } catch (e) { if (e.notFound) return undefined; throw e; }
  }

  async allSigilRecords(tenantId) {
    // If tenantId provided, return tenant-isolated sigil records.
    if (tenantId) {
      const records = [];
      const prefix = `${tenantId}!sigil!`;
      for await (const [key, value] of this.db.iterator({
        gte: prefix,
        lt: prefix + '\xFF'
      })) {
        if (value.tenantId === tenantId) {
          records.push(value);
        }
      }
      return records;
    }

    // Backward-compatibility: when called without tenant, return memory records
    const memPrefix = `sigil:sigil-memory:`;
    const memRecords = [];
    for await (const [key, value] of this.db.iterator({ gte: memPrefix, lt: memPrefix + '\xFF' })) {
      memRecords.push(value);
    }
    return memRecords;
  }

  async deleteSigilRecord(tenantId, symbol, authHash) {
    tenantId = tenantId || this.defaultTenant;
    const key = `${tenantId}!sigil!${symbol}!${authHash}`;
    try {
      await this.db.del(key);
    } catch (e) {
      if (!e.notFound) throw e;
    }
  }

  async countSigilRecords(tenantId) {
    tenantId = tenantId || this.defaultTenant;
    let count = 0;
    const prefix = `${tenantId}!sigil!`;
    for await (const [key] of this.db.iterator({
      gte: prefix,
      lt: prefix + '\xFF',
      values: false
    })) {
      count++;
    }
    return count;
  }

  async getHealth() {
    try {
      // Simple write/read health probe for default tenant
      const probeKey = `${this.defaultTenant}!health!probe`;
      await this.db.put(probeKey, { t: Date.now() });
      await this.db.get(probeKey);
      return { status: 'healthy', tenant: this.defaultTenant };
    } catch (e) {
      return { status: 'degraded', error: e.message };
    }
  }
  async close() {
    await this.db.close();
    leveldb_open_files.dec();
  }
}
module.exports = { LevelDBSigilAdapter };