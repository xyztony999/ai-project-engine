#!/usr/bin/env node
// sync-docs.mjs — 把仓库里的文档源同步进 VitePress 内容目录，站点里不手抄正文。
//
// 源（单一事实源都在仓库根）：
//   engine/manual/*.md        → content/guide/*.md（8 章操作手册 + 概览，内部链接改写为站点路由）
//   engine/0*.md / RELEASING  → content/reference/*.md（引擎规格与发版规定）
//   profiles/*/profile.yaml   → content/stacks.md（随发技术栈清单，自动生成）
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

// ---------- 3) 随发技术栈 → content/stacks.md ----------

const LAYER_LABEL = {
  zh: { backend: '后端', frontend: '前端' },
  en: { backend: 'Backend', frontend: 'Frontend' },
};

function parseProfileYaml(text, dirName) {
  const name = (text.match(/^\s{2}name:\s*(\S+)\s*$/m) || [])[1] || dirName;
  const titleLine = (text.match(/^\s{2}title:\s*(.+?)\s*$/m) || [])[1] || name;
  const title = titleLine.replace(/\s+#.*$/, '').replace(/^['"]|['"]$/g, '');
  const layersLine = (text.match(/^\s{2}layers:\s*\[([^\]]*)\]/m) || [])[1] || '';
  const layers = layersLine.split(',').map((s) => s.trim()).filter(Boolean);
  const envLine = (text.match(/^\s{2}requires_env:\s*\[([^\]]*)\]/m) || [])[1] || '';
  const envs = envLine.split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
  return { name, title, layers, envs };
}

function renderStacksPage(stackList, lang) {
  const labels = LAYER_LABEL[lang];
  const rows = stackList
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((s) => {
      const fullStack = s.layers.includes('backend') && s.layers.includes('frontend');
      const layer = fullStack
        ? lang === 'en'
          ? 'Full-stack'
          : '全栈'
        : s.layers.map((l) => labels[l] || l).join(' + ') || '—';
      const env = s.envs.length ? s.envs.map((e) => `\`${e}\``).join(' ') : '—';
      return `| [\`${s.name}\`](${REPO_URL}/tree/main/profiles/${s.name}) | ${s.title} | <span class="nowrap">${layer}</span> | ${env} |`;
    });

  if (lang === 'en') {
    return [
      '# Bundled Tech Stacks',
      '',
      `> ${stackList.length} tech stack profiles ship with the engine (\`profiles/<name>/\`, \`type: techstack\`). Each brings its own rules, spec documents and code-generation orchestrator; descriptions below are as authored in each \`profile.yaml\`.`,
      '> This page is generated by `website/scripts/sync-docs.mjs` from `profiles/*/profile.yaml`; rebuild the site to refresh it.',
      '',
      '| Stack | Description | Layer | Required env |',
      '|-------|-------------|-------|--------------|',
      ...rows,
      '',
      '## How to use',
      '',
      '- Run `/stack list` in a project to see available stacks; `/profile use --stacks <stack>` mounts stack specs only, without a business knowledge base',
      '- To create, adopt, edit or remove a stack, see [Stack Management](/guide/stacks) (Chinese chapter; the `/stack` commands are summarized in the [English command reference](/en/guide/commands))',
      '- Each stack\'s `rules/`, `skills/` and `agents/` form the L2 rule layer; gates assemble checks from the active chain (engine L1 ⊕ stack L2 ⊕ business L3)',
      '',
    ].join('\n');
  }

  return [
    '# 随发技术栈',
    '',
    `> 随引擎分发的 ${stackList.length} 个技术栈规范包（\`profiles/<name>/\`，\`type: techstack\`）：每个栈自带规则、规约文档与代码生成编排代理。`,
    '> 本页由 `website/scripts/sync-docs.mjs` 从 `profiles/*/profile.yaml` 自动生成，改栈后重新构建站点即可更新。',
    '',
    '| 栈 | 说明 | 分层 | 需要环境变量 |',
    '|----|------|------|--------------|',
    ...rows,
    '',
    '## 怎么用',
    '',
    '- 在项目里用 `/stack list` 看当前可用的栈；`/profile use --stacks <栈>` 只挂栈规范，不接业务知识库',
    '- 新建 / 纳管 / 修改 / 移除一个栈：见 [06 技术栈管理](/guide/stacks)',
    '- 每个栈的 `rules/` `skills/` `agents/` 构成 L2 规则层，Gate 检查按激活链组装（引擎 L1 ⊕ 栈 L2 ⊕ 业务 L3）',
    '',
  ].join('\n');
}

const profilesDir = path.join(REPO, 'profiles');
const stackList = fs
  .readdirSync(profilesDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(path.join(profilesDir, d.name, 'profile.yaml')))
  .map((d) => parseProfileYaml(fs.readFileSync(path.join(profilesDir, d.name, 'profile.yaml'), 'utf8'), d.name))
  .filter((s) => s.layers.length > 0); // 只收 type=techstack（业务 profile 没有 stack.layers）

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
