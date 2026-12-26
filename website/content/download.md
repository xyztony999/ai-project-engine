# 下载与安装

> 桌面客户端、插件市场与 CLI 三种交付形态都在这里。安装前确认：Windows 客户端需要 Windows 10/11 x64；CLI 与插件需要 Node.js ≥ 18。

## 桌面客户端（WinUI 3）

原生 Windows 客户端，自包含、免装 Node.js；内置本机服务与引擎副本，打开即用。

<p class="dl-actions">
<a class="dl-btn" href="https://github.com/xyztony999/ai-project-engine/releases/latest" target="_blank" rel="noreferrer">下载最新正式版</a>
<a class="dl-btn secondary" href="https://github.com/xyztony999/ai-project-engine/releases" target="_blank" rel="noreferrer">查看全部 Releases</a>
</p>

- 正式版用客户端独立版本号发 tag（`client-vA.YYMM.C.D`，如 `client-v1.2612.3.1`），Releases 里最新的一条就是客户端正式版
- 每次发布同时提供 **安装包**（Inno Setup，.exe）与 **便携版**（.zip）：安装包带开始菜单/桌面入口，便携版解压即用
- 客户端「关于」页会检查客户端与引擎两条版本线，有新版本时可以直接在应用内下载安装包
- 引擎线 `v*` tag 只发插件/市场，不发客户端安装包；引擎版本号显示在客户端关于页
- `main` 分支的每次推送只构建并上传 Actions 构建产物（保留 90 天），不建 Release

> 新版本发布后，已安装的旧客户端会在关于页提示；也可以直接回来点上面的「下载最新正式版」。

## AI 编码代理插件（ZCode / Cursor）

插件统一从一个公开 GitHub 市场分发，ZCode 和 Cursor 都从这里装：

- **ZCode**：设置 → 插件 → 添加市场 → GitHub 源，填 `xyztony999/ai-project-engine-marketplace` → 安装 `ai-project-engine`
- **Cursor**：添加 GitHub 仓库为插件市场（填同一个仓库）→ 安装 `ai-project-engine`
- 市场是公开仓，不用申请权限；以后更新在插件页 **刷新市场 → 更新**，然后**重启会话**生效

装好后的标志：技能列表出现 `ai-project-engine:design` / `ai-project-engine:validation`，斜杠命令出现 `/pipeline` `/design` `/fix` `/profile` `/feature` `/validate` `/review` `/stack`。

> 插件与桌面客户端都不再内置技术栈：首次需要生成代码时，在客户端「技术栈广场」或运行 `/stack search <关键词>` / `/stack install <name>`，把官方/社区栈装进本地用户栈库（`%USERPROFILE%/.ai-project-engine/stacks/`）。官方与社区栈统一托管在独立公开栈仓 [`xyztony999/ai-project-engine-stacks`](https://github.com/xyztony999/ai-project-engine-stacks)，更新栈不需要发引擎或客户端版本。

## 命令行（engine-cli）

零运行时依赖，Node.js ≥ 18 即可。克隆仓库后直接运行，或按插件方式安装后使用插件内副本：

```bash
git clone https://github.com/xyztony999/ai-project-engine.git
cd ai-project-engine
node engine/cli/bin/engine-cli.js --version
node engine/cli/bin/engine-cli.js doctor
```

## 下一步

- 第一次使用 → [01 快速上手](/guide/quick-start)
- 已有项目接入 → [05 新项目接入](/guide/new-project)
- 客户端界面与用法 → [04 工作台](/guide/workbench)
- 版本号与发版规则 → [发版规定](/reference/releasing)
