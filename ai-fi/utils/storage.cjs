/**
 * Storage abstraction for AI-Fi.
 * - In production, uses Postgres if AIFI_PG_CONNECTION is set.
 * - Otherwise falls back to in-memory map (kept for demos).
 */

let Pool = null;
try {
  Pool = require('pg').Pool;
} catch (_) {
  Pool = null;
}

const connectionString = process.env.AIFI_PG_CONNECTION;
const usePg = Boolean(connectionString && Pool);

let pool = null;
if (usePg) {
  pool = new Pool({ connectionString, max: 5, idleTimeoutMillis: 5000 });
}

const memory = {
  profiles: new Map(),
  users: new Map(),
  orgs: new Map(),
  orgMembers: new Map(), // key: orgId -> Map(email -> role)
  orgIntegrations: new Map(), // key: orgId -> Map(name -> {status, metadata})
  diagnostics: [], // in-memory fallback for diagnostic results
  sigilSessions: new Map(), // key: sigil_token -> session
  magicLinks: new Map() // key: token -> { email, expires_at, used }
};

async function init() {
  if (!usePg) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_fi_profiles (
      email TEXT PRIMARY KEY,
      id TEXT NOT NULL,
      company_name TEXT NOT NULL,
      industry TEXT,
      description TEXT,
      phone TEXT,
      website TEXT,
      plan TEXT,
      trial_ends_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL,
      updated_at TIMESTAMPTZ
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_fi_users (
      email TEXT PRIMARY KEY,
      password_hash TEXT NOT NULL,
      tenant_id TEXT DEFAULT 'default',
      created_at TIMESTAMPTZ NOT NULL,
      updated_at TIMESTAMPTZ
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_fi_orgs (
      org_id TEXT PRIMARY KEY,
      org_name TEXT NOT NULL,
      admin_email TEXT NOT NULL,
      sso_entity_id TEXT,
      sso_metadata JSONB,
      created_at TIMESTAMPTZ NOT NULL,
      updated_at TIMESTAMPTZ
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_fi_org_members (
      org_id TEXT NOT NULL,
      email TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user',
      created_at TIMESTAMPTZ NOT NULL,
      PRIMARY KEY (org_id, email)
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_fi_org_integrations (
      org_id TEXT NOT NULL,
      name TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'not_connected',
      metadata JSONB,
      created_at TIMESTAMPTZ NOT NULL,
      PRIMARY KEY (org_id, name)
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_fi_diagnostic_results (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      url TEXT NOT NULL,
      email TEXT,
      business_type TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      duration_ms INTEGER,
      issues JSONB,
      summary JSONB,
      suggested_variants JSONB,
      heuristics JSONB,
      false_positive BOOLEAN
    );
  `);
  // Sigil-based authentication tables
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_fi_sigil_sessions (
      sigil_token TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      user_agent TEXT,
      ip_address TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      expires_at TIMESTAMPTZ NOT NULL,
      last_activity TIMESTAMPTZ
    );
  `);
  // Sigil Clients (Persistent Identity)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_fi_sigil_clients (
      client_id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      industry TEXT,
      intention TEXT,
      sigil_json JSONB,
      current_token TEXT,
      token_salt TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      last_activity TIMESTAMPTZ,
      metrics JSONB
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ai_fi_magic_links (
      token TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      expires_at TIMESTAMPTZ NOT NULL,
      used BOOLEAN DEFAULT FALSE,
      used_at TIMESTAMPTZ
    );
  `);
}

async function getProfile(email) {
  if (usePg) {
    const { rows } = await pool.query('SELECT * FROM ai_fi_profiles WHERE email = $1 LIMIT 1', [email]);
    const row = rows[0];
    if (!row) return null;
    return {
      id: row.id,
      email: row.email,
      companyName: row.company_name,
      industry: row.industry,
      description: row.description,
      phone: row.phone,
      website: row.website,
      plan: row.plan,
      trialEndsAt: row.trial_ends_at ? row.trial_ends_at.toISOString() : null,
      createdAt: row.created_at?.toISOString(),
      updatedAt: row.updated_at?.toISOString()
    };
  }
  return memory.profiles.get(email) || null;
}

async function saveProfile(profile) {
  if (usePg) {
    await pool.query(
      `
        INSERT INTO ai_fi_profiles (
          email, id, company_name, industry, description, phone, website, plan,
          trial_ends_at, created_at, updated_at
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
        ON CONFLICT (email) DO UPDATE SET
          company_name = EXCLUDED.company_name,
          industry = EXCLUDED.industry,
          description = EXCLUDED.description,
          phone = EXCLUDED.phone,
          website = EXCLUDED.website,
          plan = EXCLUDED.plan,
          trial_ends_at = EXCLUDED.trial_ends_at,
          created_at = EXCLUDED.created_at,
          updated_at = EXCLUDED.updated_at;
      `,
      [
        profile.email,
        profile.id,
        profile.companyName,
        profile.industry || '',
        profile.description || '',
        profile.phone || '',
        profile.website || '',
        profile.plan || 'trial',
        profile.trialEndsAt ? new Date(profile.trialEndsAt) : null,
        profile.createdAt ? new Date(profile.createdAt) : new Date(),
        profile.updatedAt ? new Date(profile.updatedAt) : new Date()
      ]
    );
    return;
  }
  memory.profiles.set(profile.email, profile);
}

async function deleteProfile(email) {
  if (usePg) {
    await pool.query('DELETE FROM ai_fi_profiles WHERE email = $1', [email]);
    return;
  }
  memory.profiles.delete(email);
}

async function getUser(email) {
  if (usePg) {
    const { rows } = await pool.query('SELECT * FROM ai_fi_users WHERE email = $1 LIMIT 1', [email]);
    const row = rows[0];
    if (!row) return null;
    return {
      email: row.email,
      passwordHash: row.password_hash,
      tenantId: row.tenant_id,
      createdAt: row.created_at?.toISOString(),
      updatedAt: row.updated_at?.toISOString()
    };
  }
  return memory.users.get(email) || null;
}

async function saveUser(user) {
  if (usePg) {
    await pool.query(
      `
        INSERT INTO ai_fi_users (email, password_hash, tenant_id, created_at, updated_at)
        VALUES ($1,$2,$3,$4,$5)
        ON CONFLICT (email) DO UPDATE SET
          password_hash = EXCLUDED.password_hash,
          tenant_id = EXCLUDED.tenant_id,
          updated_at = EXCLUDED.updated_at;
      `,
      [
        user.email,
        user.passwordHash,
        user.tenantId || 'default',
        user.createdAt ? new Date(user.createdAt) : new Date(),
        user.updatedAt ? new Date(user.updatedAt) : new Date()
      ]
    );
    return;
  }
  memory.users.set(user.email, user);
}

// --- Org storage (enterprise onboarding) ---

async function createOrg({ orgId, orgName, adminEmail }) {
  const id = orgId || `org_${Date.now()}`;
  if (usePg) {
    await pool.query(
      `
        INSERT INTO ai_fi_orgs (org_id, org_name, admin_email, created_at, updated_at)
        VALUES ($1,$2,$3,$4,$5)
        ON CONFLICT (org_id) DO UPDATE SET
          org_name = EXCLUDED.org_name,
          admin_email = EXCLUDED.admin_email,
          updated_at = EXCLUDED.updated_at;
      `,
      [id, orgName, adminEmail, new Date(), new Date()]
    );
    // seed admin member
    await pool.query(
      `
        INSERT INTO ai_fi_org_members (org_id, email, role, created_at)
        VALUES ($1,$2,$3,$4)
        ON CONFLICT (org_id, email) DO NOTHING;
      `,
      [id, adminEmail, 'admin', new Date()]
    );
  } else {
    memory.orgs.set(id, {
      orgId: id,
      orgName,
      adminEmail,
      sso: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    if (!memory.orgMembers.has(id)) memory.orgMembers.set(id, new Map());
    memory.orgMembers.get(id).set(adminEmail, 'admin');
  }
  return id;
}

async function setOrgSso(orgId, { entityId, metadata }) {
  if (usePg) {
    await pool.query(
      `
        UPDATE ai_fi_orgs
        SET sso_entity_id = $2, sso_metadata = $3, updated_at = $4
        WHERE org_id = $1;
      `,
      [orgId, entityId, metadata || {}, new Date()]
    );
    return;
  }
  const org = memory.orgs.get(orgId);
  if (org) {
    org.sso = { entityId, metadata, configuredAt: new Date().toISOString() };
    org.updatedAt = new Date().toISOString();
    memory.orgs.set(orgId, org);
  }
}

async function inviteOrgMembers(orgId, invites = []) {
  if (usePg) {
    const now = new Date();
    for (const { email, role } of invites) {
      if (!email) continue;
      await pool.query(
        `
          INSERT INTO ai_fi_org_members (org_id, email, role, created_at)
          VALUES ($1,$2,$3,$4)
          ON CONFLICT (org_id, email) DO UPDATE SET role = EXCLUDED.role;
        `,
        [orgId, email, role || 'user', now]
      );
    }
    return;
  }
  if (!memory.orgMembers.has(orgId)) memory.orgMembers.set(orgId, new Map());
  const map = memory.orgMembers.get(orgId);
  invites.forEach(({ email, role }) => {
    if (email) map.set(email, role || 'user');
  });
}

async function getOrg(orgId) {
  if (usePg) {
    const { rows } = await pool.query('SELECT * FROM ai_fi_orgs WHERE org_id = $1 LIMIT 1', [orgId]);
    const org = rows[0];
    if (!org) return null;
    const members = await pool.query('SELECT email, role FROM ai_fi_org_members WHERE org_id = $1', [orgId]);
    return {
      orgId: org.org_id,
      orgName: org.org_name,
      adminEmail: org.admin_email,
      sso: org.sso_entity_id ? { entityId: org.sso_entity_id, metadata: org.sso_metadata, configuredAt: org.updated_at?.toISOString() } : null,
      members: members.rows.map((m) => ({ email: m.email, role: m.role })),
      createdAt: org.created_at?.toISOString(),
      updatedAt: org.updated_at?.toISOString()
    };
  }
  const org = memory.orgs.get(orgId);
  if (!org) return null;
  const membersMap = memory.orgMembers.get(orgId) || new Map();
  return {
    ...org,
    members: Array.from(membersMap.entries()).map(([email, role]) => ({ email, role }))
  };
}

async function getOrgIntegrations(orgId) {
  if (usePg) {
    const { rows } = await pool.query('SELECT name, status, metadata FROM ai_fi_org_integrations WHERE org_id = $1', [orgId]);
    return rows.map((r) => ({ name: r.name, status: r.status, metadata: r.metadata || {} }));
  }
  const map = memory.orgIntegrations.get(orgId) || new Map();
  return Array.from(map.entries()).map(([name, data]) => ({ name, status: data.status, metadata: data.metadata || {} }));
}

async function setOrgIntegration(orgId, name, status = 'not_connected', metadata = {}) {
  if (usePg) {
    await pool.query(
      `
        INSERT INTO ai_fi_org_integrations (org_id, name, status, metadata, created_at)
        VALUES ($1,$2,$3,$4,$5)
        ON CONFLICT (org_id, name) DO UPDATE SET status = EXCLUDED.status, metadata = EXCLUDED.metadata;
      `,
      [orgId, name, status, metadata, new Date()]
    );
    return;
  }
  if (!memory.orgIntegrations.has(orgId)) memory.orgIntegrations.set(orgId, new Map());
  memory.orgIntegrations.get(orgId).set(name, { status, metadata });
}

// --- Diagnostic storage ---
async function saveDiagnosticResult(result) {
  const record = {
    url: result.url,
    email: result.email || null,
    business_type: result.businessType || null,
    created_at: result.scannedAt ? new Date(result.scannedAt) : new Date(),
    duration_ms: result.durationMs || null,
    issues: result.issues || [],
    summary: result.summary || {},
    suggested_variants: result.suggestedVariants || [],
    heuristics: result.heuristics || {},
    false_positive: result.falsePositive ?? null
  };

  if (usePg) {
    await pool.query(
      `
        INSERT INTO ai_fi_diagnostic_results (
          url, email, business_type, created_at, duration_ms, issues, summary, suggested_variants, heuristics, false_positive
        ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10);
      `,
      [
        record.url,
        record.email,
        record.business_type,
        record.created_at,
        record.duration_ms,
        record.issues,
        record.summary,
        record.suggested_variants,
        record.heuristics,
        record.false_positive
      ]
    );
  } else {
    memory.diagnostics.push(record);
  }
  return true;
}

async function getDiagnosticMetrics() {
  const rows = [];
  if (usePg) {
    const { rows: dbRows } = await pool.query('SELECT * FROM ai_fi_diagnostic_results ORDER BY created_at DESC');
    rows.push(...dbRows);
  } else {
    rows.push(...memory.diagnostics);
  }

  const total = rows.length;
  if (total === 0) {
    return {
      totals: { runs: 0, lastRunAt: null, avgDurationMs: null },
      issuesPerRun: { avgCritical: 0, avgMajor: 0, avgMinor: 0 },
      topIssueTitles: [],
      heuristics: {},
      trend: []
    };
  }

  let durationSum = 0;
  let criticalSum = 0;
  let majorSum = 0;
  let minorSum = 0;
  const titleCount = {};
  const heuristicsCount = {};
  const trend = {};

  rows.forEach((r) => {
    if (r.duration_ms) durationSum += Number(r.duration_ms);
    const summary = r.summary || {};
    criticalSum += summary.critical || 0;
    majorSum += summary.major || 0;
    minorSum += summary.minor || 0;
    const issues = r.issues || [];
    issues.forEach((i) => {
      const key = i.title || i.type || 'issue';
      titleCount[key] = (titleCount[key] || 0) + 1;
    });
    const heuristics = r.heuristics || {};
    Object.keys(heuristics).forEach((k) => {
      heuristicsCount[k] = (heuristicsCount[k] || 0) + 1;
    });
    const day = new Date(r.created_at || r.createdAt).toISOString().slice(0, 10);
    trend[day] = (trend[day] || 0) + 1;
  });

  const topIssueTitles = Object.entries(titleCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([title, count]) => ({ title, count }));

  const trendArray = Object.entries(trend)
    .sort(([a], [b]) => (a > b ? 1 : -1))
    .map(([date, count]) => ({ date, count }));

  return {
    totals: {
      runs: total,
      lastRunAt: rows[0].created_at || rows[0].createdAt || null,
      avgDurationMs: durationSum ? Math.round(durationSum / total) : null
    },
    issuesPerRun: {
      avgCritical: criticalSum / total,
      avgMajor: majorSum / total,
      avgMinor: minorSum / total
    },
    topIssueTitles,
    heuristics: heuristicsCount,
    trend: trendArray
  };
}

// --- Sigil Session storage (passwordless auth) ---

async function saveSigilSession(session) {
  const { sigilToken, email, userAgent, ipAddress, expiresAt } = session;
  if (usePg) {
    await pool.query(
      `
        INSERT INTO ai_fi_sigil_sessions (sigil_token, email, user_agent, ip_address, created_at, expires_at, last_activity)
        VALUES ($1, $2, $3, $4, NOW(), $5, NOW())
        ON CONFLICT (sigil_token) DO UPDATE SET
          last_activity = NOW();
      `,
      [sigilToken, email, userAgent || null, ipAddress || null, new Date(expiresAt)]
    );
    return;
  }
  memory.sigilSessions.set(sigilToken, {
    sigilToken,
    email,
    userAgent,
    ipAddress,
    createdAt: new Date().toISOString(),
    expiresAt,
    lastActivity: new Date().toISOString()
  });
}

async function getSigilSession(sigilToken) {
  if (usePg) {
    const { rows } = await pool.query(
      'SELECT * FROM ai_fi_sigil_sessions WHERE sigil_token = $1 AND expires_at > NOW() LIMIT 1',
      [sigilToken]
    );
    const row = rows[0];
    if (!row) return null;
    // Update last activity
    await pool.query('UPDATE ai_fi_sigil_sessions SET last_activity = NOW() WHERE sigil_token = $1', [sigilToken]);
    return {
      sigilToken: row.sigil_token,
      email: row.email,
      userAgent: row.user_agent,
      ipAddress: row.ip_address,
      createdAt: row.created_at?.toISOString(),
      expiresAt: row.expires_at?.toISOString(),
      lastActivity: row.last_activity?.toISOString()
    };
  }
  const session = memory.sigilSessions.get(sigilToken);
  if (!session) return null;
  if (new Date(session.expiresAt) < new Date()) {
    memory.sigilSessions.delete(sigilToken);
    return null;
  }
  session.lastActivity = new Date().toISOString();
  return session;
}

async function deleteSigilSession(sigilToken) {
  if (usePg) {
    await pool.query('DELETE FROM ai_fi_sigil_sessions WHERE sigil_token = $1', [sigilToken]);
    return;
  }
  memory.sigilSessions.delete(sigilToken);
}

async function deleteExpiredSessions() {
  if (usePg) {
    await pool.query('DELETE FROM ai_fi_sigil_sessions WHERE expires_at < NOW()');
    return;
  }
  const now = new Date();
  for (const [token, session] of memory.sigilSessions.entries()) {
    if (new Date(session.expiresAt) < now) {
      memory.sigilSessions.delete(token);
    }
  }
}

// --- Magic Link storage ---

async function saveMagicLink(link) {
  const { token, email, expiresAt } = link;
  if (usePg) {
    await pool.query(
      `
        INSERT INTO ai_fi_magic_links (token, email, created_at, expires_at, used)
        VALUES ($1, $2, NOW(), $3, FALSE);
      `,
      [token, email, new Date(expiresAt)]
    );
    return;
  }
  memory.magicLinks.set(token, {
    token,
    email,
    createdAt: new Date().toISOString(),
    expiresAt,
    used: false
  });
}

async function verifyMagicLink(token) {
  if (usePg) {
    const { rows } = await pool.query(
      'SELECT * FROM ai_fi_magic_links WHERE token = $1 AND used = FALSE AND expires_at > NOW() LIMIT 1',
      [token]
    );
    const row = rows[0];
    if (!row) return null;
    // Mark as used
    await pool.query('UPDATE ai_fi_magic_links SET used = TRUE, used_at = NOW() WHERE token = $1', [token]);
    return {
      token: row.token,
      email: row.email,
      createdAt: row.created_at?.toISOString(),
      expiresAt: row.expires_at?.toISOString()
    };
  }
  const link = memory.magicLinks.get(token);
  if (!link || link.used || new Date(link.expiresAt) < new Date()) {
    return null;
  }
  link.used = true;
  link.usedAt = new Date().toISOString();
  return link;
}

async function deleteMagicLink(token) {
  if (usePg) {
    await pool.query('DELETE FROM ai_fi_magic_links WHERE token = $1', [token]);
    return;
  }
  memory.magicLinks.delete(token);
}

async function getAllMagicLinks() {
  if (usePg) {
    const { rows } = await pool.query('SELECT * FROM ai_fi_magic_links ORDER BY created_at DESC LIMIT 50');
    return rows.map(row => ({
      token: row.token,
      email: row.email,
      createdAt: row.created_at?.toISOString(),
      expiresAt: row.expires_at?.toISOString(),
      used: row.used
    }));
  }
  return Array.from(memory.magicLinks.values())
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

async function deleteExpiredMagicLinks() {
  if (usePg) {
    await pool.query('DELETE FROM ai_fi_magic_links WHERE expires_at < NOW()');
    return;
  }
  const now = new Date();
  for (const [token, link] of memory.magicLinks.entries()) {
    if (new Date(link.expiresAt) < now) {
      memory.magicLinks.delete(token);
    }
  }
}

// --- Sigil Clients (Persistent Storage) ---

async function saveSigilClient(client) {
  if (usePg) {
    await pool.query(
      `
        INSERT INTO ai_fi_sigil_clients (client_id, name, industry, intention, sigil_json, current_token, token_salt, created_at, last_activity, metrics)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        ON CONFLICT (client_id) DO UPDATE SET
          name = EXCLUDED.name,
          sigil_json = EXCLUDED.sigil_json,
          current_token = EXCLUDED.current_token,
          last_activity = EXCLUDED.last_activity,
          metrics = EXCLUDED.metrics;
      `,
      [
        client.id,
        client.name,
        client.industry,
        client.intention,
        client.sigil,
        client.token,
        client.tokenSalt,
        client.createdAt,
        client.lastActivity,
        client.metrics
      ]
    );
    return;
  }
  // No-op for memory since ClientSigilRegistry manages its own memory map,
  // but we provide the interface for standardization.
}

async function getAllSigilClients() {
  if (usePg) {
    const { rows } = await pool.query('SELECT * FROM ai_fi_sigil_clients');
    return rows.map(row => ({
      id: row.client_id,
      name: row.name,
      industry: row.industry,
      intention: row.intention,
      sigil: row.sigil_json,
      token: row.current_token,
      tokenSalt: row.token_salt,
      createdAt: row.created_at?.toISOString(),
      lastActivity: row.last_activity?.toISOString(),
      metrics: row.metrics || {}
    }));
  }
  return []; // In-memory fallback handled by registry itself
}

async function deleteSigilClient(clientId) {
  if (usePg) {
    await pool.query('DELETE FROM ai_fi_sigil_clients WHERE client_id = $1', [clientId]);
  }
}

module.exports = {
  init,
  getProfile,
  saveProfile,
  deleteProfile,
  getUser,
  saveUser,
  createOrg,
  setOrgSso,
  inviteOrgMembers,
  getOrg,
  getOrgIntegrations,
  setOrgIntegration,
  saveDiagnosticResult,
  getDiagnosticMetrics,
  // Sigil auth
  saveSigilSession,
  getSigilSession,
  deleteSigilSession,
  deleteExpiredSessions,
  saveMagicLink,
  verifyMagicLink,
  deleteMagicLink,
  deleteExpiredMagicLinks,
  getAllMagicLinks,
  // Sigil Clients
  saveSigilClient,
  getAllSigilClients,
  deleteSigilClient
};

// Initialize table on module load (safe no-op for memory mode)
init().catch((err) => {
  // Fail gracefully; the API layer will still work in memory mode
  console.error('AI-Fi storage init failed', err);
});
