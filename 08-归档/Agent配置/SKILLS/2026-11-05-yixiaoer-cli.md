# 蚁小二 CLI 安装

- 按 https://skillhub.cn/install/skillhub.md 安装 SkillHub CLI 2026.8.5，仅 CLI 模式，未改变技能商店优先级，未安装默认商店 Skill。
- SkillHub 安装 @org-ztku7s54/yixiaoer-cli v1.0.3（内置 bootstrap 标记 1.0.1），随后按其说明安装 npm @yixiaoermail/cli 3.2.32。命令为 yxer。
- yxer skill sync --global 成功生成 ~/.agents/skills/yixiaoer；同步工具对 PromptScript 给出不支持全局安装的提示，不影响共享目录成功。
- Codex/Claude/OpenCode/Gemini/Cursor/WorkBuddy/DeepSeek Harness 均接入共享目录或兼容链接。
- 已核对正式 Skill 全套文件与 npm 包一致。doctor 尚未通过，原因仅为缺少 apiKey。未执行账号查询、素材上传或发布。
- 用户在客户端“蚁小二 CLI”入口创建 API Key 后，在本机配置，不在笔记或聊天中保存 Key。
