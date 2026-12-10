#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
stage=prepare
state=
journal_pid=
cleanup() {
  local status=$?
  if [[ -n "$journal_pid" ]]; then
    kill "$journal_pid" 2>/dev/null || true
    wait "$journal_pid" 2>/dev/null || true
  fi
  if ((status != 0)); then
    node journal-workspace/test-diagnostics.mjs "${state:+$state/services.log}" artifacts/cypress/diagnostics "$stage" "$status" || echo "Could not save test diagnostics." >&2
  fi
  if [[ -n "$state" ]]; then rm -rf "$state"; fi
  return "$status"
}
trap cleanup EXIT
state="$(mktemp -d)"
stage=gateway_install
npm --prefix api-gateway ci
stage=gateway_build
npm --prefix api-gateway run build
stage=journal_install
npm --prefix journal-workspace ci
stage=journal_build
npm --prefix journal-workspace run build
stage=journal_tests
npm --prefix journal-workspace test
stage=readiness
AIFI_STATE_DIR="$state" node journal-workspace/run.mjs > "$state/services.log" 2>&1 &
journal_pid=$!
origin="http://127.0.0.1:${JOURNAL_PORT:-4000}"
ready=0
for ((attempt=0; attempt<40; attempt++)); do
  if ! kill -0 "$journal_pid" 2>/dev/null; then break; fi
  if grep -Fq "Journal ready at $origin" "$state/services.log"; then ready=1; break; fi
  sleep 1
done
if [[ "$ready" != 1 ]]; then echo "Journal services did not become ready." >&2; exit 1; fi
stage=cypress
CYPRESS_baseUrl="$origin" npm exec --yes --package=cypress@16.5.1 -- cypress run --config-file journal-workspace/cypress.config.cjs --browser "${CYPRESS_BROWSER:-chrome}"
