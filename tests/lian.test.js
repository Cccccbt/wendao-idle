/* 回归：v0.171.0 元素链、专精、破绽、辅助招、有灵根根骨才能用招、每秒伤害推算
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/lian.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1600,height:1000}}),errs=[];let bad=0;const ok=(c,n,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x))};pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const R=await pg.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;checkAch=gainXp=resKill=log=()=>{};loseGear=()=>null;const o={};
 const T={火:'huoqiu',水:'bingzhui',木:'tengfu',土:'luoshi',金:'gengjin'};
 const set=(bt,r,g,l)=>{S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=bt;for(const k in SK)S.xp[k]=xpT(k)[LVCAP[bt]-1];S.root=[...r];S.gu=[...g];S.beasts=[];S.pups=[];S.fuA=S.fuD=null;SPL.forEach(x=>x.gone||S.spl.includes(x.id)||S.spl.push(x.id));S.shm={};recalc();resetC();ordSet(l);S.hp=maxHp();S.mp=maxMp()};
 const chain=(els)=>{const ln=lianNew();return els.map(e=>{const s=lianStep(ln,e);return [+s.m.toFixed(2),s.ke?1:0,s.fin?1:0]})};
 /* 链 */
 set(4,ELS,[],[...['金','水','木','火','土'].map(e=>T[e])]);o.c5=chain([...'金水木火土金水']);
 set(4,['水','火'],[],[T.水,T.火]);o.c2=chain([...'水火水火火']);
 set(4,['金','水'],[],[T.金,T.水]);o.cs=chain([...'金水金水']);
 set(4,['火'],[],['huoqiu']);o.c1=chain([...'火火火']);o.deep=[deepN('火'),deepC('火'),deepN('水'),stCap('火')];
 set(4,['火','水'],['拳'],['huoqiu','bengquan','bingzhui']);o.deepMix=[deepN('火'),deepN('拳')];
 /* 辅助法术不算系：带别系辅助仍是专精、没有链；夹在两系中间不接环也不断链 */
 set(4,ELS,[],['aux_shui','aux_jin',T.火]);o.auxEl=[lianEls().join(''),lianMax(),deepN('火')];set(4,ELS,[],[T.火,'aux_shui',T.土]);o.auxLk=[lianEls().join(''),JSON.stringify(lianLinks())];
 /* 收尾一击：中间夹着辅助招照样触发；五系里有一系只有辅助招就没有 */
 const cast=(l,n)=>{set(4,ELS,[],l);S.act={sk:'combat',id:MAPS[4].boss};while(!C.mon)combat(.05);const f0=S.st.lianFin||0;for(let i=0;i<n;i++){S.mp=maxMp();C.mhp=C.mon.hp;ordGo(C.mon)}return (S.st.lianFin||0)-f0};
 const cy=[T.金,T.水,T.木,T.火,T.土];o.fin=[cast(cy,12),cast([T.金,'aux_tu',T.水,T.木,T.火,T.土],14),cast([T.金,T.水,T.木,T.火,'aux_tu'],12),cast([T.金,T.木,T.水,T.火,T.土],12)];
 /* 相克必暴击 */
 {set(4,['水','火'],[],[T.水,T.火]);S.act={sk:'combat',id:MAPS[4].boss};while(!C.mon)combat(.05);let n=0,c=0;ordGo(C.mon);for(let i=0;i<40;i++){S.mp=maxMp();C.mhp=C.mon.hp;FX.length=0;ordGo(C.mon);const e=FX.find(x=>x.k==='spell');if(!e||e.miss)continue;n++;if(e.crit)c++}o.ke=[n,c]}
 /* 破绽：打中才算，过 12 秒消，只数排进顺序的门 */
 set(4,[],MENS,['bengquan','kaishan','saotang','liuyun']);C.ft=100;C.wm={拳:99,掌:95,腿:80,剑:89};o.poz=[pozN(),pozL().join(''),pozM(2),pozM(3),pozM(4)];
 /* v0.194：正在打的这一门也算；被控住时不计时；打在护盾上也算打中 */{C.wm={拳:99};HITMEN='掌';const n1=pozN();HITBS=1;const n2=pozN();HITBS=0;HITMEN='';
  S.act={sk:'combat',id:MAPS[4].boss};for(let i=0;i<80&&!C.mon;i++)combat(.05);C.wm={拳:C.ft-5};C.pfz=1;const a0=C.ft-C.wm.拳;combat(.5);const a1=C.ft-(C.wm.拳||0);C.wm={};C.msh=1e15;let hit=0;for(let i=0;i<30&&!hit;i++){HITMEN='掌';hitMon(1e4,'ti',{});HITMEN='';hit=C.wm.掌!=null}C.msh=0;o.pozR=[n1,n2,Math.abs(a1-a0)<.01,hit];S.act=null;resetC()}
 set(4,[],['拳'],['bengquan']);C.ft=100;C.wm={拳:99,掌:99};o.poz1=pozN();
 /* 辅助招 */
 set(4,ELS,[],['aux_shui']);S.mp=0;auxDo(SPLM.aux_shui);const mp=S.mp/maxMp();S.hp=1;auxDo(SPLM.aux_mu);const hp=S.hp/maxHp();C.sh=0;for(let i=0;i<9;i++)auxDo(SPLM.aux_tu);const sh=C.sh/maxHp();auxDo(SPLM.aux_huo);const z=[zhuUse(),zhuUse(),zhuUse()];auxDo(SPLM.aux_jin);const f=[fastUse(),fastMp(),fastUse(),fastUse(),fastUse()];
 o.aux=[mp,SPLM.aux_shui.v[3],hp,sh,LIAN.shMax,z,SPLM.aux_huo.v[3],f,SPLM.aux_jin.v[3]];
 ordSet(['aux_shui','huoqiu','aux_shui']);o.du=[ordPlan().map(e=>e.on?1:0).join(''),ordCan('aux_shui')];
 o.auxAll=SPL.filter(x=>x.aux).map(x=>[x.el,x.v.length,x.cost,auxTxt(x)]);
 /* 推算与真打的灵力对得上（带锐金、回灵） */
 {set(3,['金','水','火'],[],['aux_jin','gengjin','bingzhui','aux_shui','huoqiu']);const q=ordSim();o.sim=!!q&&isFinite(JSON.stringify(q).length)&&!/null|NaN/.test(JSON.stringify(q))}
 /* 未通 */
 set(2,['火'],['拳'],['huoqiu','bingzhui','bengquan','kaishan']);o.lk=[ordPlan().map(e=>e.lk?1:0).join(''),ordOn().map(e=>e.id).join(),/未通/.test(ordCan('bingzhui')),ordCan('huoqiu')];
 S.root=['水'];S.gu=['掌'];recalc();o.lk2=ordOn().map(e=>e.id).join();
 set(1,['水'],['剑'],['huoqiu','bengquan']);o.fix=ordOn().map(e=>mvPathOf(SPLM[e.id])).join('');
 o.know=[knowPath('水'),knowPath('火')];
 /* 每秒伤害推算不动存档、不动战斗 */
 set(3,ELS.slice(0,3),['拳'],['huoqiu','bingzhui','bengquan']);S.act={sk:'combat',id:MAPS[3].mons[0]};while(!C.mon)combat(.05);combat(1);const a=JSON.stringify([S,C]),fx=FX.length,rr=Math.random,m0=JSON.stringify(MONM[MAPS[3].mons[0]]);const d=dpFight(17,20),d2=dpFight(17,20);o.dp=[!!d&&d.d>0,JSON.stringify([S,C])===a,FX.length===fx,Math.random===rr,JSON.stringify(MONM[MAPS[3].mons[0]])===m0,d&&d2&&d.d===d2.d];
 /* 体法兼修（v0.176）：没有十级门槛，按另一路占的出手时间平滑生效，不加灵耗 */
 {const lv=(k,n)=>S.xp[k]=xpT(k)[n-1],one=(bt,l,r=['火'],g=['剑'])=>{set(bt,r,g,l);return [duMix(),duF()]};
 o.du1=[one(4,['huoqiu']),one(4,['liuyun'])];o.duQ=[one(2,['huoqiu','liuyun'])];const cap=RMKE.火[2]*RMKD.剑[2];o.duQ.push(cap);
 const c0=spCost(SPLM.huoqiu);S.spells=['huoqiu'];recalc();o.duC=[c0,spCost(SPLM.huoqiu)];
 set(2,['火'],['剑'],['huoqiu','liuyun']);o.duG=[0,5,9,10,11,12,20,40].map(d=>{lv('ti',60-d);lv('fa',60);recalc();return duF()});
 const sh=[1,2,3,4].map(n=>one(2,['liuyun',...Array(n).fill('huoqiu')])[0]);o.duS=sh;o.duOld=[typeof isDual,typeof MPB.du,typeof LIAN.du]}
 /* 按相生排 */
 set(4,ELS,[],[T.火,T.金,T.土,T.木,T.水]);o.sort=lianSorted().map(i=>SPLM[i].el).join('');
 o.tab={ring:LIAN.ring,shX:LIAN.shX,poz:LIAN.poz,f:LIAN.f,w:LIAN.w};
 return o});
{const e=(a,b)=>Math.abs(a-b)<1e-9,g=R.tab;ok(g.ring.length===5&&g.poz.length===5&&g.ring.every((r,b)=>r.length===4&&r.every((v,i)=>v>0&&(!i||v>=r[i-1])&&(!b||v>=g.ring[b-1][i])))&&g.poz.every((r,b)=>r.length===5&&r.every((v,i)=>(!i||v>=r[i-1])&&(!b||v>=g.poz[b-1][i]))),'每环、破绽随境界、随系数门数只升不降',g);
ok(g.f.flat().every(x=>x===1)&&g.w.flat().every(x=>x>=.95&&x<=1.05),'多系多门的底子不再暗扣',[g.f,g.w]);R.c5q=R.c5.every((x,i)=>e(x[0],[0,1,2,3,4,5,1][i]*g.ring[4][3]*g.shX))}
ok(R.c5q&&R.c5[5][2]===1&&R.c5.filter(x=>x[2]).length===1,'顺相生每环是换系的两倍，满五环收尾一次后重接',R.c5);
const u2=R.tab.ring[4][0],n2=x=>+x.toFixed(2);ok(JSON.stringify(R.c2)===JSON.stringify([[0,0,0],[n2(u2),1,0],[n2(u2*2),1,0],[n2(u2*2),1,0],[n2(u2*2),0,0]]),'相克每环一份、必暴击，环数不超过系数，同系连放不断也不加',R.c2);
ok(R.cs[1][0]===n2(u2*2)&&R.cs[2][0]===n2(u2*3)&&R.cs[2][1]===0,'逆着相生接一环只算一份',R.cs);
ok(R.c1.every(x=>!x[0])&&R.deep[0]===1&&R.deep[1]===2&&R.deep[2]===0&&R.deep[3]>=7,'单系没有链，有专精：多叠一层、上限高两层',[R.c1,R.deep]);
ok(R.deepMix[0]===0&&R.deepMix[1]===1,'两系法术没有专精，单门武技照有',R.deepMix);
ok(R.auxEl[0]==='火'&&R.auxEl[1]===0&&R.auxEl[2]>0&&R.auxLk[0]==='火土'&&!JSON.parse(R.auxLk[1])[1]&&JSON.parse(R.auxLk[1])[2]==='sheng','辅助法术不算系：带别系辅助仍是专精，夹在两系中间不断链',[R.auxEl,R.auxLk]);
ok(R.fin[0]===2&&R.fin[1]===2&&R.fin[2]===0&&R.fin[3]===0,'五行圆转：满圈一次，中间夹辅助招也算；有一系只有辅助招、不顺相生都没有',R.fin);
ok(R.ke[0]>10&&R.ke[1]===R.ke[0],'相克接的每一招都暴击',R.ke);
ok(R.pozR.join()==='2,1,true,true','破绽：正在打的这一门也算（基础战法不算）、被控住不计时、打在护盾上也算',R.pozR);ok(R.poz[0]===3&&R.poz[1]==='拳掌剑'&&R.poz.slice(2).join()===R.tab.poz[4].slice(2).join()&&R.poz1===0,'破绽只数 12 秒里挨过的门，单门没有',[R.poz,R.poz1]);
{const [mp,v,hp,sh,mx,z,zv,f,fv]=R.aux,q=(a,b)=>Math.abs(a-b)<.01;ok(q(mp,v)&&hp>.05&&q(sh,mx)&&q(z[0],1+zv)&&q(z[1],1+zv)&&z[2]===1&&q(f[0],1-fv)&&q(f[1],1-fv)&&q(f[3],1-fv)&&f[4]===1,'五招辅助法术的效果和次数',R.aux)}
ok(R.auxAll.length===5&&R.auxAll.every(x=>x[1]===4&&x[2]===0&&x[3]),'五系各一招，不耗灵力，有说明',R.auxAll);
ok(R.du[0]==='110'&&/只能排一次/.test(R.du[1]),'同一种辅助招一轮只排一次',R.du);ok(R.sim,'灵力推算带辅助招不坏',R.sim);
ok(R.lk[0]==='0101'&&R.lk[1]==='huoqiu,bengquan'&&R.lk[2]&&R.lk[3]==='','没有灵根根骨的招标未通、不出手',R.lk);
ok(R.lk2==='bingzhui,kaishan','补了别的灵根根骨立刻通，原来的关上',R.lk2);ok(R.fix==='水剑','开局两招不对路就换成自己的',R.fix);
ok(R.du1.every(x=>x[0]===0&&x[1]===1),'只排一路不乘兼修系数',R.du1);ok(R.duQ[0][0]>.5&&Math.abs(R.duQ[0][1]-(1+(R.duQ[1]-1)*R.duQ[0][0]))<1e-9,'兼修系数按另一路的出手时间生效',R.duQ);
ok(new Set(R.duG).size===1,'炼体炼法差几级都一样，没有十级门槛',R.duG);ok(R.duC[0]===R.duC[1],'兼修法术不加灵耗',R.duC);ok(R.duS.every((x,i)=>!i||x<=R.duS[i-1]||R.duS[i-1]<1&&x>R.duS[i-1])&&R.duS.every(x=>x>0&&x<=1)&&R.duOld.join()==='undefined,undefined,undefined','另一路占得越少，系数越靠近 1',[R.duS,R.duOld]);
ok(R.know[0]&&!R.know[1],'铭刻只能铭自己有的路',R.know);
ok(R.dp.every(Boolean),'每秒伤害推算不动存档和战斗，同样的种子同样的数',R.dp);
ok(R.sort==='金水木火土','按相生排',R.sort);
{const p=pg,Q=await p.evaluate(()=>{const o={},st=()=>{S.dgRun=null;S.act=null;resetC();recalc()};S.bt=4;['fa','ti','cult'].forEach(k=>S.xp[k]=XPT[98]);S.root=['火'];S.gu=['拳'];S.spl=SPL.filter(x=>!x.gone).map(x=>x.id);S.bsl=BASIC.map(b=>b.id);S.bs='pugong';st();
 /* 基础战法不在顺序里，只选一种（v0.184） */
 ordSet(['@bs','huoqiu','@bs:huodan']);o.bs=[S.spells.join(),ordCan('huoqiu')];ordSet(['huoqiu'],'hanshan');o.pick=[S.bs,curBs().id];
 S.bsl=S.bsl.filter(x=>x!=='yanbao');S.bsm={huodan:BSXP[9]-1};ordSet(['huoqiu'],'huodan');bsGain(BSM.huodan);o.evo=S.bs;presetSave(0);ordSet(['bengquan'],'pugong');presetLoad(0);o.pre=[S.spells.join(),S.bs];
 /* 方案里有没灵根根骨的招：照载，标未通不出手 */
 ordSet(['danhuo','pojun']);presetSave(1);S.root=['水'];S.gu=['掌'];recalc();presetLoad(1);o.plk=[ordPlan().filter(e=>e.lk).length,ordOn().map(e=>mvPathOf(SPLM[e.id])).join('')];
 /* 新学的招不自动破专精、不把单修变兼修 */
 const put=(root,gu,sp,id)=>{S.root=root;S.gu=gu;S.spl=S.spl.filter(x=>x!==id);ordSet(sp);learnSpell(id);return S.spells.includes(id)};
 const tong=SPL.find(x=>x.k==='fa'&&!x.gone&&!x.aux&&!P9.includes(x.el)).id;o.put=[put([],['掌'],['kaishan'],tong),put(['火'],[],['huoqiu'],'danhuo'),put(['火','水'],[],['huoqiu'],'bingzhui')];
 /* 破绽：记着哪几门、各剩几秒 */
 S.root=[];S.gu=MENS;ordSet(['bengquan','kaishan','saotang']);S.act={sk:'combat',id:MAPS[4].mons[0]};for(let i=0;i<50&&!C.mon;i++)combat(.05);C.ft=100;C.wm={拳:99,掌:94,腿:80};const z=fxList('m').find(x=>x.k==='poz');o.poz=[z&&z.dr.map(([m,l])=>m+l).join(),(TIPS.fx('m.poz').match(/class="pzd"/g)||[]).length,(fxChip('m',z).match(/class="pzd"/g)||[]).length];st();
 S.root=ELS;S.gu=['拳'];ordSet(['huoqiu','aux_jin','bengquan']);o.aux=[(TIPS.oaux(1).match(/接下来 3 招/g)||[]).length,(TIPS.oaux(1).match(/<svg/g)||[]).length];S.view='combat';cSec='fight';force=dirty=true;return o});
 ok(Q.bs[0]==='huoqiu','基础战法放不进出招顺序',Q.bs);ok(Q.pick.join()==='hanshan,hanshan','单独选一种',Q.pick);
 ok(Q.evo==='yanbao'&&Q.pre.join()==='huoqiu,yanbao','战法进阶、方案存取都跟着',[Q.evo,Q.pre]);
 ok(Q.plk[0]===2&&Q.plk[1]==='水掌','方案里没有灵根根骨的招标未通不出手，补上自己的开局招',Q.plk);ok(Q.put.join()==='false,true,false','新学的招不自动变兼修、不自动加一系',Q.put);
 ok(Q.poz[0]==='拳11,掌6'&&Q.poz[1]===2&&Q.poz[2]===2,'破绽逐门显示剩几秒',Q.poz);ok(Q.aux[0]===2&&Q.aux[1]>=5,'锐金诀两个效果各一条、各有图标',Q.aux);
 await p.evaluate(()=>{setInterval(()=>{if(dirty||force){render();}},200)});await p.waitForFunction(()=>document.querySelectorAll('.k-dm .dmb u').length>10,null,{timeout:20000}).catch(()=>{});
 const G=await p.evaluate(()=>{const b=[...document.querySelectorAll('.k-dm .dmb')],m=[...document.querySelectorAll('.k-mp .omb')],h=b.map(x=>[...x.children].reduce((a,u)=>a+parseFloat(u.style.height),0));return [b.length,m.length,b.every((x,i)=>x.style.left===m[i].style.left),Math.max(...h),document.querySelectorAll('.k-dm .dmk svg').length,/NaN|undefined/.test(document.querySelector('.omps').outerHTML)]});
 ok(G[0]>10&&G[0]===G[1]&&G[2]&&Math.abs(G[3]-100)<.5&&G[4]>=2&&!G[5],'伤害图和蓝量图逐次对齐，最高一根顶满',G)}
ok(!errs.length,'无报错',errs);await br.close();console.log(bad?bad+' 项不过':'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e);process.exit(1)});
