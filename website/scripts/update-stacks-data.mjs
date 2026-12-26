#!/usr/bin/env node
// update-stacks-data.mjs — 维护者手动刷新技术栈快照 website/data/stacks.json。
//
// 数据源：独立栈仓 ai-project-engine-stacks 的 index.json
//   默认从 https://raw.githubusercontent.com/xyztony999/ai-project-engine-stacks/main/index.json 读取；
//   也可用 --from <本地 index.json> 离线生成（例如本地 clone 的 ai-project-engine-stacks/index.json）。
// 构建期（sync-docs.mjs / pnpm build）不联网，只读这份提交入库的快照。
//
// 用法：
//   node scripts/update-stacks-data.mjs
//   node scripts/update-stacks-data.mjs --from ../ai-project-engine-stacks/index.json
//   node scripts/update-stacks-data.mjs --out data/stacks.json
//
// 快照只保留展示所需字段（name/title/description/author/maintainers/version/tier/layers/requires_env），
// 按 name 升序、2 空格 + 尾换行，保证确定性输出便于 diff 审查。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_OUT = path.join(SITE, 'data', 'stacks.json');
const STACK_REPO = 'xyztony999/ai-project-engine-stacks';
const DEFAULT_INDEX_URL = `https://raw.githubusercontent.com/${STACK_REPO}/main/index.json`;
const NAME_RE = /^[a-z][a-z0-9-]{1,31}$/;

function usage() {
  return [
    '用法：node scripts/update-stacks-data.mjs [--from <本地 index.json>] [--out <快照路径>]',
    '  不带 --from：从栈仓 index.json（raw.githubusercontent.com）在线生成',
    '  --from：离线读取本地 index.json 生成',
    `  默认写出：website/data/stacks.json`,
  ].join('\n');
}

function parseArgs(argv) {
  const args = { from: null, out: DEFAULT_OUT, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--help' || a === '-h') args.help = true;
    else if (a === '--from') {
      const v = argv[++i];
      if (!v) throw new Error('--from 需要一个 index.json 路径');
      args.from = path.resolve(v);
    } else if (a === '--out') {
      const v = argv[++i];
      if (!v) throw new Error('--out 需要一个输出路径');
      args.out = path.resolve(v);
    } else {
      throw new Error(`未知参数：${a}\n${usage()}`);
    }
  }
  return args;
}

async function readIndex(args) {
  if (args.from) {
    const text = fs.readFileSync(args.from, 'utf8');
    return { text, source: args.from };
  }
  const res = await fetch(DEFAULT_INDEX_URL, {
    headers: { Accept: 'application/json', 'User-Agent': 'ai-project-engine-website-update-stacks-data' },
  });
  if (!res.ok) {
    throw new Error(`读取栈仓 index.json 失败：HTTP ${res.status}（可改用 --from <本地 index.json> 离线生成）`);
  }
  return { text: await res.text(), source: DEFAULT_INDEX_URL };
}

function fail(msg) {
  throw new Error(`index.json 不符合预期：${msg}`);
}

function strField(s, key, ctx) {
  const v = s[key];
  if (typeof v !== 'string' || !v.trim()) fail(`${ctx}.${key} 必须是非空字符串`);
  return v.trim();
}

function strArrayField(s, key, ctx, { optional = false, nonEmpty = false } = {}) {
  const raw = s[key];
  if (raw === undefined && optional) return [];
  if (!Array.isArray(raw)) fail(`${ctx}.${key} 必须是字符串数组`);
  if (nonEmpty && raw.length === 0) fail(`${ctx}.${key} 不能为空`);
  return raw.map((x) => {
    if (typeof x !== 'string' || !x.trim()) fail(`${ctx}.${key} 的元素必须是非空字符串`);
    return x.trim();
  });
}

function toSnapshotStack(s, i) {
  const ctx = `stacks[${i}]`;
  if (!s || typeof s !== 'object' || Array.isArray(s)) fail(`${ctx} 必须是对象`);
  const name = strField(s, 'name', ctx);
  if (!NAME_RE.test(name)) fail(`${ctx}.name 非法：${name}`);
  const title = strField(s, 'title', ctx);
  const description = strField(s, 'description', ctx);
  const author = strField(s, 'author', ctx);
  const version = strField(s, 'version', ctx);
  if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`${ctx}.version 必须是 x.y.z：${version}`);
  const tier = strField(s, 'tier', ctx);
  if (!['official', 'community'].includes(tier)) fail(`${ctx}.tier 必须是 official 或 community：${tier}`);
  const maintainers = strArrayField(s, 'maintainers', ctx, { optional: true });
  const layers = strArrayField(s, 'layers', ctx, { nonEmpty: true });
  // 栈仓 index 的字段名是 requiresEnv；快照按站点口径落 requires_env（兼容两种输入写法）
  let requiresEnv = s.requires_env !== undefined ? s.requires_env : s.requiresEnv;
  if (requiresEnv === undefined) requiresEnv = [];
  if (!Array.isArray(requiresEnv)) fail(`${ctx}.requires_env 必须是字符串数组`);
  const requires_env = requiresEnv.map((x) => {
    if (typeof x !== 'string' || !x.trim()) fail(`${ctx}.requires_env 的元素必须是非空字符串`);
    return x.trim();
  });
  return { name, title, description, author, maintainers, version, tier, layers, requires_env };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log(usage());
    return;
  }
  const { text, source } = await readIndex(args);
  let index;
  try {
    index = JSON.parse(text);
  } catch (e) {
    throw new Error(`index.json 不是合法 JSON：${e.message}`);
  }
  if (!index || typeof index !== 'object' || Array.isArray(index)) fail('顶层必须是对象');
  if (index.schemaVersion !== 1) fail(`schemaVersion 必须为 1（当前 ${index.schemaVersion}）`);
  if (!Array.isArray(index.stacks) || index.stacks.length === 0) fail('stacks 必须是非空数组');
  const seen = new Set();
  const stacks = index.stacks.map((s, i) => {
    const out = toSnapshotStack(s, i);
    if (seen.has(out.name)) fail(`stacks 出现重名：${out.name}`);
    seen.add(out.name);
    return out;
  }).sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

  const snapshot = { schemaVersion: 1, repo: STACK_REPO, stacks };
  fs.mkdirSync(path.dirname(args.out), { recursive: true });
  fs.writeFileSync(args.out, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  const rel = path.relative(SITE, args.out).replace(/\\/g, '/');
  console.log(`[update-stacks-data] 来源：${source}`);
  console.log(`[update-stacks-data] 写入 ${rel}：${stacks.length} 个技术栈`);
}

main().catch((e) => {
  console.error(`[update-stacks-data] 失败：${e.message}`);
  process.exit(1);
});
