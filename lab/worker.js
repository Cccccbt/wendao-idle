/* 平衡实验室的后台线程：装上整套游戏脚本，收到「哪组数、哪个人、打什么、哪几场」就真打，交回合计 */
importScripts('env.js','patch.js'+self.location.search);
const LREADY=(async()=>{const h=await (await fetch('../index.html')).text();const J=[...h.matchAll(/<script src="(js\/[^"]+)"/g)].map(m=>'../'+m[1]).filter(x=>!/\/main\.js/.test(x)),T=await Promise.all(J.map(async x=>labPatched(x)?URL.createObjectURL(new Blob([labPatch(x,await (await fetch(x)).text())],{type:'text/javascript'})):x));
 T.forEach(x=>importScripts(x));
 const q=self.location.search;importScripts('kits.js'+q,'plan.js'+q,'rules.js'+q,'sim.js'+q,'knobs.js'+q);recalc();labInit();labRnd()})();
let LWK='';
const LROWN=k=>({fa:'系法术',wu:'门武技'}[k.slice(0,2)]?'　　两三四五'[k[2]]+{fa:'系法术',wu:'门武技'}[k.slice(0,2)]:k==='du'?'法武兼修':LF.includes(k)?k+'法':k==='剑'?'剑修':k+'修');
function labMeta(){const P=['get','set','org','to','fr','o','k'],o={ver:VERSION,plan:LABPLAN&&{n:LABPLAN.n,d:LABPLAN.d,w:LABPLAN.w,hx:LABPLAN.hx,hxg:LABPLAN.hxg,ha:LABPLAN.ha||LABSUB.ha,hs:LABPLAN.hs||LABSUB.hs,kn:LABPLAN.kn},miss:LABV.miss,yw:YW.map(y=>y.n),groups:LKG.map(([k,n,ic])=>[k,n,ic==='ring'?ori('ring'):icon(ic,{sword:'#cfe8ff',flame:'#ff8a4a',robe:'#8fc0ff',horn:'#e07a5a',eye:'#b79ae0'}[ic])]),
 knobs:Object.values(LK).map(k=>{const x={...k};P.forEach(q=>delete x[q]);return x}),realms:REALMS.slice(0,5).map(r=>r.n),bs:Object.fromEntries(BASIC.map(x=>[x.id,[x.n,moveIcon(x)]])),hx:LHX,hxg:LHXG,
 rows:LROWS.map(k=>({k,n:LROWN(k),ic:LF.includes(k)?elDot(k):LW.includes(k)?mvi(MENIC[k],SIGN[k][1]):k==='du'?tsi('jian'):k[0]==='f'?ori('ring'):ori('poz'),c:LF.includes(k)?ELC[k]:LW.includes(k)?SIGN[k][1]:''})),
 zs:MAPS.slice(0,5).map(m=>m.zs.map(z=>[z.n,z.mons.map(i=>MONM[i].n).join('、')])),
 boss:[0,1,2,3,4].map(b=>({n:MONM[MAPS[b].boss].n,ic:sprite(MONM[MAPS[b].boss])})),
 dz:{wx:['五行灭绝',LABIC.wx],ww:['万武归宗',LABIC.ww]},kicon:{威力:asi('dmg'),威力倍率:asi('dmg'),底威力:asi('dmg'),每多一系乘:LABIC.wx,每多一门乘:LABIC.ww,灵力消耗:asi('mp'),出手用时:ori('clk'),战意消耗:asi('zy'),效果:tsi('all'),管几招:ori('fa'),一次叠几层:ori('deep'),几点剑意:mvi(MENIC.剑,SIGN.剑[1]),连击几率:elDot('金')},mv:Object.fromEntries(SPL.map(x=>[x.id,[x.n,x.dz?LABIC[x.dz]:moveIcon(x)]])),ui:{hunt:ori('auto'),win:icon('horn','#e07a5a'),farm:icon('cross','#d8c08a'),loss:asi('hp'),swap:icon('compass','#7fd0b8'),play:icon('sword','#cfe8ff'),save:icon('seal','#e2483a'),out:icon('slip','#f2d36b'),bare:icon('robe','#9fb8b0'),full:icon('robe','#8fc0ff'),ming:icon('seal','#f2b632'),grad:icon('fruit','#ffd76a'),lay:icon('book','#c890ff'),dps:ori('dps'),clk:ori('clk'),flask:icon('ding','#7fd0b8')}};
 return o}
self.onmessage=async e=>{const j=e.data;try{await LREADY}catch(x){postMessage({id:j.id,err:'游戏脚本没装上：'+x.message});return}
 try{if(j.t==='meta'){postMessage({id:j.id,r:labMeta()});return}
  if(j.kn){const kn=JSON.stringify(j.kn);if(kn!==LWK){labApply(j.kn);LWK=kn}}
  if(j.t==='cands'){postMessage({id:j.id,r:labCands(j.bt,j.k,j.kit,j.lay,j.m,j.ex,j.ban)});return}
  /* 每份活都从头摆人，结果只看数和随机数，和谁先谁后无关 */LABV.cut=1;if(j.t==='search'){postMessage({id:j.id,r:labSearch(j.c)});return}labSet(j.who);/* 主线记录里要是有这一路灵根放不出来的招，照验证线程的量法留着，占位不出手 */if(!j.who.lays&&ordPlan().some(x=>!x.on))throw Error('有招排不下');
  if(j.t==='caps'){postMessage({id:j.id,r:labCaps(j.who,j.A)});return}
  LABV.cut=j.cut||1;LABDZ={n:0,d:0,f:0,x:0};let r;if(j.m==='yw'){labYwSet();r={n:0,w:0,t:0,pl:0};for(let i=0;i<j.n;i++){const [w,t]=labYw(j.a+i);r.n++;r.w+=w;if(w)r.t+=t}}
  else if(j.m==='boss'){r={n:0,w:0,t:0,pl:0};for(let i=0;i<j.n;i++){const [w,t,p]=labBoss(29000+j.a+i,j.X,j.A);r.n++;r.w+=w;if(w)r.t+=t;r.pl+=p}}
  else if(j.m==='farm'){r={n:0,s:0};for(let i=0;i<j.n;i++){const l=labFarm(j.a+i,60);r.n++;r.s+=l.reduce((x,y)=>x+y,0)/l.length}}
  else{r={n:0,h:0,k:0,d:0};for(let i=0;i<j.n;i++){const [h,k,d]=labLoss(j.a+i,60);r.n++;r.h+=h;r.k+=k;r.d+=d}}
  if(j.m==='boss'||j.m==='yw')Object.assign(r,{dn:LABDZ.n,dd:LABDZ.d,df:LABDZ.f,dx:LABDZ.x});postMessage({id:j.id,r})}catch(x){postMessage({id:j.id,err:x.message})}};
