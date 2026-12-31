/* 回归：v0.199.0 高级法宝升阶 = 新阶白板 + 原件比原阶白板多出的那一点；九层圆满显示的伤害和结算用同一个倍数
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/tierup.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};const errs=[];
const pg=await br.newPage();pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;const KS=['atk','def','hp','mp','sp','wsp','crit','dodge'],o={n:0,over:[],diff:[],neg:[],lost:[],blank:[]};
 for(const id in GEAR){const b=GEAR[id];if(b.old||!SLOTS.includes(b.slot))continue;const bl=mkBlank(id)&&!b.from&&!b.zc,p=b.atk?'剑':b.slot==='weapon'?b.wt:null;
  for(let t=b.tier+1;t<=6;t++){const nb=GEAR[BLKID(b.slot,t,p)],ob=GEAR[BLKID(b.slot,b.tier,p)];if(!nb||!ob)continue;o.n++;const x=tierBase({b:id,t,q:0,af:[]});
   for(const k of KS){const v=x[k]||0,w=nb[k]||0,e=(b[k]||0)-(ob[k]||0);if(bl){if(Math.abs(v-w)>1e-9)o.blank.push([b.n,t,k,v,w]);continue}
    if(!b[k]){if(v)o.lost.push([b.n,t,k,v]);continue}if(v<0)o.neg.push([b.n,t,k,v]);
    if(!w){if(v!==b[k])o.lost.push([b.n,t,k,v,b[k]]);continue}if(v>w+Math.max(0,e)+1e-3)o.over.push([b.n,t,k,v,w,e]);if(Math.abs(v-Math.max(0,w+e))>1e-3)o.diff.push([b.n,t,k,v,w,e])}}}
 /* 九层：招式页的单次伤害对结算的底子 */const sp=SPL.find(x=>x.k==='fa'&&x.el==='水'&&x.dmg>0&&!x.aux);S.root=['水'];S.spl=[sp.id];S.spells=[sp.id];S.shm={[sp.id]:MOVEXP[8]};recalc();const G=1+RTB*(B.elx?2:1),a=[splDmg(sp),spRaw(sp)*G];S.shm[sp.id]=MOVEXP[9];const c=[splDmg(sp),spRaw(sp)*G];
 o.nine=[a,c,layK(9),layK(8),layK(0)];o.csl=[0,9].map(l=>(S.shm[sp.id]=l?MOVEXP[l]:0,layC(sp.id)));o.hlp=zsHelp();return o});
ck(`高级法宝逐件逐阶（${r.n} 种升法）：没有一项超过白板加原来多出的量`,r.n>200&&!r.over.length,r.over.slice(0,5));
ck('每一项正好是白板加原来多出的量，不低于 0',!r.diff.length&&!r.neg.length,[r.diff.slice(0,5),r.neg.slice(0,5)]);
ck('原件没有的属性不加，新阶白板没有的属性留原值',!r.lost.length,r.lost.slice(0,5));
ck('白板升阶还是换成新阶白板',!r.blank.length,r.blank.slice(0,5));
const [a,c,k9,k8,k0]=r.nine,eqz=(x,y)=>Math.abs(x-y)<1e-9;ck('每一层伤害 +5%、消耗 -3%，九层没有另外的跳档；显示的单次伤害和结算一样',Math.abs(a[0]-a[1])<=1&&Math.abs(c[0]-c[1])<=1&&eqz(k9,1.45)&&eqz(k8,1.4)&&k0===1&&eqz(r.csl[0],1)&&eqz(r.csl[1],.73),[r.nine,r.csl]);
ck('招式页问号写着每层涨多少',/5%/.test(r.hlp)&&/3%/.test(r.hlp)&&!/再乘/.test(r.hlp),r.hlp.slice(-300));
/* 从 localStorage 真读一份 v0.198 的旧档：升过阶的妖宝有说明，存档不用改 */
const old=await pg.evaluate(()=>{const id=Object.keys(GEAR).find(k=>GEAR[k].yb&&GEAR[k].tier===1);S=freshLife(freshMeta());S.tested=3;S.bt=2;S.gear=[{u:1,b:id,q:3,af:[],t:3,jx:4}];S.eq={[GEAR[id].slot]:1};S.spl=['huhuo'];S.shm={huhuo:MOVEXP[9]};S.st.kills=50;S.last=Date.now();S.sv='0.198.0';return {k:KEY,v:JSON.stringify(S),id}});
const p2=await br.newPage();p2.on('pageerror',e=>errs.push(e.message));await p2.addInitScript(o=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem(o.k,o.v)}},old);await p2.goto(URL);await p2.waitForTimeout(800);
const z=await p2.evaluate(()=>({f:typeof LOADFAIL!=='undefined'&&LOADFAIL?LOADFAIL.why:null,g:S.gear[0],n:((S.meta.migNote||{}).rows||[]).filter(r=>r[0]==='0.210.0').length}));
ck('旧档从浏览器里真读：读得出，那件法宝不动，说明也在',!z.f&&z.g&&z.g.b===old.id&&z.g.t===3&&z.g.jx===4&&z.g.q===3&&z.n>=1,z);
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
