#!/usr/bin/env bash
set -euo pipefail

# Build de produção, inicia o servidor, roda os testes do Vitest e desliga o servidor ao final.
PID_FILE="/tmp/clone-tabnews-ia-server.pid"
LOG_FILE="/tmp/clone-tabnews-ia-server.log"

cleanup() {
  if [[ -f "$PID_FILE" ]]; then
    PID=$(cat "$PID_FILE" 2>/dev/null || true)
    if [[ -n "${PID:-}" ]] && kill -0 "$PID" 2>/dev/null; then
      kill "$PID" 2>/dev/null || true
    fi
    rm -f "$PID_FILE"
  fi
}
trap cleanup EXIT

npm run build

node --env-file=.env.development node_modules/next/dist/bin/next start >"$LOG_FILE" 2>&1 &
echo $! >"$PID_FILE"

# Aguarda o servidor ficar disponível (máximo ~30s)
for i in $(seq 1 30); do
  if curl -sf http://localhost:3000 >/dev/null 2>&1; then
    break
  fi
  sleep 1
done

npx vitest run --config vitest.config.mts
