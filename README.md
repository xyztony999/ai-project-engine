# ai-project-engine

[English](README.en.md) | 中文

**AI 工程化流水线引擎**——把「需求 → 设计 → 代码 → 验证」的完整工程方法打包成可复用、可分发的引擎资产，驱动 AI 编码代理端到端交付真实项目。

**官网与文档站**：[engine.tonyxyz.com](https://engine.tonyxyz.com)（在线看手册、引擎规格、技术栈与下载）

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![ci](https://github.com/xyztony999/ai-project-engine/actions/workflows/ci.yml/badge.svg)](https://github.com/xyztony999/ai-project-engine/actions/workflows/ci.yml)
[![release](https://img.shields.io/github/v/release/xyztony999/ai-project-engine)](https://github.com/xyztony999/ai-project-engine/releases)
![engine](https://img.shields.io/badge/engine-1.2612.3.1-blue)
![client](https://img.shields.io/badge/client-1.2612.3.1-blue)
![node](https://img.shields.io/badge/node-%E2%89%A518-green)

---

## 它是什么

一套跑在 AI 编码代理（Claude Code / ZCode / Codex / Cursor / DeepSeek Harness）里的**可插拔工程引擎**：引擎本体是方法论技能与命令（`.claude/`）、引擎手册（`engine/`）、配套客户端，以及由独立栈仓按需安装到本地用户栈库的技术栈规范包。业务项目不驻留本仓——以 profile 形式接入，一次激活一个。

```
引擎核心（流水线 D0-D4 / B1-B7 / F1-F4 + Gate 门控 + 状态追踪）   ← .claude/ + engine/
  ⊕ 技术栈 Profile（×N，从技术栈广场按需安装到本地用户栈库）        ← ~/.ai-project-engine/stacks/
  ⊕ 业务 Profile（项目知识库 + 工作区骨架，一次激活一个）            ← profiles/{name}/
```

**核心特性**：

- **端到端流水线**：`/pipeline <需求>` 一条命令从 D0 需求澄清跑到 Gate 2 交付；断点续跑、增量模式自动判定
- **轻量修复 `/fix`**：已交付模块里的单个问题或小改动只改受影响面、只做轻量验证，不重跑整条流水线
- **三层规则叠加**：引擎纪律（L1）⊕ 技术栈规则（L2）⊕ 业务规则（L3），Gate 检查按激活链组装
- **可插拔 Profile 契约**：`/profile use` 一键激活「业务知识库 + N 个技术栈」组合，symlink/copy 双模式挂载，幂等可回退
- **技术栈广场与本地栈库**：官方/社区技术栈由独立栈仓 [`ai-project-engine-stacks`](https://github.com/xyztony999/ai-project-engine-stacks) 维护；在桌面客户端「技术栈广场」或命令行 `stack install` 按需安装到本地用户栈库 `%USERPROFILE%/.ai-project-engine/stacks/`，可搜索、更新、删除（删除前校验项目关联）
- **文档中心**：桌面客户端「文档」页（树 / Markdown 阅读编辑 / 搜索 / 引用反链）与「领域」页（功能视图），设计产物自动建树浏览
- **插件分发**：`engine-cli pack` 按 manifest 打包 payload/zcode/claude/codex/market 五种分发目标
- **执行方式三轨**：会话编排 / 多代理 / 工作流（ZCode 动态工作流与 DSH workflow 工具，模板在 `engine/workflows/`）
- **桌面客户端（WinUI 3 原生 Windows 客户端）**：多仓状态板、孵化向导（可生成开源架子）、技术栈管理、开源标记（自动识别 + 手动标注）、文档树（按项目文档 / 引擎手册 / profile 分组）、功能模块列表（进度卡片 / 清单表 / 状态看板三种显示形态）、明暗主题、客户端检查新版本（客户端线 + 引擎线提示）与内置引擎版本提示；GitHub Releases 分发安装包与便携版

## 界面

WinUI 3 原生桌面客户端（深色主题）：顶部是品牌顶栏（渐变品牌砖 +「engine 工作台」+ 右侧主题切换与窗口按钮），左侧窗格可收起成图标栏，设置 / 关于在窗格底部菜单；「项目」页头是新建入口。

| 窗格展开 | 窗格收起 |
| --- | --- |
| ![主窗口（窗格展开）](docs/screenshots/main-expanded.png) | ![主窗口（窗格收起）](docs/screenshots/main-collapsed.png) |

## 快速开始

```bash
# 前置：Node.js ≥ 18；AI 编码代理任选（Claude Code / ZCode / Codex / Cursor / DSH）
git clone https://github.com/xyztony999/ai-project-engine.git
cd ai-project-engine

# 1) 体检：引擎清单/挂载/槽位解析
node engine/cli/bin/engine-cli.js doctor

# 2) 桌面客户端：从 GitHub Releases 下载安装包或便携版（自带本机服务与引擎副本，不用另起服务）

# 3) 在 AI 编码代理里启动流水线
/pipeline "订单管理模块"        # 冷启动：D0 需求澄清 → D1 架构 → D2 PRD → D3 API → D4 交互 → Gate 1 → B/F 编码 → Gate 2
```

> 接入新项目（七步）、知识库冷启动（`/profile kb`）、技术栈管理（`/stack`）详见[操作手册](engine/manual/README.md)。

## 引擎组成

| 组成 | 位置 | 说明 |
|------|------|------|
| 引擎手册 | `engine/` | 01-流水线定义 / 02-Profile 契约 / 03-接入指南 / 05-执行方式适配（工作流与多代理） / 06-文档集设计 / 07-/profile 命令规格 + 状态索引 INDEX.md |
| 方法论技能与命令 | `.claude/` | `/pipeline` `/design` `/fix` `/feature` `/validate` `/review` `/profile` `/stack` 命令、engine-rules 规则、design/validation/fix/review 技能、pipeline 编排代理 |
| 技术栈 | 独立栈仓 [`ai-project-engine-stacks`](https://github.com/xyztony999/ai-project-engine-stacks) | 官方/社区技术栈规范包（type=techstack）的唯一数据源；按需安装到本地用户栈库 `%USERPROFILE%/.ai-project-engine/stacks/`（客户端「技术栈广场」或 `engine-cli stack install <name>`），不再随引擎或插件分发 |
| 管理客户端 | `engine/cli/` | engine-cli：doctor/list/check/use/off/sync/pack/stack/doccenter/release，零运行时依赖，Node ≥ 18 |
| 本机服务 | `engine/gui/` | 桌面客户端使用的本机 HTTP 服务（`server.js` + `lib/**`，只监听 127.0.0.1）；旧 Vue 浏览器工作台已于 2026-12-25 退役，不再提供浏览器界面 |
| 桌面客户端 | `engine/gui-winui/` | WinUI 3 原生 Windows 客户端（自包含，免装 Node.js），GitHub Releases 分发便携 zip 与 Inno Setup 安装包；关于页可检查更新并给出下载入口 |
| 操作手册 | `engine/manual/` | 8 章按使用旅程编排（上手/概念/命令速查/工作台/接项目/技术栈/工作流/维护） |
| 官网与文档站 | `website/` | VitePress 站点，部署在 Cloudflare Pages（<https://engine.tonyxyz.com>）；文档正文从 `engine/manual/` 等源同步，不手抄 |
| 设计文档集 | `engine/design/` | 各能力批次的设计/报告归档（设计过程记录，实施依据） |
| 老版文档中心 | `engine/doc-center/` | 历史独立页（功能视图/文档视图），由本机服务挂载于 `/doc-center/`；桌面客户端不消费，第三方库见其 [NOTICE](engine/doc-center/NOTICE.md) |

## 技术栈

官方与社区技术栈统一维护在独立栈仓 [`ai-project-engine-stacks`](https://github.com/xyztony999/ai-project-engine-stacks)，客户端「技术栈广场」与 `engine-cli stack` 从那里按需下载安装到本地用户栈库 `%USERPROFILE%/.ai-project-engine/stacks/`。官方栈清单与各栈说明见[栈仓 README](https://github.com/xyztony999/ai-project-engine-stacks#readme) 与 [index.json](https://github.com/xyztony999/ai-project-engine-stacks/blob/main/index.json)；在线一览见文档站「技术栈」页（<https://engine.tonyxyz.com/stacks>）。

改栈内容只需要在栈仓提交并合并，不需要发引擎或客户端版本；动到引擎仓的栈契约、下载器或界面时才按 [RELEASING.md](RELEASING.md) 发版。

## 文档

- **官网与文档站**：[engine.tonyxyz.com](https://engine.tonyxyz.com)——在线版本的操作手册、引擎规格、技术栈一览（来自栈仓快照）与下载页（英文先覆盖落地页与快速上手/命令速查）
- **操作手册（推荐入口）**：[engine/manual/README.md](engine/manual/README.md)——8 章按使用旅程编排；一处落盘三渠道生效（GitHub 浏览 · 桌面客户端「文档」页 · 随插件 payload 分发）
- **引擎规格**：[engine/README.md](engine/README.md)——流水线定义 / Profile 契约 / 接入指南 / 执行方式适配等
- **状态索引**：[engine/INDEX.md](engine/INDEX.md)——引擎自身模块与批次状态
- **发版规定**：[RELEASING.md](RELEASING.md)
- **参与贡献**：[CONTRIBUTING.md](CONTRIBUTING.md)
- **安全策略**：[SECURITY.md](SECURITY.md)（漏洞走私密报告，别公开开 issue）
- **行为准则**：[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- **English overview**：[README.en.md](README.en.md)

## 版本

- **引擎**：`1.2612.3.1`（`engine-manifest.json` / `engine/cli` / `engine/gui` 三处同步；插件与市场版本跟它走）
- **桌面客户端**：`1.2612.3.1`（`engine/gui-winui/EngineGuiWinUI.csproj` 的 `<Version>`；独立版本线，tag `client-v*`）
- 版本号规则 `A.YYMM.C.D`（四段纯数字：A 不兼容变更；YYMM 发版年月，如 2612 = 2026 年 12 月、2701 = 2027 年 1 月；C 当月功能大版本号，从 1 起、跨月归 1；D 小修复号，从 0 起。功能发大版本 C+1、D 归 0；minor fix 发小版本 D+1；旧三段视同 D=0，如 `1.2612.3` → `1.2612.3.1`），详见 [RELEASING.md](RELEASING.md) §二

## License

[MIT](LICENSE) © 2026 Xinyi Zhang

第三方资产见 [engine/doc-center/NOTICE.md](engine/doc-center/NOTICE.md)。
