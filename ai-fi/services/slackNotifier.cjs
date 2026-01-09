const aiFiStore = require('./aiFiStore.cjs');

const DEFAULT_EVENT_TYPES = [
  'shadow_trade',
  'shadow_balance',
  'trade_executed',
  'trade_blocked',
  'signal_gated',
];

const EVENT_TITLES = {
  shadow_trade: 'Shadow Trade',
  shadow_balance: 'Shadow Balance',
  trade_executed: 'Live Trade Executed',
  trade_blocked: 'Trade Blocked',
  signal_gated: 'Signal Gated',
};

const EVENT_COLORS = {
  shadow_trade: '#7c3aed',
  shadow_balance: '#0ea5e9',
  trade_executed: 'good',
  trade_blocked: 'danger',
  signal_gated: 'warning',
};

function parseEventTypes(value) {
  if (!value) return null;
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function getAllowedEvents() {
  const configured = parseEventTypes(process.env.AIFI_SLACK_EVENTS);
  const events = configured && configured.length > 0 ? configured : DEFAULT_EVENT_TYPES;
  return new Set(events);
}

function shouldNotify(type) {
  return getAllowedEvents().has(type);
}

async function resolveWebhookUrl(tenantId) {
  const envUrl = process.env.AIFI_SLACK_WEBHOOK_URL || process.env.SLACK_WEBHOOK_URL;
  if (envUrl) return envUrl;

  const resolvedTenant = tenantId || 'global';
  const states = await aiFiStore.listConnectorStates(resolvedTenant);
  const slackState = states?.slack;
  if (slackState?.status === 'connected' && slackState?.config?.webhookUrl) {
    return slackState.config.webhookUrl;
  }

  if (resolvedTenant !== 'global') {
    const globalStates = await aiFiStore.listConnectorStates('global');
    const globalSlack = globalStates?.slack;
    if (globalSlack?.status === 'connected' && globalSlack?.config?.webhookUrl) {
      return globalSlack.config.webhookUrl;
    }
  }

  return null;
}

function formatCurrency(value) {
  if (!Number.isFinite(value)) return 'N/A';
  return `$${value.toFixed(2)}`;
}

function formatScore(value) {
  if (!Number.isFinite(value)) return 'N/A';
  return `${Math.round(value)}/100`;
}

function buildPayload(type, payload = {}) {
  const title = EVENT_TITLES[type] || 'AI-Fi Event';
  const fields = [];

  const addField = (label, value, short = true) => {
    if (value === undefined || value === null || value === '') return;
    fields.push({ title: label, value: String(value), short });
  };

  if (type === 'shadow_trade' || type === 'trade_executed') {
    addField('Mode', payload.mode || 'shadow');
    addField('Action', payload.action || payload.side);
    addField('Symbol', payload.symbol);
    addField('Amount', formatCurrency(payload.amount));
    addField('Price', formatCurrency(payload.price));
    if (payload.size) addField('Size', payload.size);
    addField('Reason', payload.reason, false);
    addField('Regime', payload.marketRegime || payload.regime);
    addField('Narrative', payload.narrativeTag || payload.narrative);
    addField('Reliability', formatScore(payload.reliabilityScore));
    addField('Data Health', formatScore(payload.dataHealthScore));
    if (Number.isFinite(payload.rhythmStrength)) {
      const strengthPct = Math.round(payload.rhythmStrength * 100);
      let periodLabel = '';
      if (Number.isFinite(payload.rhythmPeriodSeconds)) {
        periodLabel = `${payload.rhythmPeriodSeconds.toFixed(0)}s`;
      } else if (Number.isFinite(payload.rhythmPeriodSamples)) {
        periodLabel = `${payload.rhythmPeriodSamples} samples`;
      }
      const parts = [`${strengthPct}%`];
      if (periodLabel) parts.push(periodLabel);
      if (payload.rhythmCadence) parts.push(payload.rhythmCadence);
      if (Number.isFinite(payload.rhythmPulseBpm)) {
        parts.push(`${payload.rhythmPulseBpm.toFixed(1)} bpm`);
      }
      addField('Rhythm', parts.join(' / '));
    }
    if (payload.rhythmPhaseLabel) {
      addField('Phase', payload.rhythmPhaseLabel);
    }
    if (Number.isFinite(payload.waveCoherenceScore)) {
      addField('Wave Coherence', `${Math.round(payload.waveCoherenceScore * 100)}%`);
    }
    if (Number.isFinite(payload.resonanceScore)) {
      const matches = Number.isFinite(payload.resonanceMatches)
        ? ` / ${payload.resonanceMatches} matches`
        : '';
      addField('Resonance', `${Math.round(payload.resonanceScore * 100)}%${matches}`);
    }
    if (Number.isFinite(payload.exitScale)) {
      addField('Exit Scale', `${Math.round(payload.exitScale * 100)}%`);
    }
    if (Number.isFinite(payload.resonanceThreshold)) {
      const gateParts = [`${Math.round(payload.resonanceThreshold * 100)}%`];
      if (Number.isFinite(payload.resonanceWinRate)) {
        gateParts.push(`Win ${Math.round(payload.resonanceWinRate * 100)}%`);
      }
      if (payload.resonanceTuned === true) gateParts.push('tuned');
      if (payload.resonanceTuned === false) gateParts.push('static');
      addField('Resonance Gate', gateParts.join(' / '));
    }
    if (Number.isFinite(payload.cadenceTrades) && Number.isFinite(payload.cadenceTarget)) {
      const lookback = Number.isFinite(payload.cadenceLookbackHours)
        ? payload.cadenceLookbackHours
        : 24;
      const adjustment = Number.isFinite(payload.cadenceAdjustment)
        ? ` / adj ${(payload.cadenceAdjustment * 100).toFixed(0)}%`
        : '';
      addField('Cadence', `${payload.cadenceTrades}/${payload.cadenceTarget} in ${lookback}h${adjustment}`);
    }
    if (Number.isFinite(payload.cadenceTrades) && Number.isFinite(payload.cadenceTarget)) {
      const lookback = Number.isFinite(payload.cadenceLookbackHours)
        ? payload.cadenceLookbackHours
        : 24;
      const adjustment = Number.isFinite(payload.cadenceAdjustment)
        ? ` / adj ${(payload.cadenceAdjustment * 100).toFixed(0)}%`
        : '';
      addField('Cadence', `${payload.cadenceTrades}/${payload.cadenceTarget} in ${lookback}h${adjustment}`);
    }
    if (Number.isFinite(payload.profit)) {
      addField('P/L', formatCurrency(payload.profit));
    }
    if (Number.isFinite(payload.profitPercent)) {
      addField('P/L %', `${payload.profitPercent.toFixed(2)}%`);
    }
    if (Number.isFinite(payload.executionAlpha)) {
      addField('Alpha', payload.executionAlpha.toFixed(4));
    }
    addField('Provider', payload.provider);
  } else if (type === 'shadow_balance') {
    addField('Mode', payload.mode || 'shadow');
    addField('Equity', formatCurrency(payload.currentValue));
    addField('Cash', formatCurrency(payload.cash));
    addField('Positions', payload.positionsCount);
    if (Number.isFinite(payload.balanceDelta)) {
      addField('Δ Equity', formatCurrency(payload.balanceDelta));
    }
    if (Number.isFinite(payload.realizedProfit)) {
      addField('Realized P/L', formatCurrency(payload.realizedProfit));
    }
    if (Number.isFinite(payload.unrealizedProfit)) {
      addField('Unrealized P/L', formatCurrency(payload.unrealizedProfit));
    }
    if (Number.isFinite(payload.totalReturn)) {
      addField('Total Return', `${payload.totalReturn.toFixed(2)}%`);
    }
    if (Number.isFinite(payload.dailyPnl)) {
      addField('Daily P/L', formatCurrency(payload.dailyPnl));
    }
    if (Number.isFinite(payload.dailyReturn)) {
      addField('Daily Return', `${payload.dailyReturn.toFixed(2)}%`);
    }
    if (Number.isFinite(payload.dailyTargetMin) || Number.isFinite(payload.dailyTargetMax)) {
      const minLabel = Number.isFinite(payload.dailyTargetMin)
        ? formatCurrency(payload.dailyTargetMin)
        : 'N/A';
      const maxLabel = Number.isFinite(payload.dailyTargetMax)
        ? formatCurrency(payload.dailyTargetMax)
        : 'N/A';
      const status = payload.dailyTargetStatus ? ` (${payload.dailyTargetStatus})` : '';
      addField('Daily Target', `${minLabel} - ${maxLabel}${status}`);
    }
    if (Number.isFinite(payload.totalTrades)) {
      addField('Total Trades', payload.totalTrades);
    }
    if (Number.isFinite(payload.recentTrades)) {
      const lookback = Number.isFinite(payload.lookbackHours) ? payload.lookbackHours : 24;
      const target = Number.isFinite(payload.cadenceTarget) ? payload.cadenceTarget : null;
      const cadenceLabel = target ? `${payload.recentTrades}/${target}` : String(payload.recentTrades);
      addField(`Cadence (${lookback}h)`, cadenceLabel);
    }
    if (payload.lastTradeAt) {
      addField('Last Trade', payload.lastTradeAt);
    }
  } else if (type === 'trade_blocked') {
    addField('Mode', payload.mode || 'shadow');
    addField('Action', payload.action || payload.side);
    addField('Symbol', payload.symbol);
    addField('Reason', payload.reason, false);
    if (Number.isFinite(payload.clarity)) {
      addField('Clarity', `${(payload.clarity * 100).toFixed(0)}%`);
    }
    if (Number.isFinite(payload.coherence)) {
      addField('Coherence', `${(payload.coherence * 100).toFixed(0)}%`);
    }
    addField('Data Health', formatScore(payload.dataHealthScore));
    addField('Reliability', formatScore(payload.reliabilityScore));
  } else if (type === 'signal_gated') {
    addField('Symbol', payload.symbol);
    addField('Pre-Gate Action', payload.preGateAction);
    addField('Pre-Gate Strength', payload.preGateStrength);
    addField('Regime', payload.marketRegime);
    addField('Reliability', formatScore(payload.reliabilityScore));
    addField('Data Health', formatScore(payload.dataHealthScore));
    if (Number.isFinite(payload.resonanceScore)) {
      addField('Resonance', `${Math.round(payload.resonanceScore * 100)}%`);
    }
    if (Number.isFinite(payload.resonanceThreshold)) {
      const gateParts = [`${Math.round(payload.resonanceThreshold * 100)}%`];
      if (Number.isFinite(payload.resonanceWinRate)) {
        gateParts.push(`Win ${Math.round(payload.resonanceWinRate * 100)}%`);
      }
      if (payload.resonanceTuned === true) gateParts.push('tuned');
      if (payload.resonanceTuned === false) gateParts.push('static');
      addField('Resonance Gate', gateParts.join(' / '));
    }
    if (Array.isArray(payload.reasons) && payload.reasons.length > 0) {
      addField('Reasons', payload.reasons.join(', '), false);
    }
  } else {
    addField('Type', type);
    addField('Details', JSON.stringify(payload), false);
  }

  return {
    text: `AI-Fi Monitor: ${title}`,
    attachments: [
      {
        color: EVENT_COLORS[type] || '#439FE0',
        fields,
        ts: Math.floor(Date.now() / 1000),
      },
    ],
  };
}

async function sendEvent(type, payload = {}) {
  if (!shouldNotify(type)) return false;
  const webhookUrl = await resolveWebhookUrl(payload.tenantId);
  if (!webhookUrl) return false;

  const message = buildPayload(type, payload);
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`Slack webhook failed (${response.status}): ${text.slice(0, 120)}`);
  }

  return true;
}

module.exports = {
  sendEvent,
  shouldNotify,
  getAllowedEvents,
};
