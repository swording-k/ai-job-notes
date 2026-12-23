## MCP 配置指南

## MCP 配置文件

`~/.claude.json` - MCP 服务器配置

## 已配置的 MCP 服务器

### MiniMax MCP

```json
"MiniMax": {
  "type": "stdio",
  "command": "/Users/baojian/.local/bin/uvx",
  "args": ["minimax-coding-plan-mcp", "-y"],
  "env": {
    "MINIMAX_API_KEY": "sk-cp-fj-...(你的API Key)",
    "MINIMAX_API_HOST": "https://api.minimaxi.com"
  }
}
```

**功能**：
- `web_search` - 网络搜索
- `understand_image` - 图片理解（支持截图粘贴）

---

### GitHub MCP

```json
"github": {
  "type": "http",
  "url": "https://api.githubcopilot.com/mcp/",
  "headers": {
    "Authorization": "Bearer github_pat_11BI3N46Q...(你的PAT)"
  }
}
```

**功能**：
- 创建 Pull Request
- 查看/管理 Issues
- 查看 GitHub Actions
- 评论 PR/Issue

### OpenScreen MCP（2026-10-29 新增）

**推荐：stdio，不需要端口和 Token。**

OpenCode 项目配置（`~/Desktop/baojian-ip-studio/opencode.json`）：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "openscreen": {
      "type": "local",
      "command": ["/Applications/Openscreen.app/Contents/MacOS/Openscreen", "mcp"],
      "enabled": true
    }
  }
}
```

Claude Code：

```bash
claude mcp add openscreen -- "/Applications/Openscreen.app/Contents/MacOS/Openscreen" mcp
```

Codex：

```bash
codex mcp add openscreen -- "/Applications/Openscreen.app/Contents/MacOS/Openscreen" mcp
```

**功能（55 个工具）**：
- 读项目：`listProjects`、`getCurrentDocument`、`getTranscriptWords`
- 粗剪：`removeWords`、`addTrim`、`setClipRange`
- 缩放：`addAutoZooms`、`addZoom`、`setZoom`
- 包装：`setAspectRatio`、`setEditorSettings`、`setCaptionSettings`
- 导出/检查：`exportVideo`、`getFrames`
- 安全：`createCheckpoint`、`restoreCheckpoint`
- 录制：`startRecording`、`stopRecording`

**HTTP 方式**：OpenScreen → AI settings → MCP server → 打开；要允许编辑还要开 **MCP edits**。它只监听 `127.0.0.1`，Token 会因 Regenerate、改端口或服务未开失效。**Token 绝不写进仓库/笔记/截图**；2026-10-29 截图里的旧 Token 实测已 401。优先用 stdio。

**注意**：OpenCode 改完 `opencode.json` 要退出重启；`command` 必须是数组。

**本机配置状态（2026-10-29）**：

| 客户端 | 作用域 | 配置文件 | 状态 |
|--------|--------|----------|------|
| OpenCode | 项目级（仅 `baojian-ip-studio`） | 仓库根 `opencode.json` | 已配 |
| Claude Code | user 级（所有项目） | `~/.claude.json` | ✓ Connected |
| Codex | 全局 | `~/.codex/config.toml` | 已写入 |

验证：

```bash
claude mcp get openscreen          # 应显示 Scope: User config / Status: Connected
claude mcp list | grep openscreen
codex mcp list | grep openscreen
```

Claude Code 里输入 `/mcp` 也能看到。已有会话要新开才会加载 MCP。

---

## 验证 MCP 配置

```
/mcp
```

应该看到：
- `MiniMax` - ✅ connected
- `github` - ✅ connected

## 已移除的 MCP（2026-04-22 清理）

以下 MCP 之前配置但已移除：
- `crosspaste` - 服务器端口 13130 无响应，已移除
- `claude-mem` - npm 包 @thedotmack/claude-mem 不存在，已移除
- `frontend-design` - npm 包 @anthropic/frontend-design 不存在，作为 skill 使用
- `web-access` - npm 包 @ezeis/web-access 不存在，作为 skill 使用
- `pua` - npm 包 @tanweai/pua 不存在，作为 skill 使用

**注意**：frontend-design、web-access、pua 实际上是 **Skills**（技能模块），不是 **MCP Servers**。它们不需要连接，直接通过 `/skill-name` 或任务上下文自动触发。

---

## 常见问题

**Q: 为什么 `/mcp` 看不到 MiniMax？**
A: MCP 配置修改后需要完全重启 Claude Code（新开窗口）

**Q: Skills 和 MCP Servers 有什么区别？**
A:
- **MCP Servers**：通过 `.mcp.json` 配置的外部服务连接，需要正常运行
- **Skills**：存放在 `~/.claude/skills/` 的技能模块，直接通过上下文触发

---


