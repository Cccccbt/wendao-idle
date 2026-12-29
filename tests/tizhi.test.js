/* 体质的计数和说明跟着规格 27：见闻录「后天体质」按能炼的三种计、炼齐圆满；老档旧体质不倒扣；事迹消息金丹起、只报还有用的；首领本源说明
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/tizhi.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage(),errs=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;const o={};
 S=freshLife(freshMeta());S.root=['火'];S.gu=['拳','剑'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;
 /* 所有事迹做满 */
 Object.assign(S.st,{swingW:1e6,jyz:1e5,shock5:999,det:999,suibing:999,pois10:999});for(const k of ['alch','herb','wood','mine','fu','zhen'])S.st.acts[k]=1e5;for(const e of ELS)S.st.elKills[e]=1e3;S.bsm={hanshan:1e5};S.xp.ti=xpT('ti')[98];
 const msgs=()=>LOG.map(x=>JSON.stringify(x)).filter(x=>/事迹已做满/.test(x));
 const desc=()=>['huwang','gujiang','yanlong','xuanwu','tianmozun'].map(m=>rTx(ITEMS['by_'+m].d));
 o.d=[];for(const bt of [0,1,2,3,4]){S.bt=bt;LOG.length=0;bodyCheck();o['m'+bt]=msgs();o.d.push(desc())}
 LOG.length=0;bodyCheck();o.again=msgs().length;
 /* 金丹把三种炼成 */
 S.bt=2;const row=()=>colRows().find(x=>x[0]==='hz');S.guP={拳:2};for(const id of TZBAIYI)add('by_'+TZREQ[id][1],GROW.tzBy);
 colRec();o.r0=row().slice(2,4);for(const id of TZBAIYI)growAct('tz:'+id);colCheck();o.r1=row().slice(2,4);o.done=!!S.meta.colc.hz;
 S.view='codex';CXPG='sum';force=dirty=true;render();o.ui=[...document.querySelectorAll('.fig')].map(e=>e.innerText).find(t=>/^后天体质/.test(t));
 o.dingti=PERKS.find(p=>p.id==='dingti').d(1);return o});
ck('炼气、筑基不报事迹',!r.m0.length&&!r.m1.length,[r.m0,r.m1]);
const t=r.m2.join('\n');
ck('金丹报五条：三种百艺可炼成，拳、剑圆满；没通的掌、腿和没用的四种不报',r.m2.length===5&&['丹心','灵瞳','玲珑符心','拳门根骨圆满','剑门根骨圆满'].every(n=>t.includes(n))&&!/雷霆|焚炎|九阴|青木|金刚|天生神力|五行灵体|掌门根骨|腿门/.test(t),r.m2);
ck('报过的不再报',!r.m3.length&&!r.m4.length&&!r.again,[r.m3,r.m4,r.again]);
ck('首领本源的说明不再写「炼特殊体质」，没到的境界不提',r.d.flat().every(x=>!/特殊体质/.test(x))&&!/圆满|炼成/.test(r.d[1].join())&&!/通脉/.test(r.d[0].join())&&/灵瞳/.test(r.d[2][0])&&r.d[4][4].includes('先天道体')&&!r.d[4][4].includes('炼特殊'),r.d);
ck('见闻录体质总数三种，炼齐圆满',r.r0.join()==='0,3'&&r.r1.join()==='3,3'&&r.done&&/3 · 本世 3/.test(r.ui)&&/圆满/.test(r.ui),r);
ck('体质传承说明',/根骨圆满/.test(r.dingti),r.dingti);
/* 老存档从 localStorage 真读 */
for(const [nm,bodies,want] of [['两种旧的加一种百艺',['jiangu','leiti','danxin'],[3,5]],['十一种全有',null,[11,11]]]){
 await pg.evaluate(b=>{NOSAVE=true;const ids=b||Object.keys(HOUTZ);S.bodies=[...ids];S.body2=ids[0];S.body=null;S.meta.codex.hz=Object.fromEntries(ids.map(i=>[i,1]));S.meta.colc={};S.bt=2;S.sv='0.208.0';S.meta.lastVer='0.208.0';S.saved=Date.now();localStorage.clear();localStorage.setItem(KEY,JSON.stringify(S))},bodies);
 await pg.reload();await pg.waitForTimeout(800);
 const d=await pg.evaluate(()=>{NOSAVE=true;colCheck();return {r:colRows().find(x=>x[0]==='hz').slice(2,4),n:S.bodies.length,done:!!S.meta.colc.hz}});
 ck('老存档'+nm+'：收集数不降也不超过总数',d.r.join()===want.join()&&d.n===want[0]&&d.done===(want[0]===want[1]),d)}
/* 暗藏道号的线索：化神或轮回过才给，差哪样写哪句，不写出道号 */
const h=await pg.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;const see=()=>{colRec();S.view='codex';CXPG='sum';force=dirty=true;render();return [...document.querySelectorAll('.cxhint')].map(e=>e.textContent.trim())};
 S=freshLife(freshMeta());S.tested=3;S.root=['火'];S.gu=['拳'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=3;S.dao=['wanyao'];S.meta.ach.zhuji=1;const early=see();
 S.bt=4;S.meta.ach.huashen=1;const late=see(),page=document.querySelector('#view').innerText;
 S.bt=0;S.meta.lives=2;const again=see();S.dao=['nitian'];S.meta.ach.niming1=1;const one=see();S.meta.ach.niming2=1;return {early,late,again,one,none:see(),page:/天弃之人|身无长物/.test(late.join()+page)}});
ck('元婴第一世没有线索',!h.early.length,h.early);
ck('化神、轮回后三句，不写出道号',h.late.length===3&&h.again.length===3&&!h.page,h);
ck('拿到的那句撤掉',h.one.length===1&&/白手问道/.test(h.one[0])&&!h.none.length,h);
ck('无报错',!errs.length,errs);await br.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
