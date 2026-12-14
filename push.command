#\!/bin/bash
# Price Pro Maumee — push to GitHub
# Double-click to push the local main branch to the GitHub repo.
# Uses your local Git/GitHub credentials (Keychain, SSH, or gh CLI).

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

title "Price Pro Maumee" "Pushing latest commit to GitHub…"

if [ \! -d .git ]; then
  fail "This folder isn't a git repo. Was push.command moved out of the project root?"
  read -p "Press Return to close… " _
  exit 1
fi

REMOTE_URL="$(git remote get-url origin 2>/dev/null || true)"
if [ -z "$REMOTE_URL" ]; then
  fail "No 'origin' remote configured. Add one with: git remote add origin <url>"
  read -p "Press Return to close… " _
  exit 1
fi
say "Remote: ${BOLD}${REMOTE_URL}${RESET}"

BRANCH="$(git rev-parse --abbrev-ref HEAD)"
say "Branch: ${BOLD}${BRANCH}${RESET}"

LOCAL_HEAD="$(git rev-parse HEAD 2>/dev/null || echo none)"
say "Local HEAD: ${LOCAL_HEAD:0:7}  ($(git log -1 --pretty=%s 2>/dev/null))"

echo ""
say "Pushing… (this may prompt for your GitHub credentials if Keychain hasn't cached them)"
echo ""

if git push -u origin "$BRANCH" 2>&1; then
  echo ""
  ok "Push complete. ${REMOTE_URL%.git}/tree/${BRANCH}"
else
  echo ""
  fail "Push failed. Common causes:"
  echo ""
  echo "    • Remote has new commits — pull first:"
  echo "        git pull --rebase origin ${BRANCH}"
  echo "    • Auth issue — sign in via gh CLI:"
  echo "        gh auth login   # then re-run this script"
  echo "    • Force-push needed (overwriting remote):"
  echo "        git push --force-with-lease origin ${BRANCH}"
  echo ""
fi

echo ""
read -p "Press Return to close this window… " _
