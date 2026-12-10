import { randomUUID } from 'node:crypto';
import type { RequestHandler } from 'express';
import logger from '../utils/logger';

export const requestLogger: RequestHandler = (req, res, next) => {
  const supplied = req.get('x-request-id') ?? '';
  const requestId = /^[A-Za-z0-9._-]{1,80}$/.test(supplied) ? supplied : randomUUID();
  req.headers['x-request-id'] = requestId;
  res.setHeader('x-request-id', requestId);
  const start = performance.now();
  res.once('finish', () => {
    logger.info('request', {
      requestId,
      method: req.method,
      status: res.statusCode,
      durationMs: Math.round(performance.now() - start),
    });
  });
  next();
};
