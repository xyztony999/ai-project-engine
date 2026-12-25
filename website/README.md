# website — 官网与文档站

AI Project Engine 的官网与帮助文档站，线上地址 <https://engine.tonyxyz.com>（Cloudflare Pages 项目 `ai-project-engine`，直传部署）。

## 站点里有什么

- 中文落地页（`/`）与英文落地页（`/en/`）
- 操作手册 8 章（`/guide/...`）：正文从 `engine/manual/*.md` 同步，不在本目录手写
- 引擎规格与发版规定（`/reference/...`）：正文从 `engine/01-pipeline-definition.md` 等与 `RELEASING.md` 同步
- 随发技术栈（`/stacks`、`/en/stacks`）：从 `profiles/*/profile.yaml` 自动生成
- 下载页（`/download`、`/en/download`）：只链接 GitHub Releases 与插件市场仓，不托管二进制
- 英文文档（`/en/guide/quick-start`、`/en/guide/commands`）：先覆盖上手与命令速查，其余章节逐步补齐

> 文档源单一事实源在仓库根：改手册改 `engine/manual/`，改规格改 `engine/`，改栈信息改 `profiles/`。
> `website/` 里只放手写落地页、VitePress 配置、样式与同步脚本。

## 目录结构

```
website/
  .vitepress/
    config.mts        站点配置：中英 locale、导航、侧边栏、本地搜索、sitemap
    theme/            默认主题 + custom.css（品牌色、首页区块、下载页按钮）
  content/            VitePress 内容根（srcDir）
    index.md          中文落地页（手写）
    download.md       中文下载页（手写）
    reference/index.md  引擎规格总览（手写）
    en/               英文落地页、下载页与 guide/quick-start、guide/commands（手写）
    guide/            生成物：操作手册（sync-docs.mjs 同步）
    reference/*.md    生成物：引擎规格与发版规定（sync-docs.mjs 同步）
    stacks.md、en/stacks.md  生成物：技术栈一览
    public/           生成物：brand/（品牌图）、screenshots/（界面截图）
  scripts/sync-docs.mjs  同步脚本：文档 → content、链接改写、技术栈表生成、资源拷贝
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

## 生成物（不入库）

`scripts/sync-docs.mjs` 把仓库源同步进 `content/` 与 `content/public/`，这些路径在 `.gitignore` 里忽略：

| 生成物 | 来源 | 说明 |
|--------|------|------|
| `content/guide/*.md` | `engine/manual/*.md` | 文件名改写成站点 slug（如 `01-quick-start.md` → `quick-start.md`），手册内部链接与指向规格文档的链接自动改写 |
| `content/reference/*.md` | `engine/0*.md`、`RELEASING.md` | 正文里裸 `<...>` 占位（如 `map<path>`）在同步副本中转义成 `&lt;...&gt;`，避免 Vue 模板把它当标签 |
| `content/stacks.md`、`content/en/stacks.md` | `profiles/*/profile.yaml` | 读 `title` / `layers` / `requires_env` 生成表格 |
| `content/public/brand/*` | `engine/brand/*` | `logo.svg`、`logo-256.png`、`logo-glyph.svg` |
| `content/public/screenshots/*` | `docs/screenshots/*` | 客户端界面截图 |

**不发布** `engine/design/**` 与 `engine/INDEX.md`（设计归档与内部索引，不进站点）。

## 部署

- 线上：Cloudflare Pages 项目 `ai-project-engine`（Direct Upload），自定义域名 `engine.tonyxyz.com`（CNAME → `ai-project-engine.pages.dev`，Cloudflare 代理开启）
- 本地手动部署：`npx wrangler login`（浏览器 OAuth 登录）后执行 `pnpm deploy`
- 自动部署：`.github/workflows/deploy-website.yml` 在 `main` 上改了站点或文档源时构建并部署。需要在 GitHub 仓库 Secrets 里配置：
  - `CLOUDFLARE_API_TOKEN`：Cloudflare API Token，权限 `Account → Cloudflare Pages → Edit`
  - `CLOUDFLARE_ACCOUNT_ID`：Cloudflare 账号 ID
  - 未配置 `CLOUDFLARE_API_TOKEN` 时工作流只跑构建验证，自动跳过部署步骤
- 安全纪律（ER-05）：Cloudflare 账号 ID、API Token、wrangler 配置**不要写进仓库或文档**；只放本地 wrangler 登录态或 GitHub Secrets

## 加文档 / 改导航

- 手册加章：在 `scripts/sync-docs.mjs` 的 `GUIDE_MAP` 加源文件 → 站点文件名映射，再在 `.vitepress/config.mts` 的侧边栏加条目
- 引擎规格新增：加到 `scripts/sync-docs.mjs` 的 `REFERENCE_MAP`，并在侧边栏挂上
- 英文翻译：在 `content/en/` 下新建 `.md` 文件与英文侧边栏条目（`enSidebar`）；同步完成后把英文落地页里指向中文页的链接改到新页面
- 颜色 / 首页区块样式：`.vitepress/theme/custom.css`；品牌图只改 `engine/brand/`，站点同步时自动带过来
