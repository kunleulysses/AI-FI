import { createProxyMiddleware } from 'http-proxy-middleware';
import type { IncomingMessage, ClientRequest } from 'node:http';
import type { Request, Response } from 'express';
import { config } from '../config';

type Service = keyof typeof config.services;

function proxy(service: Service | 'health', target: string) {
  function prepare(outgoing: ClientRequest, req: IncomingMessage) {
    for (const name of Object.keys(req.headers)) {
      if (name.startsWith('x-forwarded-') || name === 'forwarded') outgoing.removeHeader(name);
    }
    if (service !== 'auth') {
      outgoing.removeHeader('cookie');
      outgoing.removeHeader('authorization');
    }
    if (req.principal && service !== 'frontend' && service !== 'health') {
      const user = req.principal;
      outgoing.setHeader('x-user-id', user.id);
      if (user.email) outgoing.setHeader('x-user-email', user.email);
      outgoing.setHeader('x-user-roles', JSON.stringify(user.roles));
      outgoing.setHeader('x-user-projects', JSON.stringify(user.projects));
      outgoing.setHeader('x-user-project-roles', JSON.stringify(user.projectRoles));
      if (req.verifiedBearer) outgoing.setHeader('authorization', 'Bearer ' + req.verifiedBearer);
    }
  }
  return createProxyMiddleware<Request, Response>({
    target,
    changeOrigin: true,
    proxyTimeout: 30000,
    timeout: 30000,
    // Upgrades are attached explicitly after authentication in index.ts.
    ws: false,
    pathRewrite(_path, req) {
      const original = req.originalUrl || req.url || '/';
      if (service === 'health') return '/health';
      if (service === 'chat') return '/chat';
      if (service === 'dataset' || service === 'frontend') return original;
      return original.replace(/^\/api(?=\/|$)/, '');
    },
    on: {
      proxyReq(outgoing, req) {
        prepare(outgoing, req);
        if (Buffer.isBuffer(req.body)) {
          outgoing.removeHeader('transfer-encoding');
          outgoing.setHeader('content-length', req.body.length);
          outgoing.write(req.body);
        }
      },
      proxyReqWs: prepare,
      proxyRes(incoming) {
        if (service !== 'auth') delete incoming.headers['set-cookie'];
      },
      error(_err, _req, res) {
        if ('writeHead' in res) {
          if (!res.headersSent) res.writeHead(502, { 'content-type': 'application/json' });
          res.end(JSON.stringify({ error: 'Upstream service unavailable' }));
        } else res.destroy();
      },
    },
  });
}
export const authProxy = proxy('auth', config.services.auth);
export const journalProxy = proxy('journal', config.services.journal);
export const datasetProxy = proxy('dataset', config.services.dataset);
export const websocketProxy = proxy('websocket', config.services.websocket);
export const chatProxy = proxy('chat', config.services.chat);
export const frontendProxy = proxy('frontend', config.services.frontend);
export const healthProxy = proxy('health', config.services.journal);

const checks: Record<Service, string> = {
  auth: '/health',
  journal: '/health',
  dataset: '/health',
  websocket: process.env.WEBSOCKET_HEALTH_PATH || '/health',
  chat: '/healthz',
  frontend: '/',
};
export async function readiness() {
  return Object.fromEntries(
    await Promise.all(
      Object.entries(config.services).map(async ([name, url]) => {
        try {
          const response = await fetch(url + checks[name as Service], {
            redirect: 'manual',
            signal: AbortSignal.timeout(2500),
          });
          await response.body?.cancel();
          return [name, response.ok];
        } catch {
          return [name, false];
        }
      }),
    ),
  );
}
