const opsBridge = require('./opsIntelligenceBridge.cjs');
const policyBridge = require('./policyBridge.cjs');

const INCIDENT_KEYWORDS = ['outage', 'down', 'incident', 'failure', 'error', 'urgent', 'panic'];
const SUCCESS_KEYWORDS = ['thank', 'great', 'love', 'amazing', 'win'];

function deriveImportance(body = '') {
  const normalized = body.toLowerCase();
  if (INCIDENT_KEYWORDS.some((keyword) => normalized.includes(keyword))) {
    return 'critical';
  }
  if (SUCCESS_KEYWORDS.some((keyword) => normalized.includes(keyword))) {
    return 'high';
  }
  return 'normal';
}

async function routeInboundMessage({
  tenantId = 'global',
  channel = 'sms',
  from,
  to,
  subject,
  body = '',
}) {
  const importance = deriveImportance(body);
  const summary = subject
    ? `[${channel.toUpperCase()}] ${subject}`
    : `[${channel.toUpperCase()}] Message from ${from || 'unknown sender'}`;

  const memoryPayload = {
    summary,
    tenantId,
    type: `inbound_${channel}`,
    emotion: importance === 'critical' ? 'concerned' : 'neutral',
    importance,
    payload: {
      from,
      to,
      subject,
      channel,
    },
  };

  try {
    await opsBridge.recordOperationalMemory(memoryPayload);
  } catch (error) {
    console.error('[InboxRouter] Failed to store living memory entry:', error.message);
  }

  // Automatically request healing if message looks urgent
  if (importance === 'critical') {
    try {
      await opsBridge.requestHealingPlan({
        issueType: 'customer_signal',
        severity: 'critical',
        description: body.slice(0, 500),
        tenantId,
        systemContext: { from, channel },
      });
    } catch (error) {
      console.error('[InboxRouter] Failed to queue healing plan:', error.message);
    }
  }

  // Run policy evaluation for archival purposes
  try {
    await policyBridge.evaluateContent(tenantId, subject ? `${subject}\n${body}` : body, channel);
  } catch (error) {
    console.error('[InboxRouter] Policy evaluation failed:', error.message);
  }
}

module.exports = {
  routeInboundMessage,
};
