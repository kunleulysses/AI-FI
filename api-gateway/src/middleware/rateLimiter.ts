import { rateLimit, type Store } from 'express-rate-limit';
import { slowDown } from 'express-slow-down';
import Redis from 'ioredis';
import { config } from '../config';
import logger from '../utils/logger';

const redis = process.env.REDIS_HOST
  ? new Redis({
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT ?? 6379),
      db: Number(process.env.REDIS_DB ?? 0),
      password: process.env.REDIS_PASSWORD || undefined,
      maxRetriesPerRequest: 1,
      commandTimeout: 2000,
    })
  : undefined;
redis?.on('error', () => logger.warn('Rate-limit storage unavailable'));

// Keep increment and expiry atomic so a failed process cannot leave a permanent limit.
function store(name: string, windowMs: number): Store | undefined {
  if (!redis) return undefined;
  const db = redis;
  const prefix = 'featherweight:gateway:' + name + ':';
  return {
    prefix,
    async increment(key) {
      const [count, ttl] = (await db.eval(
        "local n = redis.call('INCR', KEYS[1]); if n == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]) end; return {n, redis.call('PTTL', KEYS[1])}",
        1,
        prefix + key,
        windowMs,
      )) as [number, number];
      return { totalHits: count, resetTime: new Date(Date.now() + ttl) };
    },
    async decrement(key) {
      await db.eval(
        "if tonumber(redis.call('GET', KEYS[1]) or '0') > 0 then redis.call('DECR', KEYS[1]) end",
        1,
        prefix + key,
      );
    },
    async resetKey(key) {
      await db.del(prefix + key);
    },
  };
}
export const generalRateLimit = rateLimit({
  windowMs: config.rateWindow,
  limit: config.rateLimit,
  standardHeaders: 'draft-6',
  legacyHeaders: true,
  store: store('ip', config.rateWindow),
  skipSuccessfulRequests: process.env.RATE_LIMIT_SKIP_SUCCESS === 'true',
});
export const authRateLimit = rateLimit({ windowMs: 900000, limit: 10, store: store('auth', 900000) });
export const adminRateLimit = rateLimit({ windowMs: 900000, limit: 5, store: store('admin', 900000) });
export const userRateLimit = rateLimit({
  windowMs: 900000,
  skip: (req) => !!req.principal?.roles.includes('admin'),
  keyGenerator: (req) => req.principal?.id ?? req.ip ?? 'unknown',
  limit: (req) => (req.principal?.roles.includes('premium') ? 500 : 100),
  store: store('user', 900000),
});
export const slowDownMiddleware = slowDown({
  windowMs: config.rateWindow,
  delayAfter: Math.max(1, Math.floor(config.rateLimit / 2)),
  delayMs: (hits) => Math.min(1000, hits * 5),
  store: store('delay', config.rateWindow),
});
export function closeRateStore() {
  redis?.disconnect();
}
