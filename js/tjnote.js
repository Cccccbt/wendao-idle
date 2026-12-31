/* 升阶改算法后第一次读档的提示（v0.199.0，规格 46 第六节、规格 54）：列出哪几件法宝按新规则重算了，气血和每秒伤害从多少到多少。
   读档时（save.js 的迁移）core.js 后半段还没定义，只能先记一个 S.tjq；main.js 启动时由 tjUp 来算，记在 S.tjo {g 身上的几件, b 囊里的几件, h [气血前, 后], d [每秒伤害前, 后]}，由变更说明画出来 */
/* 身上的先后、再囊里：升过阶、而且新旧算法差得出来的 */
const tjList=()=>(S.gear||[]).filter(g=>{if(!g.t||g.t===GEAR[g.b].tier)return false;const a=tierBase(g),b=tierWas(g);return ['def','hp','dodge'].some(k=>Math.abs((a[k]||0)-(b[k]||0))>.005*Math.abs(b[k]||0)+1e-9)}).map(g=>g.u);
function tjUp(){if(!S.tjq)return;delete S.tjq;const l=tjList();if(!l.length)return;const on=new Set(Object.values(S.eq)),o={g:l.filter(u=>on.has(u)),b:l.filter(u=>!on.has(u))};
 if(o.g.length){const m=()=>{recalc();let d=0;for(let i=0;i<4;i++){const r=S.root.length&&dpFight(i*7919+17);d+=r?r.d/4:0}return [maxHp(),d]};let a;TJWAS=1;try{a=m()}finally{TJWAS=0}const b=m();o.h=[a[0],b[0]];o.d=[a[1],b[1]];S.hp=Math.min(S.hp,maxHp());S.mp=Math.min(S.mp,maxMp())}
 S.tjo=o}
/* 变更说明里的那一块；从新版本再往后升的不画 */
function tjHtml(N){const o=S.tjo;if(!o||vcmp(N.from,'0.199.0')>=0)return '';const L=l=>l.map(gearOf).filter(Boolean),on=L(o.g),bg=L(o.b);if(!on.length&&!bg.length)return '';
 const up=(k,a,b)=>k==='dodge'?`${sp1(a)} → ${sp1(b)}`:`${fmt(Math.round(a))} → ${fmt(Math.round(b))}`,NM={def:'防',hp:'血',dodge:'闪避'},
  chip=g=>{const a=tierWas(g),b=tierBase(g),m=gMul(g,b,jxK()),t=Object.keys(NM).filter(k=>Math.abs((a[k]||0)-(b[k]||0))>1e-6).map(k=>`${NM[k]} ${up(k,(a[k]||0)*m,(b[k]||0)*m)}`);return `<span class="tjg"${tipA(`${gName(g)}\n${t.join('\n')}`)}>${gIc(g)}<small>${gNm(g)}</small></span>`},
  n=(ic,t,v)=>{const r=v[0]?v[1]/v[0]-1:0;return `<span class="aoun">${ic}<small>${t}</small><b>${fmt(Math.round(v[0]))} → ${fmt(Math.round(v[1]))}</b>${Math.abs(r)>=.005?`<i class="odl ${r>0?'up':'dn'}">${r>0?'▲':'▼'}${pct(Math.abs(r))}</i>`:''}</span>`};
 const row=(t,l)=>l.length?`<span class="aoup tjl"><small>${t}</small>${l.map(chip).join('')}</span>`:'';
 return `<div class="aou tjn"><b class="aouh">${tuI}升过阶的法宝按新算法重算了</b>${row('身上',on)}${row('囊里',bg)}${o.h?n(asi('hp'),'气血',o.h)+n(ori('dps'),'每秒伤害',o.d):''}${o.h&&o.h[1]<o.h[0]*.95?`<span class="aoun aoup">${asi('hp')}<small>气血少了，挂机前先看看现在这一处的最大一击还扛不扛得住，不稳就退一处</small></span>`:''}</div>`}
/* ===================== 五类加成换算（v0.210.0，规格 58 第十二节第 6、9 小节） =====================
   和上面一样，读档时只记 S.wlq，启动时 wlUp 来换：旧洗练词条停用并补灵石，淬雷顶出十层的退掉，兼修的人送免费改铭；结果记在 S.wlo，变更说明里画出来 */
/* 停用的旧词条 */
const AFOFF={atkp:'攻击',crit:'暴击',reflect:'反震',thunder:'雷击',burn:'灼烧',combo:'连击'};
/* 原来的装备本身：法术看法术强度，武技看武技强度和兵器攻击，都和修行相加；对「一身本境阶良品」的倍数 */
function wlWas(fa){const W=.0063,sum=(gs,jk)=>gs.reduce((a,g)=>a+(fa?gearNum(g,'sp',jk):gearNum(g,'wsp',jk)+gearNum(g,'atk',jk)*W),0),me=SLOTS.map(eqG).filter(Boolean),std=SLOTS.map(sl=>BLKID(sl,S.bt+1,'剑')).filter(Boolean).map(b=>({b,q:1,jx:0,jl:0})),b=1+L(fa?'fa':'ti')*.03+((fa?B.spell:B.melee)||0);
 return (b+sum(me,jxK()))/(b+sum(std,.025))}
const wlIs=fa=>{const w=BAL.wl.gear,s=wlSlots(fa).reduce((a,sl)=>a+w[sl][0],0);return (1+wlGear(fa))/(1+s)};
function wlUp(){if(!S.wlq)return;delete S.wlq;const o={};let gold=0,n=0;const ks=new Set();
 for(const g of S.gear||[]){const l=(g.af||[]).filter(a=>AFOFF[a.k]);if(!l.length)continue;gold+=gearPrice(g);n++;l.forEach(a=>ks.add(AFOFF[a.k]));g.af=g.af.filter(a=>!AFOFF[a.k])}
 if(n){S.gold+=gold;o.af=[n,gold,[...ks]]}
 {let c=0,G=0,J=0;for(const g of S.gear||[]){const k=jlFit(g);if(k){jxPay(k,1);c+=k.n;G+=k.gold;J+=k.lj}}if(c)o.jl=[c,G,J]}
 recalc();const s=wlSide();
 if((S.gear||[]).length){o.g=1;o.x=s.map(f=>[f?1:0,wlWas(f),wlIs(f)]);if(S.gear.some(g=>gMk(g)))o.mk=1;
  if(lianEls().length&&wuMens().length||SLOTS.some(sl=>{const g=eqG(sl);return g&&['ts_wenwu','ts_bingdi','ts_liangyip','ts_yinyang','ts_taiji'].includes(g.b)})){S.mkf=9;o.f=9}}
 S.hp=Math.min(S.hp,maxHp());S.mp=Math.min(S.mp,maxMp());S.wlo=o}
/* 变更说明里的那一块 */
function wlHtml(N){const o=S.wlo;if(!o||!o.g&&!o.af||vcmp(N.from,'0.210.0')>=0)return '';const row=(ic,t)=>`<div class="wlnr">${ic}<span>${t}</span></div>`,x=v=>`×${v.toFixed(2)}`;
 return `<div class="aou wln"><b class="aouh">${wli('g')}装备加成改了写法</b>${o.g?row(asi('dmg'),'法宝都写成「伤害 +N%」，不再写攻击、法术、武技、暴击。')+row(asi('mp'),'灵力上限改由境界给，不看法宝了。准头的底子看等级和境界，发冠、法器、护腕再往上加。'):''}${o.mk?row(wli('k'),`铭刻都写成「伤害 +N%」，法武齐鸣取消。${o.f?`送你 ${o.f} 次免费改铭。`:''}`):''}${o.jl?row(jlI,`劫淬一次算一层祭炼，合起来最多十层：多出的 ${o.jl[0]} 层退回${icon('coin')}${fmt(o.jl[1])}、灵晶 ×${o.jl[2]}。`):''}${o.af?row(icon('whet','#ffd76a'),`${o.af[0]} 件法宝上的旧词条停用（${o.af[2].join('、')}），按卖价补给你${icon('coin')}${fmt(o.af[1])}。`):''}${o.x?`<div class="wlnx">${o.x.map(([f,a,b])=>`<span>装备本身${o.x.length>1?`（${f?'法术':'武技'}）`:''}：原来约 <b>${x(a)}</b>，现在 <b>${x(b)}</b></span>`).join('')}<small${tipA('和穿一身本境界同阶的良品比')}>穿一身同阶良品算 ×1</small></div>`:''}</div>`}
