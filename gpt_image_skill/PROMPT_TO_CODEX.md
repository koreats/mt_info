이 폴더를 portable skill bundle 로 보고 설치해줘.

해야 할 일:
1. 현재 폴더에서 `zsh ./install_gpt_image_skill.sh --all` 을 실행해.
2. 설치가 끝나면 어떤 경로에 설치되었는지 요약해.
3. 이미 열려 있는 Codex / Claude Code / OpenCode 세션이 있으면 재시작이 필요하다고 알려줘.
4. 설치 후 사용 예시로 아래 명령 하나를 보여줘:

```bash
"$HOME/.codex/skills/codex-imagegen-via-chatgpt-oauth/scripts/run_codex_oauth_imagegen.sh" \
  --prompt "A watercolor illustration of a red fox reading a book under a tree at sunset" \
  --copy-to "$PWD/output/fox.png"
```
