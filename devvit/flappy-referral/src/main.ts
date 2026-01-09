import { Devvit } from '@devvit/public-api';

Devvit.configure({ http: true });

const DEFAULT_CODE = 'AION-REFERRAL-10';
const DEFAULT_API_BASE = 'https://your-game-host.example.com'; // override via Devvit env

function getApiBase() {
  return Devvit.env.get('GAME_API_BASE') ?? DEFAULT_API_BASE;
}

Devvit.addCommand({
  name: 'drift',
  description: 'Redeem Flappy referral ($10) and view consciousness status.',
  arguments: [
    {
      name: 'code',
      description: 'Referral code (defaults to AION-REFERRAL-10)',
      type: 'string',
      required: false
    }
  ],
  handler: async (ctx, args) => {
    const apiBase = getApiBase();
    const code = (args.code as string | undefined)?.trim() || DEFAULT_CODE;

    // 1) Bootstrap a player
    const bootstrap = await ctx.http.request({
      url: `${apiBase}/api/game/player/bootstrap`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });

    if (!bootstrap.ok || !bootstrap.body) {
      return ctx.respond({ text: `❌ Failed to bootstrap player (${bootstrap.status}): ${bootstrap.statusText}` });
    }
    const { playerId } = await bootstrap.json();

    // 2) Redeem referral
    const redeem = await ctx.http.request({
      url: `${apiBase}/api/game/referral/redeem`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-player-id': playerId
      },
      body: JSON.stringify({ code })
    });

    const redeemJson = redeem.body ? await redeem.json() : null;
    if (!redeem.ok || !redeemJson?.success) {
      const reason = redeemJson?.error ?? redeem.statusText ?? 'unknown';
      return ctx.respond({ text: `❌ Referral failed: ${reason}` });
    }

    // 3) Fetch consciousness snapshot
    const worldRes = await ctx.http.request({
      url: `${apiBase}/api/game/world/state`,
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    const world = worldRes.ok && worldRes.body ? await worldRes.json() : null;
    const coherence = world?.consciousness?.coherence ?? 'n/a';
    const phase = world?.consciousness?.kairos?.phase ?? 'n/a';

    return ctx.respond({
      text: [
        `✅ Redeemed code: ${code}`,
        `Player: ${playerId}`,
        `Reward: $${((redeemJson.rewardCredits ?? 0) / 100).toFixed(2)} resonance credit`,
        `Quest: referral_awakening`,
        `Consciousness → Coherence: ${coherence}, Phase: ${phase}`
      ].join('\n')
    });
  }
});

export default Devvit;
