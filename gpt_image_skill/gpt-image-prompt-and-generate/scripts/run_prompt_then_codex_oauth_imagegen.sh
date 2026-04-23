#!/bin/zsh
set -euo pipefail

RUNNER_CANDIDATES=(
  "$HOME/.codex/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh"
  "$HOME/.claude/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh"
  "$HOME/.config/opencode/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh"
)

for runner in "${RUNNER_CANDIDATES[@]}"; do
  if [[ -x "$runner" ]]; then
    exec zsh "$runner" "$@"
  fi
done

echo "No installed codex-imagegen-via-chatgpt-oauth runner found under ~/.codex, ~/.claude, or ~/.config/opencode." >&2
exit 1
