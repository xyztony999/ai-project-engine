## 改了什么

<!-- 一句话说清；关联 issue 写 Fixes #123 -->

## 为什么

## 验证

- [ ] 改了 `engine/cli`：`cd engine/cli && node --test`
- [ ] 改了 `engine/gui`：`cd engine/gui && pnpm test`
- [ ] 改了 `engine/gui-winui`：`dotnet build engine/gui-winui/EngineGuiWinUI.csproj`；串表 `node engine/gui-winui/tools/check-res-keys.mjs`
- [ ] 改了引擎核心文本：`node engine/cli/bin/engine-cli.js check <profile> --root .`（技术栈改动在独立栈仓 `ai-project-engine-stacks` 走它的 CI）
- [ ] 改了用户可见行为：同步更新 README / 手册（DR-03）

## 说明

<!-- 没验证什么、已知限制、截图等 -->
