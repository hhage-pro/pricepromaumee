#\!/bin/bash
# Commits CLAUDE.md and pushes to GitHub. One-shot use.
# Cleans up stale git locks first (left over from sandbox edits).
set -e
cd "$(dirname "$0")"

BOLD="\033[1m"; DIM="\033[2m"; RED="\033[38;5;203m"; GREEN="\033[32m"; REDX="\033[31m"; RESET="\033[0m"
say()   { printf "${RED}▸${RESET} %b\n" "$*"; }
ok()    { printf "${GREEN}✓${RESET} %b\n" "$*"; }
fail()  { printf "${REDX}✗${RESET} %b\n" "$*"; }

printf "\n${BOLD}${RED}%s${RESET}\n${DIM}%s${RESET}\n\n" "Price Pro Maumee" "Committing CLAUDE.md and pushing…"

# Stale git locks left over from a sandbox session that couldn't unlink them.
# Safe to remove — no real git process is running here.
rm -f .git/index.lock .git/HEAD.lock .git/refs/heads/main.lock 2>/dev/null || true
say "Cleared any stale git locks"

# Stage CLAUDE.md (and anything else uncommitted in the working tree).
git add CLAUDE.md
git status --short | head -10
echo ""

# Commit only if there's something to commit.
if git diff --cached --quiet; then
  say "Nothing to commit — CLAUDE.md is already in the tree."
else
  git commit -m "Add CLAUDE.md — project memory for Cowork ↔ Claude Code handoff" >/dev/null
  ok "Committed: $(git log -1 --pretty='%h %s')"
fi

echo ""
say "Pushing to origin/main…"
echo ""
if git push -u origin main 2>&1; then
  echo ""
  ok "Pushed. View it: https://github.com/hhage-pro/pricepromaumee/blob/main/CLAUDE.md"
else
  echo ""
  fail "Push failed. If it's a non-fast-forward, run force-push.command instead."
fi

echo ""
read -p "Press Return to close this window… " _
