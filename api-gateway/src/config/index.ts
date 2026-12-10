import 'dotenv/config';

function integer(name: string, fallback: number, min = 1, max = Number.MAX_SAFE_INTEGER): number {
  const value = Number(process.env[name] ?? fallback);
  if (!Number.isSafeInteger(value) || value < min || value > max) throw new Error('Invalid ' + name);
  return value;
}

function endpoint(value: string, issuer = false): string {
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error('Expected an HTTP(S) service URL without credentials, query or fragment');
  }
  if (issuer && url.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
    throw new Error('Identity endpoints require HTTPS outside loopback');
  }
  return url.href.replace(/\/$/, '');
}

const issuer = endpoint(
  process.env.OIDC_ISSUER ??
    (process.env.KEYCLOAK_SERVER_URL ?? 'http://localhost:8080').replace(/\/$/, '') +
      '/realms/' +
      encodeURIComponent(process.env.KEYCLOAK_REALM ?? 'featherweight'),
  true,
);
const journal = endpoint(process.env.JOURNAL_SERVICE_URL ?? 'http://localhost:5000');
export const config = {
  host: process.env.GATEWAY_HOST ?? '0.0.0.0',
  port: integer('GATEWAY_PORT', 4000, 1, 65535),
  // The legacy boolean only trusts loopback proxies. Deployments can specify their proxy IPs/CIDRs.
  trustedProxies: process.env.TRUST_PROXY === 'true' ? 'loopback' : process.env.TRUST_PROXY || 'false',
  cors: (
    process.env.CORS_ORIGIN ?? 'http://localhost:3000,http://localhost:3001,https://app.featherweight.world'
  )
    .split(',')
    .map((origin) => new URL(origin.trim()).origin),
  credentials: process.env.CORS_CREDENTIALS !== 'false',
  issuer,
  audience: process.env.OIDC_AUDIENCE || process.env.KEYCLOAK_CLIENT_ID || 'featherweight-api',
  jwks: endpoint(process.env.OIDC_JWKS_URI || issuer + '/protocol/openid-connect/certs', true),
  cookieName: process.env.SESSION_COOKIE_NAME || 'aifi_session',
  publicKeyFile: process.env.OIDC_PUBLIC_KEY_FILE,
  rateWindow: integer('RATE_LIMIT_WINDOW_MS', 300000),
  rateLimit: integer('RATE_LIMIT_MAX_REQUESTS', 100),
  services: {
    auth: endpoint(process.env.AUTH_SERVICE_URL ?? 'http://localhost:8081'),
    journal,
    dataset: endpoint(process.env.DATASET_SERVICE_URL ?? journal),
    websocket: endpoint(process.env.WEBSOCKET_SERVICE_URL ?? 'http://localhost:5001'),
    chat: endpoint(process.env.CHAT_ORCHESTRATOR_URL ?? 'http://localhost:5002'),
    frontend: endpoint(
      process.env.FRONTEND_SERVICE_URL ?? process.env.FRONTEND_URL ?? 'http://localhost:3001',
    ),
  },
};
