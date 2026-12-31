/* 大招残卷和参悟（规格 65 第七节）：首领、妖王头一回打赢得残卷，本路一招练到五层再参悟；老存档补残卷、旧五行灭绝换成大招。
   老存档那几条从 localStorage 真读。用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/dazhao.test.js（SHOT=目录 出图） */
const {chromium}=require('playwright');const U=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log((ok?'ok   ':'FAIL ')+n+(ok?'':' '+JSON.stringify(x)))};
(async()=>{const b=await chromium.launch(),er=[];const page=async(raw,o)=>{const c=await b.newContext({viewport:{width:1500,height:1000},deviceScaleFactor:SHOT?2:1,...o}),p=await c.newPage();p.on('pageerror',e=>er.push(e.message));
  if(raw){await p.goto(U.replace('index.html','README.md'));await p.evaluate(r=>localStorage.setItem('wendao-full-v5',r),raw)}await p.goto(U);await p.waitForTimeout(500);return p};
const p=await page();
const r=await p.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;const o={};
 S=freshLife(freshMeta());resetC();S.root=['火','水'];S.gu=['拳'];S.tested=3;recalc();const vis=()=>{S.view='zs';const d=document.createElement('div');d.innerHTML=vZs();return [...d.querySelectorAll('[data-dzwu]')].map(e=>[e.dataset.dzwu,!e.disabled])};
 o.v0=vis();const kill=(id,x)=>{const m={...MONM[id],...x};S.act={sk:'combat',id};C.mon=m;C.dmgBy={fa:1};win(m)};
 cjWin({...MONM.huwang,war:1});o.war=S.bank.cj_jx||0;kill('huwang');o.a=S.bank.cj_jx;kill('huwang');o.b=S.bank.cj_jx;o.v1=vis();
 S.spl=['huoqiu'];S.shm.huoqiu=MOVEXP[5]-1;dzWu('d9_火');o.no=S.spl.length;S.shm.huoqiu=MOVEXP[5];o.v2=vis();dzWu('d9_火');o.yes=S.spl.includes('d9_火')&&!S.bank.cj_jx;dzWu('d9_水');o.noroot=S.spl.includes('d9_水');
 kill('gujiang');S.bank.cj_jx--;S.bt=2;kill('yanlong');S.bank.cj_jx++;o.yl=[S.bank.cj_jx,S.bank.cj_ww];o.v3=vis().map(x=>x[0]);S.gu=[...MENS];S.spl.push('bengquan','kaishan','saotang','liuyun');['bengquan','kaishan','saotang'].forEach(i=>S.shm[i]=MOVEXP[5]);dzWu('dz_ww');o.ww0=S.spl.includes('dz_ww');S.shm.liuyun=MOVEXP[6];dzWu('dz_ww');o.ww1=S.spl.includes('dz_ww')&&!S.bank.cj_ww;
 S.bt=3;kill('xuanwu');o.xw=[S.bank.cj_jx,S.bank.cj_wx];S.bt=4;kill('tianmozun');YW.forEach(y=>{S.act={sk:'yw',id:y.id};const m={...MONM[y.id]};C.dmgBy={fa:1};C.mon=m;win(m);S.act={sk:'yw',id:y.id};C.mon=m;win(m)});o.all=S.bank.cj_jx;
 o.trade=['cj_jx','cj_ww','cj_wx'].every(noTrade);o.f=!('cj' in freshLife(S.meta))||!Object.keys(freshLife(S.meta).cj||{}).length;o.mai=['cj_jx','cj_ww','cj_wx'].map(i=>[rOf('i:'+i),MAI.i['i:'+i].length,MAI.o['i:'+i].length]);o.got=['cj_jx'].map(i=>gotKind({k:'i',x:i}));return o});
ck('没得过残卷，招式页不列大招',!r.v0.length,r.v0);ck('宗门战里打赢的不算',r.war===0,r.war);ck('头一回打赢炼气首领得一份，再赢不再给',r.a===1&&r.b===1,[r.a,r.b]);
ck('得过以后只列有灵根根骨的那几路，条件没齐按钮是灰的',JSON.stringify(r.v1.map(x=>x[0]).sort())===JSON.stringify(['d9_拳','d9_水','d9_火'].sort())&&r.v1.every(x=>!x[1]),r.v1);
ck('差一点熟练悟不了，满五层就亮、悟了扣残卷',r.no===1&&r.v2.some(x=>x[0]==='d9_火'&&x[1])&&r.yes,r);ck('没有的那份残卷悟不了别路',!r.noroot);
ck('金丹首领另给万武归宗残卷，金丹起才列万武归宗，五行灭绝还不列',r.yl[0]===2&&r.yl[1]===1&&r.v3.includes('dz_ww')&&!r.v3.includes('dz_wx'),[r.yl,r.v3]);
ck('万武归宗要四门各一招五层',!r.ww0&&r.ww1,r);ck('元婴首领另给五行灭绝残卷',r.xw[1]===1,r.xw);ck('五首领五妖王一共十份（用掉一份剩九）',r.all===9,r.all);
ck('残卷不能买卖，转世清零，脉络有来有去',r.trade&&r.f&&r.mai.every(x=>x[1]&&x[2])&&JSON.stringify(r.mai.map(x=>x[0]))==='[0,2,3]'&&r.got[0]==='残卷',r);
/* 老存档 */
const mk=await p.evaluate(()=>{const mk=f=>{S=freshLife(freshMeta());S.bt=3;S.tested=3;S.root=[...FA5];S.gu=['拳'];S.spl=['huoqiu'];S.spells=['huoqiu'];S.spn=[1];const o=JSON.parse(JSON.stringify(S));o.sv='0.208.3';o.v=o.v||5;delete o.v210;delete o.cj;f(o);return JSON.stringify(o)};
 return {a:mk(o=>{o.spl=['huoqiu','wuxingmie'];o.shm={huoqiu:500,wuxingmie:777};o.spells=['huoqiu','wuxingmie'];o.spn=[1,3];o.presets[0]={n:'x',spells:['wuxingmie'],spn:[2],eq:{},gfe:{}};o.kills={huwang:3,yanlong:1,xuanwu:2,yw_lang:1}}),b:mk(o=>{o.bank.mj_wuxingmie=1;o.kills={huwang:1,xuanwu:1}}),c:mk(o=>{o.bank.mj_wuxingmie=1})}});
const rd=async raw=>{const q=await page(raw),f=()=>q.evaluate(()=>({f:typeof LOADFAIL!=='undefined'&&LOADFAIL,spl:S.spl,spells:S.spells,spn:S.spn,shm:S.shm.dz_wx,ps:S.presets[0]&&S.presets[0].spells,b:['cj_jx','cj_ww','cj_wx'].map(i=>S.bank[i]||0),mj:S.bank.mj_wuxingmie||0,old:JSON.stringify(S).includes('wuxingmie'),n:((S.meta.migNote||{}).rows||[]).filter(x=>x[0]==='0.210.0').map(x=>x[1])}));
 const x=await f();await q.evaluate(()=>writeSave(S));await q.goto(U+'?2');await q.waitForTimeout(400);x.again=JSON.stringify((await f()).b);await q.context().close();return x};
const a=await rd(mk.a),c1=await rd(mk.b),d=await rd(mk.c);
ck('学过五行灭绝的：换成大招，熟练、合并的招位、方案都留着',!a.f&&a.spl.includes('dz_wx')&&a.shm===777&&a.spells[1]==='dz_wx'&&a.spn[1]===3&&a.ps[0]==='dz_wx'&&!a.old,a);
ck('打赢过几只补几份，学过五行灭绝的不补它的残卷，读两次一样',a.b.join()==='4,1,0'&&a.again===JSON.stringify(a.b)&&a.n.length>=2,a);
ck('秘籍换残卷，和首领那份不重复给',c1.b.join()==='2,0,1'&&!c1.mj&&d.b.join()==='0,0,1'&&!d.mj&&!d.old,[c1,d]);
if(SHOT){const s=await page();await s.evaluate(()=>{NOSAVE=true;S=freshLife(freshMeta());S.bt=2;S.tested=3;S.root=['火','水'];S.gu=['拳','剑'];S.meta.hg={i:99,off:true,done:true};S.spl=['huoqiu','bengquan','bingzhui'];S.spells=['huoqiu'];S.spn=[1];S.shm={huoqiu:MOVEXP[5]+10,bengquan:MOVEXP[3]+20,bingzhui:MOVEXP[2]};S.kills={huwang:12,gujiang:12};S.cj={huwang:1,gujiang:1,yanlong:1};S.bank.cj_jx=2;S.bank.cj_ww=1;recalc();S.view='zs';force=dirty=true;render();$('#modal').hidden=true});await s.waitForTimeout(600);let i=0;for(const e of await s.$$('.fig:has([data-dzwu])'))await e.screenshot({path:SHOT+`/canwu-${i++}.png`});
 await s.evaluate(()=>{S.view='bank';sel='cj_ww';force=dirty=true;render()});await s.waitForTimeout(500);await s.screenshot({path:SHOT+'/canwu-bank.png'})}
/* 挂在身上的大招和两个合招凑了几种，都有带图标的小标，悬停里没有没填上的空 */
{const s=await page();const r=await s.evaluate(()=>{NOSAVE=true;S=freshLife(freshMeta());S.bt=4;S.tested=3;S.root=[...ELS];S.gu=[...MENS];S.spl=['fentianhuo','pojun','dz_wx','dz_ww'];S.spells=[...S.spl];S.spn=[1,1,1,1];recalc();S.hp=maxHp();S.act={sk:'combat',id:'tianmozun'};resetC();for(let i=0;i<60&&!C.mon;i++)combat(.05);S.hp=maxHp();
 const L=()=>fxList('p').filter(x=>/^d[9z]_/.test(x.k)),none=(C.d9=null,C.dzS=null,L().length),t=C.ft||0;C.d9={shui:t+5,sw:1,teng:t+3,tk:0,tu:t+4,tuN:1.6,jin:2,quan:t+3,zhang:{left:1,acc:999},tui:t+4,jian:{n:5,left:2}};C.dzS={wx:new Set(['火']),ww:new Set(['拳','掌'])};
 const l=L();return {none,k:l.map(x=>x.k).sort().join(),ic:new Set(l.map(x=>fxIc(x.i,x.g))).size,bad:l.filter(x=>/undefined|NaN|\{/.test(fxChip('p',x)+TIPS.fx('p.'+x.k))).map(x=>x.k)}});
 ck('大招挂在身上时有小标：八个单修、两个合招，图标各不相同，没放时一个不出',!r.none&&r.k.split(',').length===10&&r.ic===10&&!r.bad.length,r);await s.close()}
{const p=await b.newPage();await p.goto(process.env.URL||'http://localhost:8765/index.html');await p.waitForTimeout(500);const r=await p.evaluate(()=>{NOSAVE=true;S.bt=4;C.ft=0;C.chill=3;const wx=SPLM.dz_wx,as=(sp,el)=>{C.d9={shui:9,tu:9,tuN:1.5};HITSP=sp?Object.create(sp,{el:{value:el}}):null;HITBS=0;const k=d9Up('fa');HITSP=null;return [k>1,!!C.d9.tuUse]},t=[4,2].map(b=>{S.bt=b;return ['水','土'].map(p=>/五行灭绝/.test(d9Txt(p)))});S.bt=4;return {t,d:[as(wx,'水'),as(wx,'土')],n:[as(SPLM.hanbing,'水'),as(SPLM.shanbeng,'土')]}});
 ck('凝冰成刃、磐石势不放大五行灭绝，势也不被它用掉；普通水法土法照旧',JSON.stringify(r.d)==='[[false,false],[false,false]]'&&JSON.stringify(r.n)==='[[true,false],[true,true]]',r);ck('说明里写了五行灭绝不算，没到元婴不提',JSON.stringify(r.t)==='[[true,true],[false,false]]',r.t);await p.close()}
ck('页面无报错',!er.length,er.slice(0,4));await b.close();console.log(bad?bad+' 项没过':'全过');process.exit(bad?1:0)})();
