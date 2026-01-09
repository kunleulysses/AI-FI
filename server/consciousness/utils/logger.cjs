/**
 * Simple logger for consciousness utilities
 */

class Logger {
  info(message, meta = {}) {
    console.log(`[INFO] ${message}`, meta);
  }

  warn(message, meta = {}) {
    console.warn(`[WARN] ${message}`, meta);
  }

  error(message, meta = {}) {
    console.error(`[ERROR] ${message}`, meta);
  }

  debug(message, meta = {}) {
    if (process.env.NODE_ENV === 'development' || process.env.DEBUG) {
      console.log(`[DEBUG] ${message}`, meta);
    }
  }

  child(context = {}) {
    // Return a logger with context pre-applied
    return {
      info: (message, meta = {}) => this.info(message, { ...context, ...meta }),
      warn: (message, meta = {}) => this.warn(message, { ...context, ...meta }),
      error: (message, meta = {}) => this.error(message, { ...context, ...meta }),
      debug: (message, meta = {}) => this.debug(message, { ...context, ...meta })
    };
  }
}

const logger = new Logger();

module.exports = { logger };