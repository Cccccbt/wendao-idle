/* 回归：v0.222.0 法宝攻击改固定点数（规格 70）：五个境界、几种穿法，和改前的百分比（写死在这里）比；云靴加身法点数；界面写的点数和伤害里用的一样
   用法：node tests/atkpts.test.js   加 -v 看数 */
const {chromium}=require('playwright'),path=require('path');const V=process.argv.includes('-v');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok&&!V?'':JSON.stringify(x))};
p.on('pageerror',e=>er.push(e.message));await p.goto(process.env.URL||'file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const R=await p.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;
 /* 改前：每品、每高一阶、每层祭炼、本境界凡品；劫淬照规格 69 加在十层之外（再往前劫淬占层，和那时比最后一行是多 18～20%） */const OLD={weapon:[.06,.2,.028,.4],off:[.04,.18,.024,.36],hand:[.04,.18,.024,.36],neck:[.04,.12,.018,.24],ring:[.04,.12,.018,.24]};
 const old=(fa,dt,q,jx,jl)=>(fa?['weapon','off','neck']:['weapon','hand','ring']).reduce((a,sl)=>{const w=OLD[sl];return a+Math.max(0,w[3]+q*w[0]+dt*w[1]+(jx+(sl==='weapon'?jl||0:0))*w[2])},0);
 const o={},put=(bt,t,q,jx,jl)=>{S.bt=bt;S.gear=[];S.eq={};for(const sl of ['weapon','off','hand','neck','ring']){const g={u:S.uid++,b:BLKID(sl,t,sl==='weapon'?'火':undefined),q,jx,af:[]};if(jl&&sl==='weapon')g.jl=jl;S.gear.push(g);S.eq[sl]=g.u}recalc()};
 S.root=['火'];S.gu=['拳'];S.tested=3;
 for(const [n,dt,q,jx,jl] of [['三件本境界凡品',0,0,0,0],['本境界极品',0,3,0,0],['本境界极品祭满',0,3,10,0],['三件高一阶凡品',1,0,0,0],['旧一阶凡品',-1,0,0,0],['低两阶凡品',-2,0,0,0],['高一阶极品祭满淬三次',1,3,10,3]])for(const fa of [1,0]){(o[n]=o[n]||[]);for(let bt=0;bt<5;bt++){const t=bt+1+dt;if(t<1||t>6)continue;put(bt,t,q,jx,jl);const a=1+old(fa,dt,q,jx,jl),c=1+wlGear(!!fa);o[n].push(+((c/a-1)*100).toFixed(2))}}
 /* 界面上写的点数就是伤害里用的：每件写的加起来 = 合计，合计 ÷ 境界底 = 倍数 */put(4,5,2,4,1);const S1=['weapon','off','neck'].reduce((a,sl)=>a+wlG(eqG(sl)),0);o.sum=[S1,wlPt(true),wlGear(true)*BAL.wl.atk.base[4]];
 o.tip=['weapon','off','neck'].map(sl=>tipOf('st:g:'+S.eq[sl]).replace(/<[^>]+>/g,'').includes(String(Math.round(wlG(eqG(sl))))));
 /* 云靴 */S.eq={};S.gear=[];recalc();const d0=dodgeR(),e0=evaPt();const sh={u:S.uid++,b:BLKID('feet',5)||BLKID('boots',5)||Object.keys(GEAR).find(k=>GEAR[k].slot==='shoe'&&GEAR[k].tier===5),q:0,jx:0,af:[]};S.gear.push(sh);S.eq[GEAR[sh.b].slot]=sh.u;recalc();o.shoe=[GEAR[sh.b].slot,dodgeR()-d0,evaPt()-e0,gSum('eva')];return o});
const L=(n,f)=>ck(n,R[n].length>5&&R[n].every(f),R[n]);
L('三件本境界凡品',x=>Math.abs(x)<=.01);L('本境界极品',x=>Math.abs(x)<=1);L('本境界极品祭满',x=>Math.abs(x)<=1.1);L('三件高一阶凡品',x=>Math.abs(x)<=1);L('旧一阶凡品',x=>Math.abs(x-11)<=1);L('低两阶凡品',x=>x>0);L('高一阶极品祭满淬三次',x=>x>=14&&x<=18);
ck('每件写的点数加起来就是合计，除以境界底就是倍数',Math.abs(R.sum[0]-R.sum[1])<1e-6&&Math.abs(R.sum[1]-R.sum[2])<1e-6,R.sum);ck('悬停写的点数和用的一样',R.tip.every(Boolean),R.tip);
ck('云靴只加身法点数，不直接加闪避',R.shoe[1]===0&&R.shoe[2]>0&&R.shoe[3]>0,R.shoe);
ck('没有页面报错',!er.length,er);console.log(bad?bad+' 项不过':'全部通过');await b.close();process.exit(bad?1:0)})();
