# AI Job Notes 公开站

宝剑知识库的公开阅读站。成长史（README）置顶第一入口，公开正文 40 篇，私密板块只展示结构占位。

## 自动更新

- 本目录在 ai-job-notes 仓库根目录 `site/`，工作流 `.github/workflows/notes-site.yml`。
- Agent 按 仓库根目录 `AGENTS.md` 发布规则监督推送笔记更新后，push 触发 Actions：`sync-content.mjs` 按 `publish-list.txt` 把已放行正文同步进 `content/` → `build.mjs` 构建（黑名单过滤，命中即失败）→ GitHub Pages 部署。
- 宏观经济入门目前只在 iCloud，仓库里没有时保留 `content/` 现有副本；同步脚本把它推入仓库后自动接管更新。
- 新增公开笔记：过五问 → 路径加进 `publish-list.txt` → push。私密内容永不进清单。

## 本地构建

`npm install && npm run build` → `dist/index.html`

## 域名

GitHub Pages 默认地址验证后，`notes.killian.com.cn` 加 CNAME 指向 `swording-k.github.io`，并在仓库 Settings → Pages 设置自定义域名。个人网站链接等域名通了再换。
