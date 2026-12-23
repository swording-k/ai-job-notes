// 按 publish-list.txt 把已放行正文从仓库根目录同步进 site/content。
// 清单外的 content 副本一律剪除（搬动/摘除放行后旧路径不残留，防重复上站）。
import { readFileSync, copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'fs';
import { join, dirname, relative } from 'path';
const ROOT = new URL('.', import.meta.url).pathname;
const SRC = join(ROOT, '..');
const CONTENT = join(ROOT, 'content');
const list = readFileSync(join(ROOT, 'publish-list.txt'), 'utf8').split('\n').map(s => s.trim()).filter(Boolean);
let copied = 0, missing = 0;
for (const rel of list) {
  const from = join(SRC, rel), to = join(CONTENT, rel);
  if (existsSync(from)) { mkdirSync(dirname(to), { recursive: true }); copyFileSync(from, to); copied++; }
  else { missing++; console.error('publish-list missing in repo:', rel); }
}
const keep = new Set(list);
let pruned = 0;
(function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (!keep.has(relative(CONTENT, p))) { rmSync(p); pruned++; }
  }
})(CONTENT);
console.log(`synced ${copied}, missing ${missing}, pruned ${pruned}`);
if (missing) process.exit(1);
