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
  { section: '06-开源书库', label: '开源书库', meta: '在读书单 · Datawhale 开源教材（CC BY-NC-SA 4.0），整本不搬，附原书链接',
    extra: '<a href="https://github.com/datawhalechina/happy-llm" target="_blank" rel="noopener">Happy-LLM《从零开始构建大模型》· 原仓库 ↗</a> <a href="https://datawhalechina.github.io/happy-llm/" target="_blank" rel="noopener">在线阅读 ↗</a><br><a href="https://github.com/datawhalechina/Hello-Agents" target="_blank" rel="noopener">Hello-Agents《从零开始构建智能体》· 原仓库 ↗</a> <a href="https://datawhalechina.github.io/hello-agents/" target="_blank" rel="noopener">在线阅读 ↗</a><br><a href="https://github.com/datawhalechina/learn-python-the-smart-way-v2" target="_blank" rel="noopener">聪明办法学 Python 第二版 · 原仓库 ↗</a> <a href="https://datawhalechina.github.io/learn-python-the-smart-way-v2/" target="_blank" rel="noopener">在线阅读 ↗</a>' },
  { section: '08-归档', label: '归档', meta: '旧材料归档 · 私密' },
];

// README 区两个入口：知识库介绍（默认落地，新访客先懂这是什么/怎么读/公开口径）
// + 成长史（时间线，第二入口）。笔记索引因此偏移 +2。
const introMd = readFileSync(join(ROOT, 'readme-intro.md'), 'utf8');
const intro = { t: '知识库介绍 · 这是什么、怎么读', s: 'README', h: marked.parse(introMd) };
const growthMd = readFileSync(join(ROOT, 'growth-history.md'), 'utf8');
const growth = { t: '成长史 · 这个知识库是怎么长大的', s: 'README', h: marked.parse(growthMd) };
const all = [intro, growth, ...notes.map(n => ({ t: n.title, s: n.section, h: n.html }))];
const sections = [...new Set([...notes.map(n => n.section), ...placeholders.map(p => p.section)])].sort();
// 板块可折叠（照飞书知识库交互，宝剑 2026-12-23 定）：标题是 button（带小三角 ▾，
// 折叠时旋转 -90°），正文包在 .sec-body，.collapsed 时隐藏；私密占位同样可折叠。
// 默认各板块收起只露板块名，README 区默认展开；打开某篇时其所在板块自动展开。
const secWrap = (title, body, cls = '', open = false) =>
  `<div class="sec ${cls}${open ? '' : ' collapsed'}"><h3><button type="button" class="sec-toggle" aria-expanded="${open}"><span class="tri" aria-hidden="true">▾</span><span>${title}</span></button></h3><div class="sec-body">${body}</div></div>`;
// 板块内子目录收纳（宝剑 2026-12-23 定）：不再十几篇平铺。
// 知识沉淀按来源分组（宝剑 2026-12-23 纠正）：Muse 帮他写的书收成书目节点、
// Agent 从视频/口播/访谈沉淀整理的、他自己的阅读笔记（仅财富自由一篇）；
// 其他板块按 content/ 里的子目录递归收纳。
const linkOf = n => `<a href="#" data-i="${notes.indexOf(n) + 2}">${n.title}</a>`;
const grpWrap = (label, body) =>
  `<div class="grp collapsed"><button type="button" class="grp-toggle" aria-expanded="false"><span class="tri" aria-hidden="true">▾</span><span>${label}</span></button><div class="grp-body">${body}</div></div>`;
// 通用：按相对路径的子目录递归分组，根目录文件直接列
function treeNav(list, depth = 1) {
  const here = list.filter(n => n.rel.split('/').length === depth + 1);
  const subNames = [...new Set(list.filter(n => n.rel.split('/').length > depth + 1)
    .map(n => n.rel.split('/')[depth]))];
  return here.map(linkOf).join('') + subNames.map(name =>
    grpWrap(name, treeNav(list.filter(n => n.rel.split('/')[depth] === name), depth + 1))).join('');
}
const SECTION_INTRO = {
  '07-知识沉淀': '这里收的是「沉淀」：Muse 帮我写的书（如《宏观经济入门》），' +
    '我的 Agent 从我在各处看的视频、口播和访谈里整理沉淀的笔记（署名原作者），' +
    '还有我自己的阅读笔记。点开分组看篇目。',
};
function sectionNav(s) {
  const list = notes.filter(n => n.section === s);
  if (s !== '07-知识沉淀') return treeNav(list);
  const book = list.filter(n => n.rel.includes('/宏观经济入门/'))
    .sort((a, b) => (a.rel.endsWith('README.md') ? -1 : b.rel.endsWith('README.md') ? 1 : a.rel.localeCompare(b.rel)));
  const rest = list.filter(n => !book.includes(n));
  // 逐篇核实来源（2026-12-23）：除财富自由阅读笔记是宝剑自己的，
  // 其余每篇文首都有视频来源标注，均为 Agent 从视频沉淀整理。
  const isOwn = n => n.rel.includes('财富自由革命之路');
  const own = rest.filter(isOwn);
  const digest = rest.filter(n => !isOwn(n));
  return `<p class="sec-intro">${SECTION_INTRO[s]}</p>` +
    grpWrap(`📖 《宏观经济入门》· Muse 帮我写的书（${book.length} 篇）`, book.map(linkOf).join('')) +
    grpWrap(`🎬 视频 / 口播沉淀 · Agent 整理（${digest.length} 篇）`, digest.map(linkOf).join('')) +
    grpWrap(`✍️ 我的阅读笔记（${own.length} 篇）`, own.map(linkOf).join(''));
}
const nav = secWrap('README',
    `<a href="#" data-i="0"><strong>知识库介绍 · 这是什么、怎么读</strong></a>` +
    `<a href="#" data-i="1"><strong>成长史 · 这个知识库是怎么长大的</strong></a>`, '', true) +
  sections.map(s => {
    const ph = placeholders.find(p => p.section === s);
    if (ph) return secWrap(ph.section,
      `<p>🔒 ${ph.label} · ${ph.meta}</p>${ph.extra ? `<p class="extra">${ph.extra}</p>` : ''}`, 'locked');
    return secWrap(s, sectionNav(s));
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
main{display:flex;align-items:flex-start;max-width:1200px;margin:0 auto}
/* 目录独立滚动区：桌面端 sticky 满高，内部 .nav-scroll 自己滚，正文滚动不带走目录 */
nav{width:300px;flex:none;border-right:1px solid var(--line);font-size:14px;
position:sticky;top:0;height:100vh;max-height:100vh;display:flex;flex-direction:column}
.nav-scroll{flex:1;overflow-y:auto;padding:20px;scrollbar-width:thin}
nav h3{font-size:13px;color:var(--muted);letter-spacing:.08em;margin:18px 0 8px}
nav .sec:first-child h3{margin-top:0}
.sec-toggle{background:none;border:0;padding:2px 0;cursor:pointer;display:flex;align-items:center;gap:6px;
width:100%;text-align:left;font:inherit;color:inherit;letter-spacing:inherit}
.sec-toggle:hover{color:var(--accent)}
.sec-toggle .tri{font-size:10px;line-height:1;display:inline-block;transition:transform .2s}
.sec.collapsed .tri{transform:rotate(-90deg)}
.sec.collapsed .sec-body{display:none}
/* 板块内分组（书目/来源/子目录）：默认收起，缩进一层 */
.grp{margin:2px 0 2px 10px}
.grp-toggle{background:none;border:0;padding:4px 0;cursor:pointer;display:flex;align-items:center;gap:6px;
width:100%;text-align:left;font:inherit;color:var(--fg);line-height:1.45}
.grp-toggle:hover{color:var(--accent)}
.grp-toggle .tri{font-size:10px;line-height:1;display:inline-block;transition:transform .2s;color:var(--muted)}
.grp.collapsed>.grp-toggle .tri{transform:rotate(-90deg)}
.grp.collapsed>.grp-body{display:none}
.grp-body{margin-left:8px;border-left:1px solid var(--line);padding-left:4px}
.sec-intro{color:var(--muted);margin:2px 0 10px 16px;line-height:1.65;font-size:13px}
nav a{display:block;color:var(--fg);text-decoration:none;padding:4px 0 4px 16px;line-height:1.45}
nav a:hover{color:var(--accent)}nav a.active{color:var(--accent);font-weight:700}
nav .locked p{color:var(--muted);margin:4px 0 4px 16px;line-height:1.5}
/* 目录底部双箭头滚动提示：悬浮在目录底部、渐变底衬，JS 控制 .show
   （可滚且未到底才显示；到底/不够长自动消失）。pointer-events:none 不挡点击。 */
.nav-hint{position:absolute;left:0;right:0;bottom:0;height:46px;display:flex;align-items:flex-end;
justify-content:center;padding-bottom:7px;pointer-events:none;color:var(--muted);
background:linear-gradient(to bottom,transparent,var(--bg) 78%);opacity:0;transition:opacity .25s}
.nav-hint.show{opacity:1}
.nav-hint svg{animation:nav-bob 1.6s ease-in-out infinite}
@keyframes nav-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}
@media(prefers-reduced-motion:reduce){.nav-hint svg{animation:none}.sec-toggle .tri{transition:none}}
/* 整个侧边栏横向收起（照飞书）：按钮贴在目录右边缘垂直居中，收起后留在左边缘中间；
   收起后正文占满宽度；选择存 localStorage */
#navToggle{position:fixed;left:calc((100vw - min(1200px,100vw))/2 + 283px);top:50%;
transform:translateY(-50%);z-index:20;width:34px;height:34px;border-radius:50%;
border:1px solid var(--line);background:var(--bg);color:var(--muted);cursor:pointer;font-size:15px;
display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.12);
transition:left .25s}
#navToggle:hover{color:var(--accent);border-color:var(--accent)}
body.nav-hidden nav{display:none}
body.nav-hidden #navToggle{left:12px}
body.nav-hidden article{max-width:860px;margin:0 auto;width:100%}
article{flex:1;padding:28px 36px;line-height:1.85;min-width:0;overflow-wrap:break-word}
article img{max-width:100%;height:auto}article code{background:var(--line);padding:1px 5px;border-radius:4px;font-size:.9em}
article pre{background:var(--line);padding:14px;overflow:auto;border-radius:8px}
article table{border-collapse:collapse;display:block;overflow-x:auto;max-width:100%}
article td,article th{border:1px solid var(--line);padding:6px 10px;white-space:nowrap}
#backdrop{display:none}
/* 移动端（wiki/知识文档通行做法，2026-12-23 参考枯白啃设计视频主题改）：
   目录变左侧抽屉默认收起，正文先行；顶栏按钮开抽屉，遮罩点关，选篇自动关；
   触控区≥44px，正文边距收窄、字号略放大，表格横滑不撑破 */
@media(max-width:760px){
header{padding:18px 18px 12px}header h1{font-size:21px}header p{font-size:12.5px;line-height:1.6}
main{display:block}
nav{position:fixed;left:0;top:0;bottom:0;width:min(84vw,320px);height:100dvh;max-height:none;
background:var(--bg);z-index:30;transform:translateX(0);transition:transform .25s;
box-shadow:2px 0 16px rgba(0,0,0,.18)}
body.nav-hidden nav{display:flex;transform:translateX(-105%)}
body.nav-hidden article{max-width:none}
#backdrop{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:25}
body:not(.nav-hidden) #backdrop{display:block}
#navToggle{left:12px;right:auto;top:12px;transform:none;width:auto;height:38px;
border-radius:19px;padding:0 14px;font-size:14px;z-index:35}
body.nav-hidden #navToggle{left:12px}
article{padding:64px 18px 40px;font-size:16.5px;line-height:1.8}
article h1{font-size:24px;line-height:1.4}article h2{font-size:20px}article h3{font-size:17px}
nav{font-size:15px}.nav-scroll{padding:56px 18px 20px}
nav a{padding:11px 0 11px 16px}
.sec-toggle{padding:11px 0}
.grp-toggle{padding:11px 0}
nav .locked p{padding:4px 0}
}
</style></head><body>
<header><h1>宝剑的知识库</h1><p>Killian Yang · AI Job Notes · 共 217 篇，公开 ${notes.length} 篇，私密板块只展示结构 · 古有锟铻，山出良铁，可铸宝剑</p></header>
<main><div id="backdrop"></div><button id="navToggle" type="button" aria-label="收起/展开目录" title="收起/展开目录">⟨</button><nav id="sidenav"><div class="nav-scroll" id="navScroll">${nav}</div><div class="nav-hint" id="navHint" aria-hidden="true"><svg width="22" height="18" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 3 12 9 20 3"/><polyline points="4 10 12 16 20 10"/></svg></div></nav><article id="art"></article></main>
<script>
const NOTES=${data};
const art=document.getElementById('art');
const navScroll=document.getElementById('navScroll');
const navHint=document.getElementById('navHint');
// 双箭头提示：目录可滚且没滚到底才显示，到底或不够长自动消失
function updateHint(){
  var can=navScroll.scrollHeight>navScroll.clientHeight+4;
  var atBottom=navScroll.scrollTop+navScroll.clientHeight>=navScroll.scrollHeight-4;
  navHint.classList.toggle('show',can&&!atBottom);
}
navScroll.addEventListener('scroll',updateHint,{passive:true});
window.addEventListener('resize',updateHint);
window.addEventListener('load',updateHint);
// 板块与分组折叠/展开（含私密占位板块、书目/来源/子目录分组）
document.querySelectorAll('.sec-toggle,.grp-toggle').forEach(function(btn){
  btn.onclick=function(){
    var box=btn.closest('.sec,.grp');
    var collapsed=box.classList.toggle('collapsed');
    btn.setAttribute('aria-expanded',String(!collapsed));
    requestAnimationFrame(updateHint);
  };
});
// 侧边栏横向收起/展开，记住选择
var navToggle=document.getElementById('navToggle');
var isMobile=function(){return window.matchMedia('(max-width:760px)').matches};
function applyNav(hidden){
  document.body.classList.toggle('nav-hidden',hidden);
  navToggle.textContent=isMobile()?(hidden?'☰ 目录':'✕ 关闭'):(hidden?'⟩':'⟨');
  navToggle.setAttribute('aria-expanded',String(!hidden));
}
// 移动端抽屉默认收起（正文先行），桌面端记住上次选择
try{
  var stored=localStorage.getItem('ajn-nav-hidden');
  applyNav(stored===null?isMobile():stored==='1');
}catch(e){applyNav(isMobile())}
document.getElementById('backdrop').onclick=function(){applyNav(true)};
window.addEventListener('resize',function(){applyNav(document.body.classList.contains('nav-hidden'))});
navToggle.onclick=function(){
  var hidden=!document.body.classList.contains('nav-hidden');
  applyNav(hidden);
  try{localStorage.setItem('ajn-nav-hidden',hidden?'1':'0')}catch(e){}
  requestAnimationFrame(updateHint);
};
function show(i){
  art.innerHTML='<p style="color:var(--muted)">'+NOTES[i].s+'</p>'+NOTES[i].h;
  document.querySelectorAll('nav a').forEach(function(a){
    var on=+a.dataset.i===i;
    a.classList.toggle('active',on);
    if(on){ // 当前篇目所在板块与分组自动展开
      var box=a.parentElement;
      while(box&&box!==navScroll){
        if((box.classList.contains('sec')||box.classList.contains('grp'))&&box.classList.contains('collapsed')){
          box.classList.remove('collapsed');
          var t=box.querySelector(':scope>.sec-toggle,:scope>h3>.sec-toggle,:scope>.grp-toggle');
          if(t)t.setAttribute('aria-expanded','true');
        }
        box=box.parentElement;
      }
    }
  });
  window.scrollTo(0,0);
  requestAnimationFrame(updateHint);
}
document.querySelectorAll('nav a[data-i]').forEach(function(a){a.onclick=function(e){
  e.preventDefault();show(+a.dataset.i);
  if(isMobile())applyNav(true); // 移动端选篇后自动关抽屉回到正文
}});
show(0);
updateHint();
</script></body></html>`;

for (const w of BLACKLIST) {
  if (html.includes(w)) { console.error('BLACKLIST HIT:', w); process.exit(1); }
}
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'index.html'), html);
console.log(`built ${notes.length} notes, ${(html.length / 1024).toFixed(0)}KB, blacklist clean`);
