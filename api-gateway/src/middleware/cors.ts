import cors from 'cors';
import type { RequestHandler } from 'express';
import { config } from '../config';

export const corsPolicy: RequestHandler = cors({
  origin(origin, callback) {
    if (!origin || config.cors.includes(origin)) return callback(null, true);
    callback(Object.assign(new Error('Origin is not allowed'), { status: 403 }));
  },
  credentials: config.credentials,
  exposedHeaders: ['x-request-id'],
  maxAge: 600,
});
