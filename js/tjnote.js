/* 升阶改算法后第一次读档的提示（v0.199.0，规格 46 第六节、规格 54）：列出哪几件法宝按新规则重算了，气血和每秒伤害从多少到多少。
   读档时（save.js 的迁移）core.js 后半段还没定义，只能先记一个 S.tjq；main.js 启动时由 tjUp 来算，记在 S.tjo {g 身上的几件, b 囊里的几件, h [气血前, 后], d [每秒伤害前, 后]}，由变更说明画出来 */
/* 身上的先后、再囊里：升过阶、而且新旧算法差得出来的 */
const tjList=()=>(S.gear||[]).filter(g=>{if(!g.t||g.t===GEAR[g.b].tier)return false;const a=tierBase(g),b=tierWas(g);return ['atk','def','hp','mp','sp','wsp','crit','dodge'].some(k=>Math.abs((a[k]||0)-(b[k]||0))>.005*Math.abs(b[k]||0)+1e-9)}).map(g=>g.u);
function tjUp(){if(!S.tjq)return;delete S.tjq;const l=tjList();if(!l.length)return;const on=new Set(Object.values(S.eq)),o={g:l.filter(u=>on.has(u)),b:l.filter(u=>!on.has(u))};
 if(o.g.length){const m=()=>{recalc();let d=0;for(let i=0;i<4;i++){const r=S.root.length&&dpFight(i*7919+17);d+=r?r.d/4:0}return [maxHp(),d]};let a;TJWAS=1;try{a=m()}finally{TJWAS=0}const b=m();o.h=[a[0],b[0]];o.d=[a[1],b[1]];S.hp=Math.min(S.hp,maxHp());S.mp=Math.min(S.mp,maxMp())}
 S.tjo=o}
/* 变更说明里的那一块；从新版本再往后升的不画 */
function tjHtml(N){const o=S.tjo;if(!o||vcmp(N.from,'0.199.0')>=0)return '';const L=l=>l.map(gearOf).filter(Boolean),on=L(o.g),bg=L(o.b);if(!on.length&&!bg.length)return '';
 const up=(k,a,b)=>k==='crit'||k==='dodge'||k==='sp'||k==='wsp'?`${sp1(a)} → ${sp1(b)}`:`${fmt(Math.round(a))} → ${fmt(Math.round(b))}`,NM={atk:'攻',def:'防',hp:'血',mp:'灵力',sp:'法术',wsp:'武技',crit:'暴击',dodge:'闪避'},
  chip=g=>{const a=tierWas(g),b=tierBase(g),m=gMul(g,b,jxK()),t=Object.keys(NM).filter(k=>Math.abs((a[k]||0)-(b[k]||0))>1e-6).map(k=>`${NM[k]} ${up(k,(a[k]||0)*m,(b[k]||0)*m)}`);return `<span class="tjg"${tipA(`${gName(g)}\n${t.join('\n')}`)}>${gIc(g)}<small>${gNm(g)}</small></span>`},
  n=(ic,t,v)=>{const r=v[0]?v[1]/v[0]-1:0;return `<span class="aoun">${ic}<small>${t}</small><b>${fmt(Math.round(v[0]))} → ${fmt(Math.round(v[1]))}</b>${Math.abs(r)>=.005?`<i class="odl ${r>0?'up':'dn'}">${r>0?'▲':'▼'}${pct(Math.abs(r))}</i>`:''}</span>`};
 const row=(t,l)=>l.length?`<span class="aoup tjl"><small>${t}</small>${l.map(chip).join('')}</span>`:'';
 return `<div class="aou tjn"><b class="aouh">${tuI}升过阶的法宝按新算法重算了</b>${row('身上',on)}${row('囊里',bg)}${o.h?n(asi('hp'),'气血',o.h)+n(ori('dps'),'每秒伤害',o.d):''}${o.h&&o.h[1]<o.h[0]*.95?`<span class="aoun aoup">${asi('hp')}<small>气血少了，挂机前先看看现在这一处的最大一击还扛不扛得住，不稳就退一处</small></span>`:''}</div>`}
