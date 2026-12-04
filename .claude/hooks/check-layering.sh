#!/usr/bin/env bash
# Layering guard: src/core and src/infrastructure/parsers must not import 'vscode'.
#   check-layering.sh --all      scan the whole tree (used by /verify and CI)
#   (no args)                    PostToolUse hook mode: reads the tool-call JSON on stdin and
#                                checks only the edited file; exit 2 feeds the message back to Claude.
set -u
cd "${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel)}" || exit 0

PATTERN="(from|require\()\s*['\"]vscode['\"]"
GUARDED=(src/core src/infrastructure/parsers)

if [ "${1:-}" = "--all" ]; then
  if hits=$(grep -rnE "$PATTERN" --include='*.ts' "${GUARDED[@]}" 2>/dev/null) && [ -n "$hits" ]; then
    echo "Layering violation: 'vscode' imported in domain/parser code:" >&2
    echo "$hits" >&2
    exit 1
  fi
  echo "layering ok (no 'vscode' imports in ${GUARDED[*]})"
  exit 0
fi

# Hook mode
file=$(node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>{try{const j=JSON.parse(d);console.log((j.tool_input&&(j.tool_input.file_path||j.tool_input.path))||"")}catch{console.log("")}})' 2>/dev/null)
[ -z "$file" ] && exit 0
rel="${file#"$PWD"/}"
case "$rel" in
  src/core/*.ts|src/core/*/*.ts|src/core/*/*/*.ts|src/core/*/*/*/*.ts|src/infrastructure/parsers/*|src/infrastructure/parsers/*/*|src/infrastructure/parsers/*/*/*) ;;
  *) exit 0 ;;
esac
[ -f "$rel" ] || exit 0
if grep -nE "$PATTERN" "$rel" >/dev/null 2>&1; then
  echo "Layering violation in $rel: domain and parser code must not import 'vscode' (see .claude/rules/layering.md). Move the VS Code-specific part to src/presentation or behind a port." >&2
  exit 2
fi
exit 0
