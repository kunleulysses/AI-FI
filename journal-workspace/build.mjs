import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const cwd = fileURLToPath(new URL('.', import.meta.url));
await build({
  absWorkingDir: cwd,
  entryPoints: {
    auth: '../server/standalone-auth-server.ts',
    chat: '../chat-orchestrator/src/index.ts',
  },
  outdir: 'dist',
  outExtension: { '.js': '.mjs' },
  platform: 'node',
  target: 'node22',
  bundle: true,
  packages: 'external',
  format: 'esm',
  logOverride: { 'import-is-undefined': 'error' },
});
