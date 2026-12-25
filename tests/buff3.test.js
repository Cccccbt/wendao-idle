/* 间隔、双倍、收获量（v0.158）：十门生活系统都真的生效，显示和结算同一个数，没有上限，不该多出的不多出
   用法：node tests/buff3.test.js */
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();let bad=0;const errs=[];p.on('pageerror',e=>errs.push(e.message));
const ok=(n,c,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x))};
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
await p.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;
 window.R0=(bt=3,lv=70)=>{S.bt=bt;for(const k in SK){S.xp[k]=XPT[lv];S.pool[k]=0}S.buffs={};S.zl=[];S.gf=[];S.yf={};S.beasts=[];S.pups=[];S.act=null;recalc()};
 /* 临时加几条加成：重算之后直接写进 B */window.ADD=o=>{recalc();for(const k in o){B[k]=(B[k]||0)+o[k];if(k.startsWith('cut_'))BC[k]=(BC[k]||1)*(1-o[k])}};
 window.FULL=()=>{for(const k in SK)S.pool[k]=poolMax(k);recalc()}});
const T=['herb','wood','mine','farm','alch','forge','fu','zhen','kui','yushou'];
/* 灵感满：十门三类都有 */
const g=await p.evaluate(T=>{R0();FULL();return T.map(k=>[k,cutS(k)>0,cutF(k)<1,bfDbl(k)>0,bfYld(k)>0])},T);ok('灵感满时十门都有间隔（固定、百分比）、双倍、收获量',g.every(x=>x.slice(1).every(Boolean)),g);
const n=await p.evaluate(()=>{R0();FULL();return ['cult','ti','fa','shen'].map(k=>[k,cutF(k)<1,bfDbl(k),bfYld(k)])});ok('修行四门只有间隔，没有双倍和收获量',n.every(x=>x[1]&&!x[2]&&!x[3]),n);
/* 用时：先减固定秒，再乘间隔 */
const d=await p.evaluate(()=>{R0();const a=ACT.herb.find(x=>x.lv===65),d0=dur(a);ADD({cuts_herb:.5,cut_herb:.2});return [dur(a)/d0,(a.t-.5)*.8/a.t]});ok('用时 =（本底 − 固定秒）× 间隔',Math.abs(d[0]-d[1])<1e-9,d);
const u=await p.evaluate(()=>{R0();const a=ACT.herb[0],s=[];ADD({});for(let i=0;i<40;i++){BC.cut_herb=(BC.cut_herb||1)*.7;s.push(dur(a))}return s.every((x,i)=>x>0&&(!i||x<s[i-1]))});ok('间隔不设上限，一直变短但到不了 0',u);
/* 产出：实际做出来的平均数和显示的一致 */
for(const k of ['herb','wood','mine','alch','fu','zhen']){const r=await p.evaluate(k=>{R0(3,79);const a=ACT[k].filter(x=>x.out&&!x.pu&&!x.zbao&&!x.ex&&x.lv>60&&x.lv<=75).pop(),o=Object.keys(a.out)[0];ADD({['dbl_'+k]:.3,['yld_'+k]:.25,['low_'+k]:1});const B0={...B};let n=0;const N=3000;recalc=()=>{};B.burnRed=0;S.bank={};for(const i in a.in||{})S.bank[i]=1e7;const h0=S.bank[o]||0;for(let i=0;i<N;i++)complete(a,{});const got=((S.bank[o]||0)-h0)/N,E=effA(a).out[o];return [o,got,E]},k);ok(k+' 实得等于显示',Math.abs(r[1]/r[2]-1)<.05,r)}
await p.reload();await p.waitForTimeout(500);await p.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.meta.hg={i:99,off:true,done:true};SGS().off=true;window.R0=(bt=3,lv=70)=>{S.bt=bt;for(const k in SK){S.xp[k]=XPT[lv];S.pool[k]=0}S.buffs={};S.zl=[];S.gf=[];S.yf={};S.beasts=[];S.pups=[];S.act=null;recalc()};window.ADD=o=>{recalc();for(const k in o){B[k]=(B[k]||0)+o[k];if(k.startsWith('cut_'))BC[k]=(BC[k]||1)*(1-o[k])}}});
const z=await p.evaluate(()=>{R0();ADD({dbl_herb:2.5});const a=ACT.herb[0],o=Object.keys(a.out)[0],s=new Set();const r=recalc;for(let i=0;i<200;i++){S.bank[o]=0;complete(a,{});s.add(S.bank[o])}return [...s].sort()});ok('双倍 250%：固定三份，一半几率四份',z.join()==='3,4',z);
const l=await p.evaluate(()=>{R0();ADD({low_herb:1});const lo=ACT.herb.find(a=>a.lv===45),hi=ACT.herb.find(a=>a.lv===65);return [outE(lo,Object.keys(lo.out)[0]),outE(hi,Object.keys(hi.out)[0])]});ok('固定件数只给低于当前境界的产物',l[0]===2&&l[1]===1,l);
const f=await p.evaluate(()=>{R0();syncPlots();const s='s_ningxiang';S.bank[s]=5;const c=CROPS[s];ADD({cuts_farm:30,cut_farm:.1,spd_farm:.2,low_farm:1});const t=farmT(c),e=farmQ(),o=[t,(c.t-30)*.9/1.2,e];S.bank[c.out]=0;plant(0,s);S.farm[0].t=t-1;o.push(harvest(0));S.farm[0].t=t;o.push(harvest(0),S.bank[c.out]);return o});ok('灵田：成熟时间按间隔和速度缩短，每次多一株',Math.abs(f[0]-f[1])<1e-6&&f[2]===5.5&&!f[3]&&f[4]&&f[5]>=4,f);
const y=await p.evaluate(()=>{R0();const sp=Object.keys(BYP)[0],b=addBeast(sp);const r0=bypRate(S.beasts[0]);ADD({yld_yushou:.5,dbl_yushou:.5});return bypRate(S.beasts[0])/r0});ok('御兽：灵兽副产物吃双倍和收获量',Math.abs(y-2.25)<1e-9,y);
const k=await p.evaluate(()=>{R0(3,79);const a=ACT.kui.find(x=>x.pup&&x.pup.kind!=='avatar'),v=ACT.kui.find(x=>x.pup&&x.pup.kind==='avatar'),g=ACT.forge.find(x=>x.gear&&!x.gin&&x.lv<60);const r=recalc;for(const x of [a,v,g])for(const i in x.in)S.bank[i]=1e5;ADD({dbl_kui:1,dbl_forge:1});const p0=S.pups.length;complete(a,{});const p1=S.pups.length;const g0=S.gear.length;complete(g,{});return [p1-p0,S.gear.length-g0,noMul(v),Object.values(ALLACT).filter(x=>x.zbao||x.gin||x.tool||x.stg).every(noMul)]});ok('傀儡、法宝也出双份；至宝、人王剑、工具、关隘、化身不多出',k.join()==='2,2,true,true',k);
const c=await p.evaluate(()=>{R0();S.buffs.jubao=100;S.act={sk:'combat',id:'snake'};recalc();return [B.dbl_kill,killD('yd3'),killD('huojing'),killD('shisui'),killD('huo_jp'),killD('by_yanlong'),killD('yansui'),killD('lingjing')]});ok('斩妖双倍只翻妖丹妖材',c[0]>0&&c[1]===c[0]&&c[2]===c[0]&&c[3]===c[0]&&!c[4]&&!c[5]&&!c[6]&&!c[7],c);
const m=await p.evaluate(()=>{R0();FULL2=()=>{for(const k in SK)S.pool[k]=poolMax(k);recalc()};FULL2();const bad=[];for(const k of ['yn:'+ACT.herb.find(a=>a.lv===45).id,'ft:s_ningxiang','fy','dblk','yld:herb','yld:farm','spd:farm']){const o=stGet(k),h=stHtml(o),v=sCalc(o);if(Math.abs(v-o.real)>1e-6||/undefined|NaN/.test(h))bad.push([k,v,o.real,h.slice(0,120)])}for(const k in SK)if(k!=='combat'&&/undefined|NaN/.test(TIPS.pool(k)+TIPS.bft(k)))bad.push(k);return bad});ok('悬停来源合起来等于实际',!m.length,m);
const o=await p.evaluate(()=>{const o=JSON.parse(JSON.stringify(S));delete o.yf;o.sv='0.157.0';const n=readSave(JSON.stringify(o));return n&&typeof n.yf==='object'});ok('老存档补上零头账',o);
ok('无报错',!errs.length,errs.slice(0,3));await b.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})();
