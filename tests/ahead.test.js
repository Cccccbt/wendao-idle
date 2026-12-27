/* 本境界碰不到的东西不显示（v0.139.0，C 的规矩）：五个境界各造一份第一世的档，逐页、逐签、逐弹窗、逐悬浮窗
   把给人看的字全收起来，里面不能有更高境界才碰得到的东西的名字，也不能有还没开放的系统和更高的境界名。
   用法：node tests/ahead.test.js         只看过没过
        node tests/ahead.test.js -v      逐条列出在哪一页看到的 */
const {chromium}=require('playwright'),path=require('path');const V=process.argv.includes('-v');
(async()=>{const b=await chromium.launch(),p=await(await b.newContext({viewport:{width:1600,height:1000}})).newPage(),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':x||'')};
p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const run=bt=>p.evaluate(bt=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;
 /* ---- 造档：逐个境界突破上来，技艺都练满本境上限，入青岚宗，不给任何本境以外的东西 ---- */
 S=freshLife(freshMeta());resetC();S.root=['火','水'];S.gu=['拳','剑'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;
 while(S.bt<bt){S.xp.cult=cultCap();finishBreak(false,'',true,0)}for(const k in SK)if(gateOk(k)&&!((SK[k].req||0)>bt))S.xp[k]=xpT(k)[LVCAP[bt]-1];
 S.stg={};for(const k in STG)S.stg[k]=gateOk(k)?STG[k].filter(g=>g.lv<LVCAP[bt]).length:0;
 if(bt>=1)S.sect={...S.sect,id:'ql',rank:[0,1,2,3,4][bt],contrib:1e5,ctotal:1e5,q:[]};S.gold=1e6;S.law=bt>=2?'fa':null;S.mk=null;S.orders=[];S.queue=[];S.act=null;
 for(const id in ALLACT){const a=ALLACT[id];if(rOf('a:'+id)<=bt&&a.out)for(const o in a.out)add(o,5)}
 MAPS.forEach(m=>{if(m.req<=bt){[...m.mons,m.boss].forEach(i=>{S.kills[i]=20;cxSee&&(S.meta.codex.mons[i]=20)});S.zo=S.zo||{};S.zo[MAPS.indexOf(m)]=3}});
 /* 本阶白板各部位两件：法宝囊的升品、升阶、祭炼按钮和悬停也要查 */for(const sl of SLOTS)for(let q=0;q<2;q++)S.gear.push({u:S.uid++,b:BLKID(sl,bt+1,'火'),q,af:[]});
 recalc();checkSpells();if(bt>=1)while(S.sect.q.length<3)S.sect.q.push(genQuest());mkTick(1);LOG.length=0;FX.length=0;$('#modal').hidden=true;
 /* ---- 名单：名字 → 最早哪个境界碰得到；重名取最早 ---- */
 const T={},put=(n,r)=>{if(!n||n.length<2)return;T[n]=Math.min(T[n]??99,r)};
 for(const id in MAI.n){const n=MAI.n[id];if('igamydqc'.includes(n.k))put(n.k==='q'?QYCM[n.x].n:n.k==='c'?ITEMS[CROPS[n.x].out].n:maiName(id),rOf(id))}
 MAPS.forEach(m=>{put(m.n,m.req);(m.zs||[]).forEach(z=>put(z.n,m.req))});SPL.forEach(x=>{if(!x.gone)put(x.n,rSpl(x.id))});GF.forEach(g=>put('《'+g.n+'》',rGf(g)));
 for(const k in STG)STG[k].forEach(g=>put(g.n,Math.max(rSeg(g.lv),GATE[k]||0)));LAWS.forEach(l=>put(l.n,GATE.dao));JIE.forEach((J,i)=>J.names.forEach(n=>put(n,i)));TRIB.forEach((t,i)=>put(t.n,i));
 for(const k in SK)put(SK[k].n,Math.max(GATE[k]||0,SK[k].req||0));for(const k in TOOLN)TOOLN[k].forEach((n,i)=>{const a=Object.values(ALLACT).find(a=>a.tool&&a.tool.sk===k&&a.tool.t===i);if(a)put(n,rOf('a:'+a.id))});
 RANKS.forEach((r,i)=>put(r.n,Math.max(GATE.sect,r.bt||(i===5?2:0))));put('混沌灵根',4);put('先天道体',4);put('灵根圆满',2);put('根骨圆满',2);put('易筋',2);put('秘境',2);put('道果',2);put('大道',2);put('洞府',1);put('宗门',1);put('轮回',4);put('转世',4);put('元婴分身',3);put('化身',4);put('战傀',3);put('傀儡',3);put('战阵',2);put('祭炼',1);put('阵盘',2);put('灵兽',1);put('自立门户',2);put('诸宗传承',2);put('圆满劫',4);
 /* 境界名：当前境界加上正要渡的那一劫（下一境界），再往上不许出现 */
 /* 重名：淬骨既是筑基起的根骨培养，也是后面的炼体关隘；长老、执事多是别人的称呼（传功长老、药圃长老），不算职位剧透 */T['淬骨']=1;delete T['长老'];delete T['执事'];
 REALMS.forEach((r,i)=>T[r.n]=Math.max(0,i-1));T['灵界']=9;T['飞升']=9;
 const names=Object.keys(T).sort((a,b)=>b.length-a.length),re=new RegExp(names.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g'),hit={};
 /* 名单里的词恰好是别的词的一截，先遮掉 */const MASK=/火灵根|冰魄(?=锭|带|\|| \|)|天剑阁|镇守一方|丹道(?=小成|大会)|元婴分身效率|灵墨(?=的材料)/g;
 const see=(t,at)=>{if(!t)return;t=String(t).replace(MASK,m=>'　'.repeat(m.length));
  /* 「金丹后可…」「筑基开放」这类预告：写到还没到的境界就算露出 */for(const m of t.matchAll(/(筑基|金丹|元婴|化神)(?:期|境|境界)?(?:之?后|起|开放|可去|才|时可)/g)){const r=REALMS.findIndex(x=>x.n===m[1]);if(r>S.bt){const k='预告「'+m[0]+'」';(hit[k]=hit[k]||{r,at:{}}).at[at]=t.slice(Math.max(0,m.index-14),m.index+18)}}
  for(const m of t.matchAll(re)){const r=T[m[0]];if(r>S.bt){const k=m[0];(hit[k]=hit[k]||{r,at:{}}).at[at]=t.slice(Math.max(0,m.index-14),m.index+k.length+14).replace(/\s+/g,' ')}}};
 const tipSeen=new Set(),D=document.createElement('div');
 const txt=(el,at)=>{/* 更新记录是版本说明，不算 */el.querySelectorAll('.chl,.chw').forEach(x=>x.dataset.old=1);const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let s=[],n;while(n=w.nextNode())if(n.nodeValue.trim()&&!['SCRIPT','STYLE'].includes(n.parentNode.nodeName)&&!n.parentNode.closest('textarea,[data-old]'))s.push(n.nodeValue);see(s.join('|'),at);
  el.querySelectorAll('[data-tip],[title],[aria-label]').forEach(e=>see([e.dataset.tip,e.getAttribute('title'),e.getAttribute('aria-label')].filter(Boolean).join('|'),at+' 悬停'));
  el.querySelectorAll('[data-tipk]').forEach(e=>{const k=e.dataset.tipk;if(tipSeen.has(k))return;tipSeen.add(k);const h=tipOf(k);if(!h)return;const d=document.createElement('div');d.innerHTML=h;txt(d,at+' 悬浮窗 '+k)})};
 const page=n=>{force=dirty=true;render();document.querySelectorAll('.mig,.clog').forEach(x=>x.remove());txt($('#view'),n)};const pop=(n,f)=>{$('#modal').hidden=true;$('#mbody').innerHTML='';try{f()}catch(e){see('',n)}if(!$('#modal').hidden)txt($('#modal'),n);$('#modal').hidden=true};
 const nav=NAV.filter(e=>e[0]!=='#'&&e[0]!=='!').map(e=>e[0]).filter(navVis);
 for(const v of nav){S.view=v;const nm=((NAV.find(e=>e[0]===v)||[])[1])||SK[v].n;
  if(v==='gen'){for(const t of ['root','gu','ti']){GWT=t;page('根骨灵根·'+t);if(t!=='ti'){for(const x of (t==='root'?ELS.map(e=>'r'+e):MENS.map(m=>'g'+m))){GWO=x;page('根骨灵根·'+t+'·展开')}GWO=''}}continue}
  if(v==='combat'){for(let i=0;i<=S.bt;i++){S.cmap=i;cSec='fight';page('斩妖·'+MAPS[i].n)}for(const [t,n] of CFGT){cSec='cfg';S.cfgTab=t;page('斩妖·招式配置·'+n)}cSec='fight';continue}
  if(v==='shop'){mkTick(1);page('坊市');for(const x of XCH)if(rOf('i:'+x.id)<=S.bt&&S.bt>=x.r)pop('坊市·换 '+x.id,()=>xchModal(x.id));pop('坊市·加自动卖出',mkPickM);MKOPEN=true;page('坊市·自动卖出');MKOPEN=false;/* 行情是随机来的，逐条都摆一遍 */const e0=mk().ev;MKEV.forEach((e,i)=>{mk().ev=i;page('坊市·行情·'+e.n)});mk().ev=e0;continue}
  if(v==='sect'){for(const t of ['main','cc']){S.sectPg=t;page('宗门·'+t)}S.sectPg='main';const s=S.sect;S.sect={...s,id:null,rank:0};page('宗门·拜山');S.sect=s;continue}
  page(nm)}
 for(const v of ['ach','codex','opt','ledger']){S.view=v;page((NAV.find(e=>e[0]===v)||[])[1])}
 S.view='cult';force=true;render();
 for(const [s,n] of [['#navList','左栏'],['#navTools','左栏工具'],['#stage','场景'],['#above','引导条'],['aside','右栏'],['.right','右栏'],['#side','右栏'],['header','顶栏']])document.querySelectorAll(s).forEach(e=>txt(e,n));
 if(typeof WTAB!=='undefined')for(const [t,n] of WTAB){try{WHO=t;whoSync();document.querySelectorAll('#who').forEach(e=>txt(e,'角色面板·'+n))}catch(e){}}WHO=null;try{whoSync()}catch(e){}
 for(const k of ['food','mpFood','fuA','fuD','bs'])pop('选用·'+k,()=>slotModal(k,0));pop('选招式',()=>slotModal('sp',0));for(const sl of SLOTS)pop('装备格·'+sl,()=>eqSlotModal(sl));pop('渡劫准备',()=>tribModal());
 for(const m of MONT?Object.keys(MONT):[])if(rOf('m:'+m)<=S.bt)pop('妖兽研究',()=>resModal(m));for(let i=0;i<=S.bt;i++)for(const m of [...MAPS[i].mons,MAPS[i].boss]){pop('斩妖排队',()=>fightGoal(m));for(const k of ['res','have'])pop('斩妖排队',()=>{fightGoal(m);FG.t=k;fgDraw()})}
 for(const id in ALLACT)if(rOf('a:'+id)<=S.bt){pop('设目标',()=>goalModal(id));const h=tipOf('act:'+id);D.innerHTML=h;txt(D,'动作悬浮窗');pop('脉络',()=>maiOpen('a:'+id,true))}
 for(const id in ITEMS)if(!ITEMS[id].old&&rOf('i:'+id)<=S.bt){D.innerHTML=tipOf('item:'+id);txt(D,'物品悬浮窗');pop('脉络',()=>maiOpen('i:'+id,true))}
 for(const m in MONM)if((MAI.n['m:'+m])&&rOf('m:'+m)<=S.bt){D.innerHTML=tipOf('mon:'+m);txt(D,'妖兽悬浮窗')}
 for(const s of SG)if(s.open())s.st.forEach(x=>see(sgV(x[1])+'|'+sgV(x[2]),'上手引导·'+s.n));if(typeof guideSec==='function'){D.innerHTML=guideSec();txt(D,'修行指南')}
 return Object.entries(hit).map(([n,h])=>[n,h.r,h.at]).sort((a,b)=>a[1]-b[1])},bt);
const RN=['炼气','筑基','金丹','元婴','化神'];
for(let bt=0;bt<5;bt++){const h=await run(bt);const by={};h.forEach(([n,r,at])=>{for(const k in at){const g=k.replace(/ 悬浮窗 .*/,' 悬浮窗');(by[g]=by[g]||[]).push([n,at[k]])}});
 ck(`${RN[bt]}期没有提前露出的内容`,!h.length,`${h.length} 个名字，${Object.keys(by).length} 处`);if(V)for(const k in by){console.log(`   【${k}】${by[k].length}：`+[...new Set(by[k].map(x=>x[0]))].join('、'));const s=by[k].slice(0,+(process.env.N||2));s.forEach(x=>console.log('        …'+x[1]+'…'))}}
/* 反过来：已经得到过的不能误藏。第二世刚开局（炼气），前世得过后期的东西，手上也带着几样 */
{const o=await p.evaluate(()=>{const m=freshMeta();m.lives=2;S=freshLife(m);resetC();S.root=['火'];S.gu=['拳'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;
 const c=S.meta.codex;c.items.xisui=1;c.items.g_rw_renwang=1;c.mons.xuanwu=5;S.meta.ach.yuanying=1;S.rootP={火:2};S.guP={拳:1};gwS().ry.火=1;add('jiuzhuan',2);S.gf=[GF.find(g=>rGf(g)>=3).id];const gb=Object.keys(GEAR).find(b=>rOf('g:'+b)>=3);S.gear.push({u:S.uid++,b:gb,q:1,af:[]});const far=Object.keys(ITEMS).find(i=>!ITEMS[i].old&&rOf('i:'+i)>=4&&i!=='jiuzhuan');add(far,3);recalc();
 const h=(v,f)=>{S.view=v;if(f)f();force=dirty=true;render();return $('#view').textContent},r={};
 r.前世物品图鉴=(CXPG='dex',DEX.cat='丹药',DEX.st='got',h('codex').includes(ITEMS.xisui.n));CXPG='sum';DEX.cat='all';DEX.st='all';const cx=h('codex');r.前世妖兽录=cx.includes(MONM.xuanwu.n);r.人王剑=cx.includes('人王剑');r.人界圆满=cx.includes('人界圆满');
 r.前世成就=h('ach').includes('突破至元婴');r.轮回页还在=navVis('life');r.带来的提纯=navVis('gen')&&h('gen',()=>GWT='root').includes('圆满');r.带来的淬骨=h('gen',()=>GWT='gu').includes('拳门');
 r.手上的物品=(h('bank'),$('#view').innerHTML.includes('item:'+far+':bank'));r.手上的法宝=h('gear').includes(GEAR[gb].n);r.学过的功法=h('gf').includes(GFM[S.gf[0]].n);r.说明不空=itemUse(far).length>5&&tipOf('item:'+far).includes(ITEMS[far].n);return r});
 const no=Object.keys(o).filter(k=>!o[k]);ck('得到过的照常显示（前世见闻录、成就、带来的培养、手上的东西）',!no.length,'被误藏：'+no.join('、'))}
ck('没有页面报错',!er.length,er.join('\n'));console.log(bad?bad+' 项失败':'全部通过');await b.close();process.exit(bad?1:0)})();
