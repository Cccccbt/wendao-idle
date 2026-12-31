/* ===================== 角色信息面板（v0.128.0） =====================
   一处看齐角色的所有信息：总览、属性、装备、招式功法、技艺、帮手、道途。只看不算：
   数字全部取自现成的结算函数和 js/src.js 的来源表，悬停（手机长按）看由来。
   入口：左栏顶部头像、手机顶条头像、右上境界牌；从任何页面都能打开，不离开当前页。 */
let WHO=null,whoAt=0;/* 当前标签；null 是没打开 */
const WTAB=[['all','总览','body'],['stat','属性','sword'],['gear','装备','gear'],['art','招式<u>功法</u>','book'],['sk','技艺','ding'],['help','帮手','paw'],['dao','道途','wheel']];
const whoPic=(vb,cls)=>`<svg viewBox="${vb}" class="${cls}" aria-hidden="true">${hero(false,false,true)}</svg>`;
const whoFace=()=>whoPic('-19.5 -84 39 39','whf');
const whoBar=(p,c)=>`<i class="whb"><i style="width:${clamp(p*100,0,100).toFixed(1)}%${c?`;background:${c}`:''}"></i></i>`;
const whoP=k=>{const n=L(k),T=xpT(k);return atCap(k)?1:clamp((S.xp[k]-(T[n-1]||0))/Math.max(1,(T[n]||1)-(T[n-1]||0)),0,1)};
const whoH=(n,go,r)=>`<h4 class="whh">${n}${r?`<small>${r}</small>`:''}${go&&navVis(go)?`<button class="btn sm" data-go="${go}">前往</button>`:''}</h4>`;
const whoT=(k,ic,n,v)=>`<div class="gdt" data-tipk="st:${k}">${ic}<span>${n}</span><b>${v}</b></div>`;
const whoTs=ks=>`<div class="gdts">${ks.map(([k,n])=>{const o=stGet(k),h=k.startsWith('acc:');return whoT(k,asi(h?'hit'+k.slice(4):k),n||o.n,h||k==='eva'?hN(o.real):o.v)}).join('')}</div>`;

/* 灵根、根骨、体质：提纯和淬骨的次数画成三格 */
function whoRoot(){const gw=S.gw||{},hd=isHundun();
 const el=S.root.map(e=>{const n=(S.rootP||{})[e]||0,m=(S.mut||{})[e];return `<span class="whr"${tipA(`${m?'变异':''}${e}灵根${S.bt>0||n?`\n提纯 ${n} 次`:''}${(gw.ry||{})[e]?'\n灵根圆满：'+gwFull(e):''}`)}>${elDot(e)}<b>${m?MUT[e].n:e}</b>${vPips(n,3,ELHEX[e])}${(gw.ry||{})[e]?'<em>圆满</em>':''}</span>`}).join('');
 const gu=(S.gu||[]).map(m=>{const n=(S.guP||{})[m]||0;return `<span class="whr"${tipA(`${m}门根骨${S.bt>0||n?`\n淬骨 ${n} 次`:''}${(gw.gy||{})[m]?'\n根骨圆满：'+gwFull(m):''}`)}>${mvi({拳:'fist',掌:'palm',腿:'kick',剑:'sword'}[m],SIGN[m][1])}<b>${m}</b>${vPips(n,3,SIGN[m][1])}${(gw.gy||{})[m]?'<em>圆满</em>':''}</span>`}).join('');
 const tz=[S.body,S.body2].filter(b=>b&&TIZHIM[b]).map(b=>`<span class="whr"${tipA(TIZHIM[b].d||fxText(TIZHIM[b].b||{}))}>${icon('body','#8fc0a0')}<b>${TIZHIM[b].n}</b></span>`).join('');
 return `<div class="whrs">${hd?`<span class="whr">${rootHtml(1)}<b>混沌灵根</b></span>`:el||'<span class="whr">未入道</span>'}</div><div class="whrs">${gu}${tz}</div>`}

/* 总览 */
function whoAll(){const p=whoP('cult'),lp=mainPath(),sc=inSect()?curSect():null,a=S.act&&ALLACT[S.act.id];
 const doing=S.act&&S.act.sk==='combat'?[icon('cross','#e2786a'),S.dgRun?`秘境 · ${DGS.find(d=>d.id===S.dgRun.id).n}`:MONM[S.act.id]?`斩妖 · ${MONM[S.act.id].n}`:'斩妖']:a?[icon(SK[a.sk].ic,SK[a.sk].c),actName(a)]:[icon('wheel','#7fd0b8'),'静候中'];
 const tile=(ic,c,l,v,tip,k)=>`<div class="whc"${k?` data-tipk="${k}"`:tipA(tip)}>${icon(ic,c)}<small>${l}</small><b>${v}</b></div>`;
 return `<div class="whtop"><div class="whpic">${whoPic('-52 -100 104 106','whm')}</div><div class="whid">
<div class="whn"><b>${S.daohao?esc(S.daohao):'无名修士'}</b>${S.meta.title?`<span class="vch y">${icon('seal','#f2b632')}${S.meta.title}</span>`:''}</div>
<div class="whrl"><b class="jc${jieCurT()}">${realmName()}</b><span>${L('cult')} / ${lvCap('cult')} 级</span></div>${whoBar(p,'#c9a6ff')}<div class="whbs">${asi('hp')}${whoBar(S.hp/maxHp(),'#e2483a')}<span data-tipk="st:hp">${fmt(Math.ceil(S.hp))} / ${fmt(maxHp())}</span>${asi('mp')}${whoBar(S.mp/maxMp(),'#5aa9f0')}<span data-tipk="st:mp">${fmt(Math.floor(S.mp))} / ${fmt(maxMp())}</span></div>${whoRoot()}</div></div>
<div class="whcs">${tile('sword','#ffb03a','战力',fmt(power()),'','st:power')}${tile('lotus','#e98aa8','主修',lp?`${sigIc(lp)}${lp}`:'—','铭刻或招式最多的一路')}${!navVis('sect')?'':tile('flag','#2f8f7a',sc?sc.n:'宗门',S.sect.own?'宗主':sc?RANKS[S.sect.rank].n:'散修','宗门与身份')}${tile('coin','#f2b632','灵石',fmt(S.gold),'')}${!rLife()?'':tile('wheel','#c890ff','轮回',`第 ${S.meta.lives} 世`,`道心 ${S.meta.daoxin}`)}</div>
<div class="whdo">${doing[0]}<span>${doing[1]}</span></div>
${whoH('身上法宝','',resoTxt())}<button class="whg" data-who="gear" aria-label="看装备">${SLOTS.map(sl=>`<span class="${eqG(sl)?'':'emp'}">${gIc(eqG(sl),sl)}</span>`).join('')}</button>
${whoH('要紧属性')}${wlBars()}${whoTs([['atkf'],['atkw'],['spell'],['wu'],['crit'],['red'],['def'],['eva'],['dodge'],['acc:fa','法术准头'],['acc:wu','武技准头']])}
${whoH('历次突破')}${jieMarks()}`}
const resoTxt=()=>[resoCalc().f.on==='mix'&&'五行共鸣',resoCalc().w.on==='mix'&&'四门共鸣',...P9.filter(p=>MKC[p]>=3&&resoSame(p)).map(p=>`${p} ${MKC[p]>=5?'五':'三'}件共鸣`)].filter(Boolean).join(' · ');

/* 装备 */
function whoGear(){return `<div class="cfg">${dollHtml()}</div>${whoH('逐件','gear')}<div class="whl">${SLOTS.map(sl=>{const g=eqG(sl);return g?`<div class="whi" data-tipk="st:g:${g.u}">${gIc(g,sl)}<div><b style="color:${QC[g.q]}">${gName(g)}</b><small>${gStatH(g)}</small></div><span>${g.jx?`<span class="vch"${tipA('祭炼层数')}>${icon('ding','#f2b632')}${g.jx}</span>`:''}${gMk(g)?`<span class="vch"${tipA('铭刻')}>${sigIc(gMk(g))}${gMk(g)}</span>`:''}</span></div>`:`<button class="whi emp" data-eqslot="${sl}">${gIc(null,sl)}<div><b>${GSLOTN[sl]}</b><small>空${BAL.wl.atk.gear[sl]&&wlSide().some(f=>wlSlots(f).includes(sl))?`，${SLT[S.bt+1]}阶凡品有 ${gAtkN({b:BLKID(sl,1)})} +${BAL.wl.atk.gear[sl].b[S.bt]}`:''}</small></div></button>`}).join('')}</div>`}

/* 招式与功法：带着的在前，其余按系与门 */
const whoMv=(id,on)=>{const o=SPLM[id]?spCardO(id):bsCardO(id),n=SPLM[id]?splLv(id):bsLv(id);return `<div class="whv${on?' on':''}" data-tipk="mv:${id}">${o.ic}<b>${o.n}</b>${vPips(n,9,n>=9?'#f2b632':'')}</div>`};
function whoArt(){const eq=spSet(),rest=S.spl.filter(id=>SPLM[id]&&!eq.includes(id)),G={};rest.forEach(id=>{const x=SPLM[id],k=x.k==='wu'?(x.men?x.men+'门':'武技'):x.el?x.el+'系':'通用';(G[k]=G[k]||[]).push(id)});
 const gf=S.gf.filter(id=>GFM[id]);
 return `${whoH('正在用','zs',`一轮 ${n2(ordStat().t)} 秒`)}<div class="whvs">${[...spOn(),curBsId()].map(id=>whoMv(id,1)).join('')}</div>
${rest.length?whoH('还学过','',`${S.spl.length} 门`)+Object.keys(G).map(k=>`<div class="whvg"><span>${k}</span><div class="whvs">${G[k].map(id=>whoMv(id)).join('')}</div></div>`).join(''):''}
${whoH('功法','gf',gfCnt())}<div class="whvs">${gf.sort((a,b)=>gfMl(b)-gfMl(a)).map(id=>{const g=GFM[id],n=gfMl(id);return `<div class="whv"${tipA(`《${g.n}》 ${SLOTN[g.slot]}\n${LAYERN[n]}：${fxText(gfScl(g.p,gfMult(id)))}`)}>${gfIcon(g)}<b>${g.n}</b>${vPips(n,9,n>=9?'#f2b632':'')}</div>`}).join('')||'<p class="empty">还没有功法。</p>'}</div>`}

/* 技艺 */
function whoSk(){const by={};Object.keys(SK).forEach(k=>{(by[SK[k].g]=by[SK[k].g]||[]).push(k)});
 return `<div class="whcs">${[['ding','#f2b632','技艺合计',TOTLV()],['star','#7fd0b8','练到上限',Object.keys(SK).filter(k=>atCap(k)).length+' 门']].map(([i,c,l,v])=>`<div class="whc">${icon(i,c)}<small>${l}</small><b>${v}</b></div>`).join('')}</div>${Object.keys(by).map(g=>`${whoH(g)}<div class="whks">${by[g].map(k=>{const ok=navVis(k);return !ok?'':`<button class="whk${ok?'':' lk'}" ${ok?`data-go="${k}"`:'disabled'}>${icon(SK[k].ic,SK[k].c)}<b>${SK[k].n}</b><em>${ok?`${L(k)}<small> / ${lvCap(k)}</small>`:'未开放'}</em>${whoBar(whoP(k),SK[k].c)}<span data-tipk="st:xp:${k}">${icon('star','#f2b632')}×${xpMul(k).toFixed(2)}</span><span data-tipk="st:spd:${k}">${bfi('t')}${SX.spd(k).v}</span></button>`}).join('')}</div>`).join('')}`}

/* 帮手 */
function whoHelp(){const bs=[...S.beasts].sort((a,b)=>(a.role==='idle')-(b.role==='idle')||b.tier-a.tier||b.lv-a.lv),RN={fight:['cross','#e2786a','出战'],mount:['step','#9fe0c8','坐骑']};
 const ps=S.pups.map(p=>[p,pupDoing(p)]).filter(x=>x[1]);
 return `${whoH('灵兽','yushou',bs.length+' 只')}<div class="whl w2">${bs.map(b=>`<div class="whi" data-tipk="bst:${b.u}"><span class="whsp">${bSprite(b.sp,b.tier)}</span><div><b>${bName(b)}</b><small>${['凡兽','灵兽','妖兽','圣兽','神兽'][b.tier]} · ${b.lv} 级 · ${bSk(b).n}</small></div><span>${RN[b.role]?`<span class="vch g">${b.role==='fight'?icon('cross','#e2786a'):icon('paw','#9fe0c8')}${RN[b.role][2]}</span>`:''}<span class="vch" data-tipk="st:ba:${b.u}">${asi('atk')}${n2(bAtk(b))}</span><span class="vch" data-tipk="st:bh:${b.u}">${asi('hp')}${fmt(bMaxHp(b))}</span></span></div>`).join('')||'<p class="empty">还没有灵兽。</p>'}</div>
${whoH('分身、傀儡与弟子','',ps.length?`${ps.filter(x=>!x[1][4]).length} / ${ps.length} 在忙`:'')}<div class="whl">${ps.map(([p,r])=>`<div class="whi${r[4]?' emp':''}" data-tipk="pup:${p.u}"><span class="whsp">${pupIc(p)}</span><div><b>${r[2]}</b><small>${r[1]}</small></div><span>${r[4]?'':r[0]}</span></div>`).join('')||'<p class="empty">还没有分身、傀儡或弟子。</p>'}</div>`}

/* 道途：跨世的东西 */
function whoDao(){const m=S.meta,pk=PERKS.filter(p=>!p.hide&&(m.perks[p.id]||0)>0),aN=ACH.filter(a=>!ACHX.has(a[1])&&rAch(a[1])).length,ch=CHAL.filter(x=>!x.hide),cn=ch.filter(x=>(m.chal||{})[x.id]).length,dl=dexList(),dn=dl.filter(x=>dexGot(x.k)).length,qn=QYC.filter(q=>(S.qy||{})[q.id]&&S.qy[q.id].done).length;
 const pr=(ic,c,n,x,y,go)=>`<button class="whk" ${go?`data-go="${go}"`:''}>${icon(ic,c)}<b>${n}</b><em>${x}<small> / ${y}</small></em>${whoBar(y?x/y:0,c)}</button>`;
 return `<div class="whcs"><div class="whc"${tipA('用来买永久加成')}>${icon('lotus','#e98aa8')}<small>道心</small><b>${fmt(m.daoxin)}</b></div>${rLife()?`<div class="whc">${icon('wheel','#c890ff')}<small>轮回</small><b>第 ${m.lives} 世</b></div><div class="whc">${icon('seal','#f2b632')}<small>此世身份</small><b>${S.ident&&IDM[S.ident]?IDM[S.ident].n:'—'}</b></div>`:''}</div>
${whoH('收集进度')}<div class="whks">${pr('seal','#f2b632','成就',achN(),aN,'ach')}${pr('codex','#9cc8ff','见闻录',dn,dl.length,'codex')}${rLife()?pr('star','#7fcf7a','跨世挑战',cn,ch.length,'life'):''}${pr('slip','#c890ff','奇缘圆满',qn,QYC.filter(q=>rOf('q:'+q.id)<=S.bt||(S.qy||{})[q.id]).length)}</div>
${rLife()?`${whoH('人界圆满','codex')}<div class="whks">${yuanRows().map(r=>`<div class="whk"${tipA(r.d)}>${icon(({jie:'bolt',yw:'cross',cc:'flag',gf:'book',mt:'lotus',hd:'hetu',dt:'body'})[r.id]||'star',r.x>=r.y?'#f2b632':'#8fa8a2')}<b>${r.n}</b><em>${r.x}<small> / ${r.y}</small></em>${whoBar(r.x/r.y,r.x>=r.y?'#f2b632':'#7fd0b8')}</div>`).join('')}</div>`:''}
${navVis('dao')?`${whoH('道果','dao')}<div class="whrs">${S.dao.map(id=>{const d=DAO.find(x=>x.id===id);return d?`<span class="whr${S.daoe.includes(id)?' on':''}"${tipA(`${d.d||''}\n${fxText(d.b||{})}${S.daoe.includes(id)?'\n已佩':''}`)}>${icon('fruit','#f2b632')}<b>${d.n}</b></span>`:''}).join('')||'<span class="tool">还没有道果</span>'}</div>`:''}
${rLife()?`${whoH('道心加成','life')}<div class="whrs">${pk.map(p=>`<span class="whr"${tipA(p.d(m.perks[p.id]))}>${icon('lotus','#e98aa8')}<b>${p.n}</b>${p.max<=12?vPips(m.perks[p.id],p.max,'#e98aa8'):`<em>${m.perks[p.id]} / ${p.max}</em>`}</span>`).join('')||'<span class="tool">还没有买过</span>'}</div>`:''}`}

const WHOV={all:whoAll,stat:()=>statsPanel(),gear:whoGear,art:whoArt,sk:whoSk,help:whoHelp,dao:whoDao};
function whoDraw(fresh){let o=document.getElementById('who');if(!WHO){if(o)o.hidden=true;return}
 if(!o){o=document.createElement('div');o.id='who';o.innerHTML='<div class="whp" role="dialog" aria-modal="true" aria-label="角色信息"><div class="whhd" id="whhd"></div><div class="whbd" id="whbd"></div></div>';document.body.appendChild(o);
  o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-whoq]'))whoClose()})}
 o.hidden=false;whoAt=performance.now();
 setH(document.getElementById('whhd'),`<div class="seg" role="tablist">${WTAB.map(([k,n,ic])=>`<button role="tab" aria-selected="${WHO===k}" class="${WHO===k?'on':''}" data-who="${k}">${icon(ic,WHO===k?'#fff':'#7fd0b8')}<span>${n}</span></button>`).join('')}</div><button class="x" data-whoq="1" aria-label="关闭">${crossI}</button>`);
 const b=document.getElementById('whbd');setH(b,WHOV[WHO](),{fresh});if(fresh)b.scrollTop=0}
function whoOpen(k){if(S.dead||!S.root.length)return;WHO=k||WHO||'all';closeDrawer();whoDraw(true)}
function whoClose(){WHO=null;whoDraw()}
/* 每次整页重画后调用：入口头像，打开时顺带更新内容（最多每 0.4 秒一次） */
function whoSync(){const h=`${whoFace()}<span>角色</span>`;setH(document.getElementById('whoBtn'),h);setH(document.getElementById('whoBtnM'),h);if(WHO){if(S.dead)whoClose();else if(performance.now()-whoAt>400)whoDraw()}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const b=t.closest('[data-who]');if(b){e.preventDefault();whoOpen(b.dataset.who);return}if(WHO&&t.closest('#who [data-go]'))whoClose()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&WHO&&$('#modal').hidden&&!(typeof MAIV!=='undefined'&&MAIV))whoClose()});
