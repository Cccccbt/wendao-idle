// 灵力限制：取消聚气后人不停手，放不起的招跳过改用基础战法；没有回灵丹（v0.143），旧档的清干净、熟练度转走；元婴双修水拳不再卡住；界面与文字不再提聚气
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
// 文字：除历史更新记录（CHANGELOG 数组所在行）外，代码里不再有「聚气」（聚气丹、聚气符这些名字除外）
{const root=path.join(__dirname,'..'),hit=[];for(const f of ['index.html',...fs.readdirSync(root+'/js').map(x=>'js/'+x),...fs.readdirSync(root+'/css').map(x=>'css/'+x)]){const s=fs.readFileSync(path.join(root,f),'utf8');s.split('\n').forEach((l,i)=>{if(/^ *\['0\.\d+\.\d+','20/.test(l))return;const t=l.replace(/聚气[丹散符]/g,'').replace(/疗伤、聚气、破境丹/g,'');if(/聚气|打坐回灵|边打边调息/.test(t)||/\bC\.jq\b|mpStrat/.test(t))hit.push(f+':'+(i+1))})}ck('代码里不再有聚气与灵力策略',!hit.length,hit)}
const cx=await b.newContext({viewport:{width:1600,height:1000},deviceScaleFactor:2}),p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
/* 各境界标准装（本阶良品全套） */
const SETS=[{weapon:'qingfeng',armor:'qingyun',head:'qingyuguan',neck:'wenyupei',back:'zhupifeng',off:'tongling',hand:'tonghuwan',ring:'tongjie',feet:'buxue'},{weapon:'xuanjian',armor:'xuangui',head:'xuantieguan',neck:'lingwenpei',back:'shoupichang',off:'xuanhulu',hand:'tiehuwan',ring:'tiejie',feet:'jifengxue'},{weapon:'hanshuang',armor:'bingcan',head:'bingpoguan',neck:'hanyupei',back:'bingcanpifeng',off:'hanbingjing',hand:'hanjinghuwan',ring:'hanjingjie',feet:'taxuexue'},{weapon:'xingyun',armor:'xingyi',head:'xingchenguan',neck:'xinghunpei',back:'xinghepifeng',off:'xingdoupan',hand:'xingwenhuwan',ring:'xingchenjie',feet:'xingbuxue'},{weapon:'zxweapon',armor:'zxarmor',head:'zxhead',neck:'zxneck',back:'zxback',off:'zxoff',hand:'zxhand',ring:'zxring',feet:'zxfeet'}];
const r=await p.evaluate(SETS=>{NOSAVE=true;const hi=setInterval(()=>{},1e9);for(let i=0;i<=hi;i++)clearInterval(i);S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.meta.tipMp=1;$('#modal').hidden=true;gainXp=()=>{};checkAch=()=>{};
const top=(k,e,n)=>SPL.filter(x=>!x.gone&&!x.tong&&x.dmg>0&&x.dmg<=700&&x.k===k&&(k==='fa'?x.el:x.men)===e).sort((a,c)=>c.dmg-a.dmg).slice(0,n).map(x=>x.id);
const set=(bt,root,gu,sp,bs)=>{S.bt=bt;const l=[10,30,50,70,89][bt];for(const k of ['ti','fa','cult'])S.xp[k]=XPT[l-1];S.xp.shen=XPT[(bt?l-10:1)-1];S.stg.shen=bt+1;S.stg.fa=STG.fa.filter(g=>g.lv<=l).length;/* 尺子：到这一级为止的炼法关隘都过了（v0.172.0 起，灵耗按这个定） */S.root=root;S.gu=gu;S.gear=[];S.eq={};S.beasts=[];S.pups=[];S.gf=[];SPL.forEach(x=>{if(!S.spl.includes(x.id))S.spl.push(x.id);S.shm[x.id]=MOVEXP[5]});S.bsm={};S.bsl=BASIC.map(x=>x.id);BASIC.forEach(x=>S.bsm[x.id]=BSXP[5]);S.spells=[...sp,BSID];S.bs=bs;S.food=S.fuA=S.fuD=null;recalc();S.hp=maxHp();S.mp=maxMp()};
const run=(id,T)=>{resetC();S.act={sk:'combat',id};S.mp=maxMp();const k0=S.st.kills;let idle=0,mxi=0,low=0,sw=0,neg=0,cs=0;const db=doBasic,sc=spCast;let nb=0;doBasic=(...a)=>{nb++;if(C.pad==='mp')sw++;return db(...a)};spCast=(...a)=>{nb++;cs++;return sc(...a)};for(let i=0;i<T*10;i++){if(!S.act||S.act.id!==id){S.act={sk:'combat',id};resetC()}S.time+=.1;const n0=nb,m0=S.mp;combat(.1);if(C.mon&&!(C.pfz>0)&&nb===n0)idle+=.1;else idle=0;mxi=Math.max(mxi,idle);if(C.mpLow===S.time)low++;if(S.mp<0)neg++;S.hp=maxHp();FX.length=0}doBasic=db;spCast=sc;return{out:cs/Math.max(1,cs+sw),kph:(S.st.kills-k0)/T*3600,mxi,low,sw,neg}};
const wear=(bt,e)=>{for(const sl in SETS[bt]){let b=SETS[bt][sl];if(sl==='weapon')b=BLKID('weapon',GEAR[b].tier,e);const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[sl]=u}recalc()};
const o={};const fa=n=>top('fa',n,3),wu=n=>top('wu',n,2),EL={火:'huodan',水:'bingzhen',金:'leiji',木:'qingmu',土:'yanqiang'};const bs=e=>(BASIC.find(x=>x.el===e)||{}).id;
set(3,['火'],[],top('fa','火',5),bs('火'));o.mage=run('bingpo',600);
// 元婴三种双修，水拳不低于其余平均的 85%
o.dual={};for(const [e,m] of [['水','拳'],['水','剑'],['水','掌'],['水','腿']]){set(3,[e],[m],[...fa(e),...wu(m)],bs(e));o.dual[e+m]=run('bingpo',6000).kph}/* 1500 秒只斩一百来只，单次浮动四五个百分点，量长些 */
// 基础战法付不起时换普通攻击
set(3,['火'],[],[],bs('火'));{const one=mp=>{resetC();S.act={sk:'combat',id:'xuanwu'};while(!C.mon)combat(.1);S.mp=mp;C.oi=0;ordGo(C.mon);return [C.bsCur,C.pad]};[o.poor,o.poorSw]=one(0);[o.rich]=one(maxMp())}
// 规格 30 口径：纯法修不带回灵手段，打本境界首领时放得出的法术占五成半到七成，其余用普通攻击垫
o.boss={};const CAP=[20,40,60,80,99],LY=[2,3,5,6,7],dep=x=>{let d=0,y=x;while(y=SPL.find(z=>z.evo===y.id))d++;return d};
for(const e of ['火','水','木','土','金'])for(const bt of [1,2,3,4]){const ok=SPL.filter(x=>!x.gone&&!x.tong&&!x.dodge&&x.dmg>0&&x.k==='fa'&&x.el===e&&(x.src==='start'||(x.src==='evo'?dep(x)<=[0,1,1,2,2][bt]:x.src==='skill'?x.lv<=CAP[bt]:rSpl(x.id)<=bt)));
 set(bt,[e],[],ok.filter(x=>!(x.evo&&ok.some(y=>y.id===x.evo))).sort((a,c)=>c.dmg-a.dmg).slice(0,bt+2).map(x=>x.id),bs(e));S.xp.cult=S.xp.fa=XPT[CAP[bt]-1];S.xp.ti=XPT[CAP[bt]-21];S.jie={};for(let i=0;i<bt;i++)S.jie[i]=2;SPL.forEach(x=>S.shm[x.id]=MOVEXP[LY[bt]]);
 wear(bt,e);recalc();
 /* 首领不死，满灵开打一分钟 */resetC();S.act={sk:'combat',id:MAPS[bt].boss};S.mp=maxMp();let c=0,w=0;const og=ordGo;ordGo=m=>{const t=og(m);if(C.pad==='mp')w++;else if(C.oF&&SPLM[S.spells[C.oF[0]]])c++;return t};for(let i=0;i<600;i++){S.time+=.1;S.hp=maxHp();if(C.mon)C.mhp=C.mon.hp;combat(.1);FX.length=0}ordGo=og;o.boss[e+bt]=[+(c/(c+w)).toFixed(2),+mpBudget().out.toFixed(2)]}
set(3,['火'],[],[],bs('火'));o.bs=bs('火');
// 没有回灵丹：不产出、不进坊市，每秒回上限的 15%；旧档的丹格、排队、熟练度、挂单都清掉或转走，旧丹还在
o.rg=mpRegen(true)/maxMp()/(1+(B.mpRegen||0));const HL=['huiling','yangling','xuanling','lingquanlu','taiqingye','qiongjiang'];
o.left=[HL.some(i=>ITEMS[i].mp||!ITEMS[i].old),Object.values(ALLACT).some(a=>HL.some(i=>a.out&&a.out[i])),mkBase().some(i=>HL.includes(i)),Object.values(DZK).some(z=>z.some(x=>!DZN[x[0]]&&!/^el:/.test(x[0])))];
{const q={mxp:{am1:500,b2:100},bank:{huiling:7},mpFood:'huiling',presets:[{mpFood:'huiling'},null],pot:{hp:40,mp:30,mk:0,mb:true},act:{sk:'alch',id:'am3'},queue:[{id:'am4'},{id:'x1'}],goal:{id:'am1'},pups:[{job:'am5'}],track:['cd4'],mk:{buy:{huiling:[1,2,3]},stock:{},ord:[{items:[['xuanling',5]]},{items:[['zhu',5]]}]},sect:{q:[{t:'item',id:'huiling'}]}};migHl(q,()=>{});const j=JSON.stringify(q);migHl(q,()=>{});o.mig={x:q.mxp,b:q.bank.huiling,mp:/mpFood|"mb"|"mk":0/.test(j),act:q.act,ql:q.queue.length,goal:q.goal,job:q.pups[0].job,tr:q.track,buy:Object.keys(q.mk.buy).length,ord:q.mk.ord.length,sq:q.sect.q[0].id,same:j===JSON.stringify(q)};
const w2=Object.assign(JSON.parse(JSON.stringify(S)),{vhl:0,mxp:{},st:{acts:{}},mast:{am1:20}});runMigs(w2,'0.134.0',()=>{});o.oldMast=w2.mxp.b2||0}
// 收支
set(3,['火'],[],top('fa','火',5),bs('火'));o.out=mpBudget().out;o.c=[0,.05,.35,.5,.97,1].map(mpCheng);
/* 招式卡、悬停写的耗灵就是出招实付（六层七五折算上）；兼修和纯法同价（v0.176） */
{set(2,['火'],['剑'],[...fa('火'),...wu('剑')],bs('火'));wear(2,'剑');const x=SPLM[S.spells[0]],num=h=>{const m=h.replace(/<[^>]*>/g,' ').match(/灵力 ?(\d+)/);return m?+m[1]:null};S.shm[x.id]=MOVEXP[7];const du=spPay(x);o.card=num(spCardO(x.id).st.join(' '));resetC();S.act={sk:'combat',id:'xuanwu'};S.time+=.1;combat(.1);S.mp=maxMp();S.spells=[x.id,...wu('剑')];const pr=doBasic;doBasic=()=>{};const b0=S.mp=maxMp();C.oi=0;ordGo(C.mon||curMon());doBasic=pr;o.paid=b0-S.mp;o.pay=du;S.spells=[x.id,BSID];recalc();o.solo=spPay(x);FX.length=0}
S.presets=[];presetSave(0);o.preset='mpStrat' in S.presets[0]||'bs2' in S.presets[0];
S.view='combat';S.act={sk:'combat',id:'xuanwu'};resetC();S.time+=5;for(let i=0;i<30;i++){S.time+=.1;combat(.1);S.hp=maxHp()}C.pfz=0;S.mp=0;C.oi=0;C.ow=.5;C.ol=1;C.pad='mp';C.mpLow=S.time;cSec='fight';FX.length=0;force=true;render(true);fast();return o},SETS);
await p.waitForTimeout(400);
ck('灵力见底也一直出手（两次出手最多隔 6 秒）',r.mage.mxi<6&&r.mage.low>100&&!r.mage.neg,r.mage);
const d=r.dual,ot=(d.水剑+d.水掌+d.水腿)/3;ck('元婴水拳不低于其余双修的 85%',d.水拳>=ot*.85,d);
ck('基础战法付不起就用普通攻击，付得起用回来',['pugong','guiyuan'].includes(r.poor)&&r.poorSw==='mp'&&r.rich===r.bs,r);
ck('回灵丹不再产出、不卖、不当对症',r.left.every(x=>!x),r.left);ck('每秒自回上限 15%',Math.abs(r.rg-.15)<1e-9,r.rg);
{const m=r.mig;ck('旧档：熟练度转走、丹格与挂单清掉、旧丹还在、只跑一次',m.x.b2===600&&!m.x.am1&&m.b===7&&!m.mp&&m.act.id==='x1'&&m.ql===1&&!m.goal&&m.job==='ap3'&&m.tr[0]==='cd3'&&!m.buy&&m.ord===1&&m.sq==='huichun'&&m.same,m);ck('更老的档按次数记的熟练度也转走',r.oldMast>=200,r.oldMast)}
ck('灵力仍有限制：不配省灵放不满',r.out>.3&&r.out<.98,r.out);{const v=Object.values(r.boss);console.log('     首领战里放得出的法术',JSON.stringify(r.boss));const av=[1,2,3,4].map(b=>+(['火','水','木','土','金'].reduce((a,e)=>a+r.boss[e+b][0],0)/5).toFixed(2));/* 单场有控制、随机打断，按境界取五系平均 */ck('规格 30：纯法修打首领，放得出的法术五成半到七成（五系平均 '+av+'）',av.every(x=>x>=.55&&x<=.7)&&v.every(x=>x[0]>=.5&&x[0]<=.8),r.boss)}
ck('招式卡写的耗灵等于实付，兼修不加价',Math.abs(r.card-r.pay)<1&&Math.abs(r.paid-r.pay)<1&&r.pay===r.solo,r);ck('几成的说法',JSON.stringify(r.c)===JSON.stringify(['不到一成','不到一成','三成半','五成','九成半','全部']),r.c);ck('配装方案不再存灵力策略',!r.preset);
const u=await p.evaluate(()=>{const c=[...document.querySelectorAll('.cdi.nomp')];return{n:c.length,t:c.map(e=>getComputedStyle(e.querySelector('em small'),'::after').content),bar:document.querySelector('#pmp').parentNode.className,txt:document.body.innerText.includes('聚气中')}}).catch(e=>({err:e.message}));
ck('付不起的招标「灵力不足」，灵力条变暗',u.n>0&&u.t.every(x=>x.includes('灵力不足'))&&/mplow/.test(u.bar)&&!u.txt,u);
ck('无报错',!er.length,er);await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
