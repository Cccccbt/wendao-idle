/* 回归：v0.161.0 妖兽取消轻松、苦战：一张图八只一只比一只强，同处两只在同一档；都按最大一击算；退回上一处；每只都有对症；界面不再写轻松苦战；化身的旧实测作废
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/ladder.test.js */
const {chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch();let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x))};
const pg=await br.newPage({viewport:{width:1600,height:1000}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=4;for(const k in SK)S.xp[k]=XPT[90];S.orders=[];S.zo={0:3,1:3,2:3,3:3,4:3};recalc()});
const T=async(n,f)=>{const r=await pg.evaluate(f);ck(n,r===true,r)};
/* 金系妖兽的雷另加三成，按最大一击算，所以攻击数允许略低于上一只 */
/* v0.188 填了自己身法的妖兽（规格 47，炼气）看有效气血 = 气血 ÷ 对位的人打中它的几率（法修、武修取平均；第一处一级、第二处七级、第三处十三级、第四处二十级），容差 7%；别的照旧看气血 */
await T('八只从前到后一只比一只硬（气血，有自己身法的看有效气血），气血乘攻击也一样',()=>{const r=[],keep=[S.xp,S.bt],ZL=[1,7,13,20];const acc=(lv,fa)=>{S.bt=0;S.xp={...S.xp,cult:XPT[lv-1],ti:XPT[lv-1],fa:XPT[lv-1],shen:0};return hitAcc(fa)};
 MAPS.forEach(mp=>{const own=mp.mons.every(id=>MONM[id].eva!=null),ehp=(m,i)=>{if(!own)return m.hp;const lv=ZL[i>>1],h=[true,false].reduce((s,fa)=>{const a=acc(lv,fa);return s+Math.min(.95,a/(a+foeEva(m)))},0)/2;return m.hp/h};
 mp.mons.forEach((id,i)=>{if(!i)return;const a=MONM[mp.mons[i-1]],b=MONM[id],e=m=>m.atk*((m.kw||{}).thunder?1.3:1),x=ehp(a,i-1),y=ehp(b,i),t=own?.93:1;if(y<=x*t||y*e(b)<=x*e(a)*t)r.push([a.n,Math.round(x),a.atk,b.n,Math.round(y),b.atk])})});[S.xp,S.bt]=keep;return !r.length||r});
await T('同处两只在同一档：气血、攻击第一只不低于第二只的七成',()=>{const r=[];MAPS.forEach((mp,s)=>mp.zs.forEach((z,n)=>{if(s&&!n)return;/* 筑基起每张图第一处照顾刚破境的人，另有一条查 */const [a,b]=z.mons.map(i=>MONM[i]);for(const k of ['hp','atk'])if(a[k]<b[k]*.68||a[k]>b[k]*1.01)r.push([a.n,b.n,k,a[k],b[k]])}));return !r.length||r});
await T('筑基起每张图第一处第一只最大一击不到第二只的一半，第二只不到下一处第一只',()=>{const r=[];MAPS.forEach((mp,s)=>{if(!s)return;const [a,b,c]=mp.mons.map(i=>MONM[i]);if(a.atk>b.atk*.5||b.atk>c.atk)r.push([a.n,b.n,c.n])});return !r.length||r});
await T('同处第二只每只给的灵石、经验、妖丹不少于第一只',()=>{const r=[];MAPS.forEach(mp=>mp.zs.forEach(z=>{const [a,b]=z.mons.map(i=>MONM[i]);if(b.gold[1]<a.gold[1]||b.xp<a.xp||b.drops[0][1]<a.drops[0][1])r.push([a.n,b.n])}));return !r.length||r});
await T('每只普通妖兽都按最大一击算，都有两样对症',()=>MAPS.every(mp=>mp.mons.every(id=>wildBig(MONM[id])&&DZK[id]&&DZK[id].length===2&&DZK[id].every(([c])=>!c.startsWith('el:')||id==='chan'/* 蟾用火化寒 */||KE[c.slice(3)]===MONM[id].el))));
await T('退回：一处一处往前，第一处退到上一张图最后一处，最前是山魈',()=>{let m=MONM.mengyan;const l=[];while(m&&l.length<40){m=backMob(m);if(m)l.push(m.id)}return l.length===19&&l[0]==='jinwu'&&l[3]==='bingjia'&&l[l.length-1]==='shanxiao'&&backMob(MONM.boar).id==='shanxiao'||l});
await T('缺丹：气血还足就接着打；掉到吃丹线下或败过一场才退；退下来不会因缺丹连着退',()=>{const go=(id,hp,fl)=>{stop();S.fbk=null;potC().out='easy';S.food='huichun';S.bank.huichun=0;fight(id);C.fl=fl;S.hp=hp;return pillOutRetreat(MONM[S.act.id])};
 if(go('yingmo',maxHp(),0))return '气血足也退了';if(!go('yingmo',1,0)||S.act.id!=='tianmo')return S.act;if(pillOutRetreat(MONM[S.act.id]))return '又退了一处';if(!go('yingmo',maxHp(),1)||S.act.id!=='tianmo')return S.act;stop();return true});
await T('连败三次退回上一处',()=>{stop();S.fbk=null;S.food=null;fight('xukongyao');for(let i=0;i<3;i++)defeatWild(MONM.xukongyao);const r=S.act&&S.act.id==='xingshou'&&S.fbk.w==='败'||S.act;stop();return r});
await T('化身缺丹：改打不耗丹的，没有就待命',()=>{S.mrec={jinwu:{s:20,ph:300},xukongyao:{s:25,ph:380},tianmo:{s:5,ph:0}};S.kills={jinwu:99,xukongyao:99,tianmo:99};const p={kind:'avatar'};const a=avAlt(MONM.xukongyao,p);S.mrec.tianmo.ph=5;return a&&a.id==='tianmo'&&avAlt(MONM.xukongyao,p)===null});
await T('旧存档：化身的旧实测删掉（第二处起每处第二只留着）',()=>{const o={mrec:{jinwu:{s:5,ph:0},xukongyao:{s:25,ph:9},tianmo:{s:5,ph:0}},meta:{}};MIGS.filter(x=>x[0]==='0.161.0').forEach(x=>x[1](o,()=>{}));return Object.keys(o.mrec).join()==='xukongyao'||o});
await T('斩妖页：没有轻松苦战字样；首领有王冠；地点亮一到四格；打过的有时钟和丹瓶',()=>{S.mrec={mojiang:{s:19.4,ph:300}};S.view='combat';S.cmap=4;force=dirty=true;render(true);const v=document.querySelector('.zns').closest('main,#main,body'),t=v.innerText,z=[...document.querySelectorAll('.zn')].map(e=>e.querySelectorAll('.znp u.on').length).join();const b=document.querySelector('[data-fight="mojiang"]');
 return !/轻松|苦战/.test(t+TIPS.mon('mojiang')+TIPS.mon('mengyan'))&&!!document.querySelector('[data-fight="tianmozun"] .crn')&&z==='1,2,3,4'&&b.querySelectorAll('.mst2 .msi').length===2||[z,b.innerText]});
await T('小图标放得下，不撑破按钮',()=>{const l=[...document.querySelectorAll('.mbtn')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.innerText);return !l.length||l});
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
