/* 回归：v0.171.0 元素链、专精、破绽、辅助招、有灵根根骨才能用招、每秒伤害推算
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/lian.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1600,height:1000}}),errs=[];let bad=0;const ok=(c,n,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x))};pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const R=await pg.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;checkAch=gainXp=resKill=log=()=>{};loseGear=()=>null;const o={};
 const T={火:'huoqiu',水:'bingzhui',木:'tengfu',土:'luoshi',金:'gengjin'};
 const set=(bt,r,g,l)=>{S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=bt;for(const k in SK)S.xp[k]=xpT(k)[LVCAP[bt]-1];S.root=[...r];S.gu=[...g];S.beasts=[];S.pups=[];S.fuA=S.fuD=null;SPL.forEach(x=>x.gone||S.spl.includes(x.id)||S.spl.push(x.id));S.shm={};recalc();resetC();ordSet(l);S.hp=maxHp();S.mp=maxMp()};
 const chain=(els)=>{const ln=lianNew();return els.map(e=>{const s=lianStep(ln,e);return [+s.m.toFixed(2),s.ke?1:0,s.fin?1:0]})};
 /* 链 */
 set(4,ELS,[],[...['金','水','木','火','土'].map(e=>T[e]),'@bs']);o.c5=chain([...'金水木火土金水']);
 set(4,['水','火'],[],[T.水,T.火,'@bs']);o.c2=chain([...'水火水火火']);
 set(4,['金','水'],[],[T.金,T.水,'@bs']);o.cs=chain([...'金水金水']);
 set(4,['火'],[],['huoqiu','@bs']);o.c1=chain([...'火火火']);o.deep=[deepN('火'),deepC('火'),deepN('水'),stCap('火')];
 set(4,['火','水'],['拳'],['huoqiu','bengquan','bingzhui','@bs']);o.deepMix=[deepN('火'),deepN('拳')];
 /* 收尾一击：普通招触发、最后一环是辅助招也触发 */
 const cast=(l,n)=>{set(4,ELS,[],l);S.act={sk:'combat',id:MAPS[4].boss};while(!C.mon)combat(.05);const f0=S.st.lianFin||0;for(let i=0;i<n;i++){S.mp=maxMp();C.mhp=C.mon.hp;ordGo(C.mon)}return (S.st.lianFin||0)-f0};
 const cy=[T.金,T.水,T.木,T.火,T.土];o.fin=[cast(cy,12),cast([T.金,T.水,T.木,T.火,'aux_tu'],12),cast([T.金,T.木,T.水,T.火,T.土],12)];
 /* 相克必暴击 */
 {set(4,['水','火'],[],[T.水,T.火]);S.act={sk:'combat',id:MAPS[4].boss};while(!C.mon)combat(.05);let n=0,c=0;ordGo(C.mon);for(let i=0;i<40;i++){S.mp=maxMp();C.mhp=C.mon.hp;FX.length=0;ordGo(C.mon);const e=FX.find(x=>x.k==='spell');if(!e||e.miss)continue;n++;if(e.crit)c++}o.ke=[n,c]}
 /* 破绽：打中才算，过 12 秒消，只数排进顺序的门 */
 set(4,[],MENS,['bengquan','kaishan','saotang','liuyun','@bs']);C.ft=100;C.wm={拳:99,掌:95,腿:80,剑:89};o.poz=[pozN(),pozL().join(''),pozM(2),pozM(3),pozM(4)];
 set(4,[],['拳'],['bengquan','@bs']);C.ft=100;C.wm={拳:99,掌:99};o.poz1=pozN();
 /* 辅助招 */
 set(4,ELS,[],['aux_shui','@bs']);S.mp=0;auxDo(SPLM.aux_shui);const mp=S.mp/maxMp();S.hp=1;auxDo(SPLM.aux_mu);const hp=S.hp/maxHp();C.sh=0;for(let i=0;i<9;i++)auxDo(SPLM.aux_tu);const sh=C.sh/maxHp();auxDo(SPLM.aux_huo);const z=[zhuUse(),zhuUse(),zhuUse()];auxDo(SPLM.aux_jin);const f=[fastUse(),fastMp(),fastUse(),fastUse(),fastUse()];
 o.aux=[mp,SPLM.aux_shui.v[3],hp,sh,LIAN.shMax,z,SPLM.aux_huo.v[3],f,SPLM.aux_jin.v[3]];
 ordSet(['aux_shui','huoqiu','aux_shui','@bs']);o.du=[ordPlan().map(e=>e.on?1:0).join(''),ordCan('aux_shui')];
 o.auxAll=SPL.filter(x=>x.aux).map(x=>[x.el,x.v.length,x.cost,auxTxt(x)]);
 /* 推算与真打的灵力对得上（带锐金、回灵） */
 {set(3,['金','水','火'],[],['aux_jin','gengjin','bingzhui','aux_shui','huoqiu','@bs']);const q=ordSim();o.sim=!!q&&isFinite(JSON.stringify(q).length)&&!/null|NaN/.test(JSON.stringify(q))}
 /* 未通 */
 set(2,['火'],['拳'],['huoqiu','bingzhui','bengquan','kaishan','@bs']);o.lk=[ordPlan().map(e=>e.lk?1:0).join(''),ordOn().map(e=>e.id).join(),/未通/.test(ordCan('bingzhui')),ordCan('huoqiu')];
 S.root=['水'];S.gu=['掌'];recalc();o.lk2=ordOn().map(e=>e.id).join();
 set(1,['水'],['剑'],['huoqiu','bengquan','@bs']);o.fix=ordOn().map(e=>e.id===BSID?'':mvPathOf(SPLM[e.id])).join('');
 o.know=[knowPath('水'),knowPath('火')];
 /* 每秒伤害推算不动存档、不动战斗 */
 set(3,ELS.slice(0,3),['拳'],['huoqiu','bingzhui','bengquan','@bs']);S.act={sk:'combat',id:MAPS[3].mons[0]};while(!C.mon)combat(.05);combat(1);const a=JSON.stringify([S,C]),fx=FX.length,rr=Math.random,m0=JSON.stringify(MONM[MAPS[3].mons[0]]);const d=dpFight(17,20),d2=dpFight(17,20);o.dp=[!!d&&d.d>0,JSON.stringify([S,C])===a,FX.length===fx,Math.random===rr,JSON.stringify(MONM[MAPS[3].mons[0]])===m0,d&&d2&&d.d===d2.d];
 /* 体法兼修（v0.176）：没有十级门槛，按另一路占的出手时间平滑生效，不加灵耗 */
 {const lv=(k,n)=>S.xp[k]=xpT(k)[n-1],one=(bt,l,r=['火'],g=['剑'])=>{set(bt,r,g,l);return [duMix(),duF()]};
 o.du1=[one(4,['huoqiu','@bs']),one(4,['liuyun','@bs'])];o.duQ=[one(2,['huoqiu','liuyun','@bs'])];const cap=RMKE.火[2]*RMKD.剑[2];o.duQ.push(cap);
 const c0=spCost(SPLM.huoqiu);S.spells=['huoqiu','@bs'];recalc();o.duC=[c0,spCost(SPLM.huoqiu)];
 set(2,['火'],['剑'],['huoqiu','liuyun','@bs']);o.duG=[0,5,9,10,11,12,20,40].map(d=>{lv('ti',60-d);lv('fa',60);recalc();return duF()});
 const sh=[1,2,3,4].map(n=>one(2,['liuyun',...Array(n).fill('huoqiu')])[0]);o.duS=sh;o.duOld=[typeof isDual,typeof MPB.du,typeof LIAN.du]}
 /* 按相生排 */
 set(4,ELS,[],[T.火,T.金,T.土,T.木,T.水,'@bs']);o.sort=lianSorted().map(i=>i==='@bs'?i:SPLM[i].el).join('');
 return o});
ok(JSON.stringify(R.c5.map(x=>x[0]))==='[0,0.08,0.16,0.24,0.32,0.4,0.08]'&&R.c5[5][2]===1&&R.c5.filter(x=>x[2]).length===1,'顺相生每环 +8%，满五环收尾一次后重接',R.c5);
ok(JSON.stringify(R.c2)==='[[0,0,0],[0.04,1,0],[0.08,1,0],[0.08,1,0],[0.08,0,0]]','相克每环 +4%、必暴击，环数不超过系数，同系连放不断也不加',R.c2);
ok(R.cs[1][0]===.08&&R.cs[2][0]===.12&&R.cs[2][1]===0,'逆着相生接一环只算 4%',R.cs);
ok(R.c1.every(x=>!x[0])&&R.deep[0]===1&&R.deep[1]===2&&R.deep[2]===0&&R.deep[3]>=7,'单系没有链，有专精：多叠一层、上限高两层',[R.c1,R.deep]);
ok(R.deepMix[0]===0&&R.deepMix[1]===1,'两系法术没有专精，单门武技照有',R.deepMix);
ok(R.fin[0]===2&&R.fin[1]===2&&R.fin[2]===0,'五行圆转：满圈一次，末环是辅助招也算，不顺相生没有',R.fin);
ok(R.ke[0]>10&&R.ke[1]===R.ke[0],'相克接的每一招都暴击',R.ke);
ok(R.poz[0]===3&&R.poz[1]==='拳掌剑'&&R.poz.slice(2).join()==='0.08,0.16,0.25'&&R.poz1===0,'破绽只数 12 秒里挨过的门，单门没有',[R.poz,R.poz1]);
{const [mp,v,hp,sh,mx,z,zv,f,fv]=R.aux,q=(a,b)=>Math.abs(a-b)<.01;ok(q(mp,v)&&hp>.05&&q(sh,mx)&&q(z[0],1+zv)&&q(z[1],1+zv)&&z[2]===1&&q(f[0],1-fv)&&q(f[1],1-fv)&&q(f[3],1-fv)&&f[4]===1,'五招辅助法术的效果和次数',R.aux)}
ok(R.auxAll.length===5&&R.auxAll.every(x=>x[1]===4&&x[2]===0&&x[3]),'五系各一招，不耗灵力，有说明',R.auxAll);
ok(R.du[0]==='1101'&&/只能排一次/.test(R.du[1]),'同一种辅助招一轮只排一次',R.du);ok(R.sim,'灵力推算带辅助招不坏',R.sim);
ok(R.lk[0]==='01010'&&R.lk[1]==='huoqiu,bengquan,@bs'&&R.lk[2]&&R.lk[3]==='','没有灵根根骨的招标未通、不出手',R.lk);
ok(R.lk2==='bingzhui,kaishan,@bs','补了别的灵根根骨立刻通，原来的关上',R.lk2);ok(R.fix==='水剑','开局两招不对路就换成自己的',R.fix);
ok(R.du1.every(x=>x[0]===0&&x[1]===1),'只排一路不乘兼修系数',R.du1);ok(R.duQ[0][0]>.5&&Math.abs(R.duQ[0][1]-(1+(R.duQ[1]-1)*R.duQ[0][0]))<1e-9,'兼修系数按另一路的出手时间生效',R.duQ);
ok(new Set(R.duG).size===1,'炼体炼法差几级都一样，没有十级门槛',R.duG);ok(R.duC[0]===R.duC[1],'兼修法术不加灵耗',R.duC);ok(R.duS.every((x,i)=>!i||x<=R.duS[i-1]||R.duS[i-1]<1&&x>R.duS[i-1])&&R.duS.every(x=>x>0&&x<=1)&&R.duOld.join()==='undefined,undefined,undefined','另一路占得越少，系数越靠近 1',[R.duS,R.duOld]);
ok(R.know[0]&&!R.know[1],'铭刻只能铭自己有的路',R.know);
ok(R.dp.every(Boolean),'每秒伤害推算不动存档和战斗，同样的种子同样的数',R.dp);
ok(R.sort==='金水木火土@bs','按相生排',R.sort);
{const p=pg,Q=await p.evaluate(()=>{const o={},st=()=>{S.dgRun=null;S.act=null;resetC();recalc()};S.bt=4;['fa','ti','cult'].forEach(k=>S.xp[k]=XPT[98]);S.root=['火'];S.gu=['拳'];S.spl=SPL.filter(x=>!x.gone).map(x=>x.id);S.bsl=BASIC.map(b=>b.id);S.bs='pugong';st();
 /* 战法：可以放好几招不同的 */
 ordSet(['@bs','@bs:huodan','huoqiu','@bs:hanshan','@bs:nope']);o.bs=[ordOn().map(e=>e.k==='bs'?curBs(e.id).id:e.id).join(),ordCan('@bs:huodan')];
 ordSet(['huoqiu',...Array(30).fill('@bs:huodan')]);o.cap=[ordOn().length,ordCan('@bs'),ordFree().fa,ordSim().o.length>20];{const b=S.bt;S.bt=0;o.cap0=ordOn().length;S.bt=b}
 ordSet(['@bs:huodan','huoqiu','@bs']);ordSel=0;ordAct('dup');ordSel=3;ordAct('dup');o.dup=S.spells.join();ORPK={k:'bs',at:0};ordPicked('hanshan');ORPK={k:'bs',at:null};ordPicked('guiyuan');o.pick=[S.spells.join(),S.bs];
 S.bsl=S.bsl.filter(x=>x!=='yanbao');S.bsm={huodan:BSXP[9]-1};ordSet(['@bs:huodan','@bs']);bsGain(BSM.huodan);o.evo=S.spells.join();
 {const s=JSON.parse(JSON.stringify(S));presetSave(0);ordSet(['huoqiu']);presetLoad(0);o.pre=S.spells.join()}
 S.act={sk:'combat',id:MAPS[4].mons[0]};ordSet(['@bs:hanshan','@bs:huodan']);S.bsl.push('huodan');const seen=[],og=doBasic;doBasic=(b,...a)=>{seen.push(b.id);return og(b,...a)};for(let i=0;i<200;i++){S.hp=maxHp();S.mp=maxMp();combat(.1)}doBasic=og;o.go=[...new Set(seen)].sort().join();st();
 /* 方案里有没灵根根骨的招：照载，标未通不出手 */
 ordSet(['danhuo','pojun','@bs']);presetSave(1);S.root=['水'];S.gu=['掌'];recalc();presetLoad(1);o.plk=[ordPlan().filter(e=>e.lk).length,ordOn().filter(e=>e.k!=='bs').map(e=>mvPathOf(SPLM[e.id])).join('')];
 /* 新学的招不自动破专精、不把单修变兼修 */
 const put=(root,gu,sp,id)=>{S.root=root;S.gu=gu;S.spl=S.spl.filter(x=>x!==id);ordSet(sp);learnSpell(id);return S.spells.includes(id)};
 const tong=SPL.find(x=>x.k==='fa'&&!x.gone&&!x.aux&&!P9.includes(x.el)).id;o.put=[put([],['掌'],['kaishan','@bs'],tong),put(['火'],[],['huoqiu','@bs'],'danhuo'),put(['火','水'],[],['huoqiu','@bs'],'bingzhui')];
 /* 破绽：记着哪几门、各剩几秒 */
 S.root=[];S.gu=MENS;ordSet(['bengquan','kaishan','saotang','@bs']);S.act={sk:'combat',id:MAPS[4].mons[0]};for(let i=0;i<50&&!C.mon;i++)combat(.05);C.ft=100;C.wm={拳:99,掌:94,腿:80};const z=fxList('m').find(x=>x.k==='poz');o.poz=[z&&z.dr.map(([m,l])=>m+l).join(),(TIPS.fx('m.poz').match(/class="pzd"/g)||[]).length,(fxChip('m',z).match(/class="pzd"/g)||[]).length];st();
 S.root=ELS;S.gu=['拳'];ordSet(['huoqiu','aux_jin','bengquan','@bs']);o.aux=[(TIPS.oaux(1).match(/接下来 3 招/g)||[]).length,(TIPS.oaux(1).match(/<svg/g)||[]).length];S.view='combat';cSec='cfg';S.cfgTab='zs';force=dirty=true;return o});
 ok(Q.bs[0]==='pugong,huodan,huoqiu,pugong'.replace(/pugong$/,'hanshan')&&Q.bs[1]==='','战法可以放好几招不同的',Q.bs);
 ok(Q.cap[0]===31&&Q.cap[1]===''&&Q.cap[2]===5&&Q.cap[3]&&Q.cap0===31,'战法数量不限、不占法位，炼气也一样',[Q.cap,Q.cap0]);ok(Q.dup==='@bs:huodan,@bs:huodan,huoqiu,@bs,@bs:pugong','战法也能再排一次',Q.dup);
 ok(Q.pick[0]==='@bs:hanshan,@bs:huodan,huoqiu,@bs,@bs:pugong,@bs:guiyuan'&&Q.pick[1]==='pugong','换一格战法只动那一格',Q.pick);
 ok(Q.evo==='@bs:yanbao,@bs'&&Q.pre===Q.evo,'战法进阶、方案存取都跟着',[Q.evo,Q.pre]);ok(Q.go==='hanshan,huodan','轮到哪招战法就打哪招',Q.go);
 ok(Q.plk[0]===2&&Q.plk[1]==='水掌','方案里没有灵根根骨的招标未通不出手，补上自己的开局招',Q.plk);ok(Q.put.join()==='false,true,false','新学的招不自动变兼修、不自动加一系',Q.put);
 ok(Q.poz[0]==='拳11,掌6'&&Q.poz[1]===2&&Q.poz[2]===2,'破绽逐门显示剩几秒',Q.poz);ok(Q.aux[0]===2&&Q.aux[1]>=5,'锐金诀两个效果各一条、各有图标',Q.aux);
 await p.evaluate(()=>{setInterval(()=>{if(dirty||force){render();}},200)});await p.waitForFunction(()=>document.querySelectorAll('.k-dm .dmb u').length>10,null,{timeout:20000}).catch(()=>{});
 const G=await p.evaluate(()=>{const b=[...document.querySelectorAll('.k-dm .dmb')],m=[...document.querySelectorAll('.k-mp .omb')],h=b.map(x=>[...x.children].reduce((a,u)=>a+parseFloat(u.style.height),0));return [b.length,m.length,b.every((x,i)=>x.style.left===m[i].style.left),Math.max(...h),document.querySelectorAll('.k-dm .dmk svg').length,/NaN|undefined/.test(document.querySelector('.omps').outerHTML)]});
 ok(G[0]>10&&G[0]===G[1]&&G[2]&&Math.abs(G[3]-100)<.5&&G[4]>=2&&!G[5],'伤害图和蓝量图逐次对齐，最高一根顶满',G)}
ok(!errs.length,'无报错',errs);await br.close();console.log(bad?bad+' 项不过':'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e);process.exit(1)});
