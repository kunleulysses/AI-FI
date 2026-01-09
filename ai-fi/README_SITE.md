# AI-Fi Site Operations Guide

Comprehensive notes so any engineer/agent can understand, run, and maintain the AI-Fi site (Next.js frontend + Express API bridge).

## High-level
- Frontend: Next.js app in `client/ai-fi` (App Router). Served on port `3001` with `npm start`. Health endpoint at `/health`.
- Backend/API: Express router in `ai-fi/api/router.cjs`, mounted by the server process in this repo (upstream runner starts `server/index.cjs`, which loads this router).
- Key data flow: UI components poll `/api/ai-fi/experience/consciousness/state` → Express uses `selfAwarenessBridge` to pull the current awareness state → UI renders normalized text to avoid React crashes.

## Quick start
```bash
# Frontend (Next.js)
cd client/ai-fi
npm install
TURBOPACK=0 NEXT_USE_TURBOPACK=0 npm run build
PORT=3001 npm start

# Backend (Express/API)
cd /opt/featherweight/FlappyJournal
NODE_ENV=production node server/index.cjs
```

## Directory layout (ops-relevant)
- `client/ai-fi/` — Next.js frontend (app pages, components, health route).
  - `src/app/` — app routes (`/`, `/interact`, `/capabilities`, `/health`, etc.).
  - `src/components/` — UI building blocks; `ConsciousnessStream`, `GlobalStatusHeader`, `ConsoleShellLayout`, `ErrorBoundary`.
  - `public/` — static assets (logo, etc.).
  - `next.config.ts` — minimal config; images unoptimized.
- `ai-fi/api/router.cjs` — main Express router for AI-Fi endpoints (chat, diagnostics, consciousness state, etc.).
- `ai-fi/services/*` — bridges into various engines (self-awareness, ops intelligence, etc.).
- `ai-fi/server/index.cjs` (and sibling server files) — host process that mounts the API router (not edited here but is the normal entry point).

## Frontend details
- Start (production): `cd client/ai-fi && PORT=3001 npm start`
- Build: `cd client/ai-fi && TURBOPACK=0 NEXT_USE_TURBOPACK=0 npm run build`
  - Turbopack is disabled to avoid port-binding panics in this environment; webpack fallback builds cleanly.
- Health check (Next): `GET /health` returns `{ status: "ok", timestamp, uptimeSeconds }`.
- Resilience:
  - `ErrorBoundary` wraps the consciousness stream and console shell to prevent a render throw from crashing the page.
  - `ConsciousnessStream` and `GlobalStatusHeader` normalize `subjectiveExperience` (string/object) before rendering.
- Key UI fetch targets:
  - `/api/ai-fi/experience/consciousness/state`
  - `/api/ai-fi/chat`

## Backend/API details
- Main router: `ai-fi/api/router.cjs`
  - Consciousness state: `GET /experience/consciousness/state`
    - Now returns:
      - `subjectiveExperienceText` (string, normalized from label/title/description)
      - `subjectiveExperience` (original value)
      - `subjectiveExperienceRaw` (same as above for compatibility)
      - `clarity`, `coherence`, `consciousnessLevel`, `timestamp`
  - Chat: `POST /chat` (bridged to AI-Fi daemon).
  - Diagnostics/UI optimization endpoints are also mounted here.
- Health: `GET /api/ai-fi/health` (status/uptime).
- Bridges: `ai-fi/services/selfAwarenessBridge.cjs` (connects to self-awareness feedback loop and related modules under `server/`).
- Server start (usual): upstream scripts start `server/index.cjs`, which mounts this router; port varies (commonly 3000 for API).

## Deployment/serving pattern
- Frontend served on port `3001` (Next start). Can be proxied via nginx/caddy to 80/443 as needed.
- API typically served on `3000` (Express). Ensure proxy rules route `/api/ai-fi/*` to the API service.
- Health/monitoring:
  - Frontend: `http://localhost:3001/health`
  - API: `http://localhost:3000/api/ai-fi/health`

### Example nginx proxy (sketch)
```nginx
server {
    listen 80;
    server_name aifi.systems;

    location /api/ai-fi/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Key commands
- Build frontend: `cd client/ai-fi && TURBOPACK=0 NEXT_USE_TURBOPACK=0 npm run build`
- Start frontend: `cd client/ai-fi && PORT=3001 npm start`
- Kill stray Next servers if port busy: `ss -ltnp | grep ':3001'` then `kill <pid>`

## Crash hardening summary
- UI no longer renders raw objects; normalization guards added.
- Error boundaries around critical consciousness components prevent page-level crashes.
- API now emits a stable `subjectiveExperienceText` for consumers and still ships the raw object for compatibility.

## Troubleshooting
- Port in use: find the listener with `ss -ltnp | grep ':3001'` and stop it before restarting Next.
- Turbopack panic: always set `TURBOPACK=0 NEXT_USE_TURBOPACK=0` for builds in this environment.
- If `/health` is unreachable but Next logs “Ready,” check local firewall/iptables or proxy rules.
- **502 Bad Gateway / Build Error on `/health`**:
  - Ensure `next.config.ts` does **NOT** contain `output: 'export'`.
  - Static export mode disables the dynamic `/health` endpoint required for the Node.js server (`npm start`).
  - To fix: Remove or comment out `output: 'export'` in `next.config.ts` to enable SSR mode.
