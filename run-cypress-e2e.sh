#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
npm --prefix api-gateway ci
npm --prefix api-gateway run build
npm --prefix journal-workspace ci
npm --prefix journal-workspace run build
npm --prefix journal-workspace test
state="$(mktemp -d)"
AIFI_STATE_DIR="$state" node journal-workspace/run.mjs > "$state/services.log" 2>&1 &
journal_pid=$!
cleanup() {
  kill "$journal_pid" 2>/dev/null || true
  wait "$journal_pid" 2>/dev/null || true
  rm -rf "$state"
}
trap cleanup EXIT
origin="http://127.0.0.1:${JOURNAL_PORT:-4000}"
ready=0
for ((attempt=0; attempt<40; attempt++)); do
  if ! kill -0 "$journal_pid" 2>/dev/null; then break; fi
  if grep -Fq "Journal ready at $origin" "$state/services.log"; then ready=1; break; fi
  sleep 1
done
if [[ "$ready" != 1 ]]; then cat "$state/services.log"; exit 1; fi
CYPRESS_baseUrl="$origin" npm exec --yes --package=cypress@16.5.1 -- cypress run --config-file journal-workspace/cypress.config.cjs --browser "${CYPRESS_BROWSER:-chrome}"
