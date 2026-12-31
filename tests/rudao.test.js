/* 入道那一页（v0.219.0，规格 68）：二十种搭配都能打、道号只是名字、两条逆命、三种传承、刷新、转世、老存档、手机版面
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/rudao.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),errs=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const open=async(o={})=>{const p=await(await br.newContext(o)).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(600);return p};
const pick=async(p,e,m)=>{await p.click(`[data-rd="e:${e}"]`);await p.click(`[data-rd="m:${m}"]`)},go=p=>p.click('[data-rd="go"]');
const st=p=>p.evaluate(()=>({r:S.root.join(''),g:S.gu.join(''),n:S.daohao,t:S.tested,rdo:S.rdo,ni:S.ni||'',nb:S.nb||0,gold:S.gold,rp:{...S.rootP},gp:{...S.guP},gy:{...((S.gw||{}).gy||{})},sp:S.spells.join(),open:!!document.querySelector('#rd')&&!$('#modal').hidden}));
const jobs=[
/* 二十种搭配：真点开局，真打第一只 */
async()=>{const p=await open(),out=[];for(const e of '金木水火土')for(const m of '拳掌腿剑'){await p.evaluate(()=>{NOSAVE=true;S=freshLife(freshMeta());newFate();resetC();recalc();S.meta.hg={i:99,off:true,done:true};SGS().off=true;rudao()});
  const dis=await p.evaluate(()=>document.querySelector('[data-rd=go]').disabled);await pick(p,e,m);const nm=await p.evaluate(()=>document.querySelector('.rdm b').textContent);await go(p);
  const r=await p.evaluate(()=>{const on=ordPlan().filter(x=>x.on).map(x=>SPLM[x.id].k==='wu'?'武':'法').sort().join(''),used=new Set(),c0=spCast;spCast=(id,...a)=>{used.add(id);return c0(id,...a)};const id=MAPS[0].mons[0];fight(id);let t=0,dead=0;while(!((S.kills||{})[id]>0)&&t<120){combat(.1);t+=.1;if(S.lost||C.heal>0)dead=1}for(let i=0;i<300;i++)combat(.1);spCast=c0;stop();return {on,t,dead,used:used.size,root:S.root.join(''),gu:S.gu.join(''),v:S.tested,hid:$('#modal').hidden}});
  out.push({e,m,nm,dis,...r})}
 ck('二十种搭配：各有一法一武、两招都出过手、赢下第一只、没输过',out.length===20&&out.every(x=>x.dis&&x.on==='武法'&&x.used>=2&&x.t<60&&!x.dead&&x.root===x.e&&x.gu===x.m&&x.v===3&&x.hid),out.filter(x=>!(x.dis&&x.on==='武法'&&x.used>=2&&x.t<60&&!x.dead)));
 ck('二十个命格名都不同，四个字',new Set(out.map(x=>x.nm)).size===20&&out.every(x=>x.nm.length===4),out.map(x=>x.nm));console.log('     第一只用时（秒）',out.map(x=>x.e+x.m+x.t.toFixed(0)).join(' '))},
/* 版面 */
async()=>{for(const [w,h] of [[390,844],[390,664],[360,640],[320,568],[1280,720],[1600,1000]]){const p=await open({viewport:{width:w,height:h},isMobile:w<500,hasTouch:w<500});
  for(const s of ['空','挑齐','传承']){if(s==='挑齐')await pick(p,'水','剑');if(s==='传承')await p.evaluate(()=>{S.fixRP={e:'火',n:3};S.fixGP={m:'掌',n:3};S.fixTi='daoti';rdSync()});
   const r=await p.evaluate(()=>{const b=document.querySelector('#modal .box'),g=document.querySelector('[data-rd=go]').getBoundingClientRect(),H=c=>[...document.querySelectorAll('.rdc.'+c)].map(x=>x.offsetHeight+','+Math.round(x.getBoundingClientRect().top)),q=document.elementFromPoint(g.left+g.width/2,g.top+g.height/2);return {wide:document.documentElement.scrollWidth>innerWidth||b.scrollWidth>b.clientWidth,see:g.top>=0&&g.bottom<=innerHeight&&!!q.closest('[data-rd=go]'),scroll:b.scrollHeight-b.clientHeight,eq:new Set(H('e')).size===1&&new Set(H('m')).size===1,out:[...document.querySelectorAll('.rdc,.rdm p,.rdm b,.rdn>*')].filter(x=>x.tagName!=='INPUT'&&x.scrollWidth>x.clientWidth+1&&!x.querySelector('.rdf')).map(x=>x.innerText)}});
   ck(`${w}×${h} ${s}：不横向溢出、按钮不用滚动就看得到、卡片等高`,!r.wide&&r.see&&r.eq&&!r.out.length&&(h<640||r.scroll<=0),r)}await p.context().close()}},
/* 道号、天机、逆命 */
async()=>{const p=await open();await p.evaluate(()=>{S.meta.lives=3});
 ck('没写过的人看不到密令是什么',await p.evaluate(()=>!/天弃|身无长物/.test(document.querySelector('#rd').innerHTML+tjLu())));
 await p.fill('#rdN','混沌初开');await pick(p,'火','腿');await go(p);let r=await st(p);ck('道号写旧密令，只是名字',r.r==='火'&&r.g==='腿'&&r.n==='混沌初开'&&!r.open&&!await p.evaluate(()=>S.meta.tj&&Object.keys(S.meta.tj).length),r);
 const again=()=>p.evaluate(()=>{S=freshLife(S.meta);newFate();rudao()});
 await again();await p.fill('#rdN','');const ph=await p.getAttribute('#rdN','placeholder');await pick(p,'木','拳');await go(p);r=await st(p);ck('道号留空用第一个现成的',r.n===ph&&ph.length===2,[r.n,ph]);
 await again();await p.fill('#rdN','天弃之人');await pick(p,'木','拳');await go(p);r=await st(p);ck('道号写逆命的字也只是名字',!r.ni&&r.r==='木'&&!r.nb,r);
 await again();await p.click('[data-rd="tj"]');await p.fill('#rdT','今天天气不错');await p.click('[data-rd="ask"]');ck('没有的话：天机不应',/不应/.test(await p.innerText('.rdr')));await p.fill('#rdT','离火剑心');await p.click('[data-rd="ask"]');ck('停用的密令：说明已用尽',/用尽/.test(await p.innerText('.rdr')));
 const sees={};
 for(const k of ['天弃之人','身无长物']){await p.evaluate(()=>{S=freshLife(S.meta);newFate();S.gold=2520;S.fixRP={e:'火',n:2};S.fixGP={m:'剑',n:2};add('ts_x',0);rudao()});await p.fill('#rdN','无名氏');await p.click('[data-rd="tj"]');await p.fill('#rdT',k);await p.keyboard.press('Enter');ck(k+'：先看清楚再立',await p.isVisible('[data-rd="ni"]')&&!(await st(p)).ni);await p.click('[data-rd="ni"]');
  const a=await st(p);ck(k+'：系门由天定、卡片不能再挑、道号没变',a.ni===k&&a.nb===2&&a.r.length===1&&a.g.length===1&&await p.evaluate(()=>[...document.querySelectorAll('.rdc')].every(x=>x.disabled)&&document.querySelectorAll('.rdc.on').length===2&&document.querySelector('#rdN').value==='无名氏'),a);
  await p.reload();await p.waitForTimeout(600);const b=await st(p);ck(k+'：刷新不重摇，仍停在这一页',b.open&&b.r===a.r&&b.g===a.g&&b.ni===k,[a,b]);
  await p.fill('#rdN','无名氏');await go(p);const c=await st(p);ck(k+'：踏上仙途，道号没被密令盖掉',!c.open&&c.r===a.r&&c.g===a.g&&c.n==='无名氏'&&c.t===3,c);
  if(k==='身无长物')ck('身无长物：灵石归零、不带传承',c.gold===0&&await p.evaluate(()=>!S.fixRP&&!S.fixGP&&!hasInh()),c);else ck('天弃之人：灵石照留',c.gold===2520,c);
  const q=await p.evaluate(()=>{S.bt=1;const e=ELS.find(x=>!S.root.includes(x)),m=MENS.find(x=>!S.gu.includes(x)),a=[yinlingCost(e),tongmaiCost()];const nb=S.nb;S.nb=0;const b=[yinlingCost(e),tongmaiCost()];S.nb=nb;for(const c of a)for(const i in c.items)S.bank[i]=c.items[i];const h0=JSON.stringify(a);growAct('yinling:'+e);growAct('tongmai:'+m);return {a:a.map(c=>Object.values(c.items)),b:b.map(c=>Object.values(c.items)),left:a.map(c=>Object.keys(c.items).map(i=>S.bank[i]||0)),n:[S.root.length,S.gu.length]}});
  ck(k+'：引灵、通脉的材料真的加倍，也真扣掉',q.a.flat().every((v,i)=>v===2*q.b.flat()[i])&&q.n.join()==='2,2'&&q.left.flat().every(v=>v===0),q);
  await p.evaluate(()=>{GWT='root';S.view='gen';S.meta.hg={i:99,off:true,done:true};SGS().off=true;force=dirty=true;render()});ck(k+'：卡片上写明加倍',(await p.innerText('#view')).includes('材料 ×2'))}
 const o=await p.evaluate(()=>{S.bt=4;S.jie={4:1};const f=id=>CHAL.find(x=>x.id===id).ok(),r=[f('ni1'),f('ni2'),!!DAO.find(d=>d.id==='nitian').c(S)];S.ni='天弃之人';return [...r,f('ni1')]});ck('成就和道果照旧认逆命',!o[0]&&o[1]&&o[2]&&o[3],o);
 ck('天机录记下用过的两条',await p.evaluate(()=>/天弃之人/.test(tjLu())&&/身无长物/.test(tjLu())))},
/* 刷新、三种传承 */
async()=>{const p=await open();await pick(p,'金','拳');await p.reload();await p.waitForTimeout(600);ck('没走完就刷新，重新弹出',(await st(p)).open);await p.evaluate(()=>{S.time=9000;save()});await p.reload();await p.waitForTimeout(600);ck('放了几小时再刷新，仍弹出',(await st(p)).open);
 await pick(p,'金','拳');await go(p);await p.reload();await p.waitForTimeout(600);let r=await st(p);ck('走完再刷新，不再弹，灵根根骨都在',!r.open&&r.r==='金'&&r.g==='拳',r);
 const life=async(qc,f)=>{await p.evaluate(([qc])=>{for(const k of ['lgcc','ggcc','dingti'])S.meta.perks[k]=1;S.bt=4;S.jie={0:1,1:1,2:1,3:1,4:1};S.root=['火','水'];S.gu=['剑','腿'];S.rootP={火:3};S.guP={剑:2};S.gw=null;gwS().gy={腿:1};S.xp.cult=xpT('cult')[98];S.lhSet=null;recalc();S.root=['火','水'];if(!canAsc()||rebirth({qc,inh:[]})===false)throw Error('没转成');S.view='cult';rudao()},[qc]);await p.waitForTimeout(50);return f()};
 await life('lg:火',async()=>{ck('灵根传承：火卡上有标记，别的没有',await p.evaluate(()=>[...document.querySelectorAll('.rdc:has(.rdf)')].map(x=>x.dataset.rd).join())==='e:火');await pick(p,'火','掌');await go(p);r=await st(p);ck('挑了就带提纯',!r.open&&r.rp.火===3&&r.r==='火'&&r.g==='掌',r)});
 await life('lg:火',async()=>{await pick(p,'水','掌');await go(p);ck('没挑传承那一系，先提醒',(await st(p)).open&&/火灵根提纯 3 次/.test(await p.innerText('#rd')));await p.click('[data-rd="back"]');ck('回去改，挑的还在',await p.evaluate(()=>document.querySelectorAll('.rdc.on').length===2));await go(p);await p.click('[data-rd="skip"]');r=await st(p);ck('不带了：什么都不留',!r.open&&r.r==='水'&&!Object.keys(r.rp).length,r)});
 await life('gg:剑',async()=>{await pick(p,'金','剑');await go(p);r=await st(p);ck('根骨传承：带淬骨',!r.open&&r.gp.剑===2,r)});
 await life('gg:剑',async()=>{await pick(p,'金','拳');await go(p);await p.click('[data-rd="skip"]');r=await st(p);ck('根骨传承没挑：不带，也不会以后添剑门时冒出来',!r.gp.剑,r)});
 await life('tz:腿',async()=>{await pick(p,'金','腿');await go(p);r=await st(p);ck('根骨圆满传承：已圆满',!r.open&&r.gy.腿===1,r)});
 await life('tz:腿',async()=>{await pick(p,'金','拳');await go(p);await p.click('[data-rd="skip"]');r=await st(p);ck('根骨圆满没挑：不带',!r.gy.腿,r)});
 await p.evaluate(()=>{S.gw=gwS();S.gw.dt=1});
 await p.evaluate(()=>{S=freshLife(S.meta);newFate();S.fixTi='daoti';fateFix();rudao()});await pick(p,'金','拳');await go(p);r=await st(p);ck('先天道体传承：四门都通',r.g==='拳掌腿剑'&&await p.evaluate(()=>S.gw.dt===1),r)},
/* 老存档从 localStorage 真读 */
async()=>{const p=await open(),load=async o=>{await p.evaluate(o=>{NOSAVE=true;const s=freshLife(freshMeta());Object.assign(s,{sv:'0.217.0',root:['火','水','土'],gu:['拳','剑'],daohao:'老道长',tested:3,time:90000,bt:2,mi:{r:'',g:''},rr:2,rb:2});s.xp.cult=xpT('cult')[44];s.meta.lastVer='0.217.0';s.meta.tj=o.tj||{};delete o.tj;Object.assign(s,o);localStorage.clear();localStorage.setItem(KEY,JSON.stringify(s))},o);await p.reload();await p.waitForTimeout(700);return {...await st(p),fail:await p.evaluate(()=>!!LOADFAIL),note:await p.evaluate(()=>((S.meta.migNote||{}).rows||[]).map(x=>x[1]).join('｜'))}};
 let r=await load({});ck('老存档：灵根、根骨、道号都不动，不弹这一页，说明写从下一世起',!r.fail&&!r.open&&r.r==='火水土'&&r.g==='拳剑'&&r.n==='老道长'&&/下一世起/.test(r.note)&&!/逆命/.test(r.note),r);
 r=await load({ni:'天弃之人',root:['金','木','水','火','土'],gu:['掌'],tj:{天弃之人:{l:1,n:1},离火剑心:{l:1,n:2}}});const q=await p.evaluate(()=>{const c=Object.values(tongmaiCost().items),t=tjLu();return {c,g:GROW.tongmai.n,t,x:niTxt(),ok:CHAL.find(x=>x.id==='ni1').ok()}});
 ck('带着旧逆命：照旧规矩，材料不加倍，成就照认',!r.fail&&r.ni==='天弃之人'&&!r.nb&&q.c[0]===q.g&&q.ok&&/五灵根/.test(q.x)&&/不加倍/.test(r.note),[r,q]);ck('天机录照旧写停用的密令当年给过什么',/离火剑心/.test(q.t)&&/灵根 火/.test(q.t),q.t);
 r=await load({tested:1,bt:0,time:60,daohao:'半途'});ck('旧开局走到一半：直接走新页，道号留着',r.open&&await p.inputValue('#rdN')==='半途',r);await pick(p,'土','掌');await go(p);r=await st(p);ck('走完是一系一门',r.r==='土'&&r.g==='掌'&&r.t===3,r);
 r=await load({tested:1,bt:0,time:60,ni:'身无长物',root:['金','木','水','火','土'],gu:['掌'],gold:0});ck('旧开局立过逆命、没走完：照新规矩定一系一门',r.open&&r.ni==='身无长物'&&r.nb===2&&r.r.length===1&&r.g.length===1,r);
 r=await load({tested:0,bt:0,time:9000});ck('早就在玩、只是没记过仪式的老档不弹',!r.open&&r.r==='火水土',r)},
/* 名字与旧文字 */
async()=>{const p=await open();const t=await p.evaluate(()=>[1,2,3,4,5].map(n=>{S.root=ELS.slice(0,n);return rootName()}).join());ck('灵根名',t==='单灵根,双灵根,三灵根,四灵根,五行灵根',t);
 const s=await p.evaluate(()=>{const o=[];PERKS.forEach(x=>{if(!x.hide)o.push(x.d(1))});for(const i in ITEMS)o.push(typeof ITEMS[i].d==='string'?ITEMS[i].d:'');S.bt=4;S.jie={4:1};S.root=['火'];o.push(guideSec(),lhConfirm());return o.join('\n').match(/测灵|验骨|字义|心念感应|(?<!洞)天灵根|伪灵根|重测/g)});ck('玩家看得到的说明里没有旧字眼',!s,s)}];
await Promise.all(jobs.map(async(f,i)=>{try{await f()}catch(e){bad++;console.log('FAIL 第',i+1,'组中断',e.message.split('\n').slice(0,3).join(' '))}}));
ck('没有脚本报错',!errs.length,errs);await br.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
