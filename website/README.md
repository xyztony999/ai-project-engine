# website — 官网与文档站

AI Project Engine 的官网与帮助文档站，线上地址 <https://engine.tonyxyz.com>（Cloudflare Pages 项目 `ai-project-engine`，直传部署）。

## 站点里有什么

- 中文落地页（`/`）与英文落地页（`/en/`）
- 操作手册 8 章（`/guide/...`）：正文从 `engine/manual/*.md` 同步，不在本目录手写
- 引擎规格与发版规定（`/reference/...`）：正文从 `engine/01-pipeline-definition.md` 等与 `RELEASING.md` 同步
- 技术栈一览（`/stacks`、`/en/stacks`）：由提交入库的快照 `data/stacks.json` 生成（快照来自独立栈仓 `xyztony999/ai-project-engine-stacks` 的 `index.json`）
- 下载页（`/download`、`/en/download`）：只链接 GitHub Releases 与插件市场仓，不托管二进制
- 英文文档（`/en/guide/quick-start`、`/en/guide/commands`）：先覆盖上手与命令速查，其余章节逐步补齐

> 文档源单一事实源在仓库根：改手册改 `engine/manual/`，改规格改 `engine/`。
> 技术栈信息在独立栈仓 `xyztony999/ai-project-engine-stacks`，改完栈后在 `website/` 下运行 `node scripts/update-stacks-data.mjs` 刷新快照 `data/stacks.json` 并提交。
> `website/` 里只放手写落地页、VitePress 配置、样式、同步脚本与这份栈快照。

## 目录结构

```
website/
  .vitepress/
    config.mts        站点配置：中英 locale、导航、侧边栏、本地搜索、sitemap
    theme/            默认主题 + custom.css（品牌色、首页区块、下载页按钮）
  data/stacks.json    技术栈快照（提交入库；由 update-stacks-data.mjs 从栈仓 index.json 生成）
  content/            VitePress 内容根（srcDir）
    index.md          中文落地页（手写）
    download.md       中文下载页（手写）
    reference/index.md  引擎规格总览（手写）
    en/               英文落地页、下载页与 guide/quick-start、guide/commands（手写）
    guide/            生成物：操作手册（sync-docs.mjs 同步）
    reference/*.md    生成物：引擎规格与发版规定（sync-docs.mjs 同步）
    stacks.md、en/stacks.md  生成物：技术栈一览（来自 data/stacks.json，不入库）
    public/           生成物：brand/（品牌图）、screenshots/（界面截图）
  scripts/sync-docs.mjs  同步脚本：文档 → content、链接改写、技术栈页生成（读 data/stacks.json）、资源拷贝
  scripts/update-stacks-data.mjs  维护者脚本：从栈仓 index.json（或 --from 本地 index.json）刷新 data/stacks.json
  pnpm-workspace.yaml    仅用于 pnpm 12 的 allowBuilds（esbuild 构建脚本放行）
```

## 本地开发

```bash
cd website
pnpm install
pnpm dev      # 同步文档 → 启动开发服务器
pnpm build    # 同步文档 → 构建到 .vitepress/dist
pnpm preview  # 预览构建产物
```

改仓库源文档（如 `engine/manual/01-quick-start.md`）后，开发服务器下重新跑一次 `pnpm sync` 即可刷新同步副本。

栈仓有变化（新增/更新了技术栈）时，先刷新快照再构建（构建期不联网）：

```bash
cd website
node scripts/update-stacks-data.mjs --from ../ai-project-engine-stacks/index.json   # 离线：读本地 clone 的 index.json
node scripts/update-stacks-data.mjs                                                # 在线：读栈仓 main 的 index.json
pnpm build
```

## 生成物（不入库）

`scripts/sync-docs.mjs` 把仓库源同步进 `content/` 与 `content/public/`，这些路径在 `.gitignore` 里忽略：

| 生成物 | 来源 | 说明 |
|--------|------|------|
| `content/guide/*.md` | `engine/manual/*.md` | 文件名改写成站点 slug（如 `01-quick-start.md` → `quick-start.md`），手册内部链接与指向规格文档的链接自动改写 |
| `content/reference/*.md` | `engine/0*.md`、`RELEASING.md` | 正文里裸 `<...>` 占位（如 `map<path>`）在同步副本中转义成 `&lt;...&gt;`，避免 Vue 模板把它当标签 |
| `content/stacks.md`、`content/en/stacks.md` | `data/stacks.json`（提交入库的快照） | 读 `title` / `description` / `layers` / `tier` / `version` / `author` / `requires_env` 生成表格，链接到栈仓 `stacks/<name>/` |
| `content/public/brand/*` | `engine/brand/*` | `logo.svg`、`logo-256.png`、`logo-glyph.svg` |
| `content/public/screenshots/*` | `docs/screenshots/*` | 客户端界面截图 |

**不发布** `engine/design/**` 与 `engine/INDEX.md`（设计归档与内部索引，不进站点）。

## 技术栈快照（`data/stacks.json`，入库）

- **来源**：独立栈仓 `xyztony999/ai-project-engine-stacks` 的 `index.json`（该仓是官方/社区技术栈的唯一数据源，CI 用 `validate` 与 `engine-contract` 校验）。
- **刷新命令**（维护者手动运行，`pnpm build` 不联网）：
  - `node scripts/update-stacks-data.mjs --from <本地 index.json>`：离线读取本地 clone 的 `index.json`（例如 `../ai-project-engine-stacks/index.json`）
  - `node scripts/update-stacks-data.mjs`：在线读取 `https://raw.githubusercontent.com/xyztony999/ai-project-engine-stacks/main/index.json`
  - 可选 `--out <路径>` 改写出位置；默认写 `website/data/stacks.json`（按 `name` 升序、2 空格 + 尾换行）
- **字段**：每个栈只保留展示所需字段 `name` / `title` / `description` / `author` / `maintainers` / `version` / `tier` / `layers` / `requires_env`；`data/stacks.json` 提交入库，是 `sync-docs.mjs` 生成 `content/stacks.md` 与 `content/en/stacks.md` 的唯一输入（页面本身仍是不入库的生成物）。
- **何时刷新**：栈仓合并了新增/变更的栈后，在 `website/` 下跑刷新命令并提交 `data/stacks.json`；`deploy-website.yml` 监听 `website/data/stacks.json` 与 `website/**`，推上 `main` 会触发重新构建部署。

## 部署

- 线上：Cloudflare Pages 项目 `ai-project-engine`（Direct Upload），自定义域名 `engine.tonyxyz.com`（CNAME → `ai-project-engine.pages.dev`，Cloudflare 代理开启）
- 本地手动部署：`npx wrangler login`（浏览器 OAuth 登录）后执行 `pnpm deploy`
- 自动部署：`.github/workflows/deploy-website.yml` 在 `main` 上改了站点或文档源（含 `website/data/stacks.json` 快照）时构建并部署。需要在 GitHub 仓库 Secrets 里配置：
  - `CLOUDFLARE_API_TOKEN`：Cloudflare API Token，权限 `Account → Cloudflare Pages → Edit`
  - `CLOUDFLARE_ACCOUNT_ID`：Cloudflare 账号 ID
  - 未配置 `CLOUDFLARE_API_TOKEN` 时工作流只跑构建验证，自动跳过部署步骤
- 安全纪律（ER-05）：Cloudflare 账号 ID、API Token、wrangler 配置**不要写进仓库或文档**；只放本地 wrangler 登录态或 GitHub Secrets

## 加文档 / 改导航

- 手册加章：在 `scripts/sync-docs.mjs` 的 `GUIDE_MAP` 加源文件 → 站点文件名映射，再在 `.vitepress/config.mts` 的侧边栏加条目
- 栈一览页：不改手写内容，改栈仓后刷新 `data/stacks.json` 并 `pnpm build`；模板在 `scripts/sync-docs.mjs` 的 `renderStacksPage`
- 引擎规格新增：加到 `scripts/sync-docs.mjs` 的 `REFERENCE_MAP`，并在侧边栏挂上
- 英文翻译：在 `content/en/` 下新建 `.md` 文件与英文侧边栏条目（`enSidebar`）；同步完成后把英文落地页里指向中文页的链接改到新页面
- 颜色 / 首页区块样式：`.vitepress/theme/custom.css`；品牌图只改 `engine/brand/`，站点同步时自动带过来
