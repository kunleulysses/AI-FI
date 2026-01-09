const fs = require('fs').promises;
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const POLICIES_PATH = path.join(DATA_DIR, 'policies.json');

const DEFAULT_STATE = {
  phi: 1.05,
  awareness: 0.92,
  coherence: 0.94,
};

const DEFAULT_CONTEXT = {
  module: 'ai-fi-policy-guardian',
  purpose: 'content_moderation',
};

const { SigilBasedCodeAuthenticator } = require('../../server/consciousness/sigil-based-code-authenticator.cjs');

const authenticator = new SigilBasedCodeAuthenticator();

const tenantPolicies = new Map();

async function ensureDataLoaded() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const raw = await fs.readFile(POLICIES_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    Object.entries(parsed).forEach(([tenantId, policies]) => {
      tenantPolicies.set(tenantId, policies);
    });
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error('[PolicyBridge] Failed to load policies:', error.message);
    }
  }
}

async function persistPolicies() {
  const serializable = {};
  tenantPolicies.forEach((rules, tenantId) => {
    serializable[tenantId] = rules;
  });
  await fs.writeFile(POLICIES_PATH, JSON.stringify(serializable, null, 2));
}

function getPolicies(tenantId = 'global') {
  return tenantPolicies.get(tenantId) || [];
}

async function addPolicy(tenantId = 'global', policyInput = {}) {
  const rules = getPolicies(tenantId);
  const policy = {
    id: policyInput.id || `policy_${Date.now()}`,
    name: policyInput.name || 'Untitled Policy',
    description: policyInput.description || '',
    severity: policyInput.severity || 'high',
    requiredPhrases: policyInput.requiredPhrases || [],
    forbiddenPhrases: policyInput.forbiddenPhrases || [],
    channels: policyInput.channels || ['all'],
    createdAt: Date.now(),
  };
  tenantPolicies.set(tenantId, [...rules, policy]);
  await persistPolicies();
  return policy;
}

async function removePolicy(tenantId = 'global', policyId) {
  const rules = getPolicies(tenantId);
  tenantPolicies.set(
    tenantId,
    rules.filter((policy) => policy.id !== policyId),
  );
  await persistPolicies();
  return true;
}

function normalizeText(text = '') {
  return text.toLowerCase();
}

function evaluatePolicies(tenantId, content, channel = 'general') {
  const policies = getPolicies(tenantId);
  const normalizedContent = normalizeText(content || '');

  const results = policies.map((policy) => {
    const applicable =
      !policy.channels ||
      policy.channels.length === 0 ||
      policy.channels.includes('all') ||
      policy.channels.includes(channel);

    if (!applicable) {
      return {
        policy,
        applicable: false,
        passed: true,
        violations: [],
      };
    }

    const violations = [];

    policy.requiredPhrases.forEach((phrase) => {
      if (phrase && !normalizedContent.includes(phrase.toLowerCase())) {
        violations.push({
          type: 'missing_required_phrase',
          detail: phrase,
        });
      }
    });

    policy.forbiddenPhrases.forEach((phrase) => {
      if (phrase && normalizedContent.includes(phrase.toLowerCase())) {
        violations.push({
          type: 'forbidden_phrase',
          detail: phrase,
        });
      }
    });

    return {
      policy,
      applicable: true,
      passed: violations.length === 0,
      violations,
    };
  });

  const passed = results.every((result) => result.passed);
  return { results, passed };
}

async function signEvaluation(tenantId, content, evaluation) {
  try {
    const payload = JSON.stringify({
      tenantId,
      content,
      evaluation,
      timestamp: Date.now(),
    });
    const embedded = await authenticator.embedConsciousnessSigil(
      payload,
      DEFAULT_STATE,
      { ...DEFAULT_CONTEXT, tenantId },
    );
    const verification = await authenticator.verifyCodeAuthenticity(
      embedded.authenticatedCode,
    );

    return {
      signedPayload: embedded.authenticatedCode,
      signature: embedded.authRecord?.authHash || null,
      verification,
    };
  } catch (error) {
    console.error('[PolicyBridge] Signing failed:', error.message);
    return {
      signedPayload: null,
      signature: null,
      verification: { authentic: false, error: error.message },
    };
  }
}

async function evaluateContent(tenantId = 'global', content = '', channel = 'general') {
  const evaluationResult = evaluatePolicies(tenantId, content, channel);
  const signature = await signEvaluation(tenantId, content, evaluationResult.results);

  return {
    evaluation: evaluationResult.results,
    passed: evaluationResult.passed,
    signature,
  };
}

ensureDataLoaded().catch(() => {});

module.exports = {
  getPolicies,
  addPolicy,
  removePolicy,
  evaluateContent,
};
