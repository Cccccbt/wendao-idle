/* 回归：v0.153.0 宗门专属玩法都给战斗加成；进度、面板、老存档换算
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/sectplay.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1600,height:1000}}),errs=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
p.on('pageerror',e=>errs.push(e.message));await p.goto(URL);await p.waitForTimeout(700);
const r=await p.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.gu=['掌'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=2;for(const k in SK)S.xp[k]=XPT[49];S.xp.fu=S.xp.zhen=XPT[49];
 const o={},ids=['ql','dd','wf','yl','tj','xh'],full=()=>{S.dhz=S.xhz=S.wfr=1e6;S.qlf={dan:1e6,jian:1e6,zhen:1e6};S.ylq={fox:1e6};S.jz={L:9,jy:1e6,in:false,best:8}};
 const clr=()=>{S.dhz=S.xhz=S.wfr=0;S.qlf=S.ylq=S.jz=null};
 o.g={};for(const id of ids){S.sect.id=id;S.sect.rank=1;clr();recalc();const a={...B};full();if(id!=='tj')S.jz=null;recalc();const d={};for(const k in B){const v=+((B[k]||0)-(a[k]||0)).toFixed(4);if(v)d[k]=v}o.g[id]=d;(o.w=o.w||{})[id]=+(wlSectRows().filter(x=>/专属玩法/.test(x.nm)).reduce((a,x)=>a+x.v,0)).toFixed(4)}
 o.rank0=(()=>{S.sect.id='dd';S.sect.rank=0;clr();recalc();const a=B.hpp||0;full();recalc();return (B.hpp||0)-a})();
 /* 进度：炼丹成一炉 1 点、炸炉 2 点；掌法斩妖 1 点，不出掌不算 */
 S.sect.id='dd';S.sect.rank=1;clr();const a=ACT.alch.find(x=>x.id==='a2'),R=Math.random;S.bank={};for(const i in a.in)S.bank[i]=1e5;S.xp.alch=XPT[a.lv-1];Math.random=()=>.99;complete(a);o.ok=S.dhz;Math.random=()=>0;complete(a);o.burn=S.dhz-o.ok;Math.random=R;
 S.sect.id='xh';MONM.shanxiao.hp=60000;/* 够厚，免得头一下就被普通攻击打死、来不及出掌 */const w=SPL.find(x=>MENOF[x.id]==='掌'&&!x.gone&&!x.tong&&x.dmg>0),fight=(sp,bs)=>{S.xhz=0;S.spl=sp;S.spells=sp;sp.forEach(i=>S.shm[i]=1e4);S.bs=bs;S.xp.ti=XPT[59];recalc();S.hp=maxHp();S.act={sk:'combat',id:'shanxiao'};resetC();const k0=S.st.kills;for(let i=0;i<4000&&S.st.kills-k0<5;i++){S.time+=.1;S.hp=maxHp();S.mp=maxMp();combat(.1);FX.length=0}stop();return [S.st.kills-k0,S.xhz]};
 o.zhang=fight([w.id],'pugong');o.no=fight(['huoqiu'],'huodan');
 /* 面板 */
 o.ui={};full();for(const id of ids){S.sect.id=id;recalc();S.view='sect';S.sectPg='main';force=true;render();o.ui[id]=$('#view').innerText.includes({ql:'三峰并立',dd:'丹火大成',wf:'灵文',yl:'人兽合一',tj:'剑冢',xh:'血河大成'}[id])}
 S.sect.id='dd';force=true;render();o.nan=/NaN|undefined/.test($('#view').innerText);
 const old=(D)=>{const s=JSON.parse(JSON.stringify(S));s.sv='0.152.0';s.meta.lastVer='0.152.0';delete s.dhz;s.dfy=D;s.wfr=777;const n=readSave(JSON.stringify(s));const m=readSave(JSON.stringify(n));return [n.dhz,m.dhz,n.dfy===undefined,n.wfr]};
 o.m1=old({a1:500,a2:60});o.m2=old({a1:900,a2:900,a3:900});o.m3=old({a1:3});o.m4=old({});return o});
const WAR=/^(hpp|pillEff|red|dmg|melee|crit|spell|fu|fuSave|zch|beast|men_.|el_.)$/;for(const id in r.g)ck(`${id} 满层都是战斗加成 ${JSON.stringify(r.g[id])}`,r.w[id]===.03&&Object.keys(r.g[id]).every(k=>WAR.test(k)),r.g[id]);
ck('六家做满都是全部伤害 +3%，丹鼎另有气血 +10%',r.g.dd.hpp===.1&&Object.values(r.w).every(v=>v===.03),[r.g,r.w]);ck('外门弟子不生效',r.rank0===0,r.rank0);
ck('炼成 1 点、炸炉 2 点',r.ok===1&&r.burn===2,[r.ok,r.burn]);ck('掌法斩妖每只 1 点，不出掌不算',r.zhang[0]>0&&r.zhang[0]===r.zhang[1]&&r.no[0]>0&&r.no[1]===0,[r.zhang,r.no]);
ck('六宗面板都在，没有 NaN',Object.values(r.ui).every(Boolean)&&!r.nan,r);
ck('老存档：不低于最深丹方的层数，重复读不变，别宗进度不动',r.m1.join()==='12000,12000,true,777'&&r.m2[0]===12000&&r.m3[0]===3,r);ck('没有心得的存档照常读',r.m4[2]&&!(r.m4[0]>0),r.m4);
ck('无报错',!errs.length,errs.slice(0,3));if(process.env.SHOT)for(const id of ['dd','ql','wf','xh']){await p.evaluate(id=>{S.sect.id=id;S.dhz=2600;S.xhz=700;S.wfr=2600;S.qlf={dan:3200,jian:9000,zhen:1200};recalc();force=true;render();scrollTo(0,0)},id);await p.waitForTimeout(300);await p.screenshot({path:process.env.SHOT+id+'.png'})}
await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
