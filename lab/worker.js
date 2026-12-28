/* 平衡实验室的后台线程：装上整套游戏脚本，收到「哪组数、哪个人、打什么、哪几场」就真打，交回合计 */
importScripts('env.js');
const LREADY=(async()=>{const h=await (await fetch('../index.html')).text();const J=[...h.matchAll(/<script src="(js\/[^"]+)"/g)].map(m=>m[1]).filter(x=>!/\/main\.js/.test(x)),di=J.findIndex(x=>/\/data\.js/.test(x)),dt=(await (await fetch('../'+J[di])).text()).replace(LABLET,'let $1=');
 J.forEach((x,i)=>importScripts(i===di?URL.createObjectURL(new Blob([dt],{type:'text/javascript'})):'../'+x));
 const q=self.location.search;importScripts('kits.js'+q,'sim.js'+q,'knobs.js'+q);recalc();labInit();labRnd()})();
let LWK='';
const LROWN=k=>({fa:'系法术',wu:'门武技'}[k.slice(0,2)]?'　　两三四五'[k[2]]+{fa:'系法术',wu:'门武技'}[k.slice(0,2)]:k==='du'?'法武兼修':LF.includes(k)?k+'法':k==='剑'?'剑修':k+'修');
function labMeta(){const P=['get','set','org','to','fr'],o={ver:VERSION,groups:LKG.map(([k,n,ic])=>[k,n,ic==='ring'?ori('ring'):icon(ic,{sword:'#cfe8ff',flame:'#ff8a4a',robe:'#8fc0ff',horn:'#e07a5a',eye:'#b79ae0'}[ic])]),
 knobs:Object.values(LK).map(k=>{const x={...k};P.forEach(q=>delete x[q]);return x}),realms:REALMS.slice(0,5).map(r=>r.n),lay:LLAY,hx:LHX,hxg:LHXG,
 rows:LROWS.map(k=>({k,n:LROWN(k),ic:LF.includes(k)?elDot(k):LW.includes(k)?mvi(MENIC[k],SIGN[k][1]):k==='du'?tsi('jian'):k[0]==='f'?ori('ring'):ori('poz'),c:LF.includes(k)?ELC[k]:LW.includes(k)?SIGN[k][1]:''})),
 boss:[0,1,2,3,4].map(b=>({n:MONM[MAPS[b].boss].n,ic:sprite(MONM[MAPS[b].boss])})),
 kicon:{伤害底数:asi('dmg'),出手用时:ori('clk'),战意消耗:asi('zy'),效果:tsi('all'),管几招:ori('fa')},mv:Object.fromEntries(SPL.map(x=>[x.id,[x.n,moveIcon(x)]])),ui:{win:icon('horn','#e07a5a'),farm:icon('cross','#d8c08a'),loss:asi('hp'),swap:icon('compass','#7fd0b8'),play:icon('sword','#cfe8ff'),save:icon('seal','#e2483a'),out:icon('slip','#f2d36b'),bare:icon('robe','#9fb8b0'),full:icon('robe','#8fc0ff'),ming:icon('seal','#f2b632'),grad:icon('fruit','#ffd76a'),lay:icon('book','#c890ff'),dps:ori('dps'),clk:ori('clk'),flask:icon('ding','#7fd0b8')}};
 return o}
self.onmessage=async e=>{const j=e.data;try{await LREADY}catch(x){postMessage({id:j.id,err:'游戏脚本没装上：'+x.message});return}
 try{if(j.t==='meta'){postMessage({id:j.id,r:labMeta()});return}
  if(j.t==='cands'){postMessage({id:j.id,r:labCands(j.bt,j.k,j.kit,j.lay,j.m)});return}
  const kn=JSON.stringify(j.kn);if(kn!==LWK){labApply(j.kn);LWK=kn}/* 每份活都从头摆人，结果只看数和随机数，和谁先谁后无关 */labSet(j.who);if(ordPlan().some(x=>!x.on))throw Error('有招排不下');
  let r;if(j.m==='boss'){r={n:0,w:0,t:0,pl:0};for(let i=0;i<j.n;i++){const [w,t,p]=labBoss(29000+j.a+i,j.X);r.n++;r.w+=w;if(w)r.t+=t;r.pl+=p}}
  else if(j.m==='farm'){r={n:0,s:0};for(let i=0;i<j.n;i++){const l=labFarm(j.a+i,60);r.n++;r.s+=l.reduce((x,y)=>x+y,0)/l.length}}
  else{r={n:0,h:0,k:0,d:0};for(let i=0;i<j.n;i++){const [h,k,d]=labLoss(j.a+i,60);r.n++;r.h+=h;r.k+=k;r.d+=d}}
  postMessage({id:j.id,r})}catch(x){postMessage({id:j.id,err:x.message})}};
