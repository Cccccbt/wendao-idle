/* 回归：v0.146.0 命中：公式数值不变、界面显示的就是实战的命中率；闪开与挨打只算一次，战意对得上
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/hit.test.js */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
for(const [nm,o] of [['1600',{viewport:{width:1600,height:1000}}],['390',devices['iPhone 13']]]){
 const pg=await (await br.newContext({...o,defaultBrowserType:undefined})).newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(1000);
 await pg.evaluate(()=>{NOSAVE=true;modal=()=>{};$('#modal').hidden=true;S.root=['土','火'];S.gu=[...MENS];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=3;for(const k in SK)S.xp[k]=xpT(k)[79];S.gear=[];for(const s in S.eq)S.eq[s]=null;
  const pk=f=>SPL.find(x=>!x.gone&&x.dmg&&f(x)).id;S.spells=[pk(x=>x.k==='fa'&&x.el==='土'),pk(x=>x.k==='fa'&&x.el==='火'),pk(x=>x.k==='wu')];S.spells.forEach(i=>{if(!S.spl.includes(i))S.spl.push(i)});recalc();S.hp=maxHp();S.mp=maxMp()});
 if(nm==='1600'){
  /* 公式照旧：独立再写一遍，逐只妖兽对（有自己准头、身法的用自己的） */
  const f=await pg.evaluate(()=>{const o=[],c=(v,a,b)=>Math.max(a,Math.min(b,v)),q=(a,b)=>Math.abs(a-b)<1e-9;for(const w of [0,1]){B.eva=w*40;B.dodge=w*.9;C.dodgeT=0;for(const m of Object.values(MONM)){const fa=L('fa')*2+L('shen')+S.bt*10+20,wu=L('cult')+L('ti')+balV(BAL.wl.acc),ev=L('cult')+aDef()*1.5+S.bt*10+B.eva+10;
   if(!q(hitCh(m,true,'土'),c(fa/(fa+(m.eva??m.def*.7))+(m.el==='水'?.1:0),.15,.95))||!q(hitCh(m,false,''),c(wu/(wu+(m.eva??m.def*.7)),.15,.95))||!q(monCh(m),c((m.acc??m.atk+10)/((m.acc??m.atk+10)+ev*.8),.1,.95)*Math.max(.4,1-gSum('dodge')-B.dodge)))o.push(m.id)}}recalc();return o});ck('命中公式没变',!f.length,f);
  /* v0.211.0 准头的别的来路：照 C 点头的那张表逐条对，悬停的来源加起来就是结算用的 */
  const zt=await pg.evaluate(()=>{const o=[],G0=JSON.stringify([S.gear,S.eq,S.root,S.gu,S.rootP,S.guP,S.gw,S.gf,S.gfm,S.zc,S.bt]),near=(a,b)=>Math.abs(a-b)<1e-6,clr=()=>{S.gear=[];for(const s in S.eq)S.eq[s]=null;S.rootP={};S.guP={};S.gw={jp:{},sui:0,awk:{},old:{mut:{},body:{}},ry:{},gy:{}};S.gf=[];S.gfm={};S.zc=[];S.body=null;S.body2=null};
   const b0=[0,0],chk=(n,fa,wu)=>{recalc();[[1,fa],[0,wu]].forEach(([f,w])=>{const d=hitAcc(!!f)-b0[f];if(!near(d,w))o.push([n,f?'法':'武',d,w]);const x=SX['acc'](f?'fa':'wu');if(!near(sSum(x.base),hitAcc(!!f)))o.push([n,'来源对不上',sSum(x.base),hitAcc(!!f)]);if(/NaN|undefined/.test(tipOf('st:acc:'+(f?'fa':'wu'))))o.push([n,'悬停坏了'])})};
   clr();recalc();b0[1]=hitAcc(true);b0[0]=hitAcc(false);
   const H=[5,10,15,25,40,60],F=[5,10,20,35,60,90],on=(b,sl,x)=>{clr();const g=Object.assign(newGear(b),{q:0},x||{});if(!S.gear.includes(g))S.gear.push(g);S.eq[sl]=g.u;return g};
   for(let t=1;t<=6;t++)for(const [sl,T,a,b] of [['head',H,1,1],['off',F,1,0],['hand',F,0,1]]){const id=BLKID(sl,t);if(!GEAR[id]){o.push(['没有白板',sl,t]);continue}const g=on(id,sl);chk(sl+t,T[t-1]*a,T[t-1]*b);g.q=3;g.jx=10;chk(sl+t+'满',T[t-1]*a*1.3*1.25,T[t-1]*b*1.3*1.25);const tp=tipOf('st:g:'+g.u);if(!/准头/.test(tp)||!/准头 \+/.test(gStatTxt(g)))o.push(['法宝没写准头',sl,t])}
   on('yb_huqiu','back');chk('九尾狐裘',5,5);on('yb_yingguan','head');chk('雷鹰羽冠',30,30);on('zc_dongtian','off');chk('洞天镜',90,30);
   clr();S.root=['土','火'];S.rootP={土:3,火:1};chk('提纯三次',15,0);S.gw.ry.火=1;chk('只算最高的一路',20,0);S.gw.ry.土=1;chk('提纯圆满',30,0);S.root=['火'];chk('没有的系不算',20,0);
   clr();S.gu=['拳','剑'];S.guP={拳:2,剑:3};S.gw.gy.拳=1;chk('淬骨',0,25);
   for(const [id,a,b] of [['lianfa',5,0],['jinggang2',0,5],['baigu',5,5]]){clr();S.gf=[id];chk(id,a,b);S.gfm={[id]:LAYERXP[9]};chk(id+'九层',a*2,b*2);if(!/准头 \+/.test(fxText(GFM[id].p)))o.push(['功法没写准头',id])}
   for(let i=0;i<5;i++){clr();S.bt=i;recalc();b0[1]=hitAcc(true);b0[0]=hitAcc(false);S.zc=[{id:'z_kunshou',ch:9}];chk('困兽阵'+i,[5,10,20,30,40][i],[5,10,20,30,40][i])}
   [S.gear,S.eq,S.root,S.gu,S.rootP,S.guP,S.gw,S.gf,S.gfm,S.zc,S.bt]=JSON.parse(G0);recalc();return o});ck('准头的来路照表，悬停加得起来',!zt.length,zt);
  /* v0.187.0 把系数折进显示的数：显示的准头、身法代进「准头 ÷（准头 + 身法）」，和显示的百分比差不到一个百分点；界面不再出现「身法点数」 */
  const n=await pg.evaluate(()=>{const o=[],N=x=>+String(hN(x)).replace(/,/g,''),R=(a,b)=>N(a)/(N(a)+N(b)),t=[];C.dodgeT=0;for(const m of Object.values(MONM)){for(const fa of [true,false]){const p=hitCh(m,fa,'',0);if(p<.95&&Math.abs(R(hitAcc(fa),foeEva(m))-p)>.01)o.push([m.id,fa])}const q=foeAcc(m)/(foeAcc(m)+myEva());if(Math.abs(R(foeAcc(m),myEva())-q)>.01)o.push(m.id);t.push(tipOf('mon:'+m.id),tipOf('st:foehit:'+m.id),tipOf('st:hit:wu:'+m.id+':'))}
   t.push(tipOf('st:eva'),tipOf('st:def'),tipOf('st:dodge'),tipOf('st:acc:fa'),tipOf('st:acc:wu'));const g=newGear('huanyue'),w=newGear('qingfeng');const gt=[tipOf('st:g:'+g.u),tipOf('st:g:'+w.u)];S.gear=[];
   C.dodgeT=1;const z=tipOf('st:foehit:bingpo');C.dodgeT=0;const ev=SX.eva();return {o,bad:t.concat(gt,z).filter(x=>!x||/身法点数|NaN|undefined|比高低/.test(x)).length,g:/身法/.test(gt[0])&&!/武技准头/.test(gt[1])/* 兵器不再给准头，武技准头改成各境界一个底子 */,z:/身法招/.test(z),sum:Math.abs(sSum(ev.base)-myEva())<1e-6}});ck('显示的准头、身法对得上百分比，来源加起来就是它',!n.o.length&&!n.bad&&n.g&&n.z&&n.sum,n);
  /* 战意与挨没挨打一一对应；实测命中率等于显示值 */
  const z=await pg.evaluate(()=>{const G=gains;gains={};S.beasts=[];S.fuD=null;S.food=null;S.act={sk:'combat',id:'bingpo'};const m=MONM.bingpo,N=20000;let err=0,h=0;resetC();C.mon=m;C.mhp=1e12;C.bm={};C.yw=null;for(let i=0;i<N;i++){C.zy=0;C.sh=0;C.taken=0;S.hp=maxHp();monHit(m,1);const hit=C.taken>0;if(hit)h++;if(C.zy!==(hit?8:12))err++}
   gains=G;C.mon=null;return {err,r:h/N,p:monCh(m)}});ck('闪开 12、挨打 8，次次对得上',z.err===0,z);ck('妖兽实测命中率等于显示值',Math.abs(z.r-z.p)<.015,z)}
 /* 界面 */
 await pg.evaluate(()=>{combat=()=>{};S.view='combat';S.cmap=3;S.act={sk:'combat',id:'bingpo'};C.mon=MONM.bingpo;C.mhp=9999;C.bm={t:0,ar:0,sh:0,cast:null,ph:1};force=dirty=true});await pg.waitForTimeout(500);
 const u=await pg.evaluate(()=>{const m=MONM.bingpo,r=[...document.querySelectorAll('#view .hitr')].map(e=>({t:e.innerText.replace(/\s+/g,''),tip:tipOf(e.dataset.tipk),w:e.querySelector('.bar i').style.width,ov:e.scrollWidth>e.clientWidth+1}));return {r,want:[hitCh(m,true,''),hitCh(m,true,'土'),hitCh(m,false,''),monCh(m)].map(pct),ov:document.documentElement.scrollWidth>innerWidth}});
 ck(nm+' 四条命中率，数字与结算一致',u.r.length===4+(0)&&u.want.every(w=>u.r.some(x=>x.t.endsWith(w)))&&!u.ov&&!u.r.some(x=>x.ov),u);
 ck(nm+' 每条都有来源说明',u.r.every(x=>/准头[\s\S]*身法/.test(x.tip)&&/对/.test(x.t)&&/本底|境界底子/.test(x.tip)&&!/NaN|undefined|null/.test(x.tip))&&/土克水/.test(u.r.map(x=>x.tip).join()),u);
 /* 没开打时也按摆着的那只显示 */
 await pg.evaluate(()=>{S.act=null;C.mon=null;force=dirty=true});await pg.waitForTimeout(300);ck(nm+' 没开打也显示',await pg.locator('#view .hitr').count()>=2);
 ck(nm+' 无报错',!errs.length,errs)}
await br.close();console.log(bad?`${bad} 项没过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
