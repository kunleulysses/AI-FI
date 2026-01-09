/**
 * Ops Settings
 * Lightweight tenant configuration for the ops/memory/healing features.
 * In production this would be backed by the primary database.
 */

const defaultSettings = {
  memoryEnabled: true,
  memoryRetentionDays: Number(process.env.AI_FI_MEMORY_RETENTION_DAYS || 365),
  healingEnabled: String(process.env.AI_FI_HEALING_ENABLED || 'true').toLowerCase() === 'true',
  defaultSeverity: process.env.AI_FI_HEALING_DEFAULT_SEVERITY || 'high',
  alertEmail: process.env.AI_FI_OPS_ALERT_EMAIL || 'ops@ai-fi.app',
};

const tenantOverrides = new Map();

function getTenantOpsSettings(tenantId = 'global') {
  const overrides = tenantOverrides.get(tenantId) || {};
  return { ...defaultSettings, ...overrides };
}

function setTenantOpsSettings(tenantId, overrides = {}) {
  if (!tenantId) return;
  const current = tenantOverrides.get(tenantId) || {};
  tenantOverrides.set(tenantId, { ...current, ...overrides });
}

module.exports = {
  getTenantOpsSettings,
  setTenantOpsSettings,
};
