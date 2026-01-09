# Data Rate-Limit Bottleneck (AI-FI Shadow Trader)

Status: Draft
Owner: AI-FI / FlappyJournal
Purpose: Document how rate limiting suppresses trading activity, why it happens, and how we fix it safely.

---

## Executive Summary

The shadow trader is currently constrained by upstream rate limiting in market-data feeds. When requests are throttled, the grid falls back to cached/stale data or sequential scanning. This degrades signal quality and increases gate rejections, which in turn suppresses trade frequency and keeps the portfolio balance nearly flat.

This is not a strategy failure. It is a data throughput bottleneck.

---

## Symptoms (What We See)

- Frequent throttling/429 messages in market-data logs.
- Many symbols showing low or zero signal strength.
- Scan cycles taking much longer due to sequential fallback.
- Shadow balance staying near $2,000 with minimal trade count growth.
- "Skipping symbol: strength < threshold" repeated across watchlist.

---

## Root Causes

1) Polling-heavy scan pattern
   - Large symbol universe + frequent quote requests exceeds provider limits.

2) Low tolerance for stale data in signal scoring
   - Stale prices reduce signal strength and rhythm strength.

3) Full-universe scans at high frequency
   - Every cycle hits too many symbols instead of prioritizing high-impact subsets.

4) Mixed quality of upstream endpoints
   - Some symbols trigger 400 errors (invalid mapping), forcing sequential fallback.

---

## Impact on Trading

- Fewer BUY signals pass the quality gate.
- Resonance and wave coherence inputs are degraded.
- Cadence governor cannot reach target (14-18 trades/day).
- PnL stays flat due to lack of executions, not due to bad trades.

---

## Metrics to Track

Data health:
- Rate-limit count per hour (429s).
- Average scan cycle duration.
- Cache hit ratio vs live data ratio.

Trading activity:
- BUY signals per hour.
- Signal-gated events by reason.
- Trades per 24h (BUY count for cadence governor).

---

## Compliant Fixes (Recommended Route)

### 1) Tiered scanning

- Top movers + top liquidity: every cycle.
- Mid-tier: every N cycles.
- Long tail: every M cycles.

### 2) Aggressive caching with TTL

- Cache quotes/OHLC per symbol with TTL.
- Use TTL-aware data health scoring to avoid stale penalties.

### 3) Websocket or bulk endpoints

- Prefer streaming feeds to reduce request volume.
- Use bulk/batched endpoints when available.

### 4) Local OHLC store

- Maintain a local time-series store to compute rhythm and phase without constant API calls.

### 5) Paid data (for critical universe)

- Use paid data only for symbols in active trade universe.
- Keep free endpoints for discovery/long-tail monitoring.

---

## Temporary Mitigations (Until Paid Tiers Are Live)

These are short-term changes applied to keep trading active while paid data feeds are being integrated:

- Looser BUY gates (temporary):
  - `SHADOW_MIN_SIGNAL_STRENGTH=50`
  - `SHADOW_MIN_WAVE_COHERENCE=0.22`
  - `SHADOW_MIN_RESONANCE_SCORE=0.48`
- Tiered scanning to reduce API load while maintaining coverage:
  - Hot list every cycle, mid list every 2 cycles, long list every 6 cycles
  - Defaults: hot crypto 20, hot stocks 10, mid crypto 20, long crypto 40
- Quote caching + longer cache TTL:
  - `AIFI_QUOTE_CACHE_TTL_MS=90000`
  - `AIFI_CACHE_TTL_MS=120000`

These will be tightened once paid APIs are connected and data freshness improves.

---

## Implementation Plan (Phased)

Phase 1: Stabilize data flow
- Add TTL cache for quotes and OHLC.
- Implement tiered scan schedules.
- Add batch or streaming path if supported by provider.

Phase 2: Improve signal quality
- Use cached OHLC to compute rhythm/wave features.
- Add data freshness in scoring to avoid false low-strength signals.

Phase 3: Scale safely
- Add paid data for critical symbols.
- Keep fallbacks for long-tail monitoring.

---

## Risks

- Over-caching can reduce responsiveness if TTL is too long.
- Tiered scanning can miss sudden movers if the top-tier list is stale.
- Mixed providers can introduce inconsistencies in pricing.

---

## Success Criteria

- 429s reduced to near zero under normal load.
- Scan cycle duration stable and predictable.
- Trade cadence reaches 14-18 BUY actions per day.
- Slack shows fresh balance pulses and recent trade timestamps.

---

## Notes

This bottleneck is a data engineering problem, not a model failure. Once data flow is stabilized, the existing gates and cadence governor should produce consistent, explainable trade activity.

---

## Budget-Friendly Paid API Shortlist (Recommended)

Goal: pay for core price/OHLC first, then add optional layers only if needed.

### Core price/OHLC (crypto)
- CoinGecko Pro (budget-friendly, broad coverage)
- CryptoCompare (good coverage, reasonable pricing)
- CoinAPI (entry tier is usable, higher tiers scale)
- Kaiko (best quality, more expensive; consider later)

### Core price/OHLC (equities)
- Polygon.io (strong coverage, good price/quality)
- Tiingo (solid fundamentals + pricing)
- IEX Cloud (budget tier, limited depth)
- Twelve Data (budget, multi-asset)

### On-chain (optional, add later)
- Glassnode (starter tiers)
- CryptoQuant (starter tiers)
- Santiment (starter tiers)

### Derivatives/flow (optional)
- Coinalyze (cost-effective)
- Laevitas (entry tiers)

### News/sentiment (optional)
- LunarCrush (budget)
- Santiment (already listed, doubles as sentiment)

---

## Starter Pack (Crypto + Stocks + Edge, Budget-Friendly)

Pick one of these to start:

### Starter Pack A (Lean + High Impact)
- Stocks: Polygon.io
- Crypto: CoinGecko Pro
- Edge: Coinalyze (derivatives/flow)

### Starter Pack B (Alternate Crypto Feed)
- Stocks: Polygon.io
- Crypto: CryptoCompare
- Edge: Coinalyze (derivatives/flow)

### Starter Pack C (Add Sentiment Instead of Flow)
- Stocks: Polygon.io
- Crypto: CoinGecko Pro
- Edge: LunarCrush (sentiment/news)
