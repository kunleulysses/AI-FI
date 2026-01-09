const fs = require('fs/promises');
const path = require('path');
const aiFiDb = require('./aiFiDb.cjs');

const DATA_DIR = path.join(__dirname, '..', 'data');
const MESSAGE_PATH = path.join(DATA_DIR, 'messages.json');
const CONNECTOR_PATH = path.join(DATA_DIR, 'connectors.json');
const HEALING_PATH = path.join(DATA_DIR, 'healing.json');
const OPS_EVENTS_PATH = path.join(DATA_DIR, 'ops-events.log');

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson(filePath, defaultValue) {
  await ensureDir();
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return data ? JSON.parse(data) : defaultValue;
  } catch (error) {
    if (error.code === 'ENOENT') return defaultValue;
    throw error;
  }
}

async function writeJson(filePath, payload) {
  await ensureDir();
  await fs.writeFile(filePath, JSON.stringify(payload, null, 2));
}

function normalizeMessageRow(row) {
  return {
    id: row.id,
    tenantId: row.tenant_id,
    channel: row.channel,
    direction: row.direction,
    from: row.sender,
    to: row.recipient,
    subject: row.subject,
    body: row.body,
    status: row.status,
    provider: row.provider,
    sentiment: row.sentiment || undefined,
    metadata: row.metadata || undefined,
    at: row.created_at ? new Date(row.created_at).toISOString() : new Date().toISOString(),
  };
}

async function logMessageDb(entry) {
  const result = await aiFiDb.pool.query(
    `
      INSERT INTO ai_fi_messages (
        tenant_id, channel, direction, sender, recipient, subject, body,
        status, provider, sentiment, metadata
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11::jsonb)
      RETURNING *
    `,
    [
      entry.tenantId,
      entry.channel,
      entry.direction,
      entry.from || entry.sender || null,
      entry.to || entry.recipient || null,
      entry.subject || null,
      entry.body || null,
      entry.status || null,
      entry.provider || null,
      entry.sentiment ? JSON.stringify(entry.sentiment) : null,
      entry.metadata ? JSON.stringify(entry.metadata) : null,
    ],
  );
  return normalizeMessageRow(result.rows[0]);
}

async function logMessageFile(entry) {
  const store = await readJson(MESSAGE_PATH, {});
  const tenantKey = entry.tenantId || 'global';
  store[tenantKey] = store[tenantKey] || { sms: [], email: [] };
  const payload = {
    ...entry,
    id: entry.id || `${entry.channel}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    at: new Date().toISOString(),
  };
  store[tenantKey][entry.channel] = [payload, ...(store[tenantKey][entry.channel] || [])].slice(0, 200);
  await writeJson(MESSAGE_PATH, store);
  return payload;
}

async function logMessage(entry) {
  if (aiFiDb.enabled) {
    return logMessageDb(entry);
  }
  return logMessageFile(entry);
}

async function getMessagesDb(tenantId, channel, limit = 20) {
  const result = await aiFiDb.pool.query(
    `
      SELECT * FROM ai_fi_messages
      WHERE tenant_id = $1 AND channel = $2
      ORDER BY created_at DESC
      LIMIT $3
    `,
    [tenantId, channel, limit],
  );
  return result.rows.map(normalizeMessageRow);
}

async function getMessagesFile(tenantId, channel, limit = 20) {
  const store = await readJson(MESSAGE_PATH, {});
  const tenantKey = tenantId || 'global';
  return (store[tenantKey]?.[channel] || []).slice(0, limit);
}

async function getMessages(tenantId, channel, limit = 20) {
  if (aiFiDb.enabled) {
    return getMessagesDb(tenantId || 'global', channel, limit);
  }
  return getMessagesFile(tenantId, channel, limit);
}

async function upsertConnectorStateDb(tenantId, connectorId, state) {
  await aiFiDb.pool.query(
    `
      INSERT INTO ai_fi_connectors (
        tenant_id, connector_id, status, config, connected_at, disconnected_at, last_health, last_error
      ) VALUES ($1,$2,$3,$4::jsonb,$5,$6,$7,$8)
      ON CONFLICT (tenant_id, connector_id)
      DO UPDATE SET
        status = EXCLUDED.status,
        config = EXCLUDED.config,
        connected_at = EXCLUDED.connected_at,
        disconnected_at = EXCLUDED.disconnected_at,
        last_health = EXCLUDED.last_health,
        last_error = EXCLUDED.last_error
    `,
    [
      tenantId,
      connectorId,
      state.status,
      state.config ? JSON.stringify(state.config) : null,
      state.connectedAt ? new Date(state.connectedAt) : null,
      state.disconnectedAt ? new Date(state.disconnectedAt) : null,
      state.lastHealth ? new Date(state.lastHealth) : null,
      state.lastError || null,
    ],
  );
}

async function upsertConnectorStateFile(tenantId, connectorId, state) {
  const store = await readJson(CONNECTOR_PATH, {});
  store[tenantId] = store[tenantId] || {};
  store[tenantId][connectorId] = {
    ...(store[tenantId][connectorId] || {}),
    ...state,
  };
  await writeJson(CONNECTOR_PATH, store);
}

async function upsertConnectorState(tenantId, connectorId, state) {
  if (aiFiDb.enabled) {
    await upsertConnectorStateDb(tenantId || 'global', connectorId, state);
    return;
  }
  await upsertConnectorStateFile(tenantId || 'global', connectorId, state);
}

async function listConnectorStatesDb(tenantId) {
  const result = await aiFiDb.pool.query(
    'SELECT * FROM ai_fi_connectors WHERE tenant_id = $1',
    [tenantId],
  );
  return result.rows.reduce((acc, row) => {
    acc[row.connector_id] = {
      status: row.status,
      config: row.config || {},
      connectedAt: row.connected_at ? row.connected_at.toISOString() : null,
      disconnectedAt: row.disconnected_at ? row.disconnected_at.toISOString() : null,
      lastHealth: row.last_health ? row.last_health.toISOString() : null,
      lastError: row.last_error || null,
    };
    return acc;
  }, {});
}

async function listConnectorStatesFile(tenantId) {
  const store = await readJson(CONNECTOR_PATH, {});
  return store[tenantId] || {};
}

async function listConnectorStates(tenantId = 'global') {
  if (aiFiDb.enabled) {
    return listConnectorStatesDb(tenantId);
  }
  return listConnectorStatesFile(tenantId);
}

async function disconnectConnectorStateDb(tenantId, connectorId) {
  await aiFiDb.pool.query(
    `
      UPDATE ai_fi_connectors
      SET status = 'disconnected',
          disconnected_at = NOW()
      WHERE tenant_id = $1 AND connector_id = $2
    `,
    [tenantId, connectorId],
  );
}

async function disconnectConnectorStateFile(tenantId, connectorId) {
  const store = await readJson(CONNECTOR_PATH, {});
  if (store[tenantId]?.[connectorId]) {
    store[tenantId][connectorId].status = 'disconnected';
    store[tenantId][connectorId].disconnectedAt = new Date().toISOString();
    await writeJson(CONNECTOR_PATH, store);
  }
}

async function disconnectConnectorState(tenantId = 'global', connectorId) {
  if (aiFiDb.enabled) {
    await disconnectConnectorStateDb(tenantId, connectorId);
    return;
  }
  await disconnectConnectorStateFile(tenantId, connectorId);
}

async function recordHealingTaskDb(task) {
  await aiFiDb.pool.query(
    `
      INSERT INTO ai_fi_healing_tasks (
        id, tenant_id, issue_type, condition, severity, priority, description,
        system_context, queue_snapshot, recommended_strategies, resources, status
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9::jsonb,$10::jsonb,$11::jsonb,$12)
      ON CONFLICT (id) DO UPDATE SET
        status = EXCLUDED.status,
        recommended_strategies = EXCLUDED.recommended_strategies,
        resources = EXCLUDED.resources,
        queue_snapshot = EXCLUDED.queue_snapshot,
        updated_at = NOW()
    `,
    [
      task.id,
      task.tenantId,
      task.issueType || null,
      task.condition || null,
      task.severity || null,
      task.priority || null,
      task.description || null,
      task.systemContext ? JSON.stringify(task.systemContext) : null,
      task.queue ? JSON.stringify(task.queue) : null,
      task.recommendedStrategies ? JSON.stringify(task.recommendedStrategies) : null,
      task.resources ? JSON.stringify(task.resources) : null,
      task.status || 'queued',
    ],
  );
}

async function recordHealingTaskFile(task) {
  const store = await readJson(HEALING_PATH, {});
  store[task.id] = {
    ...task,
    createdAt: store[task.id]?.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await writeJson(HEALING_PATH, store);
}

async function recordHealingTask(task) {
  if (aiFiDb.enabled) {
    await recordHealingTaskDb(task);
    return;
  }
  await recordHealingTaskFile(task);
}

async function updateHealingTaskStatusDb(taskId, updates) {
  const fields = [];
  const values = [];
  let idx = 1;

  if (updates.status) {
    fields.push(`status = $${idx++}`);
    values.push(updates.status);
  }
  if (updates.recommendedStrategies) {
    fields.push(`recommended_strategies = $${idx++}::jsonb`);
    values.push(JSON.stringify(updates.recommendedStrategies));
  }
  if (updates.resources) {
    fields.push(`resources = $${idx++}::jsonb`);
    values.push(JSON.stringify(updates.resources));
  }
  if (updates.queue) {
    fields.push(`queue_snapshot = $${idx++}::jsonb`);
    values.push(JSON.stringify(updates.queue));
  }
  if (fields.length === 0) return;
  fields.push(`updated_at = NOW()`);

  values.push(taskId);

  await aiFiDb.pool.query(
    `
      UPDATE ai_fi_healing_tasks
      SET ${fields.join(', ')}
      WHERE id = $${values.length}
    `,
    values,
  );
}

async function updateHealingTaskStatusFile(taskId, updates) {
  const store = await readJson(HEALING_PATH, {});
  if (!store[taskId]) return;
  store[taskId] = {
    ...store[taskId],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await writeJson(HEALING_PATH, store);
}

async function updateHealingTaskStatus(taskId, updates) {
  if (aiFiDb.enabled) {
    await updateHealingTaskStatusDb(taskId, updates);
    return;
  }
  await updateHealingTaskStatusFile(taskId, updates);
}

async function getHealingTasksDb(tenantId, limit = 20) {
  const result = await aiFiDb.pool.query(
    `
      SELECT * FROM ai_fi_healing_tasks
      WHERE tenant_id = $1
      ORDER BY created_at DESC
      LIMIT $2
    `,
    [tenantId, limit],
  );
  return result.rows.map((row) => ({
    id: row.id,
    tenantId: row.tenant_id,
    issueType: row.issue_type,
    condition: row.condition,
    severity: row.severity,
    priority: row.priority,
    description: row.description,
    systemContext: row.system_context || undefined,
    queue: row.queue_snapshot || undefined,
    recommendedStrategies: row.recommended_strategies || undefined,
    resources: row.resources || undefined,
    status: row.status,
    createdAt: row.created_at ? row.created_at.toISOString() : null,
    updatedAt: row.updated_at ? row.updated_at.toISOString() : null,
  }));
}

async function getHealingTasksFile(tenantId, limit = 20) {
  const store = await readJson(HEALING_PATH, {});
  return Object.values(store)
    .filter((task) => task.tenantId === tenantId)
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, limit);
}

async function getHealingTasks(tenantId = 'global', limit = 20) {
  if (aiFiDb.enabled) {
    return getHealingTasksDb(tenantId, limit);
  }
  return getHealingTasksFile(tenantId, limit);
}

async function recordOpsEventDb(type, payload) {
  await aiFiDb.pool.query(
    `
      INSERT INTO ai_fi_ops_events (event_type, tenant_id, payload)
      VALUES ($1, $2, $3::jsonb)
    `,
    [type, payload?.tenantId || null, payload ? JSON.stringify(payload) : null],
  );
}

async function recordOpsEventFile(type, payload) {
  await ensureDir();
  const line = JSON.stringify({
    type,
    payload,
    at: new Date().toISOString(),
  });
  await fs.appendFile(OPS_EVENTS_PATH, `${line}\n`);
}

async function recordOpsEvent(type, payload = {}) {
  if (aiFiDb.enabled) {
    await recordOpsEventDb(type, payload);
    return;
  }
  await recordOpsEventFile(type, payload);
}

module.exports = {
  logMessage,
  getMessages,
  upsertConnectorState,
  listConnectorStates,
  disconnectConnectorState,
  recordHealingTask,
  updateHealingTaskStatus,
  getHealingTasks,
  recordOpsEvent,
};
