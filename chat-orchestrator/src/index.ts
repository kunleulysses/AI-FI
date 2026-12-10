import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import { WebSocket, WebSocketServer } from 'ws';
import * as grpc from '@grpc/grpc-js';
import * as proto from '@grpc/proto-loader';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import helmet from 'helmet';
import cors from 'cors';

const app = express();
app.use(helmet());
app.use(
  cors({
    origin: (process.env.CORS_ORIGIN || 'http://localhost:3000').split(','),
    credentials: true,
  }),
);
app.use(express.json({ limit: '64kb' }));

const host = process.env.SERVER_HOST || 'localhost';
const port = Number(process.env.SERVER_PORT || 8080);
const upstream = (process.env.CONS_BACKEND_URL || '127.0.0.1:4003').replace(
  /^http:\/\//,
  '',
);
const authBase = process.env.AUTH_SERVICE_URL || 'http://127.0.0.1:4001';
const protoPath =
  process.env.CONSCIOUSNESS_PROTO_FILE ||
  fileURLToPath(new URL('../proto/consciousness.proto', import.meta.url));
const loaded = proto.loadSync(protoPath, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});
const definition = loaded[
  'consciousness.ConsciousnessLoopService'
] as grpc.ServiceDefinition;
const client = new grpc.Client(upstream, grpc.credentials.createInsecure());
const wsServer = new WebSocketServer({ noServer: true, maxPayload: 65536 });
const started = performance.now();
let pulses = 0;
const timer = setInterval(() => {
  pulses++;
}, 10);
timer.unref();

app.get(['/healthz', '/health'], (_req, res) => {
  client.waitForReady(Date.now() + 1000, (err) => {
    res
      .status(err ? 503 : 200)
      .json({
        status: err ? 'unavailable' : 'healthy',
        hz: Math.round((1000 * pulses) / (performance.now() - started)),
        uptime: process.uptime(),
      });
  });
});

function controlAuth(req: Request, res: Response, next: NextFunction) {
  if (
    !process.env.AUTH_TOKEN ||
    req.headers.authorization !== 'Bearer ' + process.env.AUTH_TOKEN
  ) {
    res.sendStatus(403);
    return;
  }
  next();
}

for (const [route, method] of [
  ['/loop/start', 'StartLoop'],
  ['/loop/stop', 'StopLoop'],
] as const) {
  app.post(route, controlAuth, (req, res) => {
    const rpc = definition[method]!;
    const auth = {
      token: req.headers.authorization,
      project_id: req.body.project_id,
      scopes: ['consciousness', 'stream'],
      expires_at: Date.now() + 3600000,
    };
    const args =
      method === 'StartLoop'
        ? {
            user_id: req.body.user_id,
            project_id: req.body.project_id,
            config: {
              frequency_hz: 100,
              enable_autonomous_thoughts: true,
              max_concurrent_streams: 10,
              timeout_seconds: 30,
            },
            auth,
          }
        : {
            loop_id: req.body.loop_id,
            user_id: req.body.user_id,
            reason: req.body.reason,
            auth,
          };
    client.makeUnaryRequest(
      rpc.path,
      rpc.requestSerialize,
      rpc.responseDeserialize,
      args,
      { deadline: Date.now() + 5000 },
      (err, result) => {
        if (err) {
          res.status(502).json({ error: 'Backend call failed' });
          return;
        }
        res.json(result);
      },
    );
  });
}

const server = app.listen(port, host, () =>
  console.log('Chat orchestrator listening on', host, port),
);
server.on('upgrade', async (request, socket, head) => {
  if (request.url?.split('?')[0] !== '/chat') {
    socket.destroy();
    return;
  }
  try {
    const authorization = request.headers.authorization;
    if (!authorization?.startsWith('Bearer '))
      throw new Error('Sign in required');
    const response = await fetch(new URL('/auth/me', authBase), {
      headers: { authorization },
      signal: AbortSignal.timeout(4000),
      redirect: 'error',
    });
    if (!response.ok) throw new Error('Sign in required');
    const profile = (await response.json()) as { id?: string };
    if (typeof profile.id !== 'string' || !profile.id)
      throw new Error('Missing user');
    const user = profile.id;
    wsServer.handleUpgrade(request, socket, head, (ws) => {
      ws.on('error', () => ws.close());
      ws.on('message', (raw) => {
        let message: {
          content?: string;
          messageId?: string;
          datasetId?: string;
        };
        try {
          message = JSON.parse(raw.toString());
        } catch {
          ws.close(1007, 'Invalid JSON');
          return;
        }
        if (
          !message ||
          typeof message.content !== 'string' ||
          !message.content.trim() ||
          message.content.length > 8000 ||
          (message.datasetId !== undefined &&
            typeof message.datasetId !== 'string') ||
          (message.messageId !== undefined &&
            typeof message.messageId !== 'string')
        ) {
          ws.close(1007, 'Invalid chat message');
          return;
        }
        const id = message.messageId || randomUUID();
        const rpc = definition.StreamConsciousness!;
        const metadata = new grpc.Metadata();
        if (process.env.JOURNAL_INTERNAL_TOKEN)
          metadata.set('x-workspace-token', process.env.JOURNAL_INTERNAL_TOKEN);
        const stream = client.makeServerStreamRequest(
          rpc.path,
          rpc.requestSerialize,
          rpc.responseDeserialize,
          {
            user_id: user,
            session_id: user,
            conversation_id: id,
            project_id: message.datasetId || '',
            config: {
              target_frequency_hz: 100,
              max_thoughts_per_second: 10,
              buffer_size: 1000,
              autonomous_mode: true,
              thought_types: [
                'CONSCIOUS',
                'REFLECTION',
                'OBSERVATION',
                'DECISION',
                'AUTONOMOUS',
              ],
            },
            context: [
              {
                role: 'user',
                content: message.content,
                timestamp: Date.now(),
                message_id: id,
              },
            ],
          },
          metadata,
          { deadline: Date.now() + 30000 },
        );
        const cancel = () => stream.cancel();
        ws.once('close', cancel);
        let failed = false;
        function emit(type: string, data: string) {
          if (ws.readyState === WebSocket.OPEN)
            ws.send(
              JSON.stringify({
                type: 'stream_event',
                event: { type, data, messageId: id },
                timestamp: new Date().toISOString(),
              }),
            );
        }
        stream.on('data', (thought) => emit('token', thought.content));
        stream.on('error', () => {
          failed = true;
          if (ws.readyState === WebSocket.OPEN)
            ws.send(
              JSON.stringify({
                type: 'error',
                content:
                  'The analysis service could not complete this request.',
                messageId: id,
              }),
            );
        });
        stream.on('end', () => {
          ws.off('close', cancel);
          if (!failed) emit('complete', '');
        });
      });
    });
  } catch {
    socket.end('HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n');
  }
});

function shutdown() {
  clearInterval(timer);
  wsServer.clients.forEach((socket) => socket.terminate());
  wsServer.close();
  client.close();
  server.close();
}
process.once('SIGTERM', shutdown);
process.once('SIGINT', shutdown);
