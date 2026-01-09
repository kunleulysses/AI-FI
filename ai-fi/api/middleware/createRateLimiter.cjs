const rateLimit = require('express-rate-limit');

/**
 * Create a simple rate limiter with env-configurable window/limit.
 * window in seconds, limit in requests per window.
 */
function createRateLimiter({ window = '60', limit = '120' } = {}) {
  const windowSeconds = parseInt(window, 10) || 60;
  const max = parseInt(limit, 10) || 120;
  return rateLimit({
    windowMs: windowSeconds * 1000,
    max,
    message: { error: 'Too many requests, slow down.' }
  });
}

module.exports = createRateLimiter;
