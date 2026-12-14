#\!/bin/bash
# Price Pro Maumee — FORCE push to GitHub (overwrites remote main)
# Fetches remote first so --force-with-lease has the ref it needs to verify.

set -e
cd "$(dirname "$0")"

BOLD="\033[1m"
DIM="\033[2m"
RED="\033[38;5;203m"
YELLOW="\033[33m"
REDX="\033[31m"
GREEN="\033[32m"
RESET="\033[0m"

say()   { printf "${RED}▸${RESET} %b\n" "$*"; }
ok()    { printf "${GREEN}✓${RESET} %b\n" "$*"; }
warn()  { printf "${YELLOW}\!${RESET} %b\n" "$*"; }
fail()  { printf "${REDX}✗${RESET} %b\n" "$*"; }
title() { printf "\n${BOLD}${RED}%s${RESET}\n${DIM}%s${RESET}\n\n" "$1" "$2"; }

title "Price Pro Maumee" "FORCE-pushing main to GitHub (overwriting remote)…"

REMOTE_URL="$(git remote get-url origin 2>/dev/null || true)"
say "Remote: ${BOLD}${REMOTE_URL}${RESET}"

BRANCH="$(git rev-parse --abbrev-ref HEAD)"
say "Branch: ${BOLD}${BRANCH}${RESET}"

LOCAL_HEAD="$(git rev-parse HEAD 2>/dev/null || echo none)"
say "Local HEAD:  ${LOCAL_HEAD:0:7}  ($(git log -1 --pretty=%s 2>/dev/null))"

echo ""
say "Fetching remote refs first so --force-with-lease has something to compare to…"
if \! git fetch origin "$BRANCH" 2>&1; then
  warn "Couldn't fetch — remote branch may not exist yet. Will try plain force."
fi

REMOTE_HEAD="$(git rev-parse "origin/${BRANCH}" 2>/dev/null || echo none)"
if [ "$REMOTE_HEAD" \!= "none" ]; then
  say "Remote HEAD: ${REMOTE_HEAD:0:7}  ($(git log -1 --pretty=%s "$REMOTE_HEAD" 2>/dev/null))"
fi

echo ""
warn "About to OVERWRITE the remote ${BRANCH} branch."
echo ""

if git push --force-with-lease -u origin "$BRANCH" 2>&1; then
  echo ""
  ok "Force push complete."
  ok "View it: ${REMOTE_URL%.git}/tree/${BRANCH}"
else
  echo ""
  warn "Force-with-lease still rejected. Falling back to plain --force…"
  echo ""
  if git push --force -u origin "$BRANCH" 2>&1; then
    echo ""
    ok "Plain force push complete."
    ok "View it: ${REMOTE_URL%.git}/tree/${BRANCH}"
  else
    echo ""
    fail "Push failed for both modes. Likely an auth issue."
  fi
fi

echo ""
read -p "Press Return to close this window… " _
