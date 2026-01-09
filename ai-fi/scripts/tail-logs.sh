#!/usr/bin/env bash
# Tail the most relevant AI-Fi logs without guessing paths manually.
# Usage: ./scripts/tail-logs.sh

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Prefer ai-fi/logs then server/logs, else print a hint.
if ls "$ROOT_DIR/logs"/*.log >/dev/null 2>&1; then
  LOG_FILE="$(ls -1t "$ROOT_DIR"/logs/*.log | head -n1)"
  echo "Tailing latest AI-Fi log: $LOG_FILE"
  tail -f "$LOG_FILE"
elif ls "$ROOT_DIR/../server/logs"/*.log >/dev/null 2>&1; then
  LOG_FILE="$(ls -1t "$ROOT_DIR"/../server/logs/*.log | head -n1)"
  echo "Tailing server log: $LOG_FILE"
  tail -f "$LOG_FILE"
else
  echo "No log files found in $ROOT_DIR/logs or ../server/logs"
  exit 1
fi
