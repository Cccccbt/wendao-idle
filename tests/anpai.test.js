/* v0.216.0 一键安排生产：五个境界的短链、长链真排进队列、真跑完，成品够数、没有一步因为缺料被跳过；界面真点一遍
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/anpai.test.js；SHOT=目录/ 存截图 */
const {chromium,devices}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html',SHOT=process.env.SHOT;
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok&&!process.env.V?'':JSON.stringify(x))};
const setup=()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.gold=1e9;S.orders=[];
 window.SET=(bt,lv)=>{stop();S.bt=bt;for(const k in SK)S.xp[k]=xpT(k)[lv-1]+3;S.mxp={};S.pups=[];S.queue=[];S.pend=[];S.goal=null;S.qBack=null;S.qEnd='stop';S.st.acts={};S.bank={};S.gear=[];S.yf={};S.koSkip={};S.ko=null;S.food=null;S.fq={l:[],on:0,end:'stay',bf:0};
  MAPS.forEach(m=>{if(m.req<=bt)[...m.mons,m.boss].forEach(x=>{S.kills[x]=50;(S.mrec=S.mrec||{})[x]={s:7,ph:0}})});for(const i in ITEMS)if(rOf('i:'+i)<=bt)S.meta.codex.items[i]=1;recalc();force=true};
 /* 跑到队列空；妖兽一碰就倒、人不会死，只看排得对不对 */
 window.RUN=()=>{let t=0;const L0=log,bads=[];log=(s,k)=>{if(/跳过|已停止/.test(s))bads.push(s);L0(s,k)};try{if(!S.act)nextInQueue();while((S.act||S.queue.length)&&t<4e6){const f=S.act&&S.act.sk==='combat';if(f){S.hp=maxHp();S.mp=maxMp();if(C.mon){C.mon.atk=0;if(C.mhp>1)C.mhp=1}}const dt=f?.1:.5;tick(dt);goalTick();t+=dt}}finally{log=L0}return {t,bads}}};
const errs=[],open=async o=>{const p=await (await br.newContext(o)).newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(800);await p.evaluate(setup);return p};
const pg=await open({viewport:{width:1440,height:900},deviceScaleFactor:SHOT?2:1});const T=async(p,n,f,a)=>{const r=await p.evaluate(f,a);ck(n,r===true,r)};

/* 每境界每门百艺挑步数最多、最少的各一样，加一件法宝 */
const r=await pg.evaluate(()=>{const out=[];for(const [bt,lv] of [[0,18],[1,38],[2,58],[3,78],[4,98]]){SET(bt,lv);const pick=[];for(const k of ['alch','forge','fu','zhen']){const l=apList(k).filter(a=>!apOne(a)&&a.lv>(bt?LVCAP[bt-1]:0)).map(a=>{const g=a.out?{type:'have',item:Object.keys(a.out)[0],v:20}:{type:'n',v:1},R=apCalc(a.id,g,true);return {a,g,n:R.steps.length,m:R.miss.length}}).filter(x=>!x.m).sort((x,y)=>x.n-y.n);if(l.length)pick.push(l[0],l[l.length-1]);const w=l.filter(x=>x.a.gear).pop();if(w)pick.push(w)}
 for(const {a,g} of new Set(pick)){SET(bt,lv);const R=apCalc(a.id,g,true),r=qAddBulk(R.q),X=RUN(),got=a.out?S.bank[g.item]||0:S.gear.filter(x=>x.b===a.gear).length;out.push({bt,n:actName(a),step:R.steps.length,pend:r.p,want:g.v,got,est:R.t/60,real:X.t/60,bads:X.bads,left:Object.entries(S.bank).filter(([k,v])=>v>g.v&&k!==g.item).length})}}return out});
r.forEach(x=>console.log('   ',REAL(x.bt),x.n,`${x.step} 步（待排 ${x.pend}）`,`要 ${x.want} 得 ${x.got}`,`估 ${x.est.toFixed(1)} 分，实跑 ${x.real.toFixed(1)} 分`,x.bads[0]||''));function REAL(i){return ['炼气','筑基','金丹','元婴','化神'][i]}
ck(`${r.length} 条链跑完，每步都没因缺料跳过`,r.length>=25&&r.every(x=>!x.bads.length),r.filter(x=>x.bads.length).map(x=>[x.n,x.bads]));ck('成品都够数',r.every(x=>x.got>=x.want),r.filter(x=>x.got<x.want));
ck('估的时间不离谱（斩妖除外的差在三成内）',r.filter(x=>x.est>3&&x.real<x.est*.7||x.real>x.est*1.35).length<=r.length*.2,r.map(x=>[x.n,+(x.real/x.est).toFixed(2)]));

await T(pg,'材料树里没有绕圈，每样产物都排在用它的前面',()=>{SET(4,98);const o=[];for(const k of APSK)for(const a of apList(k)){const R=apCalc(a.id,a.out&&!apOne(a)?{type:'have',item:Object.keys(a.out)[0],v:20}:{type:'n',v:1},true),done=new Set([...R.own.filter(x=>x.have>=0).map(x=>x.k),...R.miss.map(x=>x.k)]);for(const s of R.steps){for(const [i] of s.ins)if(!done.has(i))o.push([actName(a),s.id,i]);if(s.k)done.add(s.k)}}return !o.length||o.slice(0,5)});
await T(pg,'手里有的先扣掉，够了就不排',()=>{SET(0,18);S.bank.huichun=50;const g={type:'have',item:'huichun',v:50};if(!apCalc('a1',g,true).done)return 'no done';g.v=60;S.bank.ningl=1000;const R=apCalc('a1',g,true);return R.steps.length===1&&R.steps[0].have===50&&R.own[0].k==='ningl'||R});
await T(pg,'连着排两份：第二份不把第一份要用的料算成自己的',()=>{SET(0,18);S.bank.ningl=30;const g={type:'n',v:10};qAddBulk(apCalc('a1',g,true).q);const R=apCalc('a1',g,true);qAddBulk(R.q);const X=RUN();return R.steps.length===2&&!X.bads.length&&S.st.acts.alch>=20||[R.steps.length,X,S.st.acts]});
await T(pg,'原有的队列一项不少，排在前面',()=>{SET(1,38);S.queue=[{id:'x1',g:{type:'n',v:3}},{id:'x1',g:{type:'n',v:4}}];apOpen(apList('forge').find(a=>a.gear).id);const n=AP.r.q.length;apGo();const all=[S.goal,...S.queue,...S.pend];return all[0].v===3&&S.queue[0].g.v===4&&all.length===n+2||all});
await T(pg,'没斩过的妖兽不排：说清楚，用到它的步骤也不排',()=>{SET(0,18);S.kills={};const a=apList('forge').find(a=>a.in.yaopi),R=apCalc(a.id,{type:'n',v:1},true);return R.miss.some(x=>/还没斩过/.test(x.w))&&!R.q.some(q=>q.f)&&!R.q.some(q=>q.id===a.id)&&R.steps.find(s=>s.last).blk[0]==='yaopi'||R});
await T(pg,'关掉「斩妖也排」就不排斩妖',()=>{SET(0,18);const a=apList('forge').find(a=>a.in.yaopi);return apCalc(a.id,{type:'n',v:1},true).q.some(q=>q.f)&&!apCalc(a.id,{type:'n',v:1},false).q.some(q=>q.f)});
await T(pg,'等级不够的加工不排',()=>{SET(0,18);S.xp.mine=0;S.xp.forge=xpT('forge')[17]+3;const a=apList('forge').filter(a=>a.gear).pop(),R=apCalc(a.id,{type:'n',v:1},true);return R.miss.some(x=>x.c==='lv')&&!R.q.some(q=>canDo(ALLACT[q.id]||{sk:'cult'},1)&&!q.f)||R});
await T(pg,'自动卖出不卖队列还要用的',()=>{SET(0,18);mk().sell={ningl:5};qAddBulk(apCalc('a1',{type:'have',item:'huichun',v:200},true).q);const X=RUN();const ok=S.bank.huichun>=200&&!X.bads.length;mk().sell={};return ok||[S.bank,X]});
await T(pg,'练到某级连料一起排：真练到',()=>{SET(0,12);const a=apAct('huichun');qAddBulk(apCalc(a.id,{type:'lv',v:15},true).q);const X=RUN();return L('alch')>=15&&!X.bads.length||[L('alch'),X]});

/* 界面真点 */
for(const [nm,o] of [['电脑',null],['手机',devices['iPhone 13']]]){const p=o?await open(o):pg,shot=async n=>{if(SHOT){await p.waitForTimeout(250);await p.screenshot({path:`${SHOT}${nm}-${n}.png`})}};
 await p.evaluate(()=>{SET(1,38);S.bank={ningl:260,chitong:40,yaoxue:12,zhu:30,huiyuan:4};S.queue=[{id:'x1',g:{type:'n',v:200}}];nextInQueue();S.view='alch';force=true;render(true)});await p.waitForTimeout(400);if(!o)await shot('1入口');
 await p.evaluate(()=>document.querySelector('[data-ap=pick]').click());await shot('2选东西');
 ck(nm+' 选单每格都有图标、不横向溢出',await p.evaluate(()=>{const b=$('#apb');return [...b.querySelectorAll('[data-apid]')].every(x=>x.querySelector('svg'))&&b.querySelectorAll('[data-apid]').length>10&&b.scrollWidth<=b.clientWidth+1}));
 await p.click('[data-aptab=forge]');const id=await p.evaluate(()=>apList('forge').filter(a=>a.gear&&!a.zs).map(a=>[a.id,apCalc(a.id,{type:'n',v:1},true)]).filter(x=>!x[1].miss.length&&x[1].q.some(q=>q.f)).sort((x,y)=>y[1].steps.length-x[1].steps.length)[0][0]);
 await p.click(`[data-apid="${id}"]`);await shot('3法宝');await p.click('#apb [data-ap=pick]');await p.click('[data-aptab=alch]');const al=await p.evaluate(()=>apList('alch').map(a=>[a.id,apCalc(a.id,{type:'have',item:Object.keys(a.out)[0],v:50},true)]).filter(x=>!x[1].miss.length).sort((x,y)=>y[1].steps.length-x[1].steps.length)[0][0]);
 await p.evaluate(id=>{const i=Object.keys(ALLACT[id].in);S.bank[i[0]]=36;S.bank[i[1]]=500},al);await p.click(`[data-apid="${al}"]`);await p.fill('#apv','50');ck(nm+' 打数字，步骤跟着变，框里不断',await p.evaluate(()=>AP.g.v===50&&$('#apv').value==='50'&&AP.r.steps.some(s=>s.last&&s.need===50)));await shot('4丹药');
 ck(nm+' 弹窗不横向溢出、没有 NaN',await p.evaluate(()=>{const b=$('#apb');return b.scrollWidth<=b.clientWidth+1&&!/NaN|undefined|Infinity/.test(b.innerText)}));
 if(await p.locator('[data-ap=foe]').count()){const n0=await p.evaluate(()=>AP.r.q.length);await p.click('[data-ap=foe]');ck(nm+' 关掉斩妖，缺的列出来',await p.evaluate(n=>AP.r.q.length<n&&!!document.querySelector('.apm'),n0));await shot('5缺料');await p.click('[data-ap=foe]')}
 await p.click('#apgo');await p.waitForTimeout(400);ck(nm+' 点了才排，弹窗收起',await p.evaluate(()=>$('#modal').hidden&&S.goal.v===200&&S.queue.length+S.pend.length>=3));if(!o)await shot('6排好');
 /* 从设目标弹窗进 */
 await p.evaluate(()=>{S.queue=[];S.pend=[];goalModal('a1');S.bank.ningl=0;agDraw()});await p.click('[data-ap=fill]');ck(nm+' 设目标里「缺的一起排」带着目标过来',await p.evaluate(()=>AP.g.type==='lv'&&AP.r.steps.length===2));await shot('7练级');await p.click('[data-ap=goal]');ck(nm+' 返回还是原来的目标',await p.evaluate(()=>AG.id==='a1'&&!!$('#agb')));
 await p.evaluate(()=>{maiOpen('i:huiyuan',1)});await p.click('#maio [data-ap]');ck(nm+' 脉络图标题栏进',await p.evaluate(()=>AP.g.item==='huiyuan'&&$('#maio').hidden))}
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
