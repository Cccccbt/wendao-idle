/* ===================== 招式详情弹窗（v0.181.0） =====================
   mvdOpen(i)：点出招顺序里的一招（招式配置、招式页、战斗里那一排）弹出来，写全这一招：
   数值卡、和前后招的相生相克、破绽或专精、招牌状态、熟练度、伤害由哪些来源组成，下面是左移右移等操作。
   只管显示：数字都取自结算同一套函数（splDmg、bsAvg、spT、spPay、zyPay、hitCh、lianLinks）和伤害推算 ordDpsNow。 */
let MVD=null;/* {i 招位下标, f 从战斗里打开的} */
const mvdOn=()=>!!(MVD&&document.getElementById('mvd')&&!$('#modal').hidden);
const mvT=(ic,l,v,tip,o={})=>`<div class="vt ${o.cls||''}"${tipA(tip)}><span class="vti">${ic}</span><span class="vtb"><small>${l}</small><b>${v}</b>${o.sub?`<em>${o.sub}</em>`:''}${o.bar!=null?`<i class="vbar"><i style="width:${(clamp(o.bar,0,1)*100).toFixed(1)}%;background:var(--o)"></i></i>`:''}</span></div>`;
const mvSec=(ic,t,body,tip)=>body?`<section class="mvs"><h4${tipA(tip)}>${ic}${t}</h4>${body}</section>`:'';
/* 战法平均一下的组成，和 core.js bsAvg 同一套 */
/* 战法打一下多少：乘上五类加成（真打时在 hitMon 里乘） */const bsP=b=>b.ty==='fa'?b.el||'':menOf(b),bsShow=b=>bsAvg(b)*wlShow(b.ty==='fa',bsP(b));
SX.bsa=id=>{const b=BSM[id],fa=b.ty==='fa',m=menOf(b),lv=bsLv(id),w=eqG('weapon'),bb=wBsb(w),zs=bb[id]||bb[b.adv]||0,base=[{n:'战法的威力',v:BAL.st*b.mul,s:`${BAL.st} 的 ${pct(b.mul)}`}],mul=[{n:'境界',v:di(fa),s:realmName()+'，九路同一个数'},{n:fa?'炼法':'炼体',v:fa?faLv():tiLv(),s:`${L(fa?'fa':'ti')} 级，每级 +3%`},{n:'熟练度',v:layK(lv),s:`${LAYERN[lv]}，每层 +${pct(BAL.lay)}`}],
 add=fa?sRows('spell'):sRows('melee');
 if(!fa){const gm=guMen(m),el=(B.wuElDmg||0)+(B['men_'+m]||0);if(gm>1)mul.push({n:'根骨同门',v:gm,s:m});if(el)mul.push({n:`${m}门伤害`,v:1+el})}
 if(zs)mul.push({n:'兵器专属',v:1+zs,s:gName(w)});mul.push(...sWl(fa,bsP(b)));
 return {n:b.n,v:fmt(Math.round(bsShow(b))),real:bsShow(b),base,add,mul:mul.filter(x=>x.v!==1)}};
/* 来源配图标：按名字认，认不出的用法宝或通用伤害图标 */
const MVIC=[[/境界/,()=>asi('trib')],[/熟练度/,()=>bfi('m')],[/威力|都接过|都打中过/,()=>asi('dmg')],[/炼法|灵根|系伤害/,()=>asi('spell')],[/炼体|肉身|根骨|空手|撼山/,()=>asi('melee')],[/神识/,()=>asi('shen')],[/兵器|飞剑/,()=>asi('atk')],[/门伤害/,()=>asi('wu')],[/多系|五行/,()=>ori('ring')],[/合并招位/,()=>ori('hb')]];
const mvIc=n=>{if(/^</.test(n))return '';const r=MVIC.find(x=>x[0].test(n));if(r)return r[1]();const sl=SLOTS.find(s=>GSLOTN[s]===n);return sl?slotIc(sl):asi('dmg')};
const mvSrc=o=>{const chip=(r,f)=>`<span class="vch"${tipA(((n)=>r.s?`${n}\n${r.s}`:n)(r.n.replace(/<[^>]*>/g,'')))}>${mvIc(r.n)}${r.n}<b>${f(r.v)}</b></span>`,row=(sg,t,L,f,sum,tip)=>L&&L.length?`<div class="mvr"><span class="mvq"${tipA(tip)}><i>${sg}</i>${t}<b>${sum}</b></span><span class="vchips">${L.map(r=>chip(r,f)).join('')}</span></div>`:'';
 return row('','底数',o.base,sn1,sn1(sSum(o.base)),'这几项先加起来')+row('＋','加成',o.add,sp1,sp1(sSum(o.add)),'百分比先加在一起，再乘底数')+row('×','倍率',o.mul,sx1,sx1(o.mul.reduce((a,r)=>a*r.v,1)),'每一项各乘一次')};
/* 前一招法术 → 这一招 → 后一招法术；转一圈首尾相接 */
function mvLink(e,x){if(e.k!=='fa'||!lianSp(e.id))return '';if(!e.on)return '';
 if(!lianMax())return deepOn(x.el)?mvDeep(x.el):'';
 const F=ordOn().filter(q=>lianSp(q.id)),j=F.findIndex(q=>q.i===e.i),n=F.length,a=F[(j+n-1)%n],b=F[(j+1)%n],LK=lianLinks();
 const nd=(q,me)=>`<span class="mvn${me?' me':''}"${tipA(`${SPLM[q.id].n}（${SPLM[q.id].el}系）`)} style="--e:${ELC[SPLM[q.id].el]}">${ordIc(q.id)}<small><i>${SPLM[q.id].el}</i>${SPLM[q.id].n}</small></span>`;
 const V=k=>'+'+pct(lianV(k)),aw='<svg class="mvaw" viewBox="0 0 80 12" aria-hidden="true"><path d="M2 6h64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M64 .8L78 6l-14 5.200z" fill="currentColor"/></svg>';
 const ar=(k,p,q)=>{const x=SPLM[p.id],y=SPLM[q.id];return `<span class="mva${k?' k-'+k:''}"${tipA(!k?'同一系相接，不加环也不断链':`${LREL[k][0]}：先放${x.n}（${x.el}），再放${y.n}（${y.el}），接一环 ${V(k)}`)}><b>${k?ori(k)+LREL[k][0]:'同系'}</b>${aw}<small>${k?V(k):'不接环'}</small></span>`};
 return `<div class="mvl">${nd(a)}${ar(LK[e.i],a,e)}${nd(e,1)}${ar(LK[b.i],e,b)}${nd(b)}</div>`}
const mvDeep=p=>`<span class="vchips"><span class="vch g"${tipA(`整个顺序只排${p}${FA5.includes(p)?'系':'门'}这一路：招牌状态每次多叠 ${LIAN.deepN} 层，层数上限高 ${LIAN.deepC} 层`)}>${ori('deep')}专精<b>每次 +${LIAN.deepN} 层</b><b>上限 +${LIAN.deepC} 层</b></span></span>`;
/* 破绽：排了几门武技，每一档加多少，现在到哪一档 */
function mvPoz(e,x){if(e.k!=='wu'||!e.on||!MENS.includes(x.men))return '';const w=wuMens();if(w.length<2)return deepOn(x.men)?mvDeep(x.men):'';
 return `<span class="vchips">${w.map(m=>`<span class="vch${m===x.men?' g':''}"${tipA(`${m}门：${(WUST[m]||{}).n}\n打中后记 ${n2(pozT())} 秒`)}>${sigIc(m)}${m}</span>`).join('')}<span class="vch y"${tipA([2,3,4].filter(i=>i<=w.length).map(i=>`${n2(pozT())} 秒里挨过 ${i} 门：武技 +${pct(pozM(i))}`).join('\n'))}>${ori('poz')}${w.length} 门全中<b>+${pct(pozM(w.length))}</b></span></span>`}
/* 每练一层加多少、省多少，现在加到多少 */
const mvEach=(b,bs,lv)=>{const no=b.aux||b.dodge,z=b.k==='wu',c=!bs&&(z?zyPay(b):spPay(b));return (no?'':`<span class="vch${lv?' g':''}"${tipA(`每层伤害 +${pct(BAL.lay)}，九层一共 +${pct(BAL.lay*9)}`)}>${asi('dmg')}<small>每层</small>伤害 +${pct(BAL.lay)}${lv?`<b>+${pct(BAL.lay*lv)}</b>`:''}</span>`)+(c?`<span class="vch${lv?' g':''}"${tipA(`每层${z?'战意':'灵力'}消耗 -${pct(BAL.csl)}，九层一共 -${pct(BAL.csl*9)}`)}>${asi(z?'zy':'mp')}<small>每层</small>消耗 -${pct(BAL.csl)}${lv?`<b>-${pct(BAL.csl*lv)}</b>`:''}</span>`:'')};
/* 熟练度的关口 */
function mvLv(b,bs,xp,lv){const T=bs?BSXP:MOVEXP,G=[[3,ori('clk'),`用时 -${bs?5:10}%`]];
 if(bs&&b.ty==='wu')G.push([6,asi('zy'),'攒战意 +25%']);
 if(b.evo&&(bs||evoOk(b.evo)))G.push([9,ordIc(b.evo),`进阶${(bs?BSM:SPLM)[b.evo].n}`]);
 return `<div class="mvx"${tipA(lv<9?`熟练度 ${fmt(xp)} / ${fmt(T[lv+1])}\n${bs?'每打一次就涨':`斩妖时每过 ${BAL.mvs} 秒记 1 点，分给顺序里还没满九层的招，占几位拿几份`}`:'九层圆满')}><b>${LAYERN[lv]}</b><i class="vbar"><i style="width:${(lv>=9?100:(xp-T[lv])/(T[lv+1]-T[lv])*100).toFixed(1)}%"></i></i><em>${lv<9?`${fmt(xp)} / ${fmt(T[lv+1])}`:'圆满'}</em></div><span class="vchips">${mvEach(b,bs,lv)}${G.map(([n,ic,t])=>`<span class="vch${lv>=n?' g':' mvoff'}"${tipA(`${LAYERN[n]}${lv>=n?'，已生效':'后生效'}`)}>${ic}<small>${n} 层</small>${t}</span>`).join('')}</span>`}
/* 占几位的下拉：只有打伤害、辅助招、身法以外的招能多占，最多占到本侧招位全满，再加对面空位的一半 */
function mvSpan(e){if(!hbOk(e.id)||!e.on)return '';const mx=spanMax(e),own=spanOwn(e),n=e.n||1,k2=opK(e.k),o=Array.from({length:mx},(_,i)=>i+1);
 return `<select class="chip" data-ospn="${e.i}" data-cls="hbs" aria-label="占几个招位"${mx<2?' disabled':''}${tipA(mx<2?`没有空位可以并给它\n拿掉一招，或等招位变多`:`把空位并给这一招，每多一位直接伤害 +${pct(ORD.hb)}\n先用空着的${ORN[e.k]}；用完了再把空着的${ORN[k2]}两个转化成一位\n用时、灵力、战意都不变；灼烧、中毒这些持续伤害不加`)}>${o.map(k=>`<option value="${k}" data-face="${ori('hb').replace(/"/g,'&quot;')}占位||×${k}" data-sub="${k>1?`${k>own?`<em class=&quot;hbx&quot;>${ori(k2).replace(/"/g,'&quot;')}转化 ${(k-own)*2} 个空${ORN[k2]}</em>`:''}伤害 +${pct(hbM(k)-1)}`:'不合并'}"${k===n?' selected':''}>占 ${k} 位</option>`).join('')}</select>`}
function mvdBody(){const pl=ordPlan(),e=MVD.i==='bs'?{i:'bs',id:curBsId(),k:'bs',on:true}:pl.find(x=>x.i===MVD.i);if(!e)return '';
 const id=e.id,bs=e.k==='bs',b=bs?BSM[id]:SPLM[id],wu=bs?b.ty==='wu':e.k==='wu',p=bs&&wu?menOf(b):sigPath(b),lv=bs?bsLv(b.id):splLv(b.id),xp=(bs?S.bsm:S.shm)?.[b.id]||0,no=b.aux||b.dodge,D=ordDpsNow(),m=dpFoe(),nth=e.on&&!bs?pl.filter(x=>x.on&&x.i<=e.i).length:0;
 /* 数值卡 */const T=[],hn=!bs&&e.on&&e.n>1?e.n:1,hm=hbM(hn);
 if(b.aux)auxRows(b).forEach(r=>T.push(mvT(r[0],r[1],r[2],'辅助招：不打伤害，不算系，不接环也不断链')));
 else if(b.dodge)T.push(mvT(asi('dodge'),'闪避',`${n2(b.dodge+(lv>=9?1:0))} 秒`,'这段时间里妖兽更难打中你'));
 else{T.push(mvT(asi('dmg'),b.hits>1?`单次伤害 ×${b.hits}`:'单次伤害',fmt(bs?Math.round(bsShow(b)):Math.round(splDmg(b)*hm)),'打一下的底子，由下面「伤害来源」那几项算出\n元素链、破绽、暴击、克制打中时再乘'+(hn>1?`\n${hbTip(hn,e.c)}，已经算在里面`:''),{sub:hn>1?`占 ${hn} 位 +${pct(hm-1)}`:''}));
  const dk=bs?'pad':e.i,q=D&&e.on?(D.cs[dk]||[]).filter(Boolean):[],s=q.reduce((a,x)=>[a[0]+x[0]+x[3],a[1]+x[2]],[0,0]);
  if(e.on)T.push(mvT(ori('dps'),'实战平均',D?s[1]?fmt(Math.round(s[0]/s[1])):'没轮到':'推算中',`照现在的顺序打木桩 ${DPT} 秒，平均每放一次打出多少\n链、破绽、暴击、连击和没打中都算在内，妖宝跟着这一下打出的也算`),mvT(ori('pie'),'占全部伤害',D?pct((D.by[dk]||0)/D.d):'推算中',D?`每秒 ${fmt(Math.round(D.by[dk]||0))}，全部每秒 ${fmt(Math.round(D.d))}\n灼烧、中毒跳的、妖宝打出的伤害另算`:'',{bar:D?(D.by[dk]||0)/D.d:0}))}
 const t0=bs?b.iv*ORD.bs:b.cd/ORD.d,t=ordTime(id);T.push(mvT(ori('clk'),'出手用时',`${n2(t)} 秒`,`放完这一招要等这么久才轮到下一招${t<t0-.004?`\n原本 ${n2(t0)} 秒，熟练度等缩短了 ${pct(1-t/t0)}`:''}`,{sub:t<t0-.004?`原 ${n2(t0)} 秒`:''}));
 const c=bs?0:e.k==='wu'?zyPay(b):spPay(b),c0=bs?c:e.k==='wu'?b.zy:spCost(b),z=e.k==='wu';T.push(mvT(asi(z?'zy':'mp'),z?'耗战意':'耗灵力',c?n2(c):'不耗',c?`不够时先打基础战法，攒够了再放${c<c0-.004?`\n原本 ${n2(c0)}，省了 ${pct(1-c/c0)}`:''}`:'',{sub:c&&c<c0-.004?`原 ${n2(c0)}`:''}));
 if(bs&&wu)T.push(mvT(asi('zy'),'攒战意',`+${n2((10+bodyIdx()*2)*b.iv/2.4*ORD.zyg*(b.zym||1)*(lv>=6?1.25:1)*tsZy())}`,'打中一次攒这么多，武技靠它放'));
 if(!no)T.push(mvT(asi(wu?'hitwu':'hitfa'),'命中',pct(hitCh(m,!wu,bs&&wu?'':b.el,bs&&wu?.1:.15)),`对着${m.n}的命中率\n准头 ${hN(hitAcc(!wu))} 对它的身法 ${hN(foeEva(m))}`,{sub:`对${m.n}`}));
 const kt=!wu&&!no&&ELS.includes(b.el)&&ELS.includes(m.el)?KE[b.el]===m.el?1:KE[m.el]===b.el?-1:0:0;if(kt)T.push(mvT(ori('ke'),kt>0?'克制':'被克',kt>0?'×1.30':'×'+bkM().toFixed(2),`${m.n}是${m.el}属，${kt>0?`${b.el}克${m.el}`:`${m.el}克${b.el}`}`,{sub:`对${m.n}`,cls:kt<0?'warn':''}));
 /* 标签 */const same=wu?guHas(menOf(b)):hasEl(b.el),kws=KWS(b.kw),tags=[[ori(e.k),ORK[e.k],''],p?[sigIc(p),p+(wu?'门':'系'),'']:null,same?[asi('trib'),wu?'同门':'同系',wu?'根骨里有这一门，伤害更高':'灵根里有这一系，伤害更高','g']:null,b.wq?[asi('atk'),'需持剑','没有剑放不出来']:null,no?null:[asi('dmg'),`威力 ${n2(bs?BAL.st*b.mul:b.dmg)}`,'写着多少就是多少，没有别的倍数藏在后面'],b.src==='dz'?[ori('dz'),'大招',b.d9?'算这一路的招：专精、接环、破绽和这一路的加成都有份':b.dz==='wx'?'算每一系的法术，各系的加成都吃':'算每一门的武技，各门的加成都吃']:null,b.soul?[asi('shen'),'神魂','按神魂伤害算']:null,b.tong&&b.src!=='dz'?[ori('plain'),'通用','不入系、不接环']:null,e.x?[ori('x'),'转化',ordX(e),'y']:null,hn>1?[ori('hb'),`占 ${hn} 位`,`${hbTip(hn,e.c)}\n用时、灵力、战意都不变；灼烧、中毒这些持续伤害不加`,'y']:null].filter(Boolean);
 const L=S.spells.length,w=bs?'':ordCan(id),src=no?null:bs?SX.bsa(b.id):SX.mv(id),B=(a,ic,n,dis,tip)=>`<button class="chip" data-oact="${a}" ${dis?'disabled':''}${tipA(tip)}>${ori(ic)}${n}</button>`;
 if(src&&hn>1)src.mul=[...src.mul,{n:'合并招位',v:hm,s:hbTip(hn,e.c)}];
 /* 灵气爆：灵力越满越痛，算的是放它那一刻、还没付灵力时 */if(!bs&&id==='lingbao'){const k=clamp(S.mp/maxMp(),0,1);T.push(mvT(asi('mp'),'灵力越满越痛',`现在 ×${n2(k+.5)}`,'灵力满时伤害 ×1.5，见底时 ×0.5，中间按灵力剩几成算\n算的是放它那一刻、还没付灵力时剩的',{sub:'×0.5 到 ×1.5',bar:k}))}
 const txt=b.aux?'':[bs?'不进顺序，灵力或战意不够放下一招时打它；自己不带状态。':p&&SIGN[p]?sigText(p):'',b.det?`引爆目标身上全部灼烧，每层伤害 +${pct(wk('det'))}`:'',b.wq&&!bs?'命中 +5 剑意':'',(b.kw||{}).steal?'满血时吸血一半化作血盾；吸血每秒最多回气血上限 0.5%，打首领减半':'',b.d||''].filter(Boolean).map(x=>`<p>${x}</p>`).join('');
 return `<div class="mvh o-${e.k}"><span class="mvi0">${ordIc(id)}</span><div><h3>${b.n}</h3><span class="vchips">${nth?`<span class="vch mvno"${tipA('在出招顺序里的位置')}>${ori('loop')}第 ${nth} 招<small>/ ${ordOn().length}</small></span>`:''}${tags.map(([ic,n,tp,cl])=>`<span class="vch ${cl||''}"${tipA(tp)}>${ic}${n}</span>`).join('')}</span></div></div>
${e.on?'':`<p class="orh warn">${ori(e.lk?'lock':'off')}<span>${ordOffWhy(e).replace(/\n/g,'；')}</span></p>`}
<div class="mvo" role="group" aria-label="出招顺序">${pl.map(x=>`<button class="o-${x.k}${x.i===e.i?' cur':''}${x.on?'':' off'}" data-omv="${x.i}" aria-label="看${ordName(x.id)}"${tipA(ordName(x.id))}>${ordIc(x.id)}</button>`).join('')}<button class="o-bs${bs?' cur':''}" data-omv="bs" aria-label="看${curBs().n}"${tipA(`基础战法 ${curBs().n}`)}>${ordIc(curBsId())}</button></div>
<div class="vtiles mvt o-${e.k}">${T.join('')}</div>
${mvSec(ori('ring'),lianMax()?'元素链':'专精',mvLink(e,b),lianMax()?'法术首尾相接成一圈：前一招法术 → 这一招 → 后一招法术，中间隔着武技、战法、辅助法术不要紧':'')}${mvSec(ori('poz'),wuMens().length>1?'破绽':'专精',mvPoz(e,b))}
${mvSec(p&&SIGN[p]&&!bs?sigIc(p):asi('spell'),p&&SIGN[p]&&!bs?`招牌 · ${SIGN[p][0]}`:'特性',(kws&&!(p&&SIGN[p])?`<p>附带${kws}</p>`:'')+txt)}
${mvSec(bfi('m'),'熟练度',mvLv(b,bs,xp,lv))}
${no?'':mvSec(asi('dmg'),'伤害来源',mvSrc(src))}
<div class="acts mvb">${MVD.f?`<button class="chip" data-ocfg="1">${ori('swap')}去排顺序</button>`:bs?`<button class="chip" data-oact="bs"${tipA('只能选一种')}>${ori('swap')}换一种</button>`:B('l','left','左移',e.i<1)+B('r','right','右移',e.i>=L-1)+mvSpan(e)+B('dup','copy','再排一次',w&&w!=='x',w==='x'?ordX(e):w||'同一招可以排好几次')+B('swap','swap','换招')+B('out','out','拿掉')}</div>`}
function mvdOpen(i,f){MVD={i,f};if(!f)ordSel=i==='bs'?-1:i;const h=mvdBody();if(!h){MVD=null;return}modal('<div id="mvd" class="acts0"></div>',null);$('#mbtn').innerHTML='';$('#mx').hidden=false;setH(document.getElementById('mvd'),h);const x=$('#modal .box');if(x)x.scrollTop=0;force=dirty=true}
/* 换了顺序、推算出了结果，窗里跟着变；没有这一招了就关上 */
function mvdSync(){if(!MVD)return;if(!mvdOn()){MVD=null;if(ordSel>=0){ordSel=-1;force=dirty=true}return}const h=ordV(mvdBody);if(h)setH(document.getElementById('mvd'),h);else $('#modal').hidden=true}
setInterval(()=>{if(MVD&&!PDOWN)mvdSync()},300);
addEventListener('keydown',e=>{if(e.key==='Escape'&&mvdOn()&&!(typeof MAIV!=='undefined'&&MAIV)){$('#modal').hidden=true;mvdSync()}});
