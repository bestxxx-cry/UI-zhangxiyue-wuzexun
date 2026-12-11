const fs = require('fs');
const path = require('path');

const dir = 'C:/Users/张月/WorkBuddy/2026-12-10-12-52-44';
const backup = fs.readFileSync(path.join(dir, 'athlete-flow-runway-261210初始版.html'), 'utf8');
const current = fs.readFileSync(path.join(dir, 'athlete-flow-runway.html'), 'utf8');

function rep(h, old, next, label) {
  if (!h.includes(old)) throw new Error('MISS: ' + label);
  if (h.split(old).length !== 2) throw new Error('AMBIGUOUS: ' + label);
  return h.replace(old, next);
}

// ---------- v1: 261210 初始版（已存在） ----------
let v = backup;

// ---------- v2: 261211v1 —— 导航栏加日期 ----------
v = rep(v, `.step-label b{color:#fff}`,
`.step-label b{color:#fff}\n.nav-date{font-size:11px;letter-spacing:.18em;color:#8FA2E8;white-space:nowrap}\n.nav-date b{color:#fff;font-weight:700}`, 'date css');
v = rep(v, `  <div class="top-right">\n    <span class="step-label">WORKFLOW <b id="stepLabel">00 / 05</b></span>`,
`  <div class="top-right">\n    <span class="nav-date" id="navDate"></span>\n    <span class="step-label">WORKFLOW <b id="stepLabel">00 / 05</b></span>`, 'date html');
v = rep(v, `<script>\nconst screens=[...document.querySelectorAll('.screen')];`,
`<script>\n// 导航栏日期（跟随当天）\n(function(){\n  const d=new Date();\n  const y=d.getFullYear();\n  const m=String(d.getMonth()+1).padStart(2,'0');\n  const day=String(d.getDate()).padStart(2,'0');\n  const wd=['SUN','MON','TUE','WED','THU','FRI','SAT'][d.getDay()];\n  document.getElementById('navDate').innerHTML=y+'.'+m+'.'+day+'&nbsp;&nbsp;<b>'+wd+'</b>';\n})();\n\nconst screens=[...document.querySelectorAll('.screen')];`, 'date js');
fs.writeFileSync(path.join(dir, 'athlete-flow-runway-261211v1.html'), v);

// ---------- v3: 261211v2 —— 传送带首版（15 条动态横线 + 放大） ----------
const staticRungs = `      <g stroke="rgba(160,190,255,.25)" stroke-width="1.2" fill="none">\n        <path d="M398 0 L0 700 M602 0 L1000 700"/>\n        <path d="M0 700 H1000 M57 604 H943 M115 517 H885 M173 440 H827 M228 371 H772 M279 311 H721 M322 259 H678 M359 214 H641 M390 176 H610 M416 143 H584"/>\n      </g>`;
const rungSvg = `      <g stroke="rgba(160,190,255,.25)" stroke-width="1.2" fill="none">\n        <path d="M398 0 L0 700 M602 0 L1000 700"/>\n      </g>\n      <g id="runwayRungs" fill="none"></g>`;
v = rep(v, staticRungs, rungSvg, 'rung svg');
const rungJs = `/* 跑道横档：随滚动沿透视不断向下掠过，形成向前推进的滚动感 */\nconst rungGroup=document.getElementById('runwayRungs');\nconst RUNG_N=15;\nfunction renderRunway(){\n  if(!rungGroup)return;\n  const phase=((scrollY/240)%1+1)%1;\n  let html='';\n  for(let i=0;i<RUNG_N;i++){\n    const u=((i/RUNG_N)+phase)%1;\n    const y=700*Math.pow(u,2.05);\n    const l=398*(1-u), r=1000-l;\n    const op=(0.05+0.52*u).toFixed(3);\n    const sw=(0.7+0.9*u).toFixed(2);\n    html+='<line x1="'+l.toFixed(1)+'" y1="'+y.toFixed(1)+'" x2="'+r.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="rgba(175,205,255,'+op+')" stroke-width="'+sw+'"/>';\n  }\n  rungGroup.innerHTML=html;\n}\n\n`;
v = rep(v, `let ticking=false;\nfunction onScroll(){`, rungJs + `let ticking=false;\nfunction onScroll(){`, 'rung js');
v = rep(v, `    document.documentElement.style.setProperty('--camY',(-p*42).toFixed(1)+'px');\n    screens.forEach(s=>{`,
`    document.documentElement.style.setProperty('--camY',(-p*42).toFixed(1)+'px');\n    renderRunway();\n    screens.forEach(s=>{`, 'rung call');
fs.writeFileSync(path.join(dir, 'athlete-flow-runway-261211v2.html'), v);

// ---------- v4: 261211v3 —— 顶部凸起折叠 + 4 条履带线（去掉放大） ----------
v = rep(v, rungSvg,
`      <g stroke="rgba(160,190,255,.25)" stroke-width="1.2" fill="none">\n        <path d="M398 0 L0 700 M602 0 L1000 700"/>\n      </g>\n      <g id="beltLines" fill="none"></g>`, 'belt svg placeholder');
// 替换整块 SVG（rungSvg 那段已经变成带 beltLines 的骨架，需换成 fold 版本）
const rungSkeleton = `      <g stroke="rgba(160,190,255,.25)" stroke-width="1.2" fill="none">\n        <path d="M398 0 L0 700 M602 0 L1000 700"/>\n      </g>\n      <g id="beltLines" fill="none"></g>`;
v = rep(v, rungSkeleton,
`      <g stroke="rgba(160,190,255,.25)" stroke-width="1.2" fill="none">\n        <path d="M398 0 L0 700 M602 0 L1000 700"/>\n      </g>\n      <g id="beltLines" fill="none"></g>`, 'noop'); // placeholder, replaced below
// 用当前文件的折叠版 SVG 片段直接替换初始版对应片段更稳妥
const foldSvg = `      <defs>\n        <linearGradient id="r" x1="0" y1="1" x2="0" y2="0">\n          <stop offset="0%" stop-color="#2B4BFF"/><stop offset="48%" stop-color="#1731D8"/><stop offset="100%" stop-color="#0A1578"/>\n        </linearGradient>\n        <linearGradient id="fold" x1="0" y1="1" x2="0" y2="0">\n          <stop offset="0%" stop-color="#1B30C8"/><stop offset="100%" stop-color="#070D52"/>\n        </linearGradient>\n      </defs>\n      <!-- 顶部向上卷起的折叠面 -->\n      <path d="M300 220 C320 110 390 30 500 30 C610 30 680 110 700 220 Z" fill="url(#fold)"/>\n      <path d="M300 220 C320 110 390 30 500 30 C610 30 680 110 700 220" fill="none" stroke="rgba(190,215,255,.35)" stroke-width="1.5"/>\n      <!-- 主体履带 -->\n      <polygon points="300,220 700,220 1000,700 0,700" fill="url(#r)" opacity=".94"/>\n      <path d="M300 220 H700" stroke="rgba(200,220,255,.65)" stroke-width="2" fill="none"/>\n      <g stroke="rgba(160,190,255,.25)" stroke-width="1.2" fill="none">\n        <path d="M300 220 L0 700 M700 220 L1000 700"/>\n      </g>\n      <!-- 履带面板边框（随滚动下移） -->\n      <g id="beltLines" fill="none"></g>`;
const origSvg = `      <defs>\n        <linearGradient id="r" x1="0" y1="1" x2="0" y2="0">\n          <stop offset="0%" stop-color="#2B4BFF"/><stop offset="48%" stop-color="#1731D8"/><stop offset="100%" stop-color="#0A1578"/>\n        </linearGradient>\n      </defs>\n      <polygon points="398,0 602,0 1000,700 0,700" fill="url(#r)" opacity=".94"/>\n` + rungSkeleton;
v = rep(v, origSvg, foldSvg, 'fold svg');
v = rep(v, `      <g id="beltLines" fill="none"></g>\n      <polygon points="398,0 602,0 605,8 395,8" fill="#8CA8FF" opacity=".7"/>`,
`      <g id="beltLines" fill="none"></g>`, 'remove leftover polygon');
v = rep(v, `.runway{position:absolute;left:0;right:0;top:-8%;height:116%;transform-origin:50% 78%;transform:scale(var(--camScale,1)) translateY(var(--camY,0px));filter:drop-shadow(0 0 60px rgba(30,70,255,.5))}`,
`.runway{position:absolute;left:0;right:0;top:-8%;height:116%;transform-origin:50% 78%;filter:drop-shadow(0 0 60px rgba(30,70,255,.5))}`, 'runway css');
v = rep(v, `  --mx:0px; --my:0px;\n  --camScale:1; --camY:0px;`, `  --mx:0px; --my:0px;`, 'cam vars');
v = rep(v, rungJs,
`/* 履带面板：只有少数几条边框，随滚动从顶部折叠处向屏幕下方滑动 */\nconst beltGroup=document.getElementById('beltLines');\nconst BELT_N=4;\nfunction renderBelt(){\n  if(!beltGroup)return;\n  const phase=((scrollY/560)%1+1)%1;\n  let html='';\n  for(let i=0;i<BELT_N;i++){\n    const u=((i/BELT_N)+phase)%1;\n    const y=220+(700-220)*Math.pow(u,1.7);\n    const l=300*(1-u), r=1000-l;\n    const op=(0.14+0.36*u).toFixed(3);\n    html+='<path d="M'+l.toFixed(1)+' '+y.toFixed(1)+' H'+r.toFixed(1)+'" stroke="rgba(180,205,255,'+op+')" stroke-width="1.6"/>';\n  }\n  beltGroup.innerHTML=html;\n}\n\n`, 'belt js');
v = rep(v, `    const vh=innerHeight, max=Math.max(1,document.documentElement.scrollHeight-vh);\n    const p=Math.min(1,Math.max(0,scrollY/max));\n    document.documentElement.style.setProperty('--camScale',(1+p*.42).toFixed(3));\n    document.documentElement.style.setProperty('--camY',(-p*42).toFixed(1)+'px');\n    renderRunway();`,
`    const vh=innerHeight;\n    renderBelt();`, 'belt call');
fs.writeFileSync(path.join(dir, 'athlete-flow-runway-261211v3.html'), v);

// ---------- v5: 261211v4 —— 当前版：纵深内凹 + 字体透视 + 横线反向 ----------
v = rep(v, `      <!-- 顶部向上卷起的折叠面 -->\n      <path d="M300 220 C320 110 390 30 500 30 C610 30 680 110 700 220 Z" fill="url(#fold)"/>\n      <path d="M300 220 C320 110 390 30 500 30 C610 30 680 110 700 220" fill="none" stroke="rgba(190,215,255,.35)" stroke-width="1.5"/>\n      <!-- 主体履带 -->\n      <polygon points="300,220 700,220 1000,700 0,700" fill="url(#r)" opacity=".94"/>\n      <path d="M300 220 H700" stroke="rgba(200,220,255,.65)" stroke-width="2" fill="none"/>`,
`      <!-- 顶部平滑内凹的履带尽头 -->\n      <path d="M300 220 Q500 300 700 220 L1000 700 L0 700 Z" fill="url(#r)" opacity=".94"/>\n      <path d="M300 220 Q500 300 700 220" fill="none" stroke="rgba(200,220,255,.6)" stroke-width="2"/>`, 'concave svg');
v = rep(v, `.scene-title{font-size:clamp(50px,10vw,138px);line-height:.86;font-weight:900;letter-spacing:-.06em;text-transform:uppercase;color:#fff;text-shadow:0 8px 50px rgba(20,45,220,.75);margin-top:20px}`,
`.scene-title{font-size:clamp(50px,10vw,138px);line-height:.86;font-weight:900;letter-spacing:-.06em;text-transform:uppercase;color:#fff;text-shadow:0 8px 50px rgba(20,45,220,.75);margin-top:20px;transform:perspective(900px) rotateX(10deg);transform-origin:50% 20%}`, 'title perspective');
v = rep(v, `  const phase=((scrollY/560)%1+1)%1;\n  let html='';\n  for(let i=0;i<BELT_N;i++){\n    const u=((i/BELT_N)+phase)%1;\n    const y=220+(700-220)*Math.pow(u,1.7);`,
`  const phase=((-scrollY/560)%1+1)%1;\n  let html='';\n  for(let i=0;i<BELT_N;i++){\n    const u=((i/BELT_N)+phase)%1;\n    const y=300+(700-300)*Math.pow(u,1.7);`, 'reverse direction');
fs.writeFileSync(path.join(dir, 'athlete-flow-runway-261211v4.html'), v);

console.log('rebuilt:', v === current ? 'MATCH current' : 'MISMATCH!');
if (v !== current) {
  console.log('lengths', v.length, current.length);
}
