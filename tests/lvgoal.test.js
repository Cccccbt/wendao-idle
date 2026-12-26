/* v0.168.0 任选等级看还要做几次：推算和实跑一致（各技艺、各境界、含帮手），弹窗和效率框真点，练到圆满，老队列照旧
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/lvgoal.test.js */
const {chromium,devices}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok&&!process.env.V?'':JSON.stringify(x))};
const setup=()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.gold=1e9;S.orders=[];
 window.SET=(bt,lv)=>{stop();S.bt=bt;for(const k in SK)S.xp[k]=xpT(k)[lv-1]+3;S.mxp={};S.pups=[];S.queue=[];S.pend=[];S.goal=null;S.qBack=null;S.qEnd='stop';S.st.acts={};S.meta.lvt={};recalc()};
 window.ACTOF=(sk,last)=>{const l=Object.values(ALLACT).filter(x=>x.sk===sk&&!x.stg&&!x.tool&&!x.pup&&!x.gin&&!x.self&&!x.zbao&&!(x.gear&&GEAR[x.gear].zc)/* 只能有一件的法宝不能连着炼 */&&rAct(x)&&dur(x)<300&&effA(x).xpE>0&&!canDo(x,1));const a=l[last?l.length-1:l.length>>1];for(const i in a&&a.in||{})S.bank[i]=1e8;return a};
 window.GO=(a,g)=>{startGoal(a.id,g);let t=0;while(S.act&&S.goal&&t<4e6){tick(.5);goalTick();t+=.5}return {n:S.st.acts[a.id]||0,t}}};
const errs=[],open=async o=>{const p=await (await br.newContext(o)).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(800);await p.evaluate(setup);return p};
const pg=await open({viewport:{width:1440,height:900},deviceScaleFactor:SHOT?2:1});
const SKS=['cult','ti','fa','shen','herb','wood','mine','alch','forge','fu','zhen','kui','yushou'];
for(const help of [0,1]){const r=await pg.evaluate(([SKS,help])=>{const out=[];for(const sk of SKS)for(const [bt,lv,to] of [[0,8,13],[1,24,29],[1,38,'max'],[2,45,49]]){if(help&&bt!==1)continue;SET(bt,lv);const a=ACTOF(sk,1);if(!a||canDo(a))continue;
 if(help){const b=ACTOF(sk,0);if(sk==='cult')continue;const yy=['ti','fa','shen'].includes(sk);S.xp.cult=xpT('cult')[39];S.pups=[{u:9001,kind:yy?'yy':'labor',tier:3,corpse:0,dur:1e9,job:b.id,prog:0,fight:false}]}
 const x=S.xp[sk],P=lvPlan(a,to);if(S.xp[sk]!==x||S.mxp[a.id]!==undefined){out.push([sk,'没还原',9]);continue}
 if(P.n>6000)continue;const R=GO(a,to==='max'?{type:'lv',v:lvCap(sk),full:1}:{type:'lv',v:to});out.push([sk,`${bt}:${lv}→${to}`,P.n,R.n,+(100*(P.n/R.n-1)).toFixed(1),+(100*(P.t/R.t-1)).toFixed(1),+P.help.toFixed(0)])}return out},[SKS,help]);
 const off=r.filter(x=>x[0]!=='alch'&&!(Math.abs(x[2]-x[3])<=1+x[3]*(help?.04:.01)));const al=r.filter(x=>x[0]==='alch'&&Math.abs(x[2]-x[3])>5+x[3]*.25);
 console.log(help?'带帮手':'独自',r.length,'项；最大差',Math.max(...r.filter(x=>x[0]!=='alch').map(x=>Math.abs(x[4]))),'%；炼丹',r.filter(x=>x[0]==='alch').map(x=>x[4]+'%').join(' '));
 ck((help?'带帮手':'独自')+'：推算的次数和实跑一致',r.length>=(help?18:30)&&!off.length&&!al.length,off.concat(al))}
const T=async(p,n,f)=>{const r=await p.evaluate(f);ck(n,r===true,r)};
await T(pg,'练到圆满：经验全满才停；练到上限级刚到就停',()=>{const o=[];for(const full of [0,1]){SET(0,19);const a=ACTOF('herb',1);GO(a,{type:'lv',v:20,...(full?{full:1}:{})});o.push(atCap('herb'),L('herb'))}return JSON.stringify(o)==='[false,20,true,20]'||o});
await T(pg,'老存档的「练到 N 级」照旧',()=>{SET(0,5);const a=ACTOF('herb',1);S.queue=[{id:a.id,g:{type:'lv',v:7}}];nextInQueue();let i=0;while(S.act&&i++<1e5){tick(.5);goalTick()}return L('herb')===7||L('herb')});
await pg.evaluate(()=>{SET(1,24);window._a=ACTOF('alch',1);for(const i in _a.in)S.bank[i]=40;S.view='alch';force=true;render(true);goalModal(_a.id)});
await pg.locator('#agr').fill('32');await T(pg,'滑块选 32 级，次数跟着变',()=>lvPick('alch')===32&&$('#gv_lv').value==='32'&&$('#ago').innerText.includes(fmt(lvPlan(_a,32).n))||$('#agb').innerText);
if(SHOT)await pg.screenshot({path:SHOT+'弹窗.png'});
await pg.locator('[data-agd="1"]').click();await pg.fill('#gv_lv','99');await pg.locator('#gv_lv').press('Tab');await T(pg,'输入超过上限按上限算',()=>lvPick('alch')===lvCap('alch')||lvPick('alch'));
await pg.locator('[data-agd="1"]').click();await T(pg,'再往上一格是圆满',()=>lvPick('alch')==='max'&&/本境圆满/.test($('#agv').innerText)||$('#agv').innerText);
for(const t of ['n','have','item','none','lv']){await pg.locator(`[data-agt=${t}]`).click();if(SHOT&&t==='have')await pg.screenshot({path:SHOT+'凑材料.png'});ck('图标卡 '+t+' 有图标、无 NaN',await pg.evaluate(()=>[...document.querySelectorAll('#agb .fgt')].every(x=>x.querySelector('svg'))&&!/NaN|undefined|Infinity/.test($('#agb').innerText)))}
await pg.locator('[data-qgq]').click();await T(pg,'加入队列的是练到圆满',()=>{const g=S.goal;return !!g&&g.type==='lv'&&g.full===1&&goalTxt(g)==='练到圆满'||[g,S.queue]});
for(const [nm,o] of [['电脑',null],['手机',devices['iPhone 13']]]){const p=o?await open(o):pg;await p.evaluate(()=>{SET(1,24);S.meta.effOpen=true;const a=ACTOF('herb',1);S.view='herb';start(a.id);S.queue=[{id:ACTOF('mine',1).id,g:{type:'lv',v:30}}];force=true;render(true)});await p.waitForTimeout(1300);
 const b=await p.evaluate(()=>[lvPick('herb'),document.querySelector('.lgq').textContent]);await p.locator('[data-lvs="1"]').click();const a=await p.evaluate(()=>[lvPick('herb'),document.querySelector('.lgq').textContent]);ck(nm+' 效率框点加，等级和次数都变',a[0]===b[0]+1&&a[1]!==b[1],[b,a]);
 if(SHOT){await p.screenshot({path:SHOT+nm+'-效率框.png'});if(o){await p.evaluate(()=>goalModal(ACTOF('alch',1).id));await p.waitForTimeout(200);await p.screenshot({path:SHOT+'手机-弹窗.png'})}}
 if(o)ck('手机弹窗不横向溢出',await p.evaluate(()=>{goalModal(ACTOF('fu',1).id);const e=$('#agb');return e.scrollWidth<=e.clientWidth+1}))}
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
