# 参与贡献 / Contributing

ai-project-engine 把「需求 → 设计 → 代码 → 验证」的工程方法打包成可复用、可分发的引擎资产，驱动 AI 编码代理端到端交付真实项目。动手改之前建议先读 [README](README.md) 和 [操作手册](engine/manual/README.md)，再看下面的约定。

## 开发环境

| 依赖 | 版本 | 说明 |
|---|---|---|
| Node.js | ≥ 18（CI 用 22） | `engine/cli` 零运行时依赖 |
| pnpm | 12（需 Node ≥ 22；版本由 `engine/gui/package.json` 的 `packageManager` 钉住） | `engine/gui` 本机服务的测试需要 `pnpm install`（只剩 highlight.js 一个依赖） |
| .NET SDK | 10（见 [`global.json`](global.json)） | 只在改 WinUI 桌面客户端（`engine/gui-winui/`）时需要 |
| Git Bash / PowerShell | — | WinUI 的构建与冒烟脚本在 Windows 上执行 |

```bash
# CLI 测试（全量，含版本号三处同步断言）
cd engine/cli && node --test

# 本机服务测试
cd engine/gui && pnpm install && pnpm test

# 官网与文档站构建（改了 website/ 或 engine/manual/、引擎规格时）
cd website && pnpm install && pnpm build

# 引擎清单与纯文本规则自检（C-09 等）
node engine/cli/bin/engine-cli.js check <profile> --root .
```

## 目录结构

```
.claude/               命令 / 规则 / 技能 / 代理（引擎核心文本）
  rules/engine-rules.md   L1 常驻规则：ER（运行纪律）、G1（Gate 1）、GR（门控流程）、DR（项目文档与发布纪律）
  commands/              /pipeline /design /fix /feature /validate /review /profile /stack
  skills/                design / validation / fix / review
engine/
  cli/                   engine-cli（doctor/list/check/use/off/sync/pack/stack/doccenter/release）与 e2e 测试
  gui/                   本机 HTTP 服务（桌面客户端用；server.js + lib/**；旧 Vue 浏览器工作台已退役）
  gui-winui/             WinUI 3 原生 Windows 客户端（当前正式发布客户端）
  workflows/             ZCode / DSH 工作流模板
  manual/                操作手册（8 章）
  design/                各批次设计记录与报告（历史实名已按 📎 声明放行）
  INDEX.md               引擎自身模块与批次状态索引
engine-manifest.json    引擎清单与分发所有权（ownership.engine 决定打进 payload 的资产）
profiles/                （不在本仓）官方/社区技术栈在独立栈仓 xyztony999/ai-project-engine-stacks；项目仓的 profiles/ 只放业务 profile 与项目本地栈
website/                 官网与文档站（VitePress；正文从 engine/manual/ 等源同步，部署 Cloudflare Pages）
```

## 分支与提交

- `main` 为主分支，尽量保持线性历史；小改动可直接提交 `main`，较大的改动可切短分支合回
- 提交信息采用 Conventional Commits：`类型(范围): 摘要`，例如 `feat(engine): …`、`fix(engine-gui): …`、`chore(release): …`
- 一个提交只做一件事；**只 add 自己改的文件，不要无脑 `git add -A`**（工作区常有其他会话的未提交改动）
- 设计过程记录放 `engine/design/<批次>/`（`00-decisions.md` 等），不要混在代码之外的随机位置

## 测试与门禁

- 改了 `engine/cli`：在 `engine/cli` 下跑 `node --test`，新行为要有 e2e 测试（`engine/cli/test/*.test.js`）
- 改了 `engine/gui`：在 `engine/gui` 下跑 `pnpm test`（旧 Vue 前端已退役，没有构建步骤）
- 改了 `engine/gui-winui`：`dotnet build engine/gui-winui/EngineGuiWinUI.csproj`；发布面有变时跑 `engine/gui-winui/tools/smoke.ps1`（隔离冒烟）
- 改了技术栈：在独立栈仓 `xyztony999/ai-project-engine-stacks` 改 `stacks/<name>/`，跑 `node scripts/validate.mjs` 与 `node scripts/build-index.mjs --check` 并走该仓 CI（`engine-contract` 会用本仓 `engine-cli check` 校验）；本仓引擎文本仍用 `node engine/cli/bin/engine-cli.js check <profile> --root .` 自检
- 发版相关：见 [RELEASING.md](RELEASING.md)

### 引擎文本纪律（违反会被 check / 测试拦下）

- **ER-01 / ER-02（槽位化与叠加原则）**：引擎核心文本（`.claude/` 与 `engine/`）不写任何 profile 专名与项目路径；路径/名词用 `{engine.*}` `{ws.*}` `{stack.*}` `{slots.*}` 等槽位。确需实名示例时行内标 `📎`，或在文件头部 40 行内写「📎 全文级参考示例/实现声明」放行整文件（C-09 检查）
- **ER-04（人话文案，项目铁律）**：所有指引、提示、警告与用户可见文案（界面提示、toast、错误消息、README/手册/规则引导语、CLI 输出）都要用人话写、说清结果与下一步；不要 emoji/感叹号堆叠、空洞夸赞或系统腔/翻译腔
- **ER-05（敏感信息零明文，项目铁律）**：代码、文档、测试、脚本、CI 配置里不要写真实服务器地址端口、账号密码、token/密钥、Cloudflare wrangler 配置；这些只放本地 git-ignored 配置或环境变量 / Secrets，绝不进 git、绝不推送远端
- **DR-01~DR-04（文档与发布纪律）**：涉及发版就要有 `RELEASING.md`；功能调整同步 README 等文档；设计架构变更后跑 `engine-cli doccenter` 刷新领域视图（详见 `engine-rules.md` 第五节）

## 报告问题

提 issue 时请带上：引擎版本（`node engine/cli/bin/engine-cli.js --version` 或 `engine-manifest.json` 的 `engine.version`）、使用的客户端与版本、复现步骤、相关命令输出或日志（不要带密钥、token 等敏感信息）。
