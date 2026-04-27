#!/bin/bash
# Price Pro Maumee — double-click launcher
# Starts the Vite dev server and opens the site in your default browser.
# Works on macOS. Double-click from Finder to run.

set -e
cd "$(dirname "$0")"

BOLD="\033[1m"
DIM="\033[2m"
RED="\033[38;5;203m"
YELLOW="\033[33m"
REDX="\033[31m"
RESET="\033[0m"

say()   { printf "${RED}▸${RESET} %b\n" "$*"; }
warn()  { printf "${YELLOW}!${RESET} %b\n" "$*"; }
fail()  { printf "${REDX}✗${RESET} %b\n" "$*"; }
title() { printf "\n${BOLD}${RED}%s${RESET}\n${DIM}%s${RESET}\n\n" "$1" "$2"; }

title "Price Pro Maumee" "Launching your dev site…"

if ! command -v node >/dev/null 2>&1; then
  fail "Node.js isn't installed."
  echo ""
  echo "    Install it from: ${BOLD}https://nodejs.org${RESET}"
  echo "    Pick the LTS version, install, then double-click this launcher again."
  echo ""
  read -p "Press Return to close this window… " _
  exit 1
fi

NODE_VER="$(node --version)"
say "Node detected (${NODE_VER})"

if [ ! -d "node_modules" ]; then
  say "First run — installing dependencies (this takes a minute)…"
  if ! npm install --no-audit --no-fund --loglevel=error; then
    fail "npm install failed. Check the output above."
    read -p "Press Return to close this window… " _
    exit 1
  fi
else
  say "Dependencies already installed"
fi

PORT=5173
URL="http://localhost:${PORT}"

say "Starting dev server…"
echo ""

cleanup() {
  if [ -n "${DEV_PID:-}" ] && kill -0 "$DEV_PID" 2>/dev/null; then
    echo ""
    say "Stopping dev server…"
    kill "$DEV_PID" 2>/dev/null || true
    wait "$DEV_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

LOG_FILE="$(mktemp -t pricepromaumee-dev.XXXXXX.log)"
npm run dev > "$LOG_FILE" 2>&1 &
DEV_PID=$!

say "Waiting for the server to come up…"
ATTEMPTS=0
MAX_ATTEMPTS=60
until curl --silent --head --fail --max-time 1 "$URL" >/dev/null 2>&1; do
  DETECTED_PORT="$(grep -oE "http://localhost:[0-9]+" "$LOG_FILE" 2>/dev/null | head -1 | sed -E 's|.*:||')"
  if [ -n "$DETECTED_PORT" ] && [ "$DETECTED_PORT" != "$PORT" ]; then
    PORT="$DETECTED_PORT"
    URL="http://localhost:${PORT}"
    say "Server is on a different port — switching to ${URL}"
  fi

  ATTEMPTS=$((ATTEMPTS + 1))
  if [ $ATTEMPTS -ge $MAX_ATTEMPTS ]; then
    fail "Dev server didn't start within 30 seconds. Last output:"
    echo ""
    tail -30 "$LOG_FILE"
    read -p "Press Return to close this window… " _
    exit 1
  fi

  if ! kill -0 "$DEV_PID" 2>/dev/null; then
    fail "Dev server crashed during startup. Last output:"
    echo ""
    tail -30 "$LOG_FILE"
    read -p "Press Return to close this window… " _
    exit 1
  fi

  sleep 0.5
done

echo ""
say "Server is up at ${BOLD}${URL}${RESET}"
say "Opening your browser…"
open "$URL"

echo ""
printf "${DIM}── Dev server log (Ctrl+C to stop) ──${RESET}\n"
tail -f "$LOG_FILE" &
TAIL_PID=$!

wait "$DEV_PID" 2>/dev/null || true
kill "$TAIL_PID" 2>/dev/null || true
echo ""
say "Dev server stopped. You can close this window."
