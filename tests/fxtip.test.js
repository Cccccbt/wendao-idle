/* 回归：v0.129.8 战斗状态说明：每种状态都有标签和悬停，写明层数、剩余时间、来源、效果；场景两边和血条能看整边；倒数会走；手机长按；记来源不改战斗数值
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/fxtip.test.js   截图：SHOT=目录 */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
const setup=()=>{NOSAVE=true;modal=()=>{};/* 实打时可能掉妖宝弹窗，挡住悬停 */$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;for(const k in SK)S.xp[k]=XPT[50];recalc();S.hp=maxHp();S.view='combat';fight('huoling');force=true;render(true)};
/* 停住战斗，摆一组状态 */
const full=()=>{window.combat=()=>{};combat=()=>{};S.bt=4;const m=MONM.huoling;C.mon=m;C.mhp=m.hp*.7;Object.assign(C,{burn:3,poison:4,shock:2,chill:3,frozen:2.4,stun:0,down:0,ccImm:0,downImm:2,thaw:0,weak:.12,sh:900,tuLast:300,dodgeT:1.5,pburn:2,pfz:.6,mpb:40,zy:zyMax(),jy:12,ws:{拳:2,掌:4,腿:3,剑:2}});S.mpFood='huiling' in ITEMS?'huiling':S.mpFood;
 C.src={mburn:{n:['炎弹','九尾狐 · 狐火'],d:3},mfrozen:{n:['冰封千里'],d:4},psh:{n:['厚土诀'],d:1200}};S.buffs.lieyang=300;force=true;render(true);fast()};
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const open=async o=>{const c=await br.newContext({...o,defaultBrowserType:undefined}),pg=await c.newPage();pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(900);await pg.evaluate(setup);await pg.waitForTimeout(500);return pg};
const tip=pg=>pg.evaluate(()=>{const t=$('#tip'),b=t.getBoundingClientRect();return {on:!t.hidden,t:t.innerText,in:b.left>=0&&b.top>=0&&b.right<=innerWidth&&b.bottom<=innerHeight}});
const shot=async(pg,n)=>{if(SHOT)await pg.screenshot({path:`${SHOT}/${n}.png`})};
const wide=async()=>{const pg=await open({viewport:{width:1600,height:1000},deviceScaleFactor:SHOT?2:1});
 /* 真打一阵：来源要记对，没有空值 */
 const live=await pg.evaluate(async()=>{const seen={},bad=[];S.spells=[];for(const el of ['火','水','木','土'])  {const x=SPL.find(s=>s.k==='fa'&&s.el===el&&!s.dodge&&!s.gone&&s.dmg);if(x){if(!S.spl.includes(x.id))S.spl.push(x.id);S.spells.push(x.id)}}
  const nm=S.spells.map(i=>SPLM[i].n);for(let i=0;i<1500;i++){S.hp=maxHp();S.mp=maxMp();if(C.mon&&C.mhp<C.mon.hp*.3)C.mhp=C.mon.hp;tick(.1);if(!C.mon)continue;for(const sd of ['p','m'])for(const x of fxList(sd)){seen[sd+x.k]=x.from||'';const h=TIPS.fx(sd+'.'+x.k)+TIPS.fxs(sd);if(!x.from||!/来源/.test(h)||/undefined|NaN|null|Infinity/.test(h))bad.push([x.k,x.from,h.slice(0,200)])}}return {seen,nm,bad:bad.slice(0,3)}});
 ck('真打时每个状态都有来源，没有空值',!live.bad.length&&live.seen.mburn!=null&&live.seen.mpoison!=null&&live.seen.psh!=null,live);
 ck('灼烧、护盾的来源是打出它的那一招',live.nm.some(n=>live.seen.mburn.includes(n))&&live.nm.some(n=>live.seen.psh.includes(n)),live);
 /* 首领、妖王、宗主的特有状态 */
 const sp=await pg.evaluate(()=>{const bad=[],got=[];const chk=(id,K)=>{const m=MONM[id];S.act={sk:'combat',id};C.mon=m;C.mhp=m.hp*.2;C.src={};C.ft=5;C.burn=C.poison=C.chill=C.shock=C.frozen=C.stun=C.down=C.ccImm=C.downImm=0;C.ws={拳:0,掌:0,腿:0,剑:0};C.sh=0;C.bm={t:1,ar:BOSSM[id]&&BOSSM[id].armor?3:0,sh:BOSSM[id]&&BOSSM[id].shell?2:0,cast:BOSSM[id]&&BOSSM[id].cn?{t:1,d:0}:null,ph:BOSSM[id]&&BOSSM[id].p2?3:1,nc:1,ns:1};
   C.yw=(m.yw||m.ccb)?{sh:K.shield?500:0,hun:K.hunN?[1,1]:[],bl:K.bleed?2:0,zs:K.burnP?2:0,js:3,xh:K.xhEvery?1:0,tl:1,ts:1,th:1,rage:false,lk:0}:null;for(const r of [0,1]){if(r){if(!C.yw)break;C.yw.rage=true;C.ft=400}const A=[...fxList('m'),...fxList('p')];got.push(id+':'+A.map(x=>x.n).join(','));for(const x of A){const h=TIPS.fx((fxMe().includes(x)||fxList('p').some(q=>q.k===x.k)?'p.':'m.')+x.k);if(!h||!x.from||/undefined|NaN|null|Infinity/.test(h))bad.push([id,x.k,x.from,h])}}};
  const a=S.act,cb=combat;combat=()=>{};[...Object.keys(BOSSM),...YW.map(y=>y.id),...Object.keys(CCS).map(k=>`cc_${k}_b`)].forEach(id=>{const Y=ywOf(id),K=Y&&Y.mech||{};chk(id,K)});combat=cb;S.act=a;C.yw=null;C.mon=null;return {bad:bad.slice(0,4),got}});
 ck('首领、妖王、宗主的状态都有说明',!sp.bad.length&&sp.got.length>=15,sp);
 await pg.evaluate(()=>{resetC();S.act={sk:'combat',id:'huoling'}});await pg.evaluate(full);await pg.waitForTimeout(500);await pg.mouse.move(800,3);
 const chips=await pg.evaluate(()=>[$('#pst').innerText.replace(/\s+/g,' '),$('#mst').innerText.replace(/\s+/g,' ')]);
 ck('标签齐全（含以前没有的身法、噬元、倒地抗性、化丹）',/身法/.test(chips[0])&&/化丹/.test(chips[0])&&/灼身/.test(chips[0])&&/噬元/.test(chips[1])&&/倒地抗性/.test(chips[1])&&/冰封/.test(chips[1]),chips);
 const hov=async sel=>{await pg.mouse.move(800,3);await pg.waitForTimeout(200);const l=pg.locator(sel).first();await l.scrollIntoViewIfNeeded();await pg.waitForTimeout(120);const b=await l.boundingBox();await pg.mouse.move(b.x+b.width/2,b.y+b.height/2);await pg.waitForTimeout(330);return tip(pg)};
 let t=await hov('#mst [data-tipk="fx:m.burn"]');ck('灼烧：层数、怎么消失、来源、每秒伤害',t.on&&t.in&&/3 \/ 5/.test(t.t)&&/炎弹/.test(t.t)&&/每秒烧掉/.test(t.t)&&/剩余时间/.test(t.t),t);await shot(pg,'桌面-单个状态');
 t=await hov('#mst [data-tipk="fx:m.frozen"]');const a=t.t;await pg.evaluate(()=>{C.frozen=1.1});await pg.waitForTimeout(300);const t2=await tip(pg);ck('冰封倒数跟着走，浮层不断',/2\.40 秒/.test(a)&&t2.on&&/1\.10 秒/.test(t2.t),[a,t2]);
 await pg.evaluate(()=>{C.frozen=0});await pg.waitForTimeout(300);ck('状态没了，说明收起或换成旁边的',!/冰封千里/.test((await tip(pg)).t)||!(await tip(pg)).on,await tip(pg));await pg.evaluate(()=>{C.frozen=2.4});
 for(const [sel,n,re] of [['#stage rect[data-tipk="fxs:p"]','场景里的你',/护盾[\s\S]*厚土诀/],['#stage rect[data-tipk="fxs:m"]','场景里的妖兽',/灼烧[\s\S]*炎弹/],['#stage .sbl .bar','场景下的你的血条',/护盾/],['#stage #sbr','场景下的妖兽血条',/灼烧/],['.fig.foe .top h3','对手名字',/灼烧/],['.fig.me h3','你',/护盾/]]){const r=await hov(sel);ck(n+'：悬停列出整边状态',r.on&&r.in&&re.test(r.t)&&!/undefined|NaN/.test(r.t),r);if(/^场景里/.test(n))await shot(pg,'桌面-'+n)}
 await pg.evaluate(()=>{C.burn=0;Object.assign(C,{poison:0,shock:0,chill:0,frozen:0,weak:0,downImm:0,ws:{拳:0,掌:0,腿:0,剑:0}})});t=await hov('#stage rect[data-tipk="fxs:m"]');ck('没有状态时明说',/身上没有状态/.test(t.t),t);
 ck('1600 无报错',!pg.errs.length,pg.errs.slice(0,3))};
const phone=async()=>{const pg=await open(devices['iPhone 13']);await pg.evaluate(full);await pg.waitForTimeout(400);
 const press=sel=>pg.evaluate(async sel=>{const e=document.querySelector(sel);if(!sel.startsWith('#stage'))e.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,350));const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,t=new Touch({identifier:1,target:e,clientX:x,clientY:y});e.dispatchEvent(new TouchEvent('touchstart',{touches:[t],changedTouches:[t],bubbles:true}));await new Promise(r=>setTimeout(r,650));const T=$('#tip'),b=T.getBoundingClientRect();return {on:!T.hidden,t:T.innerText,in:b.left>=0&&b.right<=innerWidth&&b.top>=0&&b.bottom<=innerHeight,cut:T.scrollHeight-T.clientHeight}},sel);
 for(const [s,n,re] of [['#stage rect[data-tipk="fxs:m"]','长按妖兽',/灼烧/],['#stage rect[data-tipk="fxs:p"]','长按自己',/护盾/],['#mst [data-tipk="fx:m.burn"]','长按标签',/炎弹/]]){const r=await press(s);ck('390 '+n,r.on&&r.in&&re.test(r.t)&&r.cut<=2,r);await shot(pg,'手机-'+n);await pg.evaluate(()=>dispatchEvent(new Event('scroll')));await pg.waitForTimeout(200)}
 ck('390 不横向溢出',await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),0);ck('390 无报错',!pg.errs.length,pg.errs.slice(0,3))};
/* 记来源不改数值：同一串随机数，记与不记结果一样 */
const same=async()=>{const pg=await open({viewport:{width:1000,height:800}});const r=await pg.evaluate(()=>{const go=on=>{let s=7;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;const q=fxQ;if(!on)fxQ=()=>{FXV=null};stop();S.time=1e5;S.kills={};S.hp=maxHp();S.mp=maxMp();S.gold=0;for(const k in SK)S.xp[k]=XPT[50];S.shm={};S.bsm={};S.st={...S.st,elKills:{}};S.mres={};recalc();S.act={sk:'combat',id:'huoling'};resetC();C.jy=0;C.sh=0;C.dotT=0;let o=[];for(let i=0;i<600;i++){combat(.1);o.push(Math.round(C.mhp),Math.round(S.hp))}fxQ=q;return o.join()};go(true);const a=go(true),b=go(false);return a===b||[a.slice(0,300),b.slice(0,300)]});ck('记来源不影响战斗数值',r===true,r)};
await Promise.all([wide(),phone(),same()]);
await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
