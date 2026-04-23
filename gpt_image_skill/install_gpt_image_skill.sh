#!/bin/zsh
set -euo pipefail

BUNDLE_DIR="$(cd -- "$(dirname -- "$0")" && pwd)"
SKILL_NAME="codex-imagegen-via-chatgpt-oauth"
SOURCE_DIR="$BUNDLE_DIR/$SKILL_NAME"

TARGET_HOME="$HOME"
INSTALL_CODEX=1
INSTALL_CLAUDE=0
INSTALL_OPENCODE=0
DRY_RUN=0

usage() {
  cat <<'EOF'
Usage: zsh ./install_gpt_image_skill.sh [options]

Options:
  --all             Install to Codex + Claude Code + OpenCode
  --with-claude     Install to Claude Code too
  --with-opencode   Install to OpenCode too
  --codex-only      Install only to Codex (default)
  --home PATH       Install under an alternate home directory
  --dry-run         Print planned actions without writing files
  -h, --help        Show this help
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --all)
      INSTALL_CLAUDE=1
      INSTALL_OPENCODE=1
      shift
      ;;
    --with-claude)
      INSTALL_CLAUDE=1
      shift
      ;;
    --with-opencode)
      INSTALL_OPENCODE=1
      shift
      ;;
    --codex-only)
      INSTALL_CLAUDE=0
      INSTALL_OPENCODE=0
      shift
      ;;
    --home)
      TARGET_HOME="$2"
      shift 2
      ;;
    --dry-run)
      DRY_RUN=1
      shift
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage >&2
      exit 1
      ;;
  esac
done

if [[ ! -f "$SOURCE_DIR/SKILL.md" ]]; then
  echo "Missing source skill file: $SOURCE_DIR/SKILL.md" >&2
  exit 1
fi

copy_skill() {
  local base_dir="$1"
  local target_dir="$base_dir/$SKILL_NAME"
  echo "[INSTALL] $target_dir"
  if [[ "$DRY_RUN" == "1" ]]; then
    return 0
  fi

  mkdir -p "$target_dir/scripts"
  cp "$SOURCE_DIR/SKILL.md" "$target_dir/SKILL.md"
  cp "$SOURCE_DIR/scripts/codex_imagegen_via_chatgpt_oauth.py" "$target_dir/scripts/codex_imagegen_via_chatgpt_oauth.py"
  cp "$SOURCE_DIR/scripts/run_codex_oauth_imagegen.sh" "$target_dir/scripts/run_codex_oauth_imagegen.sh"

  chmod +x "$target_dir/scripts/codex_imagegen_via_chatgpt_oauth.py"
  chmod +x "$target_dir/scripts/run_codex_oauth_imagegen.sh"
}

copy_skill "$TARGET_HOME/.codex/skills"

if [[ "$INSTALL_CLAUDE" == "1" ]]; then
  copy_skill "$TARGET_HOME/.claude/skills"
fi

if [[ "$INSTALL_OPENCODE" == "1" ]]; then
  copy_skill "$TARGET_HOME/.config/opencode/skills"
fi

echo
if [[ "$DRY_RUN" == "1" ]]; then
  echo "[DONE] dry run only"
else
  echo "[DONE] skill installed"
fi

echo "Restart already-open Codex / Claude Code / OpenCode sessions if the skill does not appear immediately."
