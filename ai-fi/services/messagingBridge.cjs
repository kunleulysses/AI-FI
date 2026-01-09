let storage = null;
try {
  // eslint-disable-next-line global-require, import/no-dynamic-require
  storage = require('../../server/storage.cjs')?.storage || null;
} catch {
  try {
    // eslint-disable-next-line global-require, import/no-dynamic-require
    storage = require('../../server/storage')?.storage || null;
  } catch {
    storage = null;
  }
}
const inboxRouter = require('./inboxRouter.cjs');
const transportOrchestrator = require('./transportOrchestrator.cjs');
const opsTelemetry = require('./opsTelemetry.cjs');
const consciousnessBridge = require('./consciousnessBridge.cjs');
const aiFiStore = require('./aiFiStore.cjs');

async function resolveTenantId({ phoneNumber, email }) {
  try {
    if (phoneNumber && storage?.getUserByPhoneNumber) {
      const user = await storage.getUserByPhoneNumber(phoneNumber);
      if (user?.tenantId) return user.tenantId;
    }
    if (email && storage?.getUserByEmail) {
      const user = await storage.getUserByEmail(email);
      if (user?.tenantId) return user.tenantId;
    }
  } catch (error) {
    console.warn('[MessagingBridge] Tenant lookup failed:', error.message);
  }
  return 'global';
}

class MessagingBridge {
  async sendSms({ to, body, tenantId }) {
    if (!to || !body) throw new Error('Phone number and body required');
    const resolvedTenant = tenantId || 'global';
    console.log(`[Messaging] Sending SMS to ${to} for tenant ${resolvedTenant}`);

    const client = await transportOrchestrator.getClient('sms', resolvedTenant);
    const result = await client.send({ to, body });

    const entry = await aiFiStore.logMessage({
      tenantId: resolvedTenant,
      channel: 'sms',
      direction: 'outbound',
      from: client.fromPhone || null,
      to,
      body,
      status: result?.status || 'sent',
      provider: result?.provider || 'unknown',
      metadata: { sid: result?.id || null },
    });

    opsTelemetry
      .recordEvent('sms_outbound', {
        tenantId: resolvedTenant,
        to,
        provider: entry.provider,
      })
      .catch(() => {});

    return entry;
  }

  async sendEmail({ to, subject, body, tenantId }) {
    if (!to || !subject || !body) throw new Error('Email, subject, and body required');
    const resolvedTenant = tenantId || 'global';
    console.log(`[Messaging] Sending Email to ${to} for tenant ${resolvedTenant}`);

    const client = await transportOrchestrator.getClient('email', resolvedTenant);
    const result = await client.send({ to, subject, body });

    const entry = await aiFiStore.logMessage({
      tenantId: resolvedTenant,
      channel: 'email',
      direction: 'outbound',
      from: result?.from || null,
      to,
      subject,
      body,
      status: result?.status || 'sent',
      provider: result?.provider || 'unknown',
      metadata: { messageId: result?.id || null },
    });

    opsTelemetry
      .recordEvent('email_outbound', {
        tenantId: resolvedTenant,
        to,
        provider: entry.provider,
      })
      .catch(() => {});

    return entry;
  }

  async recordInbound({ tenantId, channel, from, to, subject, body }) {
    if (!channel || !from) throw new Error('Channel and sender are required');
    let resolvedTenant = tenantId;
    if (!resolvedTenant) {
      resolvedTenant = await resolveTenantId({
        phoneNumber: channel === 'sms' ? from : undefined,
        email: channel === 'email' ? from : undefined,
      });
    }

    const sentiment = await consciousnessBridge.analyzeSentiment(body || '');

    const entry = await aiFiStore.logMessage({
      tenantId: resolvedTenant,
      channel,
      direction: 'inbound',
      from,
      to,
      subject: subject || '(no subject)',
      body,
      status: 'received',
      sentiment,
    });

    console.log(`[Messaging] Inbound ${channel} recorded from ${from}`);

    try {
      await inboxRouter.routeInboundMessage({
        tenantId: resolvedTenant,
        channel,
        from,
        to,
        subject,
        body,
        sentiment,
      });
    } catch (error) {
      console.error('[Messaging] Failed to route inbound message:', error);
    }

    opsTelemetry
      .recordEvent('message_inbound', {
        tenantId: resolvedTenant,
        channel,
        from,
        sentiment: sentiment?.emotion,
      })
      .catch(() => {});

    return entry;
  }

  async getOverview(tenantId) {
    const resolvedTenant = tenantId || 'global';
    const [sms, email] = await Promise.all([
      aiFiStore.getMessages(resolvedTenant, 'sms', 20),
      aiFiStore.getMessages(resolvedTenant, 'email', 20),
    ]);
    return { sms, email };
  }
}

module.exports = new MessagingBridge();
