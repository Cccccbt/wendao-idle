/* 加成格（v0.160）与「炼法、炼体每个境界都服丹」。node tests/aid.test.js
   1. 炼法、炼体每段基础、进阶、最高三档吃的都是本段炼的丹；2. 旧符旧器具全有加成用处，一件省下的时间不低于做它的时间；
   3. 做对应的事才计时、自动续、闭关一样、同格不叠、低段的管不到高段、渡劫不算、分身不沾光；4. 老存档迁移；5. 每样都有图标和说明 */
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage(),er=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};p.on('pageerror',e=>er.push(e.message));
await p.goto('file://'+path.join(__dirname,'..','index.html'));await p.waitForTimeout(600);
const r=await p.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;modal=()=>{};const o={};
 const seg=l=>LVCAP.findIndex(c=>l<=c);o.pill=[];for(const k of ['ti','fa'])for(let s=0;s<5;s++)for(const ro of ['base','mid','top']){const a=ACT[k].find(a=>a.role===ro&&a.in&&seg(a.lv)===s),i=a&&Object.keys(a.in)[0],m=i&&ACT.alch.find(x=>x.out&&x.out[i]);if(!m||m.lv!==a.lv||ITEMS[i].ic!=='pill')o.pill.push([k,s,ro,i])}
 o.fuOpen=GATE.fu||0;
 /* 一件省下的时间比做它的时间：间隔类、聚灵类按做事时间算 */
 o.pay=[];const U=[0,1,2,3,4].map(s=>{const u={},set=(i,t)=>{if(!(u[i]<=t)){u[i]=t;return 1}};MAPS[s].mons.forEach(id=>{const m=MONM[id];[...m.drops,...(m.uq?[m.uq]:[])].forEach(d=>set(d[0],6/(d[1]*(d[2]||1))))});for(let ch=1;ch;){ch=0;for(const k in ACT)for(const a of ACT[k])if(a.out&&!a.pu&&!a.cc&&seg(a.lv)===s){let t=a.t;for(const i in a.in||{})t+=(u[i]??1e9)*a.in[i];if(t<1e8)for(const x in a.out)if(set(x,t/a.out[x]))ch=1}}return u});
 for(const i in AIDT){const g=ITEMS[i].aid,c=U[g.t][i],v=g.cut||Object.values(g.b)[0],w=g.cut?g.sec*v/(1-v):g.sec*v;o.pay.push([ITEMS[i].n,g.k,+(w/c).toFixed(2)])}
 S=freshLife(freshMeta());resetC();S.root=['火','木'];S.gu=['拳'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=1;for(const k in SK)S.xp[k]=XPT[33];recalc();S.hp=maxHp();
 const T=n=>{for(let i=0;i<n;i++)tick(1)},n=i=>S.bank[i]||0;
 ['fu_yinqi','fu_qingqi','ningyuan','cuiti','hanjingzhuang','fu_ling','fu_yinlei','xingchenzhongjia','zijinglun','huichun'].forEach(i=>add(i,i==='fu_yinqi'?2:2000));
 const F=ALLACT.fab4,d0=dur(F);useItem('fu_yinqi');o.idle=[n('fu_yinqi'),dur(F)===d0];start('fab4');T(1);o.on=[dur(F)/d0,n('fu_yinqi')];const c0=S.st.acts.fab4||0;T(600);o.renew=[n('fu_yinqi'),S.aidT.fa&&S.aidT.fa.left];T(605);o.gone=[!!S.aidT.fa,aidCutF(F)<1];
 S.aid.fa='fu_qingqi';T(3);o.low=[n('fu_qingqi'),!!S.aidT.fa];start('fab1');add('yangqisan',99);S.act={sk:'fa',id:'fab1'};T(1);o.low2=[n('fu_qingqi'),!!aidOn('fa')];
 stop();useItem('hanjingzhuang');useItem('fu_ling');const x0=xpMul('ti');start('tb4');T(1);o.xp=[x0,xpMul('ti')];const L0=S.aidT.fa.left;T(20);o.pause=S.aidT.fa.left===L0;stop();T(2);o.xpOff=xpMul('ti')===x0;
 S.pups.push({u:S.uid++,kind:'yy',tier:1,job:'tb4',prog:0,dur:99});S.xp.cult=xpT('cult')[38];start('tb4');T(1);{const P=S.pups[S.pups.length-1],q=dur(ALLACT.tb4)/aidCutF(ALLACT.tb4)*.97;P.job='tb4';P.prog=q;tickPups0(1e-6);o.pup=[aidCutF(ALLACT.tb4),P.prog/q]}S.pups=[];stop();T(1);
 const h=maxHp();useItem('zijinglun');useItem('xingchenzhongjia');useItem('fu_yinlei');S.food='huichun';fight('snake');tick(.2);o.fight=[maxHp()/h,B.spell-0,B.wuElDmg-0];const t0=tribNew(true);o.trib=t0.hpMax===h;tick(.2);o.back=AIDON.length;stop();tick(1);o.stop=[AIDON.length,maxHp()===h];
 S.aidT={};S.aid={ti:'hanjingzhuang'};start('tb4');const q=n('hanjingzhuang');offline(7200,false);o.off=q-n('hanjingzhuang');stop();
 o.see=Object.keys(AIDT).filter(i=>!itemUse(i).includes(aidFxT(i))||!/加成格/.test(itemUse(i))||!aidFxH(i).includes('<svg'));o.ic=Object.keys(AIDT).filter(i=>!/<svg/.test(icon(ITEMS[i].ic,ITEMS[i].c)));
 const z=JSON.parse(JSON.stringify(S));Object.assign(z,{sv:'0.158.0',act:{sk:'ti',id:'tb4'},queue:[{id:'fab6',g:{type:'n',v:5}},{id:'h1',g:{type:'n',v:5}}],bank:{tongshadai:3,hanjingzhuang:4,fu_yinqi:5,fu_ling:1},mxp:{tb4:500}});delete z.v160;delete z.aid;delete z.aidT;z.meta.lastVer='0.158.0';
 const m=readSave(JSON.stringify(z));o.mig=[m.act.id,m.queue.map(x=>x.id).join(),m.aid,m.bank.hanjingzhuang,m.mxp.tb4];return o});
ck('炼法、炼体每段三档都吃本段同级的丹',!r.pill.length,r.pill);ck('制符炼气就开放',r.fuOpen===0,r.fuOpen);
const low=r.pay.filter(x=>x[2]<(['fa','ti','xp'].includes(x[1])?1.5:1));ck('一件加成回得了本（间隔、聚灵不低于 1.5 倍，斩妖不低于 1 倍）',!low.length,low);if(process.argv.includes('-v'))console.log(r.pay.map(x=>x.join(' ')).join('；'));
ck('闲着不计时不消耗',r.idle[0]===2&&r.idle[1],r.idle);ck('开始炼法就用上一张，间隔 -6%',Math.abs(r.on[0]-.94)<1e-6&&r.on[1]===1,r.on);ck('用完自动续',r.renew[0]===0&&r.renew[1]>500,r.renew);ck('没有存货就停',!r.gone[0]&&!r.gone[1],r.gone);
ck('一阶的管不到二阶练法，也不白耗',r.low[0]===2000&&!r.low[1],r.low);ck('回头练一阶时用得上',r.low2[0]===1999&&r.low2[1],r.low2);
ck('聚灵符加炼体经验 25%，停下就没有',Math.abs(r.xp[1]-r.xp[0]-.25)<1e-6&&r.xpOff,r.xp);ck('换别的事做时停表',r.pause,r.pause);ck('分身不沾光',r.pup[0]===.94&&Math.abs(r.pup[1]-1)<.01,r.pup);
ck('斩妖三格都生效',Math.abs(r.fight[0]-1.05)<.01&&r.fight[1]>=.06&&r.fight[2]>=.06,r.fight);ck('渡劫不算，之后接上',r.trib&&r.back===3,[r.trib,r.back]);ck('撤离就没有',!r.stop[0]&&r.stop[1],r.stop);ck('闭关两小时用 4 件',r.off===4,r.off);
ck('每样都有图标、说明写着效果',!r.see.length&&!r.ic.length,[r.see,r.ic]);ck('老存档：缺丹的练法换掉，别的排队保留，旧货放进格子，熟练度保留',r.mig[0]==='t1'&&r.mig[1]==='h1'&&r.mig[2].ti==='hanjingzhuang'&&r.mig[2].fa==='fu_yinqi'&&r.mig[2].xp==='fu_ling'&&r.mig[3]===4&&r.mig[4]===500,r.mig);
ck('没有页面报错',!er.length,er);await b.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
