# ai-project-engine — AI 工程化流水线引擎（纯引擎仓）

引擎本体：方法论技能与命令（`.claude/`）+ 引擎手册（`engine/`）+ 技术栈 profile（`profiles/`）+ 管理客户端（`engine/cli/`）、桌面客户端（`engine/gui-winui/`）与它用的本机服务（`engine/gui/`）。业务项目不驻留本仓——新项目在此孵化（`/profile create` → `/profile kb` → …），代码仓成型后 profile 整体迁出独立成仓。

## 流水线

```
D0:需求澄清 → D1:架构设计 → D2:PRD → D3:API/契约设计 → D4:交互设计
  → [Gate 1] → B1-B7:后端 → F1-F4:前端 → [Gate 2] → 交付
```

完整定义（阶段产物/门控语义/模式判定/INDEX schema）：`{engine.doc.pipeline-definition}`。

## 入口命令

| 命令 | 用途 |
|------|------|
| /pipeline <模块或需求> | 端到端流水线（自动判定冷启动/断点续跑/增量） |
| /design <模块或需求> | 仅设计阶段（D0-D4 + Gate 1） |
| /feature <设计文档> | 仅后端代码生成（B1-B7，由激活技术栈驱动） |
| /validate | 验证（Gate 2，规则按激活链组装） |
| /profile list·create·kb·check·use·off·sync | profile 管理（确定性子命令委托 engine-cli；接入新项目见 `engine/03-extension-guide.md`） |

## Profile 绑定

当前激活：无（纯引擎态）

> 激活：/profile use <name>

## 引擎自身开发速览

- 管理客户端：`engine/cli/`（doctor/list/check/use/off/sync，`--root`/`--json`/退出码门禁；`node engine/cli/bin/engine-cli.js help`）
- 本机服务：`engine/gui/`（桌面客户端用的本机 HTTP API；`pnpm start` 或 `node engine/gui/server.js --port 47730`；包管理器为 pnpm 12，版本由 `engine/gui/package.json` 的 `packageManager` 钉住；旧 Vue 浏览器工作台与 Tauri 壳均已退役）
- 桌面客户端：`engine/gui-winui/`（WinUI 3 原生 Windows 客户端，构建/发布/冒烟见其 README）
- 引擎清单：`engine-manifest.json`（引擎根标记 + `{engine.*}` 槽位解析源 + 分发所有权，doctor D-14 校验）
- 打包链：`engine-cli pack [--out <目录>] [--target payload|zcode|claude|all]`（P3 双壳，产物 dist/）
- 测试：`cd engine/cli && npm test`；`cd engine/gui && pnpm test`
- 手册引用一律用 `{engine.doc.*}` 槽位（解析规则：`.claude/rules/engine-rules.md`「引擎根解析」）

## 文档

- `engine/` — 引擎手册：01-流水线定义 / 02-Profile 契约 / 03-接入指南 / 05-执行方式适配（工作流与多代理） / 06-文档集设计 / 07-Profile 命令规格 / design/（kb-bootstrap / plugin-ization 等批次设计集）
- `engine/INDEX.md` — 引擎自身模块状态
- `profiles/` — 技术栈 profile（vue3-engine / react-vite-web / node-nestjs-mongo / go-vue3），随插件分发

## 规则分层

`.claude/rules/engine-rules.md`（常驻）⊕ 激活栈 rules ⊕ 业务 rules，三层叠加。引擎纪律：叠加原则（ER-01）、槽位纪律（ER-02）、绑定第 0 步（ER-03）。
