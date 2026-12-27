/* 回归：v0.147.0 丹药定价，五个境界每张丹方都查
   口径（设计线程 2026-12-24 定）：连采带炼卖丹每小时的灵石，不高于同段斩妖所得（灵石加卖掉妖丹以外的掉落，本阶齐装、段末等级，八只平均）。没有豁免
   炼气、筑基的常用丹卖价不低于材料价 1.5 倍；三种突破丹的坊市买价不随卖价下调
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/danjia.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};const errs=[];
const open=async(sd=1)=>{const pg=await br.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
 await pg.evaluate(sd=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;let a=sd*7919;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.orders=[]},sd);return pg};
/* 单次十五分钟有百分之几的运气起伏，每段换四个随机种子各打一遍取平均 */
const one=async(s,sd)=>{const pg=await open(sd),x=await pg.evaluate(([s,sd])=>{S.bt=s;mk().ev=0;for(const k in SK)S.xp[k]=XPT[LVCAP[s]-3];
 for(const sl of SLOTS){const b=Object.keys(GEAR).find(x=>GEAR[x].slot===sl&&GEAR[x].tier===s+1&&!GEAR[x].yb&&!GEAR[x].arch&&!GEAR[x].nr);if(b){const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[sl]=u}}
 /* 出招顺序（v0.169）：排本境界学得到的火系招，末尾放火系基础战法；熟练度按本境界常见的层数 */
 {const dep=x=>{let d=0,y=x;while(y=SPL.find(z=>z.evo===y.id))d++;return d},ok=SPL.filter(x=>!x.gone&&!x.tong&&!x.dodge&&x.dmg>0&&x.k==='fa'&&x.el==='火'&&(x.src==='start'||(x.src==='evo'?dep(x)<=[0,1,1,2,2][s]:x.src==='skill'?x.lv<=LVCAP[s]:rSpl(x.id)<=s))),t=ok.filter(x=>!(x.evo&&ok.some(y=>y.id===x.evo))).sort((x,y)=>y.dmg-x.dmg).slice(0,s+2).map(x=>x.id);t.forEach(i=>{if(!S.spl.includes(i))S.spl.push(i);S.shm[i]=MOVEXP[[2,3,5,6,7][s]]});const b=BASIC.find(x=>x.el==='火');S.bsl=[...new Set([...(S.bsl||[]),b.id])];S.bs=b.id;S.act=null;window.SEQ=[...t]}recalc();
 /* v0.193 起空位能并给一招：主线档的人按自动排招打，排法照它排一次（每种随机数各排各的） */ordSet(SEQ);{const r=aoRun(sd);window.SEQ=r.l;window.SQN=r.s;S.bs=r.b}
 const food=['huichun','huichun','huiyuan','dahuan','taiyidan'][s];let cap=0;
 /* 口径是本阶齐装：战败被夺走法宝（v0.163）不算进来 */if(typeof loseGear==='function')loseGear=()=>null;
 for(const id of MAPS[s].mons){S.bank={[food]:1e6};S.food=food;stop();S.goal=null;S.queue=[];S.bossC={};S.retreat=0;S.zo={[s]:3};S.gold=0;mk().sell={};S.hp=maxHp();ordSet(SEQ,S.bs,SQN);fight(id);let t=0;for(;t<900&&S.act;t+=.25){tick(.25);FX.length=0}
  cap+=(S.gold+Object.keys(S.bank).filter(i=>i!==food&&!/^yd\d$/.test(i)&&!noTrade(i)).reduce((a,i)=>a+ITEMS[i].v*S.bank[i],0))*3600/t/MAPS[s].mons.length}stop();
 /* 一份材料要采多久；采不到的（妖兽掉落、灵田）按卖价扣；材料本身是丹的往下拆 */
 const cost=(i,lv,dep)=>{const t=Math.min(...['herb','wood','mine'].flatMap(k=>ACT[k]).filter(x=>x.out&&x.out[i]&&x.lv<=lv).map(x=>dur(x)/x.out[i]));if(isFinite(t))return [t,0];
  const c=ACT.alch.find(x=>x.out&&x.out[i]);if(c&&dep<2){let T=dur(c),D=0;for(const j in c.in){const [a,b]=cost(j,lv,dep+1);T+=a*c.in[j];D+=b*c.in[j]}const e=effA(c);return [T/e.out[i],D/e.out[i]]}return [0,ITEMS[i].v]};
 /* 神识的炼丹双倍（每级加关隘）算进收入 */const pills=ACT.alch.filter(a=>a.out&&a.in&&LVCAP.findIndex(c=>a.lv<=c)===s).map(a=>{for(const k in SK)S.xp[k]=XPT[Math.min(LVCAP[s],a.lv+5)-1];S.stg={shen:STG.shen.filter(g=>g.lv<=L('shen')).length};recalc();let T=0,D=0,V=0;for(const i in a.in){const [t,d]=cost(i,a.lv,0);T+=t*a.in[i];D+=d*a.in[i];V+=ITEMS[i].v*a.in[i]}
  const E=effA(a),id=Object.keys(a.out)[0];return {id,n:ITEMS[id].n,v:ITEMS[id].v,mat:V,pu:!!(a.pu||a.cc),h:Math.round((ITEMS[id].v*E.out[id]-D)/(T+E.d)*3600)}});
 return {r:REALMS[s].n,cap:Math.round(cap),pills}},[s,sd]);await pg.close();return x};
const R=[];for(let s=0;s<5;s++){const l=await Promise.all([1,2,3,4].map(sd=>one(s,sd)));R.push({...l[0],cap:Math.round(l.reduce((a,x)=>a+x.cap,0)/l.length)})}
R.forEach((x,s)=>{const o=x.pills.filter(p=>p.h>x.cap),m=x.pills.reduce((a,p)=>p.h>a.h?p:a);ck(`${x.r} ${x.pills.length} 种丹：每小时都不高于斩妖所得`,x.pills.length>9&&!o.length,o);console.log(`     斩妖 ${x.cap}，最高的丹 ${m.n} ${m.h}`);
 if(s<2){const l=x.pills.filter(p=>!p.pu&&p.id!=='wudao'&&p.v<1.5*p.mat);/* 悟道茶自己喝，不当商品 */ck(`${x.r}常用丹卖价不低于材料价 1.5 倍`,!l.length,l)}});
const pg=await open();const b=await pg.evaluate(()=>{mk().ev=0;return ['zhuji','jinyuan','ningying','huashen','huiyuan'].map(i=>[mkPrice(i,3),sellP(i)])});
ck('突破丹限量买价 450、1500、4500、15000 不变，卖价低于买价',b.slice(0,4).map(x=>x[0]).join()==='450,1500,4500,15000'&&b.every(x=>x[1]<x[0]),b);
const old=await pg.evaluate(()=>{const o=JSON.parse(JSON.stringify(S));o.sv='0.145.0';o.meta.lastVer='0.145.0';o.gold=1234;o.bank={jiuqiaodan:7,huashen:2};const n=readSave(JSON.stringify(o));return [n.gold,n.bank.jiuqiaodan,n.bank.huashen]});
ck('老存档的灵石和丹药一样不少',old.join()==='1234,7,2',old);
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
