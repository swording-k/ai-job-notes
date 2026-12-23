# 2026-11-05 全局 Skills 整理

# 全局 Skill 调用指南

更新：2026-11-05。用户维护的共享能力放在 `~/.agents/skills`。插件技能由各客户端自己的插件目录管理，不拷贝插件缓存。读本文件的相关部分后，再读取选中 Skill 的 SKILL.md，不预读所有参考文档。

## 选择规则

| 实际任务 | 优先入口 | 不匹配的情况 |
| --- | --- | --- |
| 中文初稿、改稿、去空话和重复 | human-writing | 纯技术结构与事实核查仍遵守对应领域规则 |
| 公众号/博客长文的选题和故事推进 | khazix-writer 的通用方法 | 短帖、纯标题，不复制指定作者的独特表达 |
| 情书、个人回忆、人物故事、克制留白、多视角叙事 | sg-writing-skill | 不单独承担新闻、技术、医疗、法律或事实核验 |
| 程序化视觉片、3D Logo、粒子、节拍、歌词 MV、VJ | kiro-motion-studio | 静态图、普通网页和真实录屏剪辑 |
| 产品网页宣传片、镜头卡、Remotion | video-shotcraft | 纯 3D/VJ 需求不必套网页录制流程 |
| 真实录屏与口播粗剪 | 客户端已有 OpenScreen 工具；项目 SOP 优先 | 不重新生成虚假的产品录屏 |
| 静态海报、插画、生成或修改图片 | 当前客户端 imagegen/视觉生产工具 | 不用视频渲染流程处理静态图 |
| 前端实现与审美 | taste-skill / impeccable，按具体需求选一个主流程 | premium/emil/GSAP 只补具体风格或交互问题，不同时堆所有设计 skill |
| 网页滚动与时间线动效 | gsap-scrolltrigger / gsap-timeline；React 或既有 Motion 项目按现有栈 | 不为已有轻量动画另加整套依赖 |
| 动画掉帧 | animation-performance / gsap-performance | 不代替视觉设计或产品宣传片流程 |
| 浏览器操作 | 当前客户端提供的浏览器工具；需要 CLI 且允许时读 agent-browser | 不用旧 WSL/Linux 启动包装，不绕过页面或工具限制 |
| AI 新闻与选题素材 | aihot，实时查询 | 不凭训练记忆编近期新闻 |
| 新集成与成熟方案选择 | search-first | 普通问答、纯配置与明确小修复不重复检索 |
| 故障与回归 | systematic-debugging，再按改动选必要验证 | 不把所有问题升级成大规模测试项目 |
| Word / PPT / PDF / 表格 | 优先客户端已提供的对应官方文档技能；否则本地 docx/pptx/pdf/xlsx | 不把同类插件版、本地版流程全部跑一遍 |
| 本机二进制内部实现 | reverse-engineer-anything / REA | 有源码的普通架构分析先读源码 |
| Obsidian | obsidian-cli / obsidian-markdown；按操作或格式选择 | 不对其他项目强加 Vault 专属规则 |

## 共用与优先级

- 用户当前要求、项目事实与项目规则优先；一个任务选一个主 Skill，辅助只补当前缺口。用户已经提供的信息不重复问。
- 写作中的日期、金额、对白、经历必须有真实来源；不会因为叙事模板需要而补造。若明确要求虚构，另行标明。
- 参考作者仅提取通用方法，不仿作在世作者的独特风格，不冒名，不默认带入案例中的品牌与水印。
- 视觉 Skill 的上游环境属于示例。使用本机实际的 Node/Python/ffmpeg 与浏览器路径；先核对工具，按实际任务安装依赖。本轮只配置技能，没有生成视频，也没有验证完整渲染。
- Codex、OpenCode 与 DeepSeek Harness 的当前源码/文档支持 `~/.agents/skills`；Claude/Gemini/Cursor/WorkBuddy 的四项新增能力另有原生 skills 目录链接。其他客户端必须确认自身发现机制，不能承诺未知或云端客户端自动读取本机文件。
- 全局规则唯一正文为 `~/.codex/AGENTS.md`；Claude 用引用兼容，OpenCode/Gemini 通过文件链接读取。
- 新会话可重新发现安装。已运行会话若还显示旧目录，重新开启；不要把安装完成等同于所有客户端已真实调用。

## 分类目录

下表按真实文件路径去重；客户端专属 skill 保留原归属，只有任务匹配且工具可用时读取。`示例` 行是其他 skill 的教学资源，不作为独立默认能力。

| 名称 | 用途索引 | 实际 SKILL.md |
| --- | --- | --- |
| agent-browser | Browser Automation with agent-browser | `/Users/baojian/.agents/skills/agent-browser/skills/agent-browser/SKILL.md` |
| agent-skill-creator | /agent-skill-creator — Level 5 Skill Dark Factory | `/Users/baojian/.agents/skills/agent-skill-creator/SKILL.md` |
| aihot | AIHOT | `/Users/baojian/.agents/skills/aihot/SKILL.md` |
| animation-performance | Animation Performance | `/Users/baojian/.codex/skills/animation-performance/SKILL.md` |
| apple-notes | Apple Notes CLI | `/Users/baojian/.workbuddy/skills/skill_2053081347554050048/SKILL.md` |
| authentic-course-lab | 真实课程实验 | `/Users/baojian/.codex/skills/authentic-course-lab/SKILL.md` |
| brainstorming | Brainstorming Ideas Into Designs | `/Users/baojian/.agents/skills/brainstorming/SKILL.md` |
| browser-swarm | Browser Swarm — Self-Orchestrating Parallel Agents | `/Users/baojian/.agents/skills/agent-browser/skills/browser-swarm/SKILL.md` |
| claude-code-plugin-release | Version Bump & Release Workflow | `/Users/baojian/.claude/skills/claude-mem/plugin/skills/version-bump/SKILL.md` |
| claudeception | Claudeception | `/Users/baojian/.claude/skills/claudeception/SKILL.md` |
| clawpilot-config | ClawPilot Config | `/Users/baojian/.claude/skills/clawpilot-config/SKILL.md` |
| clawpilot-doctor | ClawPilot Doctor | `/Users/baojian/.claude/skills/clawpilot-doctor/SKILL.md` |
| clawpilot-pair | ClawPilot Pair | `/Users/baojian/.claude/skills/clawpilot-pair/SKILL.md` |
| clawpilot-send | ClawPilot Send | `/Users/baojian/.claude/skills/clawpilot-send/SKILL.md` |
| codex-theme-creator | Codex Theme Creator | `/Users/baojian/.codex/skills/codex-theme-creator/SKILL.md` |
| continuous-learning | Continuous Learning Skill | `/Users/baojian/.claude/skills/claudeception/.claude/skills/continuous-learning/SKILL.md` |
| defuddle | Defuddle | `/Users/baojian/.agents/skills/defuddle/SKILL.md` |
| design-taste-frontend | tasteskill v2 | `/Users/baojian/.codex/skills/taste-skill/SKILL.md` |
| do | Do Plan | `/Users/baojian/.claude/skills/claude-mem/plugin/skills/do/SKILL.md` |
| docx | DOCX creation, editing, and analysis | `/Users/baojian/.agents/skills/docx/SKILL.md` |
| emil-design-eng | Design Engineering | `/Users/baojian/.codex/skills/emil-design-eng/SKILL.md` |
| find-skills | Find Skills | `/Users/baojian/.agents/skills/find-skills/SKILL.md` |
| frontend-design | frontend-design | `/Users/baojian/.claude/skills/frontend-design/SKILL.md` |
| gsap-core | GSAP Core | `/Users/baojian/.codex/skills/gsap-core/SKILL.md` |
| gsap-framer-scroll-animation | GSAP & Framer Motion — Scroll Animations Skill | `/Users/baojian/.agents/skills/gsap-framer-scroll-animation/SKILL.md` |
| gsap-performance | GSAP Performance | `/Users/baojian/.codex/skills/gsap-performance/SKILL.md` |
| gsap-scrolltrigger | GSAP ScrollTrigger | `/Users/baojian/.codex/skills/gsap-scrolltrigger/SKILL.md` |
| gsap-timeline | GSAP Timeline | `/Users/baojian/.codex/skills/gsap-timeline/SKILL.md` |
| hackathon-web-packager | Hackathon Web Packager | `/Users/baojian/.claude/skills/hackathon-web-packager/SKILL.md` |
| hatch-pet | Hatch Pet | `/Users/baojian/.codex/skills/hatch-pet/SKILL.md` |
| hsk-cli | 花生壳CLI — 零配置公网预览 | `/Users/baojian/.agents/skills/hsk-cli/SKILL.md` |
| human-writing | 活人感写作 1.1.0 | `/Users/baojian/.agents/skills/human-writing/SKILL.md` |
| ielts | IELTS — 雅思备考 AI 教练系统 | `/Users/baojian/.claude/skills/ielts/SKILL.md` |
| ielts-reading | IELTS Reading — 雅思阅读精读教练 | `/Users/baojian/.claude/skills/ielts-reading/SKILL.md` |
| ielts-speaking | IELTS Speaking — 雅思口语素材工厂 | `/Users/baojian/.claude/skills/ielts-speaking/SKILL.md` |
| ielts-writing | IELTS Writing — 雅思写作批改教练 | `/Users/baojian/.claude/skills/ielts-writing/SKILL.md` |
| impeccable | impeccable | `/Users/baojian/.codex/skills/impeccable/SKILL.md` |
| interview-prep | Interview Prep Skill | `/Users/baojian/.claude/skills/interview-prep/SKILL.md` |
| khazix-writer | 卡兹克公众号长文写作 | `/Users/baojian/.agents/skills/khazix-writer/SKILL.md` |
| kiro-motion-studio | KIRO Motion Studio：代码生成 AE 级炫酷视频 | `/Users/baojian/.agents/skills/kiro-motion-studio/SKILL.md` |
| knowledge-agent | Knowledge Agent | `/Users/baojian/.claude/skills/claude-mem/plugin/skills/knowledge-agent/SKILL.md` |
| make-plan | Make Plan | `/Users/baojian/.claude/skills/claude-mem/plugin/skills/make-plan/SKILL.md` |
| mem-search | Memory Search | `/Users/baojian/.claude/skills/claude-mem/plugin/skills/mem-search/SKILL.md` |
| nextjs-server-side-error-debugging | 示例，不自动调用；Next.js Server-Side Error Debugging | `/Users/baojian/.claude/skills/claudeception/examples/nextjs-server-side-error-debugging/SKILL.md` |
| obsidian-cli | Obsidian CLI | `/Users/baojian/.agents/skills/obsidian-cli/SKILL.md` |
| obsidian-knowledge-manager | /obsidian-knowledge-manager — Obsidian 知识库管理 | `/Users/baojian/.claude/skills/obsidian-knowledge-manager/SKILL.md` |
| obsidian-markdown | Obsidian Flavored Markdown Skill | `/Users/baojian/.agents/skills/obsidian-markdown/SKILL.md` |
| obsidian-repo-workflow | Obsidian 仓库整理与双机同步工作流 | `/Users/baojian/.workbuddy/skills/obsidian-repo-workflow/SKILL.md` |
| oil-motion | Oil Motion | `/Users/baojian/.agents/skills/oil-motion/SKILL.md` |
| pdf | PDF Processing Guide | `/Users/baojian/.agents/skills/pdf/SKILL.md` |
| personal-ip-blog-suite | Personal IP Blog Suite | `/Users/baojian/.workbuddy/skills/personal-ip-blog-suite/SKILL.md` |
| planning-with-files | Planning with Files | `/Users/baojian/.agents/skills/planning-with-files/SKILL.md` |
| pptx | PPTX Skill | `/Users/baojian/.agents/skills/pptx/SKILL.md` |
| premium | Premium Design System Skill (Universal) | `/Users/baojian/.agents/skills/premium/SKILL.md` |
| prisma-connection-pool-exhaustion | 示例，不自动调用；Prisma Connection Pool Exhaustion in Serverless | `/Users/baojian/.claude/skills/claudeception/examples/prisma-connection-pool-exhaustion/SKILL.md` |
| pua | PUA 我们不养闲 Agent，一个提高agent积极性的skill。 | `/Users/baojian/.claude/skills/pua-skill/SKILL.md` |
| remotion-tts-cn | 中文自然配音生成（edge-tts 工作流） | `/Users/baojian/.workbuddy/skills/remotion-tts-cn/SKILL.md` |
| reverse-engineer-anything | REA | `/Users/baojian/.agents/skills/reverse-engineer-anything/SKILL.md` |
| search-first | /search-first — Research Before You Code | `/Users/baojian/.codex/skills/search-first/SKILL.md` |
| sg-writing-skill | sg-writing-skill：克制冰山叙事写作 | `/Users/baojian/.agents/skills/sg-writing-skill/SKILL.md` |
| smart-explore | Smart Explore | `/Users/baojian/.claude/skills/claude-mem/plugin/skills/smart-explore/SKILL.md` |
| sound | sound | `/Users/baojian/.agents/skills/sound/SKILL.md` |
| stock-analyzer | 示例，不自动调用；Stock Analyzer Skill - Technical Specification | `/Users/baojian/.agents/skills/agent-skill-creator/references/examples/stock-analyzer/SKILL.md` |
| systematic-debugging | Systematic Debugging | `/Users/baojian/.agents/skills/systematic-debugging/SKILL.md` |
| test-driven-development | Test-Driven Development (TDD) | `/Users/baojian/.agents/skills/test-driven-development/SKILL.md` |
| timeline-report | Timeline Report | `/Users/baojian/.claude/skills/claude-mem/plugin/skills/timeline-report/SKILL.md` |
| typescript-circular-dependency | 示例，不自动调用；TypeScript Circular Dependency Detection and Resolution | `/Users/baojian/.claude/skills/claudeception/examples/typescript-circular-dependency/SKILL.md` |
| ui-ux-pro-max | UI/UX Pro Max - Design Intelligence | `/Users/baojian/.agents/skills/ui-ux-pro-max/SKILL.md` |
| vercel-kv-secret-injection | Vercel KV Secret Injection | `/Users/baojian/.workbuddy/skills/vercel-kv-secret-injection/SKILL.md` |
| video-shotcraft | video-shotcraft：电影感产品视频制作 | `/Users/baojian/.workbuddy/skills/video-shotcraft/SKILL.md` |
| video-shotcraft-mobile-app-promo | Mobile App Promo with video-shotcraft | `/Users/baojian/.workbuddy/skills/video-shotcraft-mobile-app-promo/SKILL.md` |
| web-access | web-access Skill | `/Users/baojian/.claude/skills/web-access/SKILL.md` |
| write-a-prd | write-a-prd | `/Users/baojian/.agents/skills/write-a-prd/SKILL.md` |
| writing-plans | Writing Plans | `/Users/baojian/.agents/skills/writing-plans/SKILL.md` |
| xlsx | Requirements for Outputs | `/Users/baojian/.agents/skills/xlsx/SKILL.md` |
| youtube-fetcher | YouTube Fetcher | `/Users/baojian/.agents/skills/youtube-fetcher/SKILL.md` |

## 操作记录

- 新增 sg-writing-skill、kiro-motion-studio。
- human-writing、khazix-writer 从自媒体项目迁入共享用户目录。
- hsk-cli 五份完全相同副本备份后改为共享链接。
- 旧浏览器根 SKILL.md 改名为 LEGACY-WSL-LINUX.md，保留嵌套标准入口，Claude 增加标准入口链接。
- Claude 旧清理与配置同步规则迁入 canonical AGENTS.md；CLAUDE.md 改为引用。OpenCode/Gemini 增加兼容入口。
- 备份与操作日志：/Users/baojian/.local/share/agent-skills-backups/2026-11-05-3f48764e。


# 2026-11-05 Skills 全局整理验收

- 新安装 sg-writing-skill（qianzhu18，固定提交 3b6ec3b2b9504ee8b2ddccf343d1466ff217f669）、kiro-motion-studio（KRYPT-123，固定提交 4f9ec427c3dcd8fa428ef3064a3f0871dcb41899）。
- human-writing 与 khazix-writer 从自媒体项目迁入 ~/.agents/skills，项目引用已改为全局真实路径。
- 4 个 skill 共 58 个上游文件逐一核对 Git blob 哈希通过。SG references、多视角案例与 KIRO examples 已确认完整。
- 5 份 hsk-cli 完全重复副本已备份并改链接；旧浏览器 WSL/Linux 包装改为非 Skill 参考文件，标准入口保留。
- Codex 中禁用 stock-analyzer 教学示例的独立发现，保留其作为参考的文件；已有 hatch-pet 禁用设置不变。
- 用户全局目录索引按真实文件去重得到 76 个技能文件（含标注为示例的教学条目），插件缓存和系统技能未纳入删除范围。
- 7 个客户端目录中，4 个共享 skill 的 SKILL.md 与实际目标均可读：Codex、Claude Code、OpenCode、Gemini、Cursor、WorkBuddy、DeepSeek Harness。
- OpenCode debug skill 实际发现全部 4 项，共返回 60 个 skill 记录；未调用模型。其余客户端仅验证目录/入口与源码或文档发现规则，未运行付费模型任务。
- human-writing 检查脚本迁移后可运行。独立 quick_validate.py 因当前系统 Python 缺少 PyYAML 未运行成功；没有为此安装新环境，采用实际客户端解析验证，未修改上游 frontmatter。
- 本机 ffmpeg/ffprobe 可执行；未生成视频，未声称 KIRO 全流水线渲染通过。
- 配置笔记同步到 ~/Desktop/notes/notes/claude-config-notes/SKILLS/2026-11-05-global-skills.md。

## 入口

全局规则：~/.codex/AGENTS.md
调用指南：~/.agents/SKILL-ROUTING.md
来源与固定提交：~/.agents/skill-sources.json
目录清单：~/.agents/skill-inventory.json
恢复备份：/Users/baojian/.local/share/agent-skills-backups/2026-11-05-3f48764e
操作记录：备份目录 journal.json（moves/links/rewrites 可逐项撤回）。

## 生效

新会话重新发现 skill。Codex 的示例禁用配置需要重新启动客户端后确认；已运行会话可能保留旧目录清单。客户端自身的权限与工具限制优先于 Skill。
