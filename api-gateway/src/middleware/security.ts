import express from 'express';
import helmet from 'helmet';
import type { IncomingMessage } from 'node:http';

export const securityHeaders = helmet();
// Buffer bounded raw bytes instead of parsing/re-serializing request bodies.
// This preserves both JSON and multipart upload boundaries through the proxy.
export const boundedBody = express.raw({ type: () => true, limit: '10mb', inflate: false });

export function clearIdentityHeaders(req: IncomingMessage): void {
  for (const key of Object.keys(req.headers)) {
    if (key.startsWith('x-user-') || key.startsWith('x-project-') || key === 'forwarded') {
      delete req.headers[key];
    }
  }
}
