/* 各系统页卡片先后（v0.220.0）：正练到的那段在最前、更早的往下、等级没到的垫底、同段从低到高；做完的一次性东西在本组最后；一张不多一张不少
   用法：node tests/cardorder.test.js   SHOT=目录/ 另存截图 */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
await Promise.all([1600,390].map(async w=>{const p=await(await b.newContext({viewport:{width:w,height:w>500?1000:844},deviceScaleFactor:2,hasTouch:w<500,isMobile:w<500})).newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(700);
/* lag：技艺等级落后境界（化神，手艺只到 30 级） */
for(const [bt,lv,nm] of [[0,20,'炼气'],[2,60,'金丹'],[4,99,'化神'],[4,30,'化神手艺三十级'],[2,41,'金丹初']]){const r=await p.evaluate(([bt,lv])=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;S=freshLife(freshMeta());resetC();S.root=['水'];S.gu=['掌'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;while(S.bt<bt){S.xp.cult=cultCap();finishBreak(false,'',true,0)}for(const k in SK)if(k!=='cult')S.xp[k]=xpT(k)[Math.min(lv,LVCAP[bt])-1];for(const i in ITEMS)if(!ITEMS[i].old&&rOf('i:'+i)<=bt)S.bank[i]=12;S.tools={wood:1,mine:1,herb:1};S.spl=SPL.filter((x,i)=>!x.gone&&rSpl(x.id)<=bt&&i%2).map(x=>x.id);S.stg={ti:1,fa:1,shen:1};recalc();$('#modal').hidden=true;
  const o={bad:[],n:[],first:[]};
  for(const v of ['cult','ti','fa','shen','herb','wood','mine','alch','forge','fu','zhen','kui','yushou']){if(!gateOk(v))continue;actF[v]='all';S.view=v;force=dirty=true;render();$('#modal').hidden=true;
   const G=[...document.querySelectorAll('#view .grid')].map(g=>[...g.querySelectorAll('.cardw')].map(e=>ALLACT[e.dataset.aid])).filter(g=>g.length),all=G.flat(),want=ACT[v].filter(a=>(!a.pu||has(a.pu))&&rAct(a)).length;if(all.length!==want||new Set(all).size!==want)o.n.push([v,all.length,want]);
   const cur=rSeg(L(v)),key=s=>s<=cur?cur-s:9+s;
   /* 组内：做完的在后；其余按段，再从低到高（炼器组内还分部位，只查做完的在后） */
   G.forEach(g=>{const d=g.map(actDone);if(d.some((x,i)=>i&&x<d[i-1]))o.bad.push([v,'做完的没在后',g.map(actName)]);const u=g.filter(a=>!actDone(a)),top=Math.max(0,...g.filter(a=>L(v)>=aLv(a)).map(a=>rSeg(a.lv))),l=u.map(a=>a.stg?a.lv:segK(rSeg(a.lv),top));if(v!=='forge'&&u.some(a=>L(v)>=aLv(a))&&L(v)<aLv(u[0]))o.first.push([v,actName(u[0])]);if(v!=='forge'&&l.some((x,i)=>i&&x<l[i-1]))o.bad.push([v,'段',g.map(a=>a.lv)])});
   /* 采集、炼器：组与组之间也按段 */
   if(['herb','wood','mine','forge'].includes(v)){const h=[...document.querySelectorAll('#view .grid')].map(g=>ALLACT[g.querySelector('.cardw').dataset.aid]).filter(a=>!a.zs&&!a.sp).map(a=>key(rSeg(a.lv)));if(h.some((x,i)=>i&&x<h[i-1]))o.bad.push([v,'组',h])}
   /* 每组头一张等级够得着，除非整组都够不着 */
   if(L(v)<aLv(all[0]))o.first.push([v,actName(all[0]),all[0].lv]);
   if(document.documentElement.scrollWidth>innerWidth)o.bad.push([v,'横溢'])}
  const names=q=>[...document.querySelectorAll(q)];
  if(gateOk('farm')){S.view='farm';force=dirty=true;render();const l=names('#view .grid .card>b').map(e=>CROPS[Object.keys(CROPS).find(s=>'item:'+CROPS[s].out===e.dataset.tipk)].lv),cur=rSeg(L('farm')),key=x=>{const s=rSeg(x);return (s<=cur?cur-s:9+s)*100+x};if((!l.length||l.some((x,i)=>i&&key(x)<key(l[i-1]))))o.bad.push(['farm',l])}
  S.view='bank';bankF='all';force=dirty=true;render();names('#view .bank').forEach(g=>{const l=[...g.querySelectorAll('.slot')].map(e=>rlmOf('i:'+e.dataset.sel));if(l.some((x,i)=>i&&x>l[i-1]))o.bad.push(['bank',l])});
  S.view='zs';force=dirty=true;render();{const l=names('#view .shop').map(g=>[...g.children].map(e=>e.matches('.ulkd')?1:0));if(l.some(g=>g.some((x,i)=>i&&x<g[i-1])))o.bad.push(['zs',l])}
  S.view='dg';force=dirty=true;render();{const l=names('#view .dgg [data-dg]').map(e=>DGS.find(d=>d.id===e.dataset.dg).req);if(bt>0&&!l.length||l.some((x,i)=>i&&x>l[i-1]))o.bad.push(['dg',l])}
  return o},[bt,lv]);
 const T=`${w} ${nm}：`;ck(T+'卡片不多不少',!r.n.length,r.n);ck(T+'先后合规矩',!r.bad.length,r.bad);ck(T+'头一张等级够得着',!r.first.length,r.first);
 if(process.env.SHOT&&bt>0)for(const v of ['alch','forge','herb','ti','zs'])if(w>500||v==='forge'||v==='herb'){await p.evaluate(v=>{S.view=v;force=dirty=true;render();$('#modal').hidden=true;const e=document.querySelector('#view .cbars,#view .cath,#view .grid');scrollTo(0,e.getBoundingClientRect().top+scrollY-(innerWidth<500?170:90))},v);await p.waitForTimeout(300);await p.screenshot({path:process.env.SHOT+`${v}-${bt}-${lv}-${w}.png`})}}
ck(w+' 没有页面报错',!er.length,er)}));
await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
