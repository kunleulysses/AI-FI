const aiFiStore = require('./aiFiStore.cjs');

const CONNECTOR_DEFINITIONS = [
  {
    id: 'twilio',
    name: 'Twilio SMS',
    category: 'Messaging',
    description: 'Send and receive SMS with full policy + healing coverage.',
    docsUrl: 'https://www.twilio.com/docs',
    fields: [
      { id: 'accountSid', label: 'Account SID' },
      { id: 'authToken', label: 'Auth Token' },
      { id: 'phoneNumber', label: 'Phone Number' },
    ],
  },
  {
    id: 'sendgrid',
    name: 'SendGrid Email',
    category: 'Messaging',
    description: 'Transactional and marketing email delivery with policy guardrails.',
    docsUrl: 'https://docs.sendgrid.com/',
    fields: [{ id: 'apiKey', label: 'API Key' }],
  },
  {
    id: 'gmail',
    name: 'Gmail OAuth',
    category: 'Email Intake',
    description: 'Pull Gmail threads for Living Memory + healing triggers.',
    docsUrl: 'https://developers.google.com/gmail/api',
    fields: [
      { id: 'clientId', label: 'OAuth Client ID' },
      { id: 'clientSecret', label: 'OAuth Client Secret' },
      { id: 'refreshToken', label: 'Refresh Token' },
    ],
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'Messaging',
    description: 'Send AI-Fi alerts + policy violations to Slack channels.',
    docsUrl: 'https://api.slack.com/',
    fields: [{ id: 'webhookUrl', label: 'Incoming Webhook URL' }],
  },
  {
    id: 'tiktok',
    name: 'TikTok Creative',
    category: 'Social',
    description: 'Pipe TikTok leads + comments into the Living Memory.',
    docsUrl: 'https://ads.tiktok.com/marketing_api',
    fields: [
      { id: 'accessToken', label: 'Access Token' },
    ],
  },
  {
    id: 'zoom',
    name: 'Zoom Meetings',
    category: 'Scheduling',
    description: 'Auto-create Zoom meetings for client prep.',
    docsUrl: 'https://marketplace.zoom.us/docs/guides/build/server-to-server-oauth-app',
    fields: [
      { id: 'accountId', label: 'Account ID' },
      { id: 'clientId', label: 'Client ID' },
      { id: 'clientSecret', label: 'Client Secret' },
    ],
  },
  {
    id: 'calendly',
    name: 'Calendly',
    category: 'Scheduling',
    description: 'Generate scheduling links for follow-up meetings.',
    docsUrl: 'https://developer.calendly.com/',
    fields: [
      { id: 'accessToken', label: 'Personal Access Token' },
      { id: 'userUri', label: 'User URI' },
    ],
  },
];

function maskConfig(config = {}) {
  const masked = {};
  Object.entries(config).forEach(([key, value]) => {
    if (!value) {
      masked[key] = value;
    } else if (String(value).length <= 4) {
      masked[key] = '*'.repeat(String(value).length);
    } else {
      const stringValue = String(value);
      masked[key] = `${stringValue.slice(0, 2)}****${stringValue.slice(-2)}`;
    }
  });
  return masked;
}

async function listConnectors(tenantId = 'global') {
  const tenantConnectors = await aiFiStore.listConnectorStates(tenantId);

  return CONNECTOR_DEFINITIONS.map((definition) => {
    const state = tenantConnectors[definition.id];
    return {
      ...definition,
      status: state?.status || 'disconnected',
      connectedAt: state?.connectedAt,
      maskedConfig: state?.config ? maskConfig(state.config) : null,
    };
  });
}

async function connectConnector(tenantId = 'global', connectorId, config = {}) {
  const definition = CONNECTOR_DEFINITIONS.find((item) => item.id === connectorId);
  if (!definition) {
    throw new Error(`Unknown connector: ${connectorId}`);
  }

  await aiFiStore.upsertConnectorState(tenantId, connectorId, {
    status: 'connected',
    config,
    connectedAt: new Date().toISOString(),
    disconnectedAt: null,
  });
  return listConnectors(tenantId);
}

async function disconnectConnector(tenantId = 'global', connectorId) {
  await aiFiStore.disconnectConnectorState(tenantId, connectorId);
  return listConnectors(tenantId);
}

module.exports = {
  listConnectors,
  connectConnector,
  disconnectConnector,
  CONNECTOR_DEFINITIONS,
};
