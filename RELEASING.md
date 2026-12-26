# 发版规定 / Release Policy

> 适用范围：ai-project-engine（引擎本体、统一插件市场、WinUI 桌面客户端）。
> 核心原则：**两条独立版本线、两个 tag 前缀**——
> - **引擎线 `vA.YYMM.C.D`**：引擎 / 插件 / 市场版本（`engine-manifest.json` 的 `engine.version`）；推送只触发 `publish-marketplace`
> - **客户端线 `client-vA.YYMM.C.D`**：WinUI 桌面客户端版本（`engine/gui-winui/EngineGuiWinUI.csproj` 的 `<Version>`）；推送触发 `build-winui` 正式 Release
> 两条线各自打 tag，但客户端必须带上客户端发布闭包的最新引擎：**动到 `engine-root` 闭包（`engine/gui/**`、`engine/cli/lib/**`、`engine/cli/package.json`、`engine/doc-center/**`、`engine-manifest.json`）的引擎改动必须随 `client-v*` 发版**；只改 `.claude/` 的引擎发布不需要客户端发版。改客户端不必发引擎。纯设计记录与文档改动随下次发版带走，不单独发版。技术栈内容在独立栈仓 `ai-project-engine-stacks`，改栈内容不需要发引擎或客户端版本；动到引擎仓的栈契约/下载器/UI 才按两条线发版。发布闭包不新增 `.claude/**`，`engine-root` 作为项目根由 `engine-manifest.json` 标志（见 §一「技术栈仓库（独立仓）」）。

## 一、什么改动才发版

### 引擎发版（`v*` tag → 插件 / 市场）

影响随引擎分发内容的改动：

- 引擎资产：`.claude/`（命令、规则、技能、代理）、`engine/`（CLI、桌面客户端本机服务、工作流模板、手册等）；技术栈不在本仓，见 §一「技术栈仓库（独立仓）」
- 影响打包产物的脚本与配置（`engine/cli/lib/pack.js`、`engine/cli/lib/dsh-skill.js` 等）
- 这些改动可以攒批，一次发一个版本，不逢 commit 必发
- 动到 `engine-root` 闭包（`engine/gui/**`、`engine/cli/lib/**`、`engine/cli/package.json`、`engine/doc-center/**`、`engine-manifest.json`）的引擎改动，除了发引擎版本，**还必须随一次 `client-v*` 发版**把新闭包装进桌面客户端——否则客户端内置引擎停在旧版本；只改 `.claude/` 的引擎发布不需要客户端发版。

### 客户端发版（`client-v*` tag → WinUI 桌面客户端）

- `engine/gui-winui/` 下的客户端代码、XAML、资源、安装器
- 需要把当前 main 上的引擎闭包（技能/规则/手册）带进桌面客户端安装包时（安装包内置 `engine-root` 镜像）
- 本次改动区间里动过 `engine-root` 闭包（`engine/gui/**`、`engine/cli/lib/**`、`engine/cli/package.json`、`engine/doc-center/**`、`engine-manifest.json`）——即使没改 `engine/gui-winui/`——就要发 `client-v*`，把最新引擎闭包一起带走；只改 `.claude/` 的引擎发布不需要客户端发版。
- 客户端与引擎各自打 tag；客户端安装包里内置的引擎版本 = 发版 commit 上的 `engine.version`；动到 `engine-root` 闭包就必须让客户端跟着发一版（见上一条）。

### 不发版（只 commit + push）

- 纯设计记录与状态注记：`engine/design/` 下的设计/报告归档、`engine/INDEX.md` 的 note 补充
- `README.md`、`CONTRIBUTING.md`、本文件等纯文档
- CI 配置（不改变产物形态时）

### 技术栈仓库（独立仓）

- 技术栈内容、元数据与 `index.json` 在独立公开仓 `xyztony999/ai-project-engine-stacks`（公开，MIT）：栈内容/元数据/index 由该仓 CI 校验发布（`validate` + `engine-contract`），不随本仓 tag 走。
- 改栈内容（新增栈、更新规则/技能/元数据）只需在栈仓提交并合并到 `main`，不需要发引擎 `v*` 或客户端 `client-v*`；本仓发版也不携带任何技术栈（插件 payload 与客户端发布闭包都没有 `profiles/**`）。
- 栈仓自身没有版本 tag 与 Release，其 CI 就是质量门；`index.json` 就是发布登记。`ENGINE_REF` 在栈仓 workflow 里随引擎兼容目标更新（迁移时为 `v1.2612.3`）；更新引擎兼容声明属于栈仓 PR（需通过 `engine-contract`），不需要发引擎或客户端版本。
- 只有动到本仓的栈契约（`engine/02-profile-spec.md` 的栈字段）、下载器或界面时，才按两条线发版；发完引擎版本后把栈仓 `ENGINE_REF` 更新到新 tag（栈仓 PR）。

## 二、版本号方案

### 引擎版本（插件 / 市场版本跟它走）

- 唯一真源：`engine-manifest.json` 的 `engine.version`，**三处同步**（有测试守着：`engine/cli/test/cli.test.js`）：
  - `engine-manifest.json`
  - `engine/cli/package.json`
  - `engine/gui/package.json`
- **插件版本 = 引擎版本**：`pack` 读取 `engine.version` 写入市场 `package.json`、`marketplace.json`、DSH 技能包 `package.json` 等
- 日期版本 `A.YYMM.C.D`（2026-12-26 起；旧三段 `A.YYMM.C` 视同 `D=0`，历史 tag 保留）：`A` 不兼容变更（profile 契约 / 命令语义破坏性调整）；`YYMM` = 发版年月的两位年 + 两位月（如 2612 = 2026 年 12 月，2701 = 2027 年 1 月）；`C` = 当月功能大版本号（从 1 起，每发一个功能大版本 +1，跨月归 1；例 `2612.3` = 2026 年 12 月第 3 个功能版本、`2701.1` = 2027 年 1 月第 1 个）；`D` = 小修复号（同一功能版本上的修复，从 0 起，每发一次小修复 +1，发新功能时归 0；如 `1.2612.3` → `1.2612.3.1`）
- 发版类型：功能发布（新能力/行为变化）走大版本号（`C+1`、`D` 归 0，如 `1.2612.3.0 → 1.2612.4.0`，跨月 `1.2701.1.0`）；minor fix 走小版本号（`C` 不变、`D+1`，如 `1.2612.3 → 1.2612.3.1`）。发版助手默认按小修复算下一版，功能发布加 `--feature`
- 必须是四段纯数字（`A.YYMM.C.D`）；客户端按 `^v?([0-9]+)\.([0-9]+)\.([0-9]+)(?:\.([0-9]+))?$` 解析版本标签并逐段数值比较（`engine/gui-winui/Infrastructure/UpdateCheckCore.cs`），兼容旧三段（缺省 D=0）；新版本一律四段，.NET `<Version>`、插件清单与 tag 不带横线/预发布后缀。注意：已装的旧客户端（≤1.2612.3）只按三段解析，认不出四段 tag，需要手动下载或先升级；本版起客户端同时认旧三段与新四段
- tag 名 `v<版本>`（如 `v1.2612.3.1`）；`publish-marketplace` 校验 tag 与 manifest 版本一致，不一致拒发
- 当前基线：`1.2612.3.1`（此前 1.0.0 ~ 1.2.2 是语义化旧规则下的版本号；1.2612.3 是旧三段基线）
- 老客户端已全部退役：`engine/gui/src-tauri/`（Tauri 壳）于 2026-12-21 移除，`engine/gui/src/`（Vue 浏览器工作台）及构建配置于 2026-12-25 移除；`engine/gui/` 只保留桌面客户端（`engine/gui-winui/`）使用的本机 HTTP 服务（`server.js` + `lib/**`），不发版

### 客户端版本（独立线）

- 唯一真源：`engine/gui-winui/EngineGuiWinUI.csproj` 的 `<Version>`（关于页「客户端版本」读程序集版本）
- 日期版本 `A.YYMM.C.D`（同引擎规则：功能发大版本 `C+1`、D 归 0；minor fix 发小版本 `D+1`；跨月 `C` 归 1、D 归 0）；与引擎版本号无关，两条线可以各自领先
- tag 名 `client-v<版本>`（如 `client-v1.2612.3.1`）；`build-winui` 校验 tag 与 csproj `<Version>` 一致，不一致拒发
- 当前基线：`1.2612.3.2`（客户端独立版本线从 1.2.0 起；1.2.0 / 1.3.0 / 1.3.1 是换日期版本之前的旧号）
- 正式 Release 标题/正文同时标注客户端版本与内置引擎版本；关于页分两行显示「客户端版本 / 引擎 CLI」（即内置引擎版本），版本检查段另增「客户端最新版本 / 引擎最新版本」两行
- 客户端发版判定：自上一条 `client-v*` 以来只要动过 `engine-root` 闭包（`engine/gui/**`、`engine/cli/lib/**`、`engine/cli/package.json`、`engine/doc-center/**`、`engine-manifest.json`），就必须 bump 客户端版本并发 `client-v*`；只改 `.claude/` 的引擎发布不需要发客户端。

## 三、发版时机（默认手动）

- 代码改动先 commit + push 攒着；**维护者明确说发版才打 tag**，不自动定时发版
- 推送 `main` 会自动触发 `build-winui`：只构建并上传 Actions 构建产物（保留 90 天，不建 Release——Releases 只留正式版；2026-12-21 用户定案）
- 引擎 tag 与客户端 tag 各自独立：`v*` 不发客户端正式版，`client-v*` 不发插件 / 市场

## 四、发版 checklist

> 可选助手：`node engine/cli/bin/engine-cli.js release engine|client [--set <版本>] [--apply] [--tag]` 自动做完「查工作区是否干净 → 算下一个日期版号 → bump 版本文件与基线 → 提交 → 打 tag 推送」；默认只打印计划，`--apply` 才改文件并提交，再加 `--tag` 连带打 tag 推送触发 CI。**只适用于本引擎仓**（识别 engine-manifest + 本文件；其他项目按各自的 RELEASING.md 发版）。

### A. 引擎发版（插件 / 市场）

1. **查并行 WIP**：`git status`，只提交本次要发布的改动；别人未完成的设计草稿不要卷进来。
2. **查最新版本**：`git tag --list 'v*'`、`gh release list`，避免撞号。
3. **版本三处同步 bump**：`engine-manifest.json` / `engine/cli/package.json` / `engine/gui/package.json`。
4. **判断要不要客户端发版**：看本次发布是否动到 `engine-root` 闭包（`engine/gui/**`、`engine/cli/lib/**`、`engine/cli/package.json`、`engine/doc-center/**`、`engine-manifest.json`）——动了就按 B 同步发一个 `client-v*`（客户端版本号未 bump 则一并 bump），把新引擎闭包装进 zip/安装包；只改 `.claude/` 就不需要客户端发版。
5. **测试全绿**：`cd engine/cli && node --test`；改了本机服务 `engine/gui` 时 `cd engine/gui && pnpm test`。
6. **同步文档（DR-03）**：功能/用法有变化时更新 `README.md`（版本、功能清单）与相关手册；本文件的版本基线与机制变化同步（技术栈清单在栈仓 README 维护，不在本仓 README）。
7. **技术栈契约变更（改了 `engine/02-profile-spec.md` 的栈字段或下载器时）**：确认 15 个官方栈在栈仓通过 `validate.mjs` 与 `engine-contract`（`ENGINE_REF` 指向新版本 tag）；栈内容更新不需要合并本仓发版。
8. **提交并推送 `main`**，等 main 上的 `build-winui` 变绿（它同时验证引擎闭包与 Windows 客户端构建）。
9. **打 tag 推送**：`git tag vA.YYMM.C.D && git push origin vA.YYMM.C.D`。
10. **验证**：`publish-marketplace` 绿；市场仓 `vA.YYMM.C.D` tag 已推、内容与打包产物一致（`skills/ai-project-engine/`、`ai-project-engine/`、`package.json`、`cordis.patch.yml` 都在）。
11. **通知升级**：插件侧各端**刷新市场 → 更新 → 重启会话**才生效（插件是缓存副本）。

### B. 客户端发版（WinUI 桌面客户端）

1. **查并行 WIP**：`git status`，只提交本次要发布的改动。
2. **查最新客户端 Release**：`gh release list`（客户端正式版走 `client-v*` tag；引擎 `v*` 不算）；确认 `client-v<版本>` 没被占用。
3. **确认 `engine-root` 闭包变更随本版带走**：看上一条 `client-v*` 以来是否动到 `engine/gui/**`、`engine/cli/lib/**`、`engine/cli/package.json`、`engine/doc-center/**`、`engine-manifest.json`——动了就必须包含在本版；只改 `.claude/` 的引擎发布不需要为它发客户端。
4. **bump 客户端版本**：`engine/gui-winui/EngineGuiWinUI.csproj` 的 `<Version>` 改成 `A.YYMM.C.D`（唯一真源；关于页/安装包/文件名都跟它）。
5. **本地 / CI 门禁**：`node engine/gui-winui/tools/check-res-keys.mjs`；`dotnet build engine/gui-winui/EngineGuiWinUI.csproj`；`main` 上 `build-winui` 绿（串表校验、锁定还原、自包含发布、产物存在性检查、Inno Setup 安装包、zip）。
6. **同步文档（DR-03）**：客户端功能/安装方式变化时更新 README、`engine/gui-winui/README.md` 与手册相关节。
7. **提交并推送 `main`**（`build-winui` 自动构建并上传 Actions 产物；变绿即验证通过，不建 Release）。
8. **打 tag 推送**：`git tag client-vA.YYMM.C.D && git push origin client-vA.YYMM.C.D`。
9. **验证**：`build-winui` 绿；正式 Release 标题 `engine-gui client vA.YYMM.C.D（WinUI 原生客户端 · 内置引擎 <引擎版本>）`；资产 `engine-gui-winui-A.YYMM.C.D-win-x64.zip` + `engine-gui-winui-A.YYMM.C.D-setup-win-x64.exe`；关于页「客户端版本」显示 A.YYMM.C.D、「引擎 CLI」显示内置引擎版本。
10. **通知升级**：从 Releases 下载 `client-vA.YYMM.C.D` 正式版。

## 五、失败恢复

- **tag 与版本源不一致（CI 拒发）**：修正版本并提交，或删本地 + 远端 tag 后在正确 commit 重打同名 tag：
  - 引擎：`git tag -d vA.YYMM.C.D && git push origin :refs/tags/vA.YYMM.C.D`
  - 客户端：`git tag -d client-vA.YYMM.C.D && git push origin :refs/tags/client-vA.YYMM.C.D`
- **市场推送失败**：修复后删 tag 重打，或在 Actions 手动运行 `publish-marketplace`（`workflow_dispatch`）。
- **客户端构建失败**：修复后删 `client-v*` tag 重打；正式 Release 不会先生成。
- **栈广场数据/下载失败**：客户端/CLI 提示重试且不残留半装目录（暂存与备份目录自动清理）；栈仓 `index.json` 与文件不一致时先跑 `node scripts/build-index.mjs` 提交修复，再重试。
- 历史 `v1.0.0` ~ `v1.1.5` 是拆分前的共版 Release（同时含插件与客户端）。2026-12-21 清空历史重建后只保留当前版本的两个 tag（`v1.2612.0` 引擎线 + `client-v1.2612.0` 客户端线），旧版本号不再重打、旧 Release 已删；重打同版本号的手法见上文（GitHub Release 在册时先 `gh release delete` 再删 tag）。

## 六、安装与升级口径

- **插件**：ZCode / Cursor 经市场仓 `xyztony999/ai-project-engine-marketplace`（公开，MIT）订阅安装；Codex / DSH 按 README 的市场说明接入；升级统一是刷新市场 → 更新 → 重启会话（按版本号判断更新）。插件 payload 不再带技术栈；首次缺栈用 `/stack install <name>` 或客户端技术栈广场安装到本地用户栈库 `%USERPROFILE%/.ai-project-engine/stacks/`。
- **WinUI 桌面客户端**：GitHub Releases 下载 `engine-gui-winui-A.YYMM.C.D-win-x64.zip`（便携版）或 `engine-gui-winui-A.YYMM.C.D-setup-win-x64.exe`（用户级安装包）；`main` 推送的构建只传 Actions 构建产物（保留 90 天），不建 Release。客户端「关于」页会自动对照 GitHub Releases 的 `client-v*` 正式版（草稿与预发布不计）与引擎线 `v*` tag 检查更新：有更新的客户端版本时给出下载入口；引擎线比内置引擎新时提示内置引擎落后、建议更新客户端。技术栈页：已安装 / 技术栈广场两段，官方栈按需安装/更新，删除前需解除项目关联。
