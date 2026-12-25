# 安全策略 / Security Policy

## 报告漏洞

**不要公开开 issue。** 用 GitHub 的私密漏洞报告：

<https://github.com/xyztony999/ai-project-engine/security/advisories/new>
（仓库页 Security → Report a vulnerability）

写清楚：影响范围（哪一部分、哪些版本）、复现步骤、可能的影响；有修复建议也欢迎。

- 尽量 7 天内确认收到，30 天内给出处理结论
- 公开披露前请留出修复时间

## 范围

适用：本仓（引擎 `.claude/` 资产、`engine-cli`、本机服务、WinUI 桌面客户端）与插件市场仓
`ai-project-engine-marketplace`。
不在范围：你自己项目里的业务代码；第三方依赖的漏洞请报给上游（也欢迎顺带告诉我们）。

## 敏感信息

按仓库规则（`.claude/rules/engine-rules.md` ER-05）：不要把真实服务器地址、账号密码、token、密钥写进代码、文档、
issue 或 PR。仓库已开启 secret scanning 与 push protection，误提交会被拦；真实配置只放本地 git-ignored 文件
（`.env` 等）或环境变量 / 仓库 Secrets。
