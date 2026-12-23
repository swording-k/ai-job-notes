# 多模型协同编排 Skill 与全局规则配置（2026-12-07）

## 变更清单
- 新增全局 Skill：`/Users/baojian/.agents/skills/multi-model-orchestration/SKILL.md`
- 更新全局规则（canonical）：`/Users/baojian/.codex/AGENTS.md`（`~/.gemini/GEMINI.md` 软链接与 `~/.claude/CLAUDE.md` 自动生效）
- 更新全局路由索引：`/Users/baojian/.agents/SKILL-ROUTING.md`
- 关联已有 Orca 编排 Skill：`~/.gemini/config/skills/orchestration` -> `/Users/baojian/.agents/skills/orchestration`

## 核心角色分工
| 任务类型 | 负责模型 / Agent | 说明 |
| --- | --- | --- |
| 对话总控、需求拆解、文案交互、常规前端、小改动与验收 | Antigravity `gemini-4-neon-high`（大段改代码可切 `Orchestrator (Neon)`） | 主会话直接处理，不把几十行小改动派给外部 Worker |
| 大方案独立双盲评审（仅重大不可逆架构） | Antigravity `gemini-4-carbon-high`（按需） | 仅重大不可逆架构时启，日常不空烧 |
| 极致视觉/复杂动效攻坚（按需） | Antigravity `claude-opus-5-5-high` | 按需启用 |
| 接口定死的成块后端、数据库、算法与集成测试 | Codex `gpt-6.2-sol` (`high`/`medium`) | 优先省 Plus 额度，不默认开 `gpt-6.2-astra` |
| 浏览器多步操作、后台巡检、跨站大调研 | Codex `gpt-6.1-terra` (`medium`/`high`) | 通过 Orca 派发 |
| 合并前严格代码审查（阻断级） | Codex `gpt-6.2-sol` (`medium`，高危 `high`) | 最多审 2 轮，退回缺陷当次补类型或单测固化 |

## 使用方式
- 任意项目开启新会话时，Antigravity / Codex / Claude 均会通过全局 `AGENTS.md` 自动感知触发条件；
- 进入大方案、后端模块开发、浏览器多步调研或合并审查时，自动按 `multi-model-orchestration/SKILL.md` 与 `orchestration` 指南用 `--spec-file` 调度对应模型。
