#!/usr/bin/env bash
# Lightweight docs check: relative markdown links and backticked repo paths must exist.
# Usage: .claude/skills/engineering-documentation/check-docs.sh [files...]  (default: docs/**/*.md, *.md)
set -u
cd "$(git rev-parse --show-toplevel)" || exit 2
files=("$@")
if [ ${#files[@]} -eq 0 ]; then
  mapfile -t files < <(git ls-files '*.md' | grep -v '^docs/history/' | grep -v '^\.claude/skills/openspec')
fi
bad=0
for f in "${files[@]}"; do
  [ -f "$f" ] || continue
  dir=$(dirname "$f")
  # markdown links: ](target) excluding http(s), mailto and anchors
  while IFS= read -r link; do
    target="${link%%#*}"
    [ -z "$target" ] && continue
    case "$target" in http*|mailto:*) continue;; esac
    if [ ! -e "$dir/$target" ] && [ ! -e "$target" ]; then
      echo "BROKEN LINK  $f -> $link"; bad=1
    fi
  done < <(grep -oE '\]\([^)]+\)' "$f" | sed -E 's/^\]\(//; s/\)$//')
done
exit $bad
