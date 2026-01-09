# AI-Fi Backend (Production Notes)

Key environment variables:
- `AIFI_PG_CONNECTION` – Postgres connection string. When set, profiles persist to `ai_fi_profiles`; otherwise an in-memory map is used.
- `AIFI_REQUIRE_AUTH` – `true` to enforce JWT auth (uses server/auth/jwtMiddleware.cjs). For local demos, leave unset.
- `JWT_ALLOW_INSECURE` – Set to `1` for local dev to bypass JWKS.
- `AIFI_JWT_SECRET` – HS256 secret for built-in auth (`/auth/*`). Required for production if you use the bundled register/login.

Endpoints (mounted at `/api/ai-fi` by `server/index.cjs`):
- `/profile/*` – CRUD with validation + Postgres persistence (if configured).
- `/auth/register`, `/auth/login`, `/auth/me` – HS256 auth with bcrypt hashing; tokens signed with `AIFI_JWT_SECRET`.
- `/billing/status` – Returns plan/trial info; reads profile when provided `email`.
- `/billing/checkout` – Stubbed redirect URL for Stripe/RC integration (replace with real session creation).
- `/connectors/*` – Connector registry/provisioning.
- `/health` – Lightweight storage health check.

Database bootstrap (optional):
```bash
export AIFI_PG_CONNECTION=postgres://user:pass@host:5432/db
npm install pg
node -e "require('./ai-fi/utils/storage.cjs').init && console.log('storage init ok')"
```

Auth:
- Uses the shared `server/auth/jwtMiddleware.cjs`. Provide `JWT_ISSUER`, `JWT_AUDIENCE`, and `JWT_JWKS_URI` in production. For local, set `JWT_ALLOW_INSECURE=1`.

Next wiring steps:
- Replace billing stub with Stripe Checkout/Customer Portal or RevenueCat offerings.
- Connect messaging (Twilio/SendGrid) and real connector provisioning secrets via env/secret manager.
- Add tests for profile/billing routes and exercise Postgres path in CI.
