// AI Job Notes 公开站构建：只收录 content/ 下已过五问的公开正文，
// 私密板块只生成占位（板块名+真实口径计数+锁），构建后黑名单 grep 兜底。
// 计数口径（宝剑 2026-12-23 定）：面试准备报公司家数+笔记总字数，不报篇数
// （篇数易被误解成面试次数）；其他私密板块报字数，不报易误解的篇数。
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, statSync } from 'fs';
import { join, relative, basename } from 'path';
import { marked } from 'marked';

const ROOT = new URL('.', import.meta.url).pathname;
const CONTENT = join(ROOT, 'content');
const OUT = join(ROOT, 'dist');

// 「谈薪与签约」是宝剑批准的脱敏占位标题，允许；拦的是原标题类敏感词
const BLACKLIST = ['谈薪攻略', '意向书已接受', '智播', '找下一家', '去留判断', '投递策略', 'SP-SSP', 'SP/SSP', '双版简历', '简历-产品版', '简历-工程版', '空窗期', '冲值判断', '⭐'];

function walk(dir) {
  return readdirSync(dir).flatMap(f => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : (f.endsWith('.md') ? [p] : []);
  });
}

const files = walk(CONTENT).sort();
const notes = files.map(p => {
  const rel = relative(CONTENT, p);
  let md = readFileSync(p, 'utf8');
  md = md.replace(/^---[\s\S]*?---\n/, ''); // frontmatter
  md = md.replace(/!\[\[([^\]]+)\]\]/g, ''); // Obsidian 附件嵌入不公开
  md = md.replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, '$1'); // 双链降级为纯文本
  const title = (md.match(/^#\s+(.+)$/m)?.[1] || basename(p, '.md')).trim();
  return { rel, section: rel.split('/')[0], title, html: marked.parse(md) };
});

const placeholders = [
  { section: '00-职业规划', label: '职业规划', meta: '笔记约 2 万字 · 私密' },
  { section: '02-面试准备', label: '面试准备', meta: '暑期实习约 12 家 / 秋招约 8 家 · 笔记约 30 万字 · 私密', extra: '谈薪与签约 🔒' },
  { section: '03-实习经历', label: '实习经历', meta: '工作笔记 · 私密', extra: '长城证券工作笔记 🔒<br>美团工作笔记 🔒<br>少年创想家工作笔记 🔒' },
  { section: '06-开源书库', label: '开源书库', meta: '在读书单 · happy-llm / hello-agents / learn-python-the-smart-way' },
];

// 成长史 = 知识库 README，置顶第一入口，进站先看它
const growthMd = readFileSync(join(ROOT, 'growth-history.md'), 'utf8');
const growth = { t: '成长史 · 这个知识库是怎么长大的', s: 'README', h: marked.parse(growthMd) };
const all = [growth, ...notes.map(n => ({ t: n.title, s: n.section, h: n.html }))];
const sections = [...new Set([...notes.map(n => n.section), ...placeholders.map(p => p.section)])].sort();
const nav = `<div class="sec"><h3>README</h3><a href="#" data-i="0"><strong>成长史 · 这个知识库是怎么长大的</strong></a></div>` +
  sections.map(s => {
    const ph = placeholders.find(p => p.section === s);
    if (ph) return `<div class="sec locked"><h3>${ph.section}</h3><p>🔒 ${ph.label} · ${ph.meta}</p>${ph.extra ? `<p class="extra">${ph.extra}</p>` : ''}</div>`;
    return `<div class="sec"><h3>${s}</h3>` +
      notes.filter(n => n.section === s).map(n =>
        `<a href="#" data-i="${notes.indexOf(n) + 1}">${n.title}</a>`).join('') + '</div>';
  }).join('');

const data = JSON.stringify(all);
const html = `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>宝剑的知识库 · AI Job Notes</title>
<style>
:root{--bg:#faf9f7;--fg:#1c1a17;--muted:#8a8378;--line:#e6e1d8;--accent:#b03a2e}
@media(prefers-color-scheme:dark){:root{--bg:#16140f;--fg:#ece7dd;--muted:#9a927f;--line:#2c2820;--accent:#e0685a}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font-family:Georgia,'Songti SC',serif}
header{padding:28px 32px 18px;border-bottom:1px solid var(--line)}
header h1{margin:0;font-size:26px}header p{color:var(--muted);margin:6px 0 0;font-size:14px}
main{display:flex;max-width:1200px;margin:0 auto}
nav{width:300px;flex:none;padding:20px;border-right:1px solid var(--line);font-size:14px}
nav h3{font-size:13px;color:var(--muted);letter-spacing:.08em;margin:18px 0 8px}
nav a{display:block;color:var(--fg);text-decoration:none;padding:4px 0;line-height:1.45}
nav a:hover{color:var(--accent)}nav .locked p{color:var(--muted);margin:4px 0}
article{flex:1;padding:28px 36px;line-height:1.85;min-width:0}
article img{max-width:100%}article code{background:var(--line);padding:1px 5px;border-radius:4px;font-size:.9em}
article pre{background:var(--line);padding:14px;overflow:auto;border-radius:8px}
article table{border-collapse:collapse}article td,article th{border:1px solid var(--line);padding:6px 10px}
@media(max-width:760px){main{flex-direction:column}nav{width:auto;border-right:0;border-bottom:1px solid var(--line)}}
</style></head><body>
<header><h1>宝剑的知识库</h1><p>Killian Yang · AI Job Notes · 共 217 篇，公开 ${notes.length} 篇，私密板块只展示结构 · 古有锟铻，山出良铁，可铸宝剑</p></header>
<main><nav>${nav}</nav><article id="art"></article></main>
<script>
const NOTES=${data};
const art=document.getElementById('art');
function show(i){art.innerHTML='<p style="color:var(--muted)">'+NOTES[i].s+'</p>'+NOTES[i].h;window.scrollTo(0,0)}
document.querySelectorAll('nav a').forEach(a=>a.onclick=e=>{e.preventDefault();show(+a.dataset.i)});
show(0);
</script></body></html>`;

for (const w of BLACKLIST) {
  if (html.includes(w)) { console.error('BLACKLIST HIT:', w); process.exit(1); }
}
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'index.html'), html);
console.log(`built ${notes.length} notes, ${(html.length / 1024).toFixed(0)}KB, blacklist clean`);
