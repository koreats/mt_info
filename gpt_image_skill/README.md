# gpt_image_skill

Portable Codex OAuth image-generation skill bundle.

This folder is designed so you can copy it to another PC and let Codex install the skill from here.

## What it installs

It installs the skill named `codex-imagegen-via-chatgpt-oauth`.

The skill uses:
- local `codex` CLI
- the currently logged-in ChatGPT/OpenAI Codex OAuth account
- `codex exec --ignore-user-config`

That `--ignore-user-config` flag is important because it avoids broken local MCP overrides that can hijack image generation.

## Prerequisites on the target PC

Before installing on another machine, make sure:

- `codex` is installed and available on `PATH`
- `codex login status` works
- the user is already logged in with ChatGPT/OpenAI Codex OAuth

This bundle installs the skill files, but it does not install Codex itself or perform the login for you.

## Folder contents

- `install_gpt_image_skill.sh` — portable installer
- `PROMPT_TO_CODEX.md` — paste-ready instruction for Codex
- `codex-imagegen-via-chatgpt-oauth/` — actual skill files

## Quick install on another PC

### Option 1: ask Codex to install it

Open Codex in this folder and say:

- `PROMPT_TO_CODEX.md 파일대로 설치해줘`

or paste the prompt from `PROMPT_TO_CODEX.md` directly.

### Option 2: run the installer yourself

Codex only:

```bash
zsh ./install_gpt_image_skill.sh
```

Install to Codex + Claude Code + OpenCode:

```bash
zsh ./install_gpt_image_skill.sh --all
```

Dry run:

```bash
zsh ./install_gpt_image_skill.sh --dry-run
```

Install into a different home directory for testing:

```bash
zsh ./install_gpt_image_skill.sh --all --home /tmp/test-home
```

## After install

If Codex, Claude Code, or OpenCode were already open, restart those sessions so the newly installed skill is picked up.

## Terminal usage after install

### Codex CLI

```bash
"$HOME/.codex/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh" \
  --prompt "A dusk view of Sangam-dong, Seoul" \
  --copy-to "$PWD/output/sangam-dusk.png"
```

### Claude Code

```bash
"$HOME/.claude/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh" \
  --prompt "A dusk view of Sangam-dong, Seoul"
```

### OpenCode

```bash
"$HOME/.config/opencode/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh" \
  --prompt "A dusk view of Sangam-dong, Seoul"
```
