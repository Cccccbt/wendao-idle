/* 回归：奇缘（v0.126.0，规格 29）——弹窗奇遇已删、七条走到终点、保底、技艺页卷轴、通灵兽蛋、老存档补道心
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/qiyu.test.js（SHOT=目录 时顺便截图） */
const {chromium,devices}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const boot=`S.root=['金'];S.tested=3;S.meta.hg={i:99,off:true,done:true};S.meta.sg.off=true;$('#modal').hidden=true;S.bt=2;S.jie={0:1,1:1};for(const k in SK)S.xp[k]=(k==='cult'?XPC:XPT)[k==='cult'?49:59];S.gold=5e4;recalc();S.hp=maxHp();`;
/* 1. 规则：七条全走通 */
{const pg=await br.newPage({viewport:{width:1600,height:900}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(600);
 const r=await pg.evaluate(b=>{NOSAVE=true;eval(b);const o={old:['EVENTS','evTick','evOrb','evPick'].filter(n=>{try{return eval('typeof '+n)!=='undefined'}catch(e){return false}}),dom:!!document.querySelector('#qyb,#qyp'),q:{}};
  const R=Math.random;
  for(const q of QYC){const w=o.q[q.id]={};const k='qy_'+q.id,act={sk:q.sk,gear:q.gear};
   if(S.qy)delete S.qy[q.id];if(S.pity)delete S.pity[k];/* 同一门技艺的奇缘会一起攒，前一条滚的时候可能顺带滚出这条 */
   /* 等级不够不攒 */const sk=qySk(q),x0=S.xp[sk];S.xp[sk]=0;qyRoll(act);w.lock=!(S.qy||{})[q.id]&&!(S.pity||{})[k];S.xp[sk]=Math.max(x0,xpT(sk)[q.lv]);S.bt=Math.max(S.bt,LVCAP.findIndex(c=>q.lv<=c));
   Math.random=()=>.999999;let n=0;while(!S.qy[q.id]&&n<2000){qyRoll(act);n++}w.n=n;Math.random=R;w.popOpen=!$('#modal').hidden;w.star=/^★ 奇缘/.test(LOG[0].m);
   const b0={...B};let g=0;
   while(!S.qy[q.id].done&&g++<9){const st=qyStep(q.id);if(g===2){const c=JSON.parse(JSON.stringify(S.qy[q.id]));w.keep=JSON.stringify(c)===JSON.stringify(S.qy[q.id])}
    if(st.need){S.bt=4;S.xp.shen=XPT[85];if(qyWhy(q.id)){w.stuck=qyWhy(q.id);break}qyGo(q.id)}
    else if(st.cost){for(const i in st.cost)S.bank[i]=st.cost[i];qyGo(q.id);if(Object.keys(st.cost).some(i=>S.bank[i]))w.cost='没扣'}
    else if(st.wait){S.time+=st.wait;qyCheck()}
    else if(st.cnt){if(q.id==='danfang')S.st.acts.alch=(S.st.acts.alch||0)+st.n;else if(q.sk==='cult')S.st.acts.cult=(S.st.acts.cult||0)+st.n;else S.meta.st.kills+=st.n;qyCheck()}
    else if(st.fight){qyGo(q.id);w.mon=curMon()&&curMon().id;win(curMon())}}
   w.done=!!S.qy[q.id].done;w.pop=!$('#modal').hidden&&!ZCQY[q.id];$('#modal').hidden=true;recalc();w.b=Object.keys(q.b).filter(x=>!(B[x]-(b0[x]||0)>q.b[x]-.021));w.items=Object.keys(q.items).filter(i=>!has(i))}
  o.gf=S.gf.includes('leiyin');o.zc=['zc_canmeng','zc_lingshe'].map(x=>S.gear.some(g=>g.b===x));
  /* 遗骸的功法：先换到惊鸿步的给雷音；雷音在身的给惊鸿步；两部都有给灵晶 */
  const y=l=>{S.gf=S.gf.filter(x=>!['leiyin','jinghong'].includes(x)).concat(l);S.bank.lingjing=0;S.qy.yihai={s:2,t0:0,b0:0};qyAdv('yihai');return [S.gf.includes('leiyin'),S.gf.includes('jinghong'),S.bank.lingjing||0]};
  o.y=[y([]),y(['jinghong']),y(['leiyin']),y(['leiyin','jinghong'])];
  o.vault=SECTS.every(s=>s.gf.includes('jinghong'));
  /* 兽蛋 */S.beasts=[];S.meta.codex.mons.huoling=1;['fu_ys1','fu_ys2','fu_ys3','fu_ys4','fu_ys5','fu_yushou'].forEach(k=>S.bank[k]=0);S.bank.fu_ys3=1;useItem('tongling_egg');o.egg=document.querySelectorAll('[data-hatch]').length;document.querySelector('[data-hatch="huoling"]').click();o.bst=S.beasts.map(b=>[b.sp,b.tier]);o.eggLeft=has('tongling_egg');o.eggDex=dexList().some(x=>x.i==='tongling_egg')&&dexGot('tongling_egg');
  /* 炉心丹 */S.bank.luxindan=1;const x0=B.xp_all||0;const lxA=S.act;S.act={sk:'herb',id:'h1'};useItem('luxindan');recalc();o.lx=(B.xp_all||0)-x0;S.act=lxA;
  colRec();o.col=[...colRows().find(r=>r[0]==='qy').slice(2,4),QYC.length];
  o.orph=QYC.flatMap(q=>[...Object.keys(q.items).map(i=>'i:'+i),...(ZCQY[q.id]?['g:'+ZCQY[q.id]]:[])]).filter(k=>!MAI.i[k].some(e=>e.t.startsWith('q:')));return o},boot);
 ck('弹窗奇遇和小球已删',!r.old.length&&!r.dom,[r.old,r.dom]);
 for(const id in r.q){const w=r.q[id];ck(`${id}：等级不够不触发、保底 600、不弹窗、走到终点、加成和物品到账`,w.lock&&w.n===600&&!w.popOpen&&w.star&&w.done&&!w.pop&&!w.stuck&&!w.cost&&!w.b.length&&!w.items.length,w)}
 ck('专属对手各是各的',r.q.dongfu.mon==='qy_guard'&&r.q.qianshi.mon==='qy_xinmo'&&r.q.yihai.mon==='qy_dongyao');ck('珍藏照给',r.zc.every(Boolean)&&r.gf,r.zc);
 ck('遗骸给还没有的那部，都有改给灵晶',JSON.stringify(r.y)==='[[true,false,0],[true,true,0],[true,true,0],[true,true,20]]',r.y);ck('惊鸿步各宗藏经阁可换',r.vault);
 ck('兽蛋选种孵化成灵兽阶，图鉴有一格',r.egg>0&&JSON.stringify(r.bst)==='[["huoling",1]]'&&!r.eggLeft&&r.eggDex,r);ck('炉心丹全部经验 +5%',Math.abs(r.lx-.05)<1e-6,r.lx);
 ck('见闻录奇缘全收齐',r.col[0]===r.col[2]&&r.col[1]===r.col[2],r.col);ck('终点物品都在脉络里',!r.orph.length,r.orph);ck('规则部分无报错',!errs.length,errs);await pg.close()}
/* 2. 老存档：每件 3 点，小加成每 1% 折 2 点，读两次不重发 */
{const pg=await br.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(600);
 const r=await pg.evaluate(b=>{eval(b);S.sv='0.124.0';delete S.v29;S.gf.push('leiyin');S.st.kills=9;S.meta.daoxin=100;S.ev={done:{qiren:1,yihai:1,danfang:1},next:9,pend:'xinmo'};S.evb={burnRed:.05,xp_shen:.03};NOSAVE=true;const a=readSave(JSON.stringify(S)),c=readSave(JSON.stringify(a));return {dx:a.meta.daoxin,dx2:c.meta.daoxin,evb:a.evb,gf:a.gf.includes('leiyin'),txt:JSON.stringify(a)}},boot);
 ck('老存档：3 件 +9，8% 小加成 +16，只补一次，奖励保留',r.dx===125&&r.dx2===125&&r.gf&&r.evb.burnRed===.05,{...r,txt:0});ck('变更说明写了折算',/遇过 3 件，\+9/.test(r.txt),r.txt.slice(0,200));ck('迁移无报错',!errs.length,errs);await pg.close()}
/* 3. 界面：卷轴和三步进度 */
for(const [nm,o] of [['1600',{viewport:{width:1600,height:900},deviceScaleFactor:2}],['900',{viewport:{width:900,height:800}}],['390',devices['iPhone 13']]]){
 const cx=await br.newContext({...o,defaultBrowserType:undefined}),pg=await cx.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(600);
 const go=v=>pg.evaluate(v=>{$('#modal').hidden=true;S.view=v;force=dirty=true;render();scrollTo(0,0)},v),cls=()=>pg.evaluate(()=>{const b=$('#qyi');return b.hidden?null:b.className.split(' ')[1]});
 await pg.evaluate(b=>{eval(b);S.qy={};S.pity={};S.bank.linggu=12;S.bank.huichun=100;force=dirty=true},boot);
 const c={};for(const k of ['wood','mine','yushou','combat','farm','bank','cult']){await go(k);await pg.waitForTimeout(150);c[k]=await cls()}
 ck(nm+' 卷轴：没有的灰、有的未开启、非技艺页不显示',c.wood==='no'&&c.farm==='no'&&c.mine==='off'&&c.yushou==='off'&&c.combat==='off'&&c.cult==='off'&&c.bank===null,c);
 await go('yushou');await pg.waitForTimeout(500);
 if(!o.hasTouch){await pg.locator('#qyi').hover();await pg.waitForTimeout(700);const t=await pg.evaluate(()=>[...document.querySelectorAll('[role=tooltip],#tip,.tip')].filter(e=>e.offsetParent!==null||e.getBoundingClientRect().height>0).map(e=>e.innerText).join('|'));ck(nm+' 悬停写几级开启，不说名字',/？？？ · 御兽 15 级起/.test(t)&&!/幼兽/.test(t),t);if(SHOT)await pg.screenshot({path:`${SHOT}/未开启-悬停-${nm}.png`});await pg.mouse.move(5,300)}
 await pg.evaluate(()=>{S.pity.qy_youshou=599;qyRoll({sk:'yushou'});dirty=true});await pg.waitForTimeout(400);ck(nm+' 遇到后亮起、不弹窗',await cls()==='on'&&await pg.locator('#modal').isHidden());
 const hit=()=>o.hasTouch?pg.locator('#qyi').tap():pg.locator('#qyi').click();await hit();await pg.waitForTimeout(400);
 ck(nm+' 点开是三步进度',await pg.locator('#qyx .qys li').count()===3&&await pg.locator('#qyx .qys li.cur').count()===1);
 await pg.locator('#qyx [data-qy="youshou"]').click();await pg.waitForTimeout(400);const s=await pg.evaluate(()=>[S.qy.youshou.s,S.bank.huichun,$('#qyx .cur').innerText,document.documentElement.scrollWidth-innerWidth]);ck(nm+' 推进一步，扣回春丹 50，无横向溢出',s[0]===1&&s[1]===50&&/灵谷 12\/40/.test(s[2])&&s[3]<=0,s);
 if(SHOT){await pg.mouse.move(5,300);await pg.waitForTimeout(400);await pg.screenshot({path:`${SHOT}/三步进度-${nm}.png`})}
 await pg.evaluate(()=>save());await pg.reload();await pg.waitForTimeout(800);ck(nm+' 重进进度还在',await pg.evaluate(()=>S.qy.youshou&&S.qy.youshou.s)===1);
 await go('yushou');await pg.waitForTimeout(200);await hit();await pg.waitForTimeout(200);if(await pg.locator('#qyx .qys').count())await hit();await pg.waitForTimeout(300);ck(nm+' 再点收起',await pg.locator('#qyx .qys').count()===0);
 ck(nm+' 无报错',!errs.length,errs);await cx.close()}
await br.close();console.log(bad?`${bad} 项失败`:'全部通过');process.exit(bad?1:0)})();
