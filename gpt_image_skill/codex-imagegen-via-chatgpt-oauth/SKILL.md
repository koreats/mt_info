---
name: codex-imagegen-via-chatgpt-oauth
description: Use the local Codex CLI with a live ChatGPT/OpenAI OAuth login to generate a real image from the terminal, while ignoring user MCP overrides that can break the built-in image path.
license: MIT
metadata:
  category: automation
  phase: v2
---

# Codex image generation via ChatGPT OAuth

Use this skill when you want **terminal-driven image generation through the locally logged-in Codex account**.

This skill is designed to work across:
- OpenCode
- Codex CLI
- Claude Code

## Core idea

This skill uses a **clean child Codex session**:

- `codex exec`
- `--ignore-user-config`
- the existing local Codex OAuth login from `$CODEX_HOME`

The critical flag is `--ignore-user-config`.
It keeps the logged-in Codex auth, but prevents broken user-installed MCP overrides such as a misconfigured `openai-image` server from hijacking image generation.

## What this skill does

- verifies that `codex` is installed
- verifies that `codex login status` is live
- launches a clean `codex exec` child session with OAuth auth intact
- asks the child Codex session to use the real image generation capability
- verifies the resulting PNG under `$CODEX_HOME/generated_images/<session_id>/...`
- optionally copies the verified PNG into a deterministic project path

## What this skill is not

- not the API-key fallback CLI path
- not a direct OpenAI Images API wrapper
- not a promise that the child Codex session can write into the current workspace directly
- not a replacement for Codex's own built-in imagegen when you are already inside a working Codex session

## When to use

- You are in OpenCode or Claude Code and want to leverage the locally logged-in Codex account from the terminal.
- You want one consistent terminal helper across OpenCode, Codex CLI, and Claude Code.
- Your local Codex config has custom MCP/image overrides and you want a clean OAuth-only child execution path.

## When to prefer the current Codex session directly

If you are already inside a working Codex CLI session and native image generation is available there, prefer the current session's built-in image generation path first.

Use this skill's helper when:
- you want a terminal-consistent cross-CLI path, or
- the current non-Codex environment needs to delegate image generation to Codex.

## Preconditions

1. `codex` is installed and on `PATH`
2. `codex login status` reports an active ChatGPT/OpenAI login
3. `codex exec --help` works
4. you accept that successful images may land under `$CODEX_HOME/generated_images/...`

## Required checks

```bash
command -v codex && codex --version
codex login status
codex exec --help
```

## Terminal helpers

Use the helper from the current CLI's installed skill path.

### OpenCode

```bash
"$HOME/.config/opencode/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh" \
  --prompt "A dusk view of Sangam-dong, Seoul"
```

### Codex CLI

```bash
"$HOME/.codex/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh" \
  --prompt "A dusk view of Sangam-dong, Seoul"
```

### Claude Code

```bash
"$HOME/.claude/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh" \
  --prompt "A dusk view of Sangam-dong, Seoul"
```

Optional deterministic copy target:

```bash
"$HOME/.claude/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh" \
  --prompt "A dusk view of Sangam-dong, Seoul" \
  --copy-to "$PWD/output/sangam-dusk.png"
```

## Execution contract

The helper intentionally runs Codex with these properties:

- `--ignore-user-config` to ignore broken user MCP overrides
- `--skip-git-repo-check`
- `--ephemeral`
- `-C <temp dir>`
- `-o <last-message-path>`

The helper does **not** rely on the child writing directly into the workspace.
Instead, it verifies the actual PNG under `$CODEX_HOME/generated_images/<session_id>/...` and then copies it itself if `--copy-to` was provided.

## Verification rules

Success means **all** of the following:

- a child Codex session id was created
- a real PNG exists under `$CODEX_HOME/generated_images/<session_id>/...`
- optional copy into the requested destination succeeds if requested

Self-reported paths are not enough.
The helper verifies the file on disk.

## Known failure mode this skill avoids

A local Codex config can contain a custom `openai-image` MCP server or other overrides.
In that case, the child session may route image generation through that custom server instead of the clean built-in path.
If that server is broken or has a bad API key, image generation fails even though Codex OAuth login itself is fine.

That is why this skill uses `--ignore-user-config`.

## Helper output contract

The helper returns JSON with fields such as:

- `status`
- `session_id`
- `image_path`
- `copied_to`
- `last_message_path`
- `codex_stdout_path`
- `codex_stderr_path`
- `codex_path`
- `login_status`
- `workdir`

Expected status values:

- `ok`
- `ok_copied`
- `image_found_despite_cli_error`
- `image_found_despite_cli_error_copied`
- `failed`

## Notes

- This is the **Codex OAuth path**, not the API-key fallback path.
- If the skill is newly installed, restart already-open OpenCode, Codex CLI, or Claude Code sessions if the skill does not appear immediately.
