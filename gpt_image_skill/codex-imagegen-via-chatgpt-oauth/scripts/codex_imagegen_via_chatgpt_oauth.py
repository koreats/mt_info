#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import tempfile
from pathlib import Path
from typing import Optional


SESSION_ID_RE = re.compile(r"session id:\s*([0-9a-fA-F-]+)", re.IGNORECASE)


class SkillError(RuntimeError):
    pass


def run_command(args: list[str], *, check: bool = True) -> subprocess.CompletedProcess[str]:
    proc = subprocess.run(args, capture_output=True, text=True)
    if check and proc.returncode != 0:
        raise SkillError(proc.stderr.strip() or proc.stdout.strip() or f"Command failed: {' '.join(args)}")
    return proc


def detect_codex() -> str:
    codex_path = shutil.which("codex")
    if not codex_path:
        raise SkillError("`codex` is not installed or not on PATH.")
    return codex_path


def get_login_status() -> str:
    proc = run_command(["codex", "login", "status"], check=False)
    output = (proc.stdout or proc.stderr or "").strip()
    if proc.returncode != 0:
        raise SkillError(output or "`codex login status` failed.")
    if "logged in" not in output.lower():
        raise SkillError(f"Codex login is not active: {output}")
    return output


def ensure_exec_support() -> None:
    proc = run_command(["codex", "exec", "--help"], check=False)
    if proc.returncode != 0:
        raise SkillError("`codex exec --help` failed.")


def resolved_codex_home() -> Path:
    raw = Path.home() / ".codex"
    from_env = Path(subprocess.os.environ.get("CODEX_HOME", str(raw))).expanduser()
    return from_env.resolve()


def build_wrapped_prompt(user_prompt: str) -> str:
    return (
        "Use the real image generation capability for this request. "
        "Do not use code, SVG, ASCII art, placeholder drawings, or external image websites. "
        "Do not switch to any API-key fallback path. "
        "Use the logged-in Codex account only. "
        f"Request: {user_prompt} "
        "If a workspace-local file is not actually writable or verifiable, verify the real saved PNG path on disk and report that checked path only."
    )


def parse_session_id(text: str) -> Optional[str]:
    match = SESSION_ID_RE.search(text)
    return match.group(1) if match else None


def newest_png_under(path: Path) -> Optional[Path]:
    pngs = [p for p in path.rglob("*.png") if p.is_file()]
    if not pngs:
        return None
    pngs.sort(key=lambda p: p.stat().st_mtime, reverse=True)
    return pngs[0]


def safe_copy(src: Path, dst: Path) -> Path:
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, dst)
    return dst


def first_existing_reported_path(last_message_path: Path) -> Optional[Path]:
    if not last_message_path.exists():
        return None
    content = last_message_path.read_text(encoding="utf-8", errors="replace")
    for line in content.splitlines():
        candidate = line.strip().strip("`")
        if not candidate.startswith("/"):
            continue
        p = Path(candidate)
        if p.exists() and p.is_file() and p.suffix.lower() == ".png":
            return p
    return None


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate an image via a logged-in local Codex CLI session.")
    parser.add_argument("--prompt", required=True, help="Image prompt to send to Codex.")
    parser.add_argument(
        "--workdir",
        help="Optional working directory for codex exec. Defaults to a temp directory.",
    )
    parser.add_argument(
        "--copy-to",
        help="Optional destination path to copy the verified generated PNG into after generation.",
    )
    parser.add_argument(
        "--json-indent",
        type=int,
        default=2,
        help="Indent level for JSON output. Default: 2",
    )
    args = parser.parse_args()

    codex_path = detect_codex()
    login_status = get_login_status()
    ensure_exec_support()

    temp_root = Path(tempfile.mkdtemp(prefix="codex-imagegen-"))
    workdir = Path(args.workdir).expanduser().resolve() if args.workdir else temp_root
    workdir.mkdir(parents=True, exist_ok=True)

    last_message_path = temp_root / "last_message.txt"
    stdout_path = temp_root / "codex_stdout.txt"
    stderr_path = temp_root / "codex_stderr.txt"

    wrapped_prompt = build_wrapped_prompt(args.prompt)
    cmd = [
        "codex",
        "exec",
        "--ignore-user-config",
        "--skip-git-repo-check",
        "--ephemeral",
        "--color",
        "never",
        "-C",
        str(workdir),
        "-o",
        str(last_message_path),
        wrapped_prompt,
    ]

    proc = subprocess.run(cmd, capture_output=True, text=True)
    stdout_path.write_text(proc.stdout or "", encoding="utf-8")
    stderr_path.write_text(proc.stderr or "", encoding="utf-8")

    combined = "\n".join(part for part in [proc.stdout, proc.stderr] if part)
    session_id = parse_session_id(combined)

    image_path: Optional[Path] = newest_png_under(workdir)

    if not image_path:
        image_path = first_existing_reported_path(last_message_path)

    if not image_path and session_id:
        session_dir = resolved_codex_home() / "generated_images" / session_id
        if session_dir.exists():
            image_path = newest_png_under(session_dir)

    copied_to: Optional[Path] = None
    if image_path and args.copy_to:
        copied_to = safe_copy(image_path, Path(args.copy_to).expanduser().resolve())

    if image_path and proc.returncode == 0:
        status = "ok_copied" if copied_to else "ok"
        exit_code = 0
    elif image_path and proc.returncode != 0:
        status = "image_found_despite_cli_error_copied" if copied_to else "image_found_despite_cli_error"
        exit_code = 0
    else:
        status = "failed"
        exit_code = proc.returncode or 1

    result = {
        "status": status,
        "prompt": args.prompt,
        "session_id": session_id,
        "image_path": str(image_path) if image_path else None,
        "copied_to": str(copied_to) if copied_to else None,
        "last_message_path": str(last_message_path) if last_message_path.exists() else None,
        "codex_stdout_path": str(stdout_path),
        "codex_stderr_path": str(stderr_path),
        "codex_path": codex_path,
        "login_status": login_status,
        "codex_exit_code": proc.returncode,
        "workdir": str(workdir),
        "used_ignore_user_config": True,
    }

    print(json.dumps(result, ensure_ascii=False, indent=args.json_indent))
    return exit_code


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except SkillError as exc:
        print(json.dumps({"status": "failed", "error": str(exc)}, ensure_ascii=False, indent=2))
        raise SystemExit(1)
