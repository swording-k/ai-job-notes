// 按 publish-list.txt 把已放行正文从仓库根目录同步进 site/content。
// 仓库里还没有的文件（如宏观经济入门只在 iCloud）保留 site/content 现有副本，不删除。
import { readFileSync, copyFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
const ROOT = new URL('.', import.meta.url).pathname;
const SRC = join(ROOT, '..');
let copied = 0, kept = 0;
for (const rel of readFileSync(join(ROOT, 'publish-list.txt'), 'utf8').split('\n').map(s => s.trim()).filter(Boolean)) {
  const from = join(SRC, rel), to = join(ROOT, 'content', rel);
  if (existsSync(from)) { mkdirSync(dirname(to), { recursive: true }); copyFileSync(from, to); copied++; }
  else kept++;
}
console.log(`synced ${copied}, kept local-only ${kept}`);
