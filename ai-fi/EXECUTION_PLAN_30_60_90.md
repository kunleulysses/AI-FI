# AI-Fi 30/60/90 Execution Plan

Goal: land paying design partners fast, prove repeatable revenue, and harden the platform toward enterprise readiness on a trajectory that could justify a multi-billion outcome.

Positioning Wedge: “Autonomous GTM pod” for B2B SaaS/agency-of-record — outbound, landing updates, social cadence, inbox triage, and policy-guarded messaging with human-in-the-loop QA.

## Day 0–30: Ship Paid Pilot and Prove Lift
- Live billing: Replace checkout/portal stubs with Stripe (customer + subscription + portal), enforce plan/limits server-side.
- Authn/z + tenancy: Require JWT on AI-Fi routes, role/tenant checks on profile, messaging, policy, ops.
- Messaging/connectors: Wire Twilio/SendGrid/Gmail/Slack secrets via env/secret manager; inbound webhooks, delivery/bounce tracking, retries, rate limits.
- Observability/SLOs: Metrics (p50/p95 lat/err), health endpoints, alerts, audit logs; minimal on-call playbook.
- Data durability: Postgres as default, migrations seeded; backups; secrets management.
- Tests: E2E covering billing, auth, connectors, policy guardrails, DB path.
- Customer proof: Run 3–5 design partners as a managed service; capture baseline vs. lift (meetings set, response time, pipeline $).

## Day 31–60: Productize the Managed Pod
- Human-in-the-loop: Reviewer queues and approvals for outbound/social; drift detection against brand/policy.
- Playbooks: Verticalized templates (B2B SaaS starter), configurable cadences, A/B content variants.
- Usage-based controls: Seat + usage metering, overage handling, plan entitlements enforced in API.
- Org features: Team members, roles, basic SSO/JWKS, tenant isolation checks.
- Data/quality: Better memory/ranking for content selection; sentiment/intent tagging on inbound; suppression lists.
- UX polish: Onboarding wizard, billing/usage dashboard, connector health panel, runbook links.
- Evidence: Publish case studies from pilots; NPS/CSAT; retention and NDR signals.

## Day 61–90: Scale, Trust, and Expansion
- Reliability: Error budgets, retries/queues for messaging, regional failover plan; incident runbooks.
- Compliance posture: SOC 2 pre-work (logging, access reviews, secrets), DPIA, data deletion/export flows.
- Security: Harden JWT/JWKS, rate limits per tenant, webhook verification, PII minimization.
- Governance: Stronger policy engine (per-tenant policies, blocklists/allowlists, attachment scanning).
- Growth: Vertical expansion (2nd niche) and partner/channel motion; API docs and sandbox keys.
- KPIs: Push to $50–100k MRR with >120% NDR signals; target p95 latency, delivery rates, and review turnaround SLAs.

## Immediate Execution Backlog (Week 0)
- [ ] Decide target design-partner vertical and shortlist 5 prospects with outreach owners.
- [ ] Wire Postgres by default: set `AIFI_PG_CONNECTION`/`AI_FI_DATABASE_URL`, install `pg`, run schema init.
- [ ] Stripe integration: Create products/plans, implement checkout + portal in `ai-fi/api/billing-router.cjs`, enforce entitlements in middleware.
- [ ] Auth hardening: set `AIFI_REQUIRE_AUTH=true`, provide `AIFI_JWT_SECRET` or JWKS config; require auth on profile/messaging/policy/ops routes.
- [ ] Messaging productionization: configure Twilio/SendGrid/Gmail/Slack secrets; add inbound webhooks, delivery/bounce logging, rate limits and retries.
- [ ] Observability: Add metrics/logging for key APIs (latency/error), health checks, and alert rules; create a lean on-call doc.
- [ ] Tests: Add E2E covering billing, auth, messaging/connectors (DB path), and policy guardrails; include CI job.
- [ ] Customer proof pack: Define success metrics (meetings set, replies, pipeline $), reporting template, and weekly review cadence for pilots.
