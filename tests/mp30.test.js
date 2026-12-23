// 灵力限制：取消聚气后人不停手，放不起的招跳过改用基础战法；回灵丹 60 秒内化开；元婴双修水拳不再卡住；界面与文字不再提聚气
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
// 文字：除历史更新记录（CHANGELOG 数组所在行）外，代码里不再有「聚气」（聚气丹、聚气符这些名字除外）
{const root=path.join(__dirname,'..'),hit=[];for(const f of ['index.html',...fs.readdirSync(root+'/js').map(x=>'js/'+x),...fs.readdirSync(root+'/css').map(x=>'css/'+x)]){const s=fs.readFileSync(path.join(root,f),'utf8');s.split('\n').forEach((l,i)=>{if(/^ *\['0\.\d+\.\d+','20/.test(l))return;const t=l.replace(/聚气[丹散符]/g,'').replace(/疗伤、聚气、破境丹/g,'');if(/聚气|打坐回灵|边打边调息/.test(t)||/\bC\.jq\b|mpStrat/.test(t))hit.push(f+':'+(i+1))})}ck('代码里不再有聚气与灵力策略',!hit.length,hit)}
const cx=await b.newContext({viewport:{width:1600,height:1000},deviceScaleFactor:2}),p=await cx.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{NOSAVE=true;const hi=setInterval(()=>{},1e9);for(let i=0;i<=hi;i++)clearInterval(i);S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.meta.tipMp=1;$('#modal').hidden=true;gainXp=()=>{};checkAch=()=>{};
const top=(k,e,n)=>SPL.filter(x=>!x.gone&&!x.tong&&x.dmg>0&&x.dmg<=700&&x.k===k&&(k==='fa'?x.el:x.men)===e).sort((a,c)=>c.dmg-a.dmg).slice(0,n).map(x=>x.id);
const set=(bt,root,gu,sp,bs)=>{S.bt=bt;const l=[10,30,50,70,89][bt];for(const k of ['ti','fa','cult'])S.xp[k]=XPT[l-1];S.xp.shen=XPT[(bt?l-10:1)-1];S.stg.shen=bt+1;S.root=root;S.gu=gu;S.gear=[];S.eq={};S.beasts=[];S.pups=[];S.gf=[];SPL.forEach(x=>{if(!S.spl.includes(x.id))S.spl.push(x.id);S.shm[x.id]=MOVEXP[5]});S.bsm={};S.bsl=BASIC.map(x=>x.id);BASIC.forEach(x=>S.bsm[x.id]=BSXP[5]);S.spells=sp;S.bs=bs;S.food=S.mpFood=S.fuA=S.fuD=null;recalc();S.hp=maxHp();S.mp=maxMp()};
const run=(id,T)=>{resetC();S.act={sk:'combat',id};S.mp=maxMp();const k0=S.st.kills;let idle=0,mxi=0,low=0,sw=0,neg=0,last=null;const db=doBasic;let nb=0;doBasic=(...a)=>{nb++;return db(...a)};for(let i=0;i<T*10;i++){if(!S.act||S.act.id!==id){S.act={sk:'combat',id};resetC()}S.time+=.1;const n0=nb,m0=S.mp;combat(.1);if(C.mon&&!(C.pfz>0)&&nb===n0)idle+=.1;else idle=0;mxi=Math.max(mxi,idle);if(C.mpLow===S.time)low++;if(C.bsSw)sw++;if(S.mp<0)neg++;S.hp=maxHp();FX.length=0}doBasic=db;return{kph:(S.st.kills-k0)/T*3600,mxi,low,sw,neg}};
const o={};const fa=n=>top('fa',n,3),wu=n=>top('wu',n,2),EL={火:'huodan',水:'bingzhen',金:'leiji',木:'qingmu',土:'yanqiang'};const bs=e=>(BASIC.find(x=>x.el===e)||{}).id;
set(3,['火'],[],top('fa','火',5),bs('火'));o.mage=run('bingpo',600);
// 元婴三种双修，水拳不低于其余平均的 85%
o.dual={};for(const [e,m] of [['水','拳'],['水','剑'],['水','掌'],['水','腿']]){set(3,[e],[m],[...fa(e),...wu(m)],bs(e));o.dual[e+m]=run('bingpo',1500).kph}
// 基础战法付不起时换普通攻击
set(3,['火'],[],[null],bs('火'));resetC();S.mp=0;o.poor=curBs().id;o.poorSw=!!C.bsSw;S.mp=maxMp();o.rich=curBs().id;o.bs=bs('火');
// 回灵丹：60 秒内化开，共回上限的 MPB.pill 倍；药力没化完不再吃
S.mpFood='lingquanlu';S.bank.lingquanlu=5;S.mp=0;const m0=maxMp();drinkMp();const left=S.bank.lingquanlu;drinkMp();o.once=left===4&&S.bank.lingquanlu===4;o.pk=MPB.pill;let sum=0;for(let i=0;i<MPB.dur*10;i++){sum+=mpPillRate()*.1;C.mpb=Math.max(0,C.mpb-.1)}o.pill=sum/m0;o.after=mpPillRate();o.lowPill=mpPillF('huiling');
// 收支：带丹能放得比不带多
set(3,['火'],[],top('fa','火',5),bs('火'));S.mpFood='lingquanlu';S.bank.lingquanlu=50;const q=mpBudget();o.out=q.out;o.outP=q.outP;o.c=[0,.05,.35,.5,.97,1].map(mpCheng);
/* 招式卡、悬停写的耗灵就是出招实付（双修加价、六层七五折都算上） */
{set(3,['火'],['剑'],[...fa('火'),...wu('剑')],bs('火'));const x=SPLM[S.spells[0]],num=h=>{const m=h.replace(/<[^>]*>/g,' ').match(/灵力 ?(\d+)/);return m?+m[1]:null};S.shm[x.id]=MOVEXP[7];const du=spPay(x);o.card=num(spCardO(x.id).st.join(' '));resetC();S.act={sk:'combat',id:'xuanwu'};S.time+=.1;combat(.1);S.mp=maxMp();S.spells=[x.id,...wu('剑')];C.spt=[999,-999,-999];const pr=doBasic;doBasic=()=>{};C.pfz=0;S.mp=maxMp();const b0=S.mp;for(let i=0;i<80&&S.mp>=b0-1;i++){C.spt=[999,-999,-999];C.pfz=0;S.hp=maxHp();S.time+=.1;combat(.1)}doBasic=pr;o.paid=b0-S.mp;o.pay=du;S.spells=[x.id];recalc();o.solo=spPay(x);FX.length=0}
S.presets=[];presetSave(0);o.preset='mpStrat' in S.presets[0]||'bs2' in S.presets[0];
S.view='combat';S.act={sk:'combat',id:'xuanwu'};resetC();S.time+=5;for(let i=0;i<30;i++){S.time+=.1;combat(.1);S.hp=maxHp()}C.pfz=0;S.mp=0;C.mpLow=S.time;S.spells.forEach((x,i)=>C.spt[i]=99);FX.length=0;force=true;render(true);fast();return o});
await p.waitForTimeout(400);
ck('灵力见底也一直出手（两次出手最多隔 6 秒）',r.mage.mxi<6&&r.mage.low>100&&!r.mage.neg,r.mage);
const d=r.dual,ot=(d.水剑+d.水掌+d.水腿)/3;ck('元婴水拳不低于其余双修的 85%',d.水拳>=ot*.85,d);
ck('基础战法付不起就用普通攻击，付得起用回来',r.poor==='pugong'&&r.poorSw&&r.rich===r.bs,r);
ck('回灵丹 60 秒内化开，化完前不再吃',r.once&&Math.abs(r.pill-r.pk)<.05&&r.after===0,r);ck('低阶丹药力打折',r.lowPill<.1,r);
ck('收支：带丹放得更多',r.outP>r.out&&r.out>.3&&r.out<.9,r);ck('招式卡写的耗灵等于实付',Math.abs(r.card-r.pay)<=.5&&Math.abs(r.paid-r.pay)<1&&r.pay>r.solo*1.3,r);ck('几成的说法',JSON.stringify(r.c)===JSON.stringify(['不到一成','不到一成','三成半','五成','九成半','全部']),r.c);ck('配装方案不再存灵力策略',!r.preset);
const u=await p.evaluate(()=>{const c=[...document.querySelectorAll('.cdi.nomp')];return{n:c.length,t:c.map(e=>getComputedStyle(e.querySelector('em small'),'::after').content),bar:document.querySelector('#pmp').parentNode.className,txt:document.body.innerText.includes('聚气中')}}).catch(e=>({err:e.message}));
ck('付不起的招标「灵力不足」，灵力条变暗',u.n>0&&u.t.every(x=>x.includes('灵力不足'))&&/mplow/.test(u.bar)&&!u.txt,u);
ck('无报错',!er.length,er);await b.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
