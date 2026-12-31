/* 回归：v0.197.0 坊市重做（规格 52）与疗伤丹一炉多颗
   收购单的报酬、工时、件数上限、六张占斩妖收入的比；交单、换批、锁定；声望换；排队；备药；老存档从 localStorage 真读一次
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/fangshi.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};const errs=[];
const open=async(o={})=>{const c=await br.newContext(o),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(700);return p};
const p=await open();
await p.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.gu=[...MENS];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.gold=0;
 let a=20261227;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 Object.keys(ITEMS).forEach(k=>S.meta.codex.items[k]=1);
 window.ATL=lv=>{S.bt=LVCAP.findIndex(c=>lv<=c);for(const k in SK)S.xp[k]=xpT(k)[lv-1]||0;S.xp.cult=XPC[lv-1]||0;recalc();S.mk=null;mk().ev=0;mk().evAt=S.time+3600}});
/* 1. 单子的账：段末斩妖收入取 danjia 测试 */
const R=await p.evaluate(()=>{const CAP=[38102,137859,206501,200394,532440],o=[];
 for(const lv of [3,10,18,30,38,50,58,70,78,90,98]){ATL(lv);const s=S.bt;let G=0,n=0,wm=0,lo=9,yao=[],up=[];for(let r=0;r<40;r++)for(let i=0;i<6;i++){const x=mkOrderGen(i);n++;G+=x.g;let w=0,v=0;for(const [id,q] of x.items){w+=mkSecs(id)*q;v+=q*Math.max(ITEMS[id].v,sellP(id));if(isYao(id)&&!MAPS[s].mons.some(m=>MONM[m].drops.some(d=>d[0]===id)))yao.push(id);if(rOf('i:'+id)>s)up.push(id)}wm=Math.max(wm,w);lo=Math.min(lo,x.g/v)}
  o.push({lv,pay:Math.round(G/n),share:+(mkPayLv(lv)*OTIER.reduce((a,t,i)=>a+t[1]*((MKTI[i]??1)-(MKTI[i-1]||0)),0)*3/CAP[s]).toFixed(4)/* 报酬按品质几率取期望：抽 240 张有正负 4% 的晃动，单子池一变就跨线 */,wm:Math.round(wm),max:MKWK[s]*60,lo:+lo.toFixed(2),yao,up})}return o});
R.forEach(x=>console.log(`     ${x.lv} 级 单均 ${x.pay} 灵石，六张每小时占斩妖 ${(x.share*100).toFixed(1)}%，最长 ${(x.wm/60).toFixed(1)} 分，报酬÷市价最低 ${x.lo}`));
ck('六张全交不超过同段斩妖收入一成半',R.every(x=>x.share<=.15),R.filter(x=>x.share>.15));
ck('一单的活不超过定的分钟数',R.every(x=>x.wm<=x.max+1),R.filter(x=>x.wm>x.max+1));
ck('交单至少比直接卖多两成',R.every(x=>x.lo>=1.195),R.filter(x=>x.lo<1.195));
ck('妖材只收本境界妖兽的',R.every(x=>!x.yao.length),R.map(x=>x.yao));ck('不收本境界够不着的货',R.every(x=>!x.up.length),R.map(x=>x.up));
/* 2. 交单、不补、换批、锁定 */
const D=await p.evaluate(()=>{ATL(50);mkTick(1);const m=mk(),o={n:m.ord.length,st:m.ord.map(x=>x.s).join('')};m.ord[2].ti=3;m.ord[2].rep=15;const x=m.ord[2],g=S.gold;x.items.forEach(([i,n])=>S.bank[i]=n);const lj=S.bank.lingjing||0;const pay=mkPay(x);mkDeliver(2);
 o.pay=S.gold-g===pay;o.rep=[m.rep,m.rp].join();o.ex=[(S.bank.lingjing||0)-lj,S.bank.wudao,S.bank.xisui].join();mkTick(1);o.left=m.ord.length;m.ord[0].lock=true;const u=m.ord[0].u,u1=m.ord[1].u;S.time=m.oAt;mkTick(1);o.after=m.ord.length;o.keep=m.ord[0].u===u;o.chg=!m.ord.some(y=>y.u===u1);o.slots=m.ord.map(y=>y.s).join('');
 /* 声望等级加成 */m.rep=400;o.b=mkPay({g:1000});o.gone=['mkBuy','mkBase','mkLim','mkPrice','aucBid','mkTreasure'].filter(k=>{try{return typeof eval(k)!=='undefined'}catch(e){return false}});return o});
ck('开张六张，一摊一张',D.n===6&&D.st==='012345',D);ck('交单得灵石、声望，极品另给灵晶、悟道茶、洗髓丹',D.pay&&D.rep==='15,15'&&D.ex==='4,1,1',D);
ck('交完不马上补，到点才补满',D.left===5&&D.after===6&&D.slots==='012345',D);ck('锁着的留下，没锁的换掉',D.keep&&D.chg,D);ck('声望等级每级多给 5%',D.b===1150,D);ck('买货、拍卖的入口都没了',!D.gone.length,D.gone);
/* 3. 声望换 */
const X=await p.evaluate(()=>{const o={see:[]};for(const lv of [10,30,50,70,90]){ATL(lv);o.see.push(xchSee().filter(x=>!x.g).map(x=>x.id).join())}
 ATL(30);S.bank={};const m=mk();m.rep=m.rp=100;o.a=[mkXch('lingjing',10),m.rp,m.rep,S.bank.lingjing].join();o.b=[mkXch('mj_jingang',5),S.bank.mj_jingang,m.rp,mkXch('mj_jingang'),m.rp].join();o.c=[mkXch('mj_chuanyun'),mkXch('xilingguo'),m.rp].join();o.max=[mkXch('z_hufa',99),S.bank.z_hufa,m.rp].join();S.spl.push('zhangxin');o.own=xchOwn(XCH.find(x=>x.id==='mj_zhangxin'));return o});
ck('炼气只看得到护法阵盘，筑基六样，金丹起七样',X.see[0]==='z_hufa'&&X.see[1].split(',').length===6&&!X.see[1].includes('chuanyun')&&X.see.slice(2).every(x=>x.split(',').length===7),X.see);
ck('换灵晶十份：花可用声望，不动累计',X.a==='30,90,100,30',X);ck('秘籍只换得到一本',X.b==='1,1,75,0,75',X);ck('境界不到、声望不够换不了',X.c==='0,0,75',X);ck('换得起几份换几份',X.max==='7,7,5',X);ck('学过的标已学',X.own==='已学',X);
const W=await p.evaluate(()=>{const o={};ATL(30);o.zj=xchSee().filter(x=>x.g).length;ATL(50);S.gear=[];S.sect={id:'dd',q:[]};o.see=xchSee().filter(x=>x.g).map(x=>x.id).join();const m=mk();m.rep=m.rp=100;o.r=[mkXch('sw_tj',5),m.rp,S.gear.length,S.gear[0].q,mkXch('sw_dd'),mkXch('sw_tj')].join();
 /* 合铸：新旧都认，旧剑先投；自动卖不碰最后一件 */S.gear=[];const G=b=>{const g={u:S.uid++,b,q:0,af:[]};S.gear.push(g);return g};const f=ACT.forge.find(a=>a.id==='fw1');const g0=G('wp_lun4'),mk0=k=>{S.gear=[];k.forEach(G);S.bank={gengding:99,lingjing:99}};S.xp.forge=xpT('forge')[90];S.bank={gengding:99,lingjing:99};const N=RWB[1].s,O=N.map(x=>RWALT[x]);o.one=[N,O].map(l=>{mk0(l);const k=S.gear.every(rwKeep);complete(f);return +k+S.gear.map(g=>g.b).join()}).join(' ');
 /* 闲置一件铭过、升过阶的，一件白的：吃白的；品质高的也不吃 */mk0([...N,'wp_lun4','qingteng']);S.gear[0].t=5;S.gear[0].mk={};S.gear[1].q=2;const w=S.gear[0].u,q=S.gear[1].u;o.k2=S.gear.filter(rwKeep).length;complete(f);o.left=S.gear.filter(g=>g.u===w||g.u===q).length+','+S.gear.length;
 /* 只剩养过的：自动做就停下、什么都不扣；点了头才用 */mk0(N);S.gear[0].jx=3;S.act={sk:'forge',id:'fw1'};S.goal=null;S.queue=[];o.stop=[complete(f),!S.act,S.gear.length,S.bank.gengding].join();ginAsk('fw1',()=>complete(f));o.ask=!$('#modal').hidden&&/祭炼 3 层/.test($('#modal').innerText);mOk();o.done=S.gear.map(g=>g.b).join();$('#modal').hidden=true;const c={g_langyaren:1,g_wp_fan4:1};o.got=RWB[1].s.map(x=>+rwGot(c,x)).join('');S.sect={};return o});
ck('镇派兵器金丹起能换，自己宗门那柄不摆，出来是凡品，有了不再换',W.zj===0&&W.see==='sw_ql,sw_tj,sw_wf,sw_yl'&&W.r==='1,40,1,0,0,0',W);
ck('五行剑只有新料、只有旧料都合得成，每样至少留一件不自动卖',W.one==='1rw_wuxing 1rw_wuxing'&&W.k2===5,W);ck('合铸先吃没养过的',W.left==='2,3',W);ck('只剩养过的：挂机停下不扣料，点头才合',W.stop==='false,true,5,99'&&W.ask&&W.done==='rw_wuxing',W);ck('得到过新旧任一件都算一格',W.got==='10010',W);
/* 4. 排进队列 */
const Q=await p.evaluate(()=>{ATL(50);S.bank={};S.queue=[];S.pend=[];S.goal=null;S.act=null;const m=mk();m.ord=[{f:'散修联盟',s:4,ti:0,items:[['shengsheng',30]],g:1,rep:2},{f:'御灵山',s:3,ti:0,items:[['yaogu3',5]],g:1,rep:2}];mk();mkPlan(0);const o={q0:!!mkQd(m.ord[0])};mkPlan(0);const all=()=>[S.goal,...S.queue.map(q=>({id:q.id,...q.g})),...S.pend.map(q=>({id:q.id,...q.g}))].filter(Boolean);o.n1=all().map(x=>x.id+':'+x.v).join();mkPlan(1);const y=all().pop();o.y=[y.type,y.item,y.v,!!MONM[y.id]].join();return o});
ck('疗伤丹单子：先采三份草、再炼两三炉，按一次只排一遍',/^h\w*:\d+,ax6:[23]$/.test(Q.n1)&&Q.q0,Q);ck('妖材排成去斩妖，凑够为止',Q.y==='have,yaogu3,5,true',Q);
/* 5. 一炉几颗、卖价、按颗数的地方 */
const K=await p.evaluate(()=>{const o={};o.out=Object.values(ALLACT).filter(a=>a.out&&Object.keys(a.out).some(i=>ITEMS[i].heal)).map(a=>{const i=Object.keys(a.out)[0];return [i,a.out[i],ITEMS[i].v].join(':')}).sort().join(' ');o.f=freshLife(freshMeta()).bank.huichun;ATL(50);S.bank.longxian=99;/* 差事只挑手里有料能做的 */
 let mx=0,mn=1e9;for(let i=0;i<4000;i++){const q=genQuest();if(q.id==='shengsheng'){mx=Math.max(mx,q.n);mn=Math.min(mn,q.n)}}o.q=[mn,mx].join();
 S.food='shengsheng';S.bank={shengsheng:100};S.mrec={huoling:{s:6,ph:300}};S.meta.lastFoe='huoling';S.act=null;S.queue=[];S.pend=[];S.goal=null;potC().hk=50;const P=prepCalc(4);o.p=[P.n,P.have,P.plan.length].join();const id=Object.keys(MONM).find(k=>MONM[k].n==='火灵');if(id!=='huoling'){S.mrec[id]={s:6,ph:300};S.meta.lastFoe=id;const P=prepCalc(4);o.p=[P.n,P.have,P.plan.length].join()}prepGo();o.pq=[S.goal,...S.queue,...S.pend].filter(Boolean).length;S.fq.on=true;S.act={sk:'combat',id:'huoling'};S.queue=[];S.pend=[];S.goal=null;S.bank.shengsheng=0;S.meta.lastFoe='huoling';S.mrec={huoling:{s:6,ph:300}};MSTAT.huoling=[];prepModal();o.fw=/等战斗队列停下就开始/.test($('#modal').innerText);prepGo();o.fl=/等战斗队列停下就开始/.test(JSON.stringify(LOG));$('#modal').hidden=true;S.fq.on=false;S.act=null;return o});
ck('战斗队列开着时，备药弹窗和消息都说明要等它停下',K.fw&&K.fl,K);
ck('六种疗伤丹一炉 5、12、15、8、5、15 颗，单颗卖价同比除',K.out==='dahuan:8:51 huichun:5:2 huiyuan:12:6 jiuzhuanhc:15:17 shengsheng:15:11 taiyidan:5:128',K.out);
ck('新档带 25 颗回春丹；宗门差事要的跟着乘',K.f===25&&/^30,75$/.test(K.q),K);ck('备药：四小时 1200 颗加保留 50 颗，扣掉手里的，采药炼丹各一项',K.p==='1250,100,2'&&K.pq===2,K);
/* 6. 老存档：写进 localStorage，刷新页面真读；再存再读不会乘第二次 */
const q=await open();
await q.evaluate(()=>{NOSAVE=true;const o=JSON.parse(JSON.stringify(S));o.sv='0.196.0';o.meta.lastVer='0.196.0';o.meta.hg={i:99,off:true,done:true};o.root=['火'];o.tested=3;o.bt=2;for(const k in o.xp)o.xp[k]=XPT[49];o.st.kills=5;o.gold=1000;delete o.v197;o.food='shengsheng';o.pot={hp:40,hk:50};
 o.bank={huichun:3,huiyuan:2,shengsheng:10,dahuan:1,peiyuan:1,huanhun:4,juqi:7};o.spl=[...o.spl,'chuanyun'];o.bank.mj_jingang=1;o.goal={id:'ax6',type:'have',item:'shengsheng',v:20};o.act={sk:'alch',id:'ax6'};o.bank.longxian=600;o.queue=[{id:'a1',g:{type:'item',item:'huichun',v:2}},{id:'a1',g:{type:'n',v:4}}];
 o.sect={...o.sect,id:'dd',q:[{t:'item',id:'shengsheng',n:4,c:9,g:9},{t:'item',id:'ningl',n:12,c:9,g:9},{t:'kill',id:'huwang',n:5,start:0,c:1,g:1}]};o.time=5000;
 o.mk={rep:212,stock:{lingjing:3},tre:[{id:'wudao',n:1,p:9}],minG:50,rsAt:9e9,trAt:9e9,oAt:9000,aT:0,sell:{shengsheng:10,ningl:200},buy:{ningl:[1,2,3]},tl:[],ord:[{f:'散修联盟',ti:0,items:[['shengsheng',6],['ningl',5]],g:500,rep:2,lock:false,t:''}],auc:{lots:[{id:'wudao',n:1,my:700},{id:'wudao',n:1,my:300,done:1},{id:'wudao',n:1,my:0}],t0:0,t1:9e9,n:'x'},ev:0,evAt:9000};
 localStorage.setItem(KEY,JSON.stringify(o));window.save=()=>{}});
const rd=async()=>{await q.reload();await q.waitForTimeout(700);return q.evaluate(()=>{const m=mk(),r={fail:!!LOADFAIL,b:['huichun','huiyuan','shengsheng','dahuan','peiyuan','huanhun','juqi'].map(i=>S.bank[i]||0).join(),hk:S.pot.hk,g:S.gold,goal:S.goal&&S.goal.v,q:S.queue.map(x=>x.g.v).join(),sq:S.sect.q.map(x=>x.n).join(),rp:[m.rep,m.rp].join(),sell:JSON.stringify(m.sell),ord:m.ord.map(o=>o.items.map(i=>i[1]).join()).join(';'),keys:['auc','buy','stock','tre','minG'].filter(k=>k in m).join(),spl:S.spl.includes('chuanyun'),mj:S.bank.mj_jingang,note:JSON.stringify((S.meta.migNote||{}).rows||[])};NOSAVE=false;writeSave(S);NOSAVE=true;return r})};
const M=await rd(),M2=await rd();
ck('老存档读得进',!M.fail,M);ck('手里的疗伤丹按倍数折，别的不动',M.b==='15,24,150,8,12,4,7',M.b);ck('保留 50 颗生生造化丹变 1000 一档',M.hk===1000,M.hk);ck('拍卖冻结的 700 退回',M.g===1700,M.g);ck('凑够、剩几个的目标跟着乘，做几次的不动',M.goal===300&&M.q==='10,4',M);ck('宗门差事里的丹跟着乘',M.sq==='60,12,5',M.sq);
ck('可用声望等于攒下的',M.rp==='212,212',M.rp);ck('自动卖出的保留数跟着乘，自动补货和货架清掉',M.sell==='{"shengsheng":150,"ningl":200}'&&!M.keys,M);ck('旧单子留着，丹数跟着乘',M.ord==='90,5',M.ord);ck('学会的、买过的玉简都在',M.spl&&M.mj===1,M);ck('读档说明写了三件事',/夜市街/.test(M.note)&&/自动补货/.test(M.note)&&/冻结/.test(M.note),M.note);
ck('存了再读不会乘第二次',M2.b===M.b&&M2.hk===M.hk&&M2.g===M.g&&M2.sq===M.sq&&M2.ord===M.ord,M2);
/* 7. 页面：宽屏和手机都不溢出，摊位、按钮点得动 */
for(const [nm,o] of [['宽屏',{viewport:{width:1600,height:1000}}],['手机',{viewport:{width:390,height:844},hasTouch:true,isMobile:true}]]){const v=await open(o);
 const r=await v.evaluate(()=>{NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=2;for(const k in SK)S.xp[k]=xpT(k)[50];recalc();Object.keys(ITEMS).forEach(k=>S.meta.codex.items[k]=1);S.mk={rep:60};mkTick(1);mk().sell={ningl:200};const x=mk().ord[1];x.items.forEach(([i,n])=>S.bank[i]=n);S.view='shop';force=dirty=true;render();return {c:document.querySelectorAll('.oc').length,s:document.querySelectorAll('#stage [data-stall]').length,rd:document.querySelectorAll('.oc.rd').length,go:document.querySelectorAll('.oc .go').length,over:document.documentElement.scrollWidth-innerWidth,x:document.querySelectorAll('.xs:not(.xg) .ex').length,xg:document.querySelectorAll('.xg .ex').length,h:$('#stage').offsetHeight}});
 ck(nm+' 六摊六卡，七样加五柄可换，不横向溢出',r.c===6&&r.s===6&&r.x===7&&r.xg===5&&r.over<=0&&r.rd>=1&&r.rd===r.go,r);
 await v.locator('.oc[data-oc="1"] .go').click();const a=await v.evaluate(()=>[document.querySelectorAll('.oc.dn').length,S.gold>0,document.querySelectorAll('#stage .fstl.cl').length]);ck(nm+' 点交付：卡片变已交付，摊位收摊',a.join()==='1,true,1',a);
 await v.locator('.oc[data-oc="0"] .lk').click();ck(nm+' 点锁',await v.evaluate(()=>mk().ord.find(o=>o.s===0).lock===true));
 await v.locator('#stage [data-stall="2"]').first().click();ck(nm+' 点摊位跳到那张单',await v.evaluate(()=>document.querySelector('.oc[data-oc="2"]').classList.contains('hit')));
 await v.locator('[data-xchm=lingjing]').click();await v.locator('#modal [data-xch="lingjing:10"]').click();ck(nm+' 弹窗里换十份灵晶',await v.evaluate(()=>S.bank.lingjing>=30));await v.evaluate(()=>{$('#modal').hidden=true});
 await v.locator('.drh').click();await v.locator('[data-mkst="ningl:1"]').click();await v.locator('[data-mkst="ningl:1"]').click();await v.locator('[data-mkst="ningl:-1"]').click();ck(nm+' 抽屉里调保留数',await v.evaluate(()=>mk().sell.ningl)===500);
 await v.locator('[data-mkpick]').click();await v.locator('#modal [data-mkadd=lingjing]').click();ck(nm+' 加一样货',await v.evaluate(()=>mk().sell.lingjing===100&&$('#modal').hidden));
 await v.context().close()}
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
