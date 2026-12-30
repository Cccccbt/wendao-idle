/* 平衡实验室的后台线程：装上整套游戏脚本，收到「哪组数、哪个人、打什么、哪几场」就真打，交回合计 */
importScripts('env.js','patch.js'+self.location.search);
const LREADY=(async()=>{const h=await (await fetch('../index.html')).text();const J=[...h.matchAll(/<script src="(js\/[^"]+)"/g)].map(m=>'../'+m[1]).filter(x=>!/\/main\.js/.test(x)),T=await Promise.all(J.map(async x=>labPatched(x)?URL.createObjectURL(new Blob([labPatch(x,await (await fetch(x)).text())],{type:'text/javascript'})):x));
 T.forEach(x=>importScripts(x));
 const q=self.location.search;importScripts('kits.js'+q,'plan.js'+q,'rules.js'+q,'sim.js'+q,'knobs.js'+q);recalc();labInit();labRnd()})();
let LWK='';
/* 单修大招每个数的小图标，按左边的名字认 */
const D9KI=()=>{const c=ori('clk'),z=k=>pathIcon(k);return {灵力消耗几倍:asi('mp'),战意消耗几倍:asi('zy'),每层灼烧炸多少:z('火'),差几层也算满:ori('deep'),每层寒气多打:z('水'),开几秒:c,每层毒每秒抽多少:z('木'),藤活几秒:c,每招木法续几秒:ori('loop'),每挡一下加重:z('土'),起势几秒:c,盾厚多加几成:asi('def'),别路的招一出手就散:ori('x'),连击几率加:z('金'),管几招:ori('fa'),快几倍:z('拳'),每次崩解续几秒:ori('loop'),并进来乘:z('掌'),攒几招:ori('hb'),每层失衡多闪开:z('腿'),闪开反踢几脚:asi('dodge'),自己那一下叠失衡:mvi(MENIC.腿,SIGN.腿[1]),每把飞剑:z('剑'),射几轮:ori('loop')}},pathIcon=p=>LF.includes(p)?elDot(p):mvi(MENIC[p],SIGN[p][1]);
const LROWN=k=>({fa:'系法术',wu:'门武技'}[k.slice(0,2)]?'　　两三四五'[k[2]]+{fa:'系法术',wu:'门武技'}[k.slice(0,2)]:k==='du'?'法武兼修':k==='top'?'最强排法':LF.includes(k)?k+'法':k==='剑'?'剑修':k+'修');
/* 基准、练满的人一招最多付多少灵力（灵力上限的六成，游戏里的规矩） */const labMcap=b=>{try{labSet({bt:b,k:'金',kit:'std',lay:9,wp:'金',o:'gengjin'});const x=SPLM.d9_金,c=Object.getOwnPropertyDescriptor(x,'cost');Object.defineProperty(x,'cost',{value:1e30,configurable:true,enumerable:true,writable:true});try{return Math.round(spCost(x))}finally{Object.defineProperty(x,'cost',c)}}catch(e){return 0}};
function labMeta(){const P=['get','set','org','to','fr','o','k'],o={ver:VERSION,plan:LABPLAN&&{n:LABPLAN.n,d:LABPLAN.d,w:LABPLAN.w,hx:LABPLAN.hx,hxg:LABPLAN.hxg,ha:LABPLAN.ha||LABSUB.ha,hs:LABPLAN.hs||LABSUB.hs,kn:LABPLAN.kn},miss:LABV.miss,yw:YW.map(y=>y.n),groups:LKG.map(([k,n,ic])=>[k,n,ic==='ring'?ori('ring'):icon(ic,{sword:'#cfe8ff',flame:'#ff8a4a',robe:'#8fc0ff',horn:'#e07a5a',eye:'#b79ae0'}[ic])]),
 knobs:Object.values(LK).map(k=>{const x={...k};P.forEach(q=>delete x[q]);return x}),realms:REALMS.slice(0,5).map(r=>r.n),bs:Object.fromEntries(BASIC.map(x=>[x.id,[x.n,moveIcon(x)]])),hx:LHX,hxg:LHXG,
 rows:LROWS.map(k=>({k,n:LROWN(k),ic:LF.includes(k)?elDot(k):LW.includes(k)?mvi(MENIC[k],SIGN[k][1]):k==='du'?tsi('jian'):k==='top'?ori('dps'):k[0]==='f'?ori('ring'):ori('poz'),c:LF.includes(k)?ELC[k]:LW.includes(k)?SIGN[k][1]:''})),
 zs:MAPS.slice(0,5).map(m=>m.zs.map(z=>[z.n,z.mons.map(i=>MONM[i].n).join('、')])),
 boss:[0,1,2,3,4].map(b=>({n:MONM[MAPS[b].boss].n,ic:sprite(MONM[MAPS[b].boss])})),
 dz:{wx:['五行灭绝',LABIC.wx],ww:['万武归宗',LABIC.ww]},d9:Object.fromEntries(Object.keys(D9N).map(p=>[p,[D9N[p],moveIcon(SPLM['d9_'+p]),D9T[p]]])),lrm:Object.fromEntries(Object.keys(D9N).map(p=>[p,BAL.d9[p].main])),mcap:[0,1,2,3,4].map(labMcap),kicon:{威力:asi('dmg'),威力倍率:asi('dmg'),底威力:asi('dmg'),每多一系乘:LABIC.wx,每多一门乘:LABIC.ww,灵力消耗:asi('mp'),出手用时:ori('clk'),战意消耗:asi('zy'),效果:tsi('all'),管几招:ori('fa'),一次叠几层:ori('deep'),几点剑意:mvi(MENIC.剑,SIGN.剑[1]),连击几率:elDot('金'),自己那一下:asi('dmg'),连击写几成就是几成:elDot('金'),...D9KI()},mv:Object.fromEntries(SPL.map(x=>[x.id,[x.n,x.dz?LABIC[x.dz]:moveIcon(x)]])),ui:{hunt:ori('auto'),win:icon('horn','#e07a5a'),farm:icon('cross','#d8c08a'),loss:asi('hp'),swap:icon('compass','#7fd0b8'),play:icon('sword','#cfe8ff'),save:icon('seal','#e2483a'),out:icon('slip','#f2d36b'),bare:icon('robe','#9fb8b0'),full:icon('robe','#8fc0ff'),ming:icon('seal','#f2b632'),grad:icon('fruit','#ffd76a'),lay:icon('book','#c890ff'),dps:ori('dps'),clk:ori('clk'),flask:icon('ding','#7fd0b8')}};
 return o}
self.onmessage=async e=>{const j=e.data;try{await LREADY}catch(x){postMessage({id:j.id,err:'游戏脚本没装上：'+x.message});return}
 try{if(j.t==='meta'){postMessage({id:j.id,r:labMeta()});return}
  if(j.kn){const kn=JSON.stringify(j.kn);if(kn!==LWK){labApply(j.kn);LWK=kn}}
  if(j.t==='cands'){postMessage({id:j.id,r:labCands(j.bt,j.k,j.kit,j.lay,j.m,j.ex,j.ban)});return}
  /* 每份活都从头摆人，结果只看数和随机数，和谁先谁后无关 */LABV.cut=1;/* 填排法的窗口：这个人能用哪些招、兵器、战法，这一套排不排得下 */if(j.t==='fit'){const w=j.who,mu=/^(fa|wu)\d$/.exec(w.k);labSet(w);const pl=ordPlan();postMessage({id:j.id,r:{pool:labPool({bt:w.bt,k:w.k}),wps:mu?mu[1]==='fa'?['土']:LW:w.k==='du'?[...LW,...LF]:[w.k],bs:labBsL(),pl:pl.map(x=>({id:x.id,on:!!x.on&&!x.du,n:x.n||1}))}});return}
  if(j.t==='search'){postMessage({id:j.id,r:labSearch(j.c)});return}labSet(j.who);/* 主线记录里要是有这一路灵根放不出来的招，照验证线程的量法留着，占位不出手 */if(!j.who.lays){if(ordPlan().some(x=>!x.on))throw Error('有招排不下');/* 手填、导入的排法里混进更高境界才有的招，不打，免得拿到虚高的数 */const hi=ordPlan().find(x=>rSpl(x.id)>j.who.bt);if(hi)throw Error(REALMS[j.who.bt].n+'还用不了'+SPLM[hi.id].n)}
  if(j.t==='caps'){postMessage({id:j.id,r:labCaps(j.who,j.A)});return}
  LABV.cut=j.cut||1;LABDZ={n:0,d:0,f:0,x:0,n9:0,d9:0};let r;if(j.m==='yw'){labYwSet();r={n:0,w:0,t:0,pl:0};for(let i=0;i<j.n;i++){const [w,t]=labYw(j.a+i);r.n++;r.w+=w;if(w)r.t+=t}}
  else if(j.m==='boss'){r={n:0,w:0,t:0,pl:0};for(let i=0;i<j.n;i++){const [w,t,p]=labBoss(29000+j.a+i,j.X,j.A);r.n++;r.w+=w;if(w)r.t+=t;r.pl+=p}}
  else if(j.m==='farm'){r={n:0,s:0};for(let i=0;i<j.n;i++){const l=labFarm(j.a+i,60);r.n++;r.s+=l.reduce((x,y)=>x+y,0)/l.length}}
  else{r={n:0,h:0,k:0,d:0};for(let i=0;i<j.n;i++){const [h,k,d]=labLoss(j.a+i,60);r.n++;r.h+=h;r.k+=k;r.d+=d}}
  if(j.m==='boss'||j.m==='yw')Object.assign(r,{dn:LABDZ.n,dd:LABDZ.d,df:LABDZ.f,dx:LABDZ.x,n9:LABDZ.n9,d9:LABDZ.d9});postMessage({id:j.id,r})}catch(x){postMessage({id:j.id,err:x.message})}};
