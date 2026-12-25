/* 回归：v0.163.0 战败画面与法宝被夺：随机部位、空部位没事、最多丢一件、斩了夺回并穿上、赎回、离线、读档、转世前归还、哪些对手不夺
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/lose.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),p=await br.newPage({viewport:{width:1600,height:1000}}),errs=[];let bad=0;const ck=(n,ok,x)=>{if(ok!==true)bad++;console.log(ok===true?'ok  ':'FAIL',n,ok===true?'':JSON.stringify(x===undefined?ok:x))};
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&!/net::|Failed to load/.test(m.text())&&errs.push(m.text()));await p.goto(URL);await p.waitForTimeout(700);
const T=async(n,f)=>ck(n,await p.evaluate(f));
await p.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.root=['火'];S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=1;for(const k in SK)S.xp[k]=XPT[25];S.food=null;S.beasts=[];
 window.M=MAPS[1].mons[0];window.SLW=null;{const LG=loseGear;loseGear=m=>{if(!SLW)return LG(m);const R=Math.random;Math.random=()=>(SLOTS.indexOf(SLW)+.5)/SLOTS.length;const r=LG(m);Math.random=R;return r}}
 window.RST=(all=1)=>{S.lost=null;S.gear=[];S.eq={};SLOTS.forEach((sl,i)=>{S.eq[sl]=null;if(all){const id=Object.keys(GEAR).find(k=>GEAR[k].slot===sl&&GEAR[k].tier===2&&!GEAR[k].rw);const g={u:9000+i,b:id,q:1,af:[],jx:3,mk:'火',mks:['火']};S.gear.push(g);S.eq[sl]=g.u}});S.dgRun=null;S.fbk=null;S.act={sk:'combat',id:M};resetC();recalc()};
 window.DIE=m=>{m=m||MONM[M];C.mon=m;C.mhp=m.hp*.4;C.bm={};S.hp=1;C.sh=C.fsh=0;S.fuD=null;const R=Math.random;Math.random=()=>.001;monHit(m,50);Math.random=R};
 window.SL=sl=>{SLW=sl}});
await T('输了丢掉抽中部位的法宝，祭炼铭刻都带着',()=>{RST();SL('weapon');const u=S.eq.weapon;DIE();return S.lost&&S.lost.g.u===u&&S.lost.g.jx===3&&S.lost.g.mk==='火'&&S.lost.m===M&&S.eq.weapon===null&&!S.gear.some(g=>g.u===u)&&S.gear.length===8||S.lost});
await T('已经丢了一件，再输不丢第二件',()=>{SL('armor');DIE();return S.gear.length===8&&!!S.eq.armor&&S.lost.sl==='weapon'});
await T('斩别的妖兽不还，斩了夺宝的那只就夺回并穿上',()=>{C.mon=MONM[MAPS[1].mons[1]];win(C.mon);const a=!!S.lost;C.mon=MONM[M];win(C.mon);return a&&!S.lost&&S.eq.weapon===9000+SLOTS.indexOf('weapon')&&S.gear.length===9});
await T('那一格已换上别的，夺回后放进法宝囊',()=>{RST();SL('ring');DIE();const id=S.lost.g.b;S.gear.push({u:77,b:id,q:0,af:[]});S.eq.ring=77;loseBack();return S.eq.ring===77&&S.gear.length===10});
await T('抽到空部位没事',()=>{RST(0);SL('head');DIE();return !S.lost&&S.gear.length===0});
await T('首领、秘境、妖王也夺；宗门战、论道、奇缘、夺传承不夺',()=>{const r={};RST();SL('neck');S.act.id=MAPS[1].boss;DIE(MONM[MAPS[1].boss]);r.boss=!!S.lost;
 RST();const d=DGS.find(d=>d.list.length&&!d.clue);S.dgRun={id:d.id,i:0};DIE(dgMon(d.list[0]));r.dg=!!S.lost;S.dgRun=null;
 RST();const y=YW[0];S.act={sk:'combat',id:y.id};C.mon=MONM[y.id];C.mhp=9;S.hp=1;C.sh=C.fsh=0;ywHurt(1e9,'流血');r.yw=!!S.lost;
 r.no=Object.values(MONM).filter(m=>m.war||m.jz||m.qy||m.cc||m.ccb||m.id==='zongzhu').every(m=>!loseAble(m));r.all=MAPS.every(x=>[...x.mons,x.boss].every(i=>loseAble(MONM[i])));return r.boss&&r.dg&&r.yw&&r.no&&r.all||r});
await T('赎回：灵石不够不动，够了扣掉并穿上',()=>{RST();SL('back');DIE();const c=losePrice();S.gold=c-1;loseBuy();const a=!!S.lost&&S.gold===c-1;S.gold=c+5;loseBuy();return a&&c>0&&!S.lost&&S.gold===5&&!!S.eq.back});
await T('存档读回来还在，坏的丢掉',()=>{RST();SL('feet');DIE();const o=JSON.parse(JSON.stringify(S));normalize(o);const a=o.lost&&o.lost.sl==='feet';o.lost={g:{b:'没有'}};normalize(o);const b=JSON.parse(JSON.stringify(S));delete b.lost;normalize(b);return a&&o.lost===null&&b.lost===null});
await T('在线战败出战报：对手、余血、致命一下、被夺的法宝',()=>{RST();SL('weapon');S.view='combat';force=true;render();DIE();loseSync();const e=document.querySelector('#stage #defv');return !!e&&e.textContent.includes(MONM[M].n)&&e.textContent.includes('40%')&&!!e.querySelector('.dfg')&&!!e.querySelector('.dfheal')&&!/NaN|undefined/.test(e.innerHTML)||(e&&e.innerHTML.slice(0,300))});
await T('收起战报；再开打时自己收起',()=>{document.querySelector('[data-lose=x]').click();const a=!document.getElementById('defv')&&!DEFT;RST();DIE();loseSync();C.heal=0;C.mon=MONM[M];DEFT.at-=2000;loseSync();return a&&!document.getElementById('defv')});
await T('法宝囊写着在谁手里、赎金多少；斩妖页那只挂着标记',()=>{RST();SL('weapon');DIE();S.gold=1e7;const h=vGear();return h.includes('lsc')&&h.includes(S.lost.n)&&h.includes(fmt(losePrice()))&&h.includes('ds-weapon')&&/ds-weapon[^"]*lost/.test(h)&&monBtn(MONM[M],false,true).includes('lstag')&&!monBtn(MONM[MAPS[1].mons[1]],false,true).includes('lstag')});
await T('离线不弹画面，出关窗口写次数与得失',()=>{SLW=null;RST();loseClear();SL('weapon');S.xp.ti=0;S.away=null;MONM[M].atk0=MONM[M].atk;MONM[M].atk=1e6;S.last=Date.now();offline(1800,true);MONM[M].atk=MONM[M].atk0;const t=$('#mbody').innerHTML;$('#modal').hidden=true;return !DEFT&&t.includes('lsoff')&&/战败 \d+ 次/.test(t)&&S.gear.length>=8&&!!S.lost||[t.slice(0,300),S.gear.length]});
await T('转世结算前归还',()=>{SLW=null;RST();SL('weapon');DIE();const ca=S.bt,j=S.jie;S.bt=4;S.jie={4:0};lhSettle();const r=!S.lost&&S.gear.length===9;S.dead=false;S.lhSet=null;S.bt=ca;S.jie=j;return r});
ck('无报错',!errs.length,errs.slice(0,3));await br.close();console.log(bad?`${bad} 项不过`:'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
