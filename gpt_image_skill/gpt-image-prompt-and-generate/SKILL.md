---
name: gpt-image-prompt-and-generate
description: Read the bundled image prompt guide, synthesize a high-quality image prompt first, then immediately generate the image through the installed Codex OAuth image skill.
license: MIT
metadata:
  category: automation
  phase: v1
---

# GPT Image Prompt And Generate

Use this skill when:
- the user explicitly asks for image generation, or
- the requested deliverable clearly needs a new image asset.

This is the **high-level orchestration layer** for the portable bundle.
It does two things in order:

1. **Generate the prompt first** using the bundled guide references.
2. **Immediately execute image generation** through the installed `codex-imagegen-via-chatgpt-oauth` skill.

There is **no approval gate** in this workflow.
Do not stop after generating the prompt unless critical information is missing.

## Core workflow

### Step 1. Read the bundled guide references first

Always read these files before drafting the image prompt:

- `references/시스템지침(gpt).md`
- `references/prompt-engineering-guide.md`
- `references/image-prompt-guide.md`
- `references/expert-domain-priming.md`
- `references/context-engineering-collection.md`

Apply them as follows:
- treat the guide as a **prompt-generation rule engine**
- use structured prompt composition, not ad hoc prose
- choose a relevant real-expert framing when it materially improves prompt quality
- keep signal-to-noise high and avoid vague filler

### Step 2. Generate the image prompt

When the request is for a single image, generate a clean structured prompt first.
Prefer the image-guide JSON structure when practical, but convert it into the final image prompt in the form that will work best for the target image model.

Minimum prompt dimensions to decide explicitly:
- subject
- style
- mood
- composition
- lighting
- details
- aspect ratio / output intent
- avoid / negative constraints

Use English for the final image-generation wording when that improves model performance, while preserving required Korean text literally if the image itself must contain text.

### Step 3. Execute immediately through the installed Codex OAuth skill

After generating the final prompt, run the bundled resolver script:

```bash
"$HOME/.codex/skills/gpt-image-prompt-and-generate/scripts/run_prompt_then_codex_oauth_imagegen.sh" \
  --prompt "<final prompt>"
```

If the current environment only has the skill under Claude Code or OpenCode, the resolver script will find the installed executor automatically.

### Step 4. Verify the result

Execution is only successful when the downstream Codex OAuth skill reports a real PNG path and, if requested, a copied output path.
Do not rely on self-reported success without a verified file path.

## Output behavior

When you use this skill in conversation:
- briefly show the final prompt you synthesized
- then run image generation immediately
- then report the verified output file path

Do not ask for extra approval between prompt generation and execution.

## Missing-info rule

If the request is too ambiguous to generate a useful image, ask the smallest possible clarifying question.
Otherwise proceed directly.

## Multi-image rule

If the user wants multiple different images, handle them **asset by asset**:
1. generate prompt for asset 1
2. execute asset 1
3. repeat for asset 2

Do not batch many unrelated assets into one vague prompt.

## Dependencies

This skill expects the low-level executor skill to also be installed:
- `codex-imagegen-via-chatgpt-oauth`

## Notes

- This skill is for **prompt-first then execute**.
- The actual terminal image generation still happens through the Codex OAuth executor skill.
- The reason for this split is to keep prompt quality logic separate from the execution/auth logic.
