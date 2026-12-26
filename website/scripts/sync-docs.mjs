#!/usr/bin/env node
// sync-docs.mjs — 把仓库里的文档源同步进 VitePress 内容目录，站点里不手抄正文。
//
// 源（单一事实源都在仓库根）：
//   engine/manual/*.md        → content/guide/*.md（8 章操作手册 + 概览，内部链接改写为站点路由）
//   engine/0*.md / RELEASING  → content/reference/*.md（引擎规格与发版规定）
//   website/data/stacks.json  → content/stacks.md（技术栈一览；提交入库的快照，由 update-stacks-data.mjs 从栈仓 index 刷新）
//   engine/brand/*            → content/public/brand/
//   docs/screenshots/*        → content/public/screenshots/
//
// 生成物全部在 .gitignore 里；`pnpm dev` / `pnpm build` 前自动执行本脚本。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = path.resolve(SITE, '..');
const CONTENT = path.join(SITE, 'content');
const PUBLIC = path.join(CONTENT, 'public');
const REPO_URL = 'https://github.com/xyztony999/ai-project-engine';

const stats = { docs: 0, assets: 0, stacks: 0 };

function readRepo(rel) {
  return fs.readFileSync(path.join(REPO, rel), 'utf8');
}

function write(rel, text) {
  const p = path.join(CONTENT, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, text);
  stats.docs += 1;
}

function copyAsset(fromRel, toPath) {
  const src = path.join(REPO, fromRel);
  if (!fs.existsSync(src)) {
    console.warn(`[sync-docs] 跳过缺失文件 ${fromRel}`);
    return;
  }
  fs.mkdirSync(path.dirname(toPath), { recursive: true });
  fs.copyFileSync(src, toPath);
  stats.assets += 1;
}

// ---------- 1) 操作手册 → content/guide ----------

// [源文件, 站点文件]
const GUIDE_MAP = [
  ['README.md', 'index.md'],
  ['01-quick-start.md', 'quick-start.md'],
  ['02-concepts.md', 'concepts.md'],
  ['03-commands.md', 'commands.md'],
  ['04-workbench.md', 'workbench.md'],
  ['05-new-project.md', 'new-project.md'],
  ['06-stacks.md', 'stacks.md'],
  ['07-workflows.md', 'workflows.md'],
  ['08-maintenance.md', 'maintenance.md'],
];

const GUIDE_RENAMES = new Map(GUIDE_MAP.slice(1));
const MANUAL_TARGET_MAP = new Map([
  ['../README.md', '../reference/'],
  ['../01-pipeline-definition.md', '../reference/pipeline-definition.md'],
  ['../03-extension-guide.md', '../reference/extension-guide.md'],
  ['../05-workflow-adapter.md', '../reference/workflow-adapter.md'],
  ['../07-profile-command-spec.md', '../reference/profile-command-spec.md'],
  ['../../RELEASING.md', '../reference/releasing.md'],
]);

/** 改写手册里的相对 markdown 链接：章节改名 + 指向仓库文件的链接改到站点参考页 */
function rewriteManualLinks(text) {
  return text.replace(/\]\(([^)\s]+)\)/g, (whole, target) => {
    if (/^[a-z]+:/i.test(target) || target.startsWith('#')) return whole;
    const hashAt = target.indexOf('#');
    const file = hashAt === -1 ? target : target.slice(0, hashAt);
    const anchor = hashAt === -1 ? '' : target.slice(hashAt);
    if (MANUAL_TARGET_MAP.has(file)) return `](${MANUAL_TARGET_MAP.get(file)}${anchor})`;
    if (GUIDE_RENAMES.has(file)) return `](${GUIDE_RENAMES.get(file)}${anchor})`;
    return whole;
  });
}

for (const [srcName, dstName] of GUIDE_MAP) {
  const text = rewriteManualLinks(readRepo(path.join('engine', 'manual', srcName)));
  write(path.join('guide', dstName), text);
}

// ---------- 2) 引擎规格与发版规定 → content/reference ----------

const REFERENCE_MAP = [
  ['engine/01-pipeline-definition.md', 'pipeline-definition.md'],
  ['engine/02-profile-spec.md', 'profile-spec.md'],
  ['engine/03-extension-guide.md', 'extension-guide.md'],
  ['engine/05-workflow-adapter.md', 'workflow-adapter.md'],
  ['engine/07-profile-command-spec.md', 'profile-command-spec.md'],
  ['RELEASING.md', 'releasing.md'],
];

/**
 * 正文里（代码块与行内代码之外）的裸 <> 转义成实体：
 * 引擎规格里有 `map<path>`、`/profile use <name>` 这类占位写法，Vue 模板编译器会把它们当 HTML 标签报错。
 * 只动同步副本，不改仓库源文件；代码块与行内代码里的内容原样保留（由 markdown-it / Shiki 负责转义）。
 */
function escapeRawHtml(markdown) {
  let fence = null;
  return markdown
    .split(/\r?\n/)
    .map((line) => {
      const m = line.match(/^\s{0,3}(`{3,}|~{3,})(.*)$/);
      if (m) {
        const marker = m[1];
        if (!fence) {
          fence = { ch: marker[0], len: marker.length };
          return line;
        }
        if (marker[0] === fence.ch && marker.length >= fence.len && !m[2].trim()) {
          fence = null;
          return line;
        }
      }
      if (fence) return line;
      return line
        .split(/(`+[^`]*`+)/g)
        .map((part, i) => {
          if (i % 2 === 1) return part;
          // 保留 <https://...> 自动链接，其余裸尖括号转义
          return part
            .replace(/<(https?:\/\/[^>\s]+)>/g, '\u0000$1\u0000')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/\u0000([^\u0000]+)\u0000/g, '<$1>');
        })
        .join('');
    })
    .join('\n');
}

for (const [srcRel, dstName] of REFERENCE_MAP) {
  write(path.join('reference', dstName), escapeRawHtml(readRepo(srcRel)));
}

// ---------- 3) 技术栈快照 → content/stacks.md ----------

const STACKS_DATA = path.join(SITE, 'data', 'stacks.json');
const STACKS_REPO_URL = 'https://github.com/xyztony999/ai-project-engine-stacks';

const LAYER_LABEL = {
  zh: { backend: '后端', frontend: '前端' },
  en: { backend: 'Backend', frontend: 'Frontend' },
};
const TIER_LABEL = {
  zh: { official: '官方', community: '社区' },
  en: { official: 'Official', community: 'Community' },
};

/** 表格单元格净化：去换行、转义竖线，空值落破折号 */
function cell(value) {
  const text = String(value === undefined || value === null ? '' : value)
    .replace(/\r?\n/g, ' ')
    .replace(/\|/g, '\\|')
    .trim();
  return text || '—';
}

/** 读取提交入库的快照 website/data/stacks.json（构建期不联网；刷新走 scripts/update-stacks-data.mjs） */
function loadStacksSnapshot() {
  if (!fs.existsSync(STACKS_DATA)) {
    throw new Error(
      '[sync-docs] 缺少 website/data/stacks.json：先运行 node scripts/update-stacks-data.mjs' +
      '（离线可用 --from <本地 ai-project-engine-stacks/index.json>）生成快照，再构建站点。'
    );
  }
  let data;
  try {
    data = JSON.parse(fs.readFileSync(STACKS_DATA, 'utf8'));
  } catch (e) {
    throw new Error(`[sync-docs] website/data/stacks.json 不是合法 JSON：${e.message}`);
  }
  if (!data || !Array.isArray(data.stacks)) {
    throw new Error('[sync-docs] website/data/stacks.json 缺少 stacks 数组——按 website/README.md 重新生成快照');
  }
  return data.stacks;
}

function renderStacksPage(stackList, lang) {
  const labels = LAYER_LABEL[lang];
  const tiers = TIER_LABEL[lang];
  const rows = stackList
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((s) => {
      const layers = Array.isArray(s.layers) ? s.layers : [];
      const fullStack = layers.includes('backend') && layers.includes('frontend');
      const layer = fullStack
        ? lang === 'en'
          ? 'Full-stack'
          : '全栈'
        : layers.map((l) => labels[l] || l).join(' + ') || '—';
      const envs = Array.isArray(s.requires_env) ? s.requires_env : [];
      const env = envs.length ? envs.map((e) => `\`${cell(e)}\``).join(' ') : '—';
      const tier = tiers[s.tier] || cell(s.tier);
      const version = s.version ? `v${cell(s.version)}` : '—';
      const author = cell(s.author);
      return `| [\`${s.name}\`](${STACKS_REPO_URL}/tree/main/stacks/${s.name}) | ${cell(s.title)} | ${cell(s.description)} | <span class="nowrap">${layer}</span> | ${tier} | ${version} | ${author} | ${env} |`;
    });

  if (lang === 'en') {
    return [
      '# Official & Community Tech Stacks',
      '',
      `> ${stackList.length} tech stacks from the independent repository [\`xyztony999/ai-project-engine-stacks\`](${STACKS_REPO_URL}) (\`type: techstack\`). Each stack brings its own rules, spec documents and code-generation orchestrator; install what you need into your local stack library from Stack marketplace in the desktop client or with \`engine-cli stack install <name>\`.`,
      '> This page is generated by `website/scripts/sync-docs.mjs` from the committed snapshot `website/data/stacks.json` (refreshed from the stack repository `index.json` by `website/scripts/update-stacks-data.mjs`; the build itself does not access the network).',
      '',
      '| Stack | Title | Description | Layer | Source | Version | Author | Required env |',
      '|-------|-------|-------------|-------|--------|---------|--------|--------------|',
      ...rows,
      '',
      '## How to use',
      '',
      '- Run `/stack search <keyword>` and `/stack install <name>` (or open Stack marketplace in the desktop client) to install a stack into `%USERPROFILE%/.ai-project-engine/stacks/`',
      '- Run `/stack list` in a project to see installed stacks and the active chain; `/profile use --stacks <stack>` mounts stack specs only, without a business knowledge base',
      '- To create, adopt, edit or remove a local stack, see [Stack Management](/guide/stacks) (Chinese chapter; the `/stack` commands are summarized in the [English command reference](/en/guide/commands))',
      '- Changing a stack only requires a PR in the stacks repository — no engine or client release is needed; see the [contributing guide](https://github.com/xyztony999/ai-project-engine-stacks/blob/main/CONTRIBUTING.md)',
      '',
    ].join('\n');
  }

  return [
    '# 技术栈一览',
    '',
    `> 来自独立栈仓 [\`xyztony999/ai-project-engine-stacks\`](${STACKS_REPO_URL}) 的 ${stackList.length} 个技术栈规范包（\`type: techstack\`，官方与社区）：每个栈自带规则、规约文档与代码生成编排代理。引擎与插件不再预装栈，在桌面客户端「技术栈广场」或命令行 \`engine-cli stack install <name>\` 按需装进本地用户栈库。`,
    '> 本页由 `website/scripts/sync-docs.mjs` 从提交入库的快照 `website/data/stacks.json` 生成（快照由 `website/scripts/update-stacks-data.mjs` 从栈仓 `index.json` 刷新，构建期不联网）。',
    '',
    '| 栈 | 标题 | 说明 | 分层 | 来源 | 版本 | 作者 | 需要环境变量 |',
    '|----|------|------|------|------|------|------|--------------|',
    ...rows,
    '',
    '## 怎么用',
    '',
    '- 在桌面客户端「技术栈广场」搜索并安装，或运行 `/stack search <关键词>`、`/stack install <name>` 装进本地用户栈库（`%USERPROFILE%/.ai-project-engine/stacks/`）',
    '- 在项目里用 `/stack list` 看已安装的栈与激活链；`/profile use --stacks <栈>` 只挂栈规范，不接业务知识库',
    '- 新建 / 纳管 / 修改 / 移除本地栈：见 [06 技术栈管理](/guide/stacks)',
    '- 改栈内容只需要在栈仓提 PR，不需要发引擎或客户端版本；贡献方式见 [栈仓 CONTRIBUTING](https://github.com/xyztony999/ai-project-engine-stacks/blob/main/CONTRIBUTING.md)',
    '',
  ].join('\n');
}

const stackList = loadStacksSnapshot().filter((s) => Array.isArray(s.layers) && s.layers.length > 0);
stats.stacks = stackList.length;
write('stacks.md', renderStacksPage(stackList, 'zh'));
write(path.join('en', 'stacks.md'), renderStacksPage(stackList, 'en'));

// ---------- 4) 品牌图与截图 ----------

for (const f of ['logo.svg', 'logo-256.png', 'logo-glyph.svg']) {
  copyAsset(path.join('engine', 'brand', f), path.join(PUBLIC, 'brand', f));
}
for (const f of ['main-expanded.png', 'main-collapsed.png']) {
  copyAsset(path.join('docs', 'screenshots', f), path.join(PUBLIC, 'screenshots', f));
}

console.log(
  `[sync-docs] 完成：${stats.docs} 篇文档、${stats.stacks} 个技术栈、${stats.assets} 个资源`
);
