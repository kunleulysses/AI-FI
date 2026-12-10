import express from 'express';
import * as grpc from '@grpc/grpc-js';
import * as proto from '@grpc/proto-loader';
import { openDatasets, describe } from './processing.mjs';

const {
  AIFI_JOURNAL_DB,
  AUTH_SERVICE_URL,
  CONSCIOUSNESS_PROTO_FILE,
  JOURNAL_INTERNAL_TOKEN,
  JOURNAL_HTTP_PORT,
  JOURNAL_RPC_PORT,
} = process.env;
if (!JOURNAL_INTERNAL_TOKEN || !AIFI_JOURNAL_DB)
  throw new Error('Start this service with the journal workspace runner.');
const datasets = openDatasets(AIFI_JOURNAL_DB);
const app = express();
app.get('/health', (_req, res) =>
  res.json({ status: 'healthy', mode: 'local-journal-analysis' }),
);
app.use('/api/datasets', async (req, res, next) => {
  try {
    if (!req.headers.authorization) return res.sendStatus(401);
    const identity = await fetch(new URL('/auth/me', AUTH_SERVICE_URL), {
      headers: { authorization: req.headers.authorization },
      redirect: 'error',
      signal: AbortSignal.timeout(3000),
    });
    if (!identity.ok)
      return res.sendStatus(identity.status === 401 ? 401 : 503);
    const user = await identity.json();
    if (!user.id) return res.sendStatus(401);
    res.locals.owner = user.id;
    next();
  } catch {
    res.sendStatus(503);
  }
});
app.use(express.json({ limit: '2mb' }));
app.get('/api/datasets', (_req, res) =>
  res.json({ datasets: datasets.list(res.locals.owner) }),
);
app.post('/api/datasets', (req, res, next) => {
  try {
    res
      .status(202)
      .json({
        id: datasets.add(res.locals.owner, req.body),
        status: 'processing',
      });
  } catch (e) {
    if (e instanceof TypeError) res.status(400).json({ error: e.message });
    else next(e);
  }
});
app.get(
  ['/api/datasets/:id/status', '/api/datasets/:id/processing'],
  (req, res) => {
    const dataset = datasets.get(res.locals.owner, req.params.id);
    if (!dataset) return res.sendStatus(404);
    res.json(dataset);
  },
);
const poll = setInterval(() => datasets.processOne(), 100);
const def = proto.loadSync(CONSCIOUSNESS_PROTO_FILE, { keepCase: true });
const rpc = new grpc.Server();
rpc.addService(def['consciousness.ConsciousnessLoopService'], {
  StreamConsciousness(stream) {
    if (
      stream.metadata.get('x-workspace-token')[0] !== JOURNAL_INTERNAL_TOKEN
    ) {
      stream.emit(
        'error',
        Object.assign(new Error('Authentication required'), {
          code: grpc.status.UNAUTHENTICATED,
        }),
      );
      return;
    }
    const { user_id, project_id, context } = stream.request;
    const selected = datasets.get(user_id, project_id);
    if (!selected || selected.status !== 'completed') {
      stream.emit(
        'error',
        Object.assign(new Error('Choose a processed dataset'), {
          code: grpc.status.FAILED_PRECONDITION,
        }),
      );
      return;
    }
    for (const content of describe(selected, context?.at(-1)?.content || ''))
      stream.write({ content, timestamp: Date.now() });
    stream.end();
  },
});
await new Promise((resolve, reject) =>
  rpc.bindAsync(
    '127.0.0.1:' + JOURNAL_RPC_PORT,
    grpc.ServerCredentials.createInsecure(),
    (err) => (err ? reject(err) : resolve()),
  ),
);
const http = app.listen(Number(JOURNAL_HTTP_PORT), '127.0.0.1');
const shutdown = () => {
  clearInterval(poll);
  rpc.forceShutdown();
  http.close(() => datasets.close());
};
process.once('SIGTERM', shutdown);
process.once('SIGINT', shutdown);
