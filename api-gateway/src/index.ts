import express, { type ErrorRequestHandler } from 'express';
import compression from 'compression';
import { createServer } from 'node:http';
import { config } from './config';
import logger from './utils/logger';
import { corsPolicy } from './middleware/cors';
import { securityHeaders, boundedBody, clearIdentityHeaders } from './middleware/security';
import { requestLogger } from './middleware/requestLogger';
import {
  generalRateLimit,
  authRateLimit,
  adminRateLimit,
  userRateLimit,
  slowDownMiddleware,
  closeRateStore,
} from './middleware/rateLimiter';
import { authenticate, authenticateUpgrade, adminOnly, projectAccess } from './middleware/auth';
import {
  authProxy,
  journalProxy,
  datasetProxy,
  websocketProxy,
  chatProxy,
  frontendProxy,
  healthProxy,
  readiness,
} from './middleware/proxy';
import { setupSwagger } from './docs/swagger';

const app = express();
app.disable('x-powered-by');
if (config.trustedProxies !== 'false') app.set('trust proxy', config.trustedProxies);
app.use(requestLogger, securityHeaders, corsPolicy, generalRateLimit, slowDownMiddleware, compression());
app.use((req, _res, next) => {
  clearIdentityHeaders(req);
  next();
});
setupSwagger(app);
app.get('/health', (_req, res) =>
  res.json({
    status: 'healthy',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    services: {
      auth: config.services.auth,
      journal: config.services.journal,
      dataset: config.services.dataset,
      websocket: config.services.websocket,
      chatOrchestrator: config.services.chat,
      frontend: config.services.frontend,
    },
  }),
);
app.get('/ready', async (_req, res) => {
  const services = await readiness();
  const ready = Object.values(services).every(Boolean);
  res.status(ready ? 200 : 503).json({ status: ready ? 'ready' : 'not ready', services });
});
const required = authenticate();
const optional = authenticate(false);
app.post(['/api/auth/register', '/api/auth/login', '/api/auth/refresh'], authRateLimit);
app.use('/api/auth', boundedBody, authProxy);
app.use('/api/health', healthProxy);
app.use('/api/journal/public', optional, userRateLimit, boundedBody, journalProxy);
app.use('/api/journal/admin', required, adminOnly, adminRateLimit, boundedBody, journalProxy);
app.use(
  '/api/journal/projects/:projectId',
  required,
  projectAccess,
  userRateLimit,
  boundedBody,
  journalProxy,
);
app.use('/api/journal', required, userRateLimit, boundedBody, journalProxy);
app.use('/api/datasets', required, userRateLimit, boundedBody, datasetProxy);
app.use('/api/ws', required, userRateLimit, boundedBody, websocketProxy);
app.use('/ws/chat', required, (_req, res) => res.sendStatus(426));
app.use('/api', (_req, res) => res.status(404).json({ error: 'Unknown API route' }));
app.use(boundedBody, frontendProxy);
const handleError: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 600 ? err.status : 500;
  logger.warn('request failed', { status, requestId: req.headers['x-request-id'] });
  res
    .status(status)
    .json({
      error: status === 401 ? 'Authentication required' : status === 403 ? 'Access denied' : 'Request failed',
      requestId: req.headers['x-request-id'],
    });
};
app.use(handleError);

const server = createServer({ requestTimeout: 30000, headersTimeout: 15000 }, app);
server.on('upgrade', async (req, socket, head) => {
  socket.on('error', () => socket.destroy());
  const path = (req.url || '').split('?', 1)[0];
  const proxy =
    path === '/ws/chat'
      ? chatProxy
      : path === '/api/ws' || path.startsWith('/api/ws/')
        ? websocketProxy
        : undefined;
  if (!proxy) {
    socket.end('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n');
    return;
  }
  try {
    clearIdentityHeaders(req);
    await authenticateUpgrade(req);
    if (socket.destroyed) return;
    const deadline = Math.min(2147483647, Math.max(1, req.principal!.expires * 1000 - Date.now()));
    const timer = setTimeout(() => socket.destroy(), deadline);
    socket.once('close', () => clearTimeout(timer));
    proxy.upgrade(req as express.Request, socket as import('node:net').Socket, head);
  } catch {
    socket.end('HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n');
  }
});
server.listen(config.port, config.host, () =>
  logger.info('Gateway listening', { host: config.host, port: config.port }),
);
function stop() {
  server.close(() => {
    closeRateStore();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 30000).unref();
}
process.once('SIGTERM', stop);
process.once('SIGINT', stop);
export default app;
