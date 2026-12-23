# ego-browser（Ego Lite）全客户端统一配置（2026-12-10）

## 变更概述

将本机浏览器自动化与登录态网页操作统一收敛到 **Ego Lite**（`ego-browser` CLI + Skill），替代原有的 Chrome 优先配置，确保所有 Agent（Antigravity、Codex、Claude Code、OpenCode、Cursor、WorkBuddy 及 Orca 各 Bot）在自媒体后台操作、网页调研、前端验收等场景下默认复用 Ego Lite 的已登录态与独立 TaskSpace。

## 安装与软链状态

- CLI：`/Users/baojian/.local/bin/ego-browser`（v2.2.1）
- Skill 源文件：`/Users/baojian/.local/share/ego/ego-skills`
- 已统一软链到的客户端目录：
  - `~/.agents/skills/ego-browser`
  - `~/.claude/skills/ego-browser`
  - `~/.codex/skills/ego-browser`（本次补齐）
  - `~/.gemini/antigravity-cli/skills/ego-browser`
  - `~/.config/opencode/skills/ego-browser`（本次补齐）
  - `~/.cursor/skills/ego-browser`（本次补齐）
  - `~/.workbuddy/skills/ego-browser`

## 规则与路由同步

1. **全局规范**（`~/.codex/AGENTS.md`，`~/.gemini/GEMINI.md` 与 `~/.claude/CLAUDE.md` 均引用此文件）：
   - 将默认网页控制台操作浏览器从 Chrome 更新为已登录的 Ego Lite（通过 `ego-browser` skill / CLI 操控）。
   - 明确浏览器自动化、网页操作、自媒体后台发布与跨站调研优先使用 `ego-browser`。
2. **全局技能路由**（`~/.agents/SKILL-ROUTING.md`）：
   - `浏览器操作` 一行首选工具更新为 `ego-browser`。
3. **多模型编排 SOP**（`~/.agents/skills/multi-model-orchestration/SKILL.md`）：
   - 浏览器多步操作 / 后台巡检 / 跨站大调研明确备注默认优先调用 `ego-browser` 操控已登录的 Ego Lite。

## 使用与验证

- 每次执行浏览器任务前先运行 `ego-browser skill` 获取当前版本指令，使用 `ego-browser nodejs` 在独立 `taskSpace` 中操作，完成后通过 `task.finish({ keep: [] })` 清理临时标签页。
- 实机验证（2026-12-10）：通过 `ego-browser nodejs` 创建 TaskSpace、打开 `https://example.com`、抓取标题与页面快照并关闭清理，总耗时 2.3s（内部执行 1.68s）。
