#!/bin/bash

# DialogueSocialQCM — Dialogue Social
# Finds an available port, starts the dev server, and opens the browser.

APP_DIR="$(cd "$(dirname "$0")/app" && pwd)"

# Find an available port starting from 3000
find_port() {
  local port=3000
  while lsof -iTCP:"$port" -sTCP:LISTEN &>/dev/null; do
    ((port++))
  done
  echo "$port"
}

PORT=$(find_port)

echo "🚀 Lancement de DialogueSocialQCM sur le port $PORT..."

cd "$APP_DIR" && npx next dev --port "$PORT" &
SERVER_PID=$!

# Wait for the server to be ready
until curl -s "http://localhost:$PORT" >/dev/null 2>&1; do
  sleep 0.3
done

echo "✅ Serveur prêt — http://localhost:$PORT"
open "http://localhost:$PORT"

# Keep running until Ctrl+C
trap "kill $SERVER_PID 2>/dev/null; exit" INT TERM
wait $SERVER_PID
