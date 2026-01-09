const { Pool } = require('pg');

const connectionString = process.env.AI_FI_DATABASE_URL || process.env.DATABASE_URL;

const enabled = Boolean(connectionString);
let pool = null;

if (enabled) {
  pool = new Pool({ connectionString });
  pool.on('error', (error) => {
    console.error('[AI-Fi][DB] Pool error:', error);
  });
  ensureSchema().catch((error) => {
    console.error('[AI-Fi][DB] Failed to initialize schema:', error);
  });
} else {
  console.warn('[AI-Fi][DB] AI_FI_DATABASE_URL not set. Falling back to local file storage.');
}

async function ensureSchema() {
  if (!pool) return;
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`
      CREATE TABLE IF NOT EXISTS ai_fi_messages (
        id BIGSERIAL PRIMARY KEY,
        tenant_id TEXT NOT NULL,
        channel TEXT NOT NULL,
        direction TEXT NOT NULL,
        sender TEXT,
        recipient TEXT,
        subject TEXT,
        body TEXT,
        status TEXT,
        provider TEXT,
        sentiment JSONB,
        metadata JSONB,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);
    await client.query('CREATE INDEX IF NOT EXISTS idx_ai_fi_messages_tenant ON ai_fi_messages (tenant_id, created_at DESC)');

    await client.query(`
      CREATE TABLE IF NOT EXISTS ai_fi_connectors (
        tenant_id TEXT NOT NULL,
        connector_id TEXT NOT NULL,
        status TEXT NOT NULL,
        config JSONB,
        connected_at TIMESTAMPTZ,
        disconnected_at TIMESTAMPTZ,
        last_health TIMESTAMPTZ,
        last_error TEXT,
        PRIMARY KEY (tenant_id, connector_id)
      )
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS ai_fi_healing_tasks (
        id TEXT PRIMARY KEY,
        tenant_id TEXT NOT NULL,
        issue_type TEXT,
        condition TEXT,
        severity TEXT,
        priority NUMERIC,
        description TEXT,
        system_context JSONB,
        queue_snapshot JSONB,
        recommended_strategies JSONB,
        resources JSONB,
        status TEXT DEFAULT 'queued',
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);
    await client.query('CREATE INDEX IF NOT EXISTS idx_ai_fi_healing_tasks_tenant ON ai_fi_healing_tasks (tenant_id, created_at DESC)');

    await client.query(`
      CREATE TABLE IF NOT EXISTS ai_fi_ops_events (
        id BIGSERIAL PRIMARY KEY,
        event_type TEXT NOT NULL,
        tenant_id TEXT,
        payload JSONB,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

module.exports = {
  enabled,
  pool,
  ensureSchema,
};
