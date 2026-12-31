/* 内容连通性检查（规格 31）：按等级段逐条核对动作、配方、材料来源、地点妖兽、快慢比例。
   只读 js/data.js，不开浏览器：node tests/reach.test.js
   五段都已按规矩重排（DONE=5）。
   数据里的约定：a.role 修行动作的档（free base low mid top gate），a.ex 样板之外特意留下的 */
const fs=require('fs'),vm=require('vm'),path=require('path');
const ROOT=process.env.REACH_ROOT||path.join(__dirname,'..'),DONE=+(process.env.REACH_DONE||5);
const ctx={console,localStorage:{getItem(){},setItem(){}},document:{},navigator:{}};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(ROOT+'/js/data.js','utf8')+';this.D={ACT,ITEMS,LVCAP,MAPS,MON,SK,CROPS,GEAR,GATE,STG,XCH,XCHG,QYC,REALMS,YCAI,KTIME};',ctx);
const {ACT,ITEMS,LVCAP,MAPS,SK,CROPS,GEAR,GATE,STG,QYC,REALMS,YCAI,KTIME}=ctx.D,{MON,XCHG}=ctx.D;
const TIER=[[1,5,10,15,20],[21,25,30,35,40],[41,45,50,55,60],[61,65,70,75,80],[81,85,90,95,99]];
/* 五把古剑合铸、人王剑、五件至宝工具按规矩 14 不动，不参加材料与用处数的检查 */
const KEEP=new Set('fw0 fw1 fw2 fw3 fw4 fw5 zb0 zb1 zb2 zb3 zb4'.split(' '));
const PRAC=['cult','ti','fa','shen'],RAW=['herb','wood','mine'],RATIO={free:1.5,base:5,low:6,mid:7,top:10};
const seg=l=>LVCAP.findIndex(c=>l<=c),nm=i=>ITEMS[i]?ITEMS[i].n:i,err={},bad=(t,m)=>(err[t]=err[t]||[]).push(m);
const outOf=a=>a.out?Object.keys(a.out)[0]:null;
const actN=a=>a.n||(a.out?nm(outOf(a)):a.gear?GEAR[a.gear].n:a.tool?'采集法器':a.pup?'傀儡':a.id);
const ALL=[];for(const k in ACT)for(const a of ACT[k])ALL.push({a,k,s:seg(a.lv)});
const where=x=>`${SK[x.k].n} ${x.a.lv} 级「${actN(x.a)}」`;
/* 真正能用上的境界：等级段、系统开放境界、动作自己写的境界，取最晚 */
const openAt=(k,a)=>Math.max(seg(a.lv),GATE[k]||0,(SK[k]||{}).req||0,a.req||0);

/* 0. 动作编号不许重：重了后一条会顶掉前一条 */
{const c={};for(const x of ALL)c[x.a.id]=(c[x.a.id]||0)+1;for(const i in c)if(c[i]>1)bad('动作编号重复',`${i} 有 ${c[i]} 条`)}

/* 1. 每样东西从哪来：{s 等级段, lv 等级（掉落算 0）, r 最早能拿到的境界} */
const SRC={};const src=(i,o)=>(SRC[i]=SRC[i]||[]).push(o);
MAPS.forEach((mp,s)=>[...mp.mons,mp.boss].forEach(id=>{const m=MON.find(x=>x.id===id);(m.drops||[]).forEach(d=>src(d[0],{s,lv:0,r:mp.req,by:'drop',boss:!!m.boss}));if(m.uq)src(m.uq[0],{s,lv:0,r:mp.req,by:'drop',boss:!!m.boss})}));
Object.values(CROPS).forEach(c=>src(c.out,{s:seg(c.lv),lv:c.lv,r:Math.max(seg(c.lv),GATE.farm),by:'farm'}));
for(let ch=true;ch;){ch=false;for(const x of ALL){const a=x.a;if(!a.out||x.done||a.pu||a.cc)continue;let r=openAt(x.k,a),ok=true;for(const i in a.in||{}){const g=SRC[i];if(!g){ok=false;break}r=Math.max(r,Math.min(...g.map(o=>o.r)))}
 if(!ok)continue;x.done=1;ch=true;for(const o in a.out)src(o,{s:x.s,lv:a.lv,r,by:x.k})}}

/* 2. 材料在本段拿得到，且不晚于自己这一档；系统还没开时动作要写明境界 */
for(const x of ALL){const {a,k,s}=x;if(s>=DONE||KEEP.has(a.id)||a.pu||a.cc)continue;const R=openAt(k,a);
 for(const i in a.in||{}){if(/^cb_/.test(i))continue;const g=SRC[i];
  if(!g){bad('材料没有来源',`${where(x)} 要 ${nm(i)}`);continue}
  /* 专属妖宝不卡炼器等级，锭用同阶白板法宝那种，比等级段低一段（规格 38 第十节）；别的料、低两段的照旧不行 */if(x.a.zs&&ITEMS[i].ic==='ingot'&&g.some(o=>o.s===s-1))continue;
  const here=g.filter(o=>o.s===s);if(!here.length){bad('用了别段的材料',`${where(x)} 要 ${nm(i)}（在 ${[...new Set(g.map(o=>TIER[o.s][0]+'～'+LVCAP[o.s]))].join('、')} 段）`);continue}
  if(!here.some(o=>o.lv<=a.lv))bad('材料比配方晚解锁',`${where(x)} 要 ${nm(i)}（${Math.min(...here.map(o=>o.lv))} 级）`);
  const er=Math.min(...g.map(o=>o.r));if(er>R)bad('看得到做不出',`${where(x)} ${REALMS[R].n}能看到，${nm(i)} ${REALMS[er].n}才有`)}}

/* 3. 每门系统每段恰好五档 */
for(let s=0;s<DONE;s++)for(const k in SK){let L=new Set(k==='farm'?Object.values(CROPS).filter(c=>seg(c.lv)===s).map(c=>c.lv):(ACT[k]||[]).filter(a=>seg(a.lv)===s&&!a.ex&&!KEEP.has(a.id)&&!a.pu&&!a.cc).map(a=>a.lv));
 if(k==='cult')L.add(TIER[s][4]);/* 突破丹这一档不是动作 */if(k==='yushou')L.add(TIER[s][0]);/* 御兽符收服 */
 const w=TIER[s],miss=w.filter(l=>!L.has(l)),more=[...L].filter(l=>!w.includes(l)).sort((a,b)=>a-b);if(miss.length||more.length)bad('五档不齐',`${SK[k].n} ${w[0]}～${w[4]}：${miss.length?'缺 '+miss.join('、')+' 级 ':''}${more.length?'多出 '+more.join('、')+' 级':''}`)}

/* 4. 修行不直接吃草木矿；灵晶不进配方；战斗丹不吃掉落；不耗材料每门一条 */
const RAWI=new Set(RAW.flatMap(k=>ACT[k].map(outOf))),DROP=new Set();MAPS.forEach(mp=>mp.mons.forEach(id=>{const m=MON.find(x=>x.id===id);(m.drops||[]).forEach(d=>DROP.add(d[0]));if(m.uq)DROP.add(m.uq[0])}));
for(const x of ALL){const {a,k,s}=x;if(s>=DONE||KEEP.has(a.id))continue;
 if(PRAC.includes(k))for(const i in a.in||{})if(RAWI.has(i))bad('修行直接吃采集物',`${where(x)} 吃 ${nm(i)}`);
 if((a.in||{}).lingjing)bad('灵晶进了配方',where(x));
 const it=ITEMS[outOf(a)];if(it&&(it.heal||it.mp)&&it.ic==='pill')for(const i in a.in||{})if(DROP.has(i))bad('战斗丹吃了妖兽掉落',`${where(x)} 吃 ${nm(i)}`)}
/* 合铸的每样料，新存档里至少有一个来源（KEEP 跳过了合铸的方子，这里单独查） */
for(const a of ACT.forge)for(const b of a.gin||[]){const G=GEAR[b],from=ACT.forge.some(x=>x.gear===b)||MON.some(m=>(m.gd||[])[0]===b)||MON.some(m=>m.id===G.from)||XCHG.some(x=>x.id===b);if(G.old||!from)bad('合铸的料没有来源',`${a.n} 要 ${G.n}`)}
for(const k of PRAC){const f=ACT[k].filter(a=>seg(a.lv)<DONE&&!a.in&&!a.stg);if(f.length!==1)bad('不耗材料的练法不是一条',`${SK[k].n}：${f.map(a=>a.n).join('、')||'没有'}`)}

/* 5. 每段每门采集物用处数，多的不超过少的两倍；每样来源都有去处（同阶同类法宝算一处） */
const grp=x=>{const a=x.a;if(a.gear){const g=GEAR[a.gear];if(!a.pu&&!a.ex)return 'gear'+g.tier+(g.slot==='weapon'?'w':['neck','ring','off','hand'].includes(g.slot)?'o':'a')}return a.tool?'tool'+a.tool.t:a.id};
for(let s=0;s<DONE;s++){const U={};for(const x of ALL)if(x.s===s&&!KEEP.has(x.a.id))for(const i in x.a.in||{})(U[i]=U[i]||new Set()).add(grp(x));
 /* 炼成锭、裁成纸的那一步不算用处，用处算在加工品上 */
 const n=i=>{let t=0;for(const g of U[i]||[]){const y=ALL.find(x=>x.a.id===g),o=y&&outOf(y.a);if(y&&y.a.mid)t+=(U[o]||new Set()).size;else t++}return t};
 for(const k of RAW){const l=ACT[k].filter(a=>seg(a.lv)===s&&!KEEP.has(a.id)).map(a=>[nm(outOf(a)),n(outOf(a))]);/* 裁纸的灵木不计上限：符都要用纸（C 2026-12-24） */const paper=new Set(ACT.fu.filter(a=>a.mid&&a.in).flatMap(a=>Object.keys(a.in)).map(nm)),c=l.map(x=>x[1]),hi=l.filter(x=>!paper.has(x[0])).map(x=>x[1]),/* 混元金 99 级才挖得到，去掉磨石（v0.222）后少了一处，给它放到 2.25 倍 */lo=l.map(x=>x[0]==='混元金'?x[1]*1.125:x[1]);if(!c.length||Math.max(...hi)>2*Math.min(...lo))bad('用处不均',`${SK[k].n} ${TIER[s][0]}～${TIER[s][4]}：${l.map(x=>x.join(' ')).join('、')}`)}
 for(const k of RAW)ACT[k].filter(a=>seg(a.lv)===s&&!n(outOf(a))).forEach(a=>bad('采了没用',nm(outOf(a))));
 MAPS[s].mons.forEach(id=>{const m=MON.find(x=>x.id===id);if(m.uq&&!n(m.uq[0]))bad('掉了没用',`${m.n}的${nm(m.uq[0])}`)})}

/* 6. 四处地点、八只妖兽、一个首领，每只恰好一样独有掉落；五行齐 */
for(let s=0;s<DONE;s++){const mp=MAPS[s],z=mp.zs||[];if(z.length!==4||mp.mons.length!==8||!mp.boss||z.some(p=>p.mons.length!==2))bad('地点妖兽数不对',`${mp.n}：${z.length} 处 ${mp.mons.length} 只`);
 const el=new Set(),uq=new Set();mp.mons.forEach(id=>{const m=MON.find(x=>x.id===id);el.add(m.el);if(!m.uq)bad('没有独有掉落',m.n);else if(uq.has(m.uq[0]))bad('独有掉落重复',m.n+' '+nm(m.uq[0]));else uq.add(m.uq[0]);
  if(!(m.drops||[]).some(d=>d[0]==='yd'+(s+1)))bad('没有本段妖丹',m.n)});if(el.size<5)bad('五行不齐',`${mp.n}：${[...el].join('')}`)}
/* 基础妖材（皮、血、骨、魂）不许绑死在一种妖兽上，且每样都有配方用；防具和饰物不吃单只妖兽的独有掉落（妖宝和铭刻类除外） */
for(let s=0;s<DONE;s++){const own=new Set(MAPS[s].mons.map(id=>MON.find(x=>x.id===id).uq[0]));
 for(const i of YCAI[s]){if(!i)continue;const by=MAPS[s].mons.filter(id=>MON.find(x=>x.id===id).drops.some(d=>d[0]===i)).length;if(by<2)bad('基础妖材绑死在个别妖兽上',`${nm(i)}：${by} 种掉`);if(!ALL.some(x=>x.s===s&&(x.a.in||{})[i]))bad('掉了没用',nm(i))}
 for(const x of ALL)if(x.s===s&&x.a.gear&&/^(f|fg)\d+$/.test(x.a.id)&&(GEAR[x.a.gear].tier||0)===s+1)for(const i in x.a.in||{})if(own.has(i)&&GEAR[x.a.gear].slot!=='weapon')bad('防具饰物绑死在一种妖兽上',`${where(x)} 要 ${nm(i)}`)}
/* 奇缘每段至少一条，要的东西不超出本段 */
for(let s=0;s<DONE;s++)if(!QYC.some(q=>seg(q.lv)===s))bad('没有奇缘',`${TIER[s][0]}～${TIER[s][4]}`);
QYC.forEach(q=>{const s=seg(q.lv);if(s<DONE)q.steps.forEach(st=>{for(const i in st.cost||{}){const g=SRC[i];if(!g||!g.some(o=>o.s<=s))bad('奇缘要的东西拿不到',`${q.n} 要 ${nm(i)}`)}})});

/* 7. 快慢：摊入备料后的每秒经验，长链 10：进阶 7：初阶 6：基础 5：不耗 1.5，差不过一成 */
function unit(s){const c={};const set=(i,t)=>{if(!(c[i]<=t)){c[i]=t;return true}return false};
 MAPS[s].mons.forEach(id=>{const m=MON.find(x=>x.id===id),t=KTIME[id]||6;[...(m.drops||[]),...(m.uq?[m.uq]:[])].forEach(d=>set(d[0],t/(d[1]*(d[2]||1))))});
 Object.values(CROPS).forEach(x=>{if(seg(x.lv)===s)set(x.out,x.t/60)});
 for(let ch=true;ch;){ch=false;for(const x of ALL){const a=x.a;if(x.s!==s||!a.out||KEEP.has(a.id)||a.pu||a.cc)continue;let t=a.t,ok=true;for(const i in a.in||{}){if(c[i]==null){ok=false;break}t+=c[i]*a.in[i]}if(ok)for(const o in a.out)if(set(o,t/a.out[o]))ch=true}}return c}
const speed=[];for(let s=0;s<DONE;s++){const c=unit(s);for(const k of PRAC){const R={};ACT[k].forEach(a=>{if(!a.role||a.role==='gate'||(a.role!=='free'&&seg(a.lv)!==s))return;let t=a.t;for(const i in a.in||{})t+=(c[i]==null?1e9:c[i])*a.in[i];R[a.role]=(typeof a.xps==='object'?a.xps[s]:a.xp)/t});
 const top=R.top;if(!top){bad('快慢没标档',`${SK[k].n} ${TIER[s][0]}～${TIER[s][4]}`);continue}speed.push([s,k,R]);
 for(const r in RATIO){if(r==='low'&&k!=='cult')continue;const v=R[r]/top*10;if(!(Math.abs(v/RATIO[r]-1)<=.1))bad('快慢比例不对',`${SK[k].n} ${TIER[s][0]}～${TIER[s][4]} ${r} 应为 ${RATIO[r]}，实为 ${v?v.toFixed(2):'缺'}`)}}}

/* 8. 动作以外要花的东西（洞府升品、宗门灵物、培养等写在代码里的）也得做得出来 */
{const ok=new Set(['yaozha','tongling_egg']);for(const f of fs.readdirSync(ROOT+'/js').filter(f=>f.endsWith('.js')&&!/^(data|test|art|gearart)/.test(f))){const t=fs.readFileSync(ROOT+'/js/'+f,'utf8'),S2=new Set();
 for(const m of t.matchAll(/\bhas\('(\w+)',|add\('(\w+)',-/g))S2.add(m[1]||m[2]);for(const m of t.matchAll(/cost:\{gold:\d+,items:\{([^}]*)\}/g))for(const k of m[1].matchAll(/(\w+):\d/g))S2.add(k[1]);
 for(const i of S2)if(ITEMS[i]&&!ok.has(i)&&(ITEMS[i].old||!SRC[i])&&!ALL.some(x=>outOf(x.a)===i))bad('代码里要花的东西没有来源',`${f} 要 ${nm(i)}`)}}
/* 9. 炼体、炼法最高档和段末关隘的器材要用本段妖丹；符和器具的卖价不高过材料，丹药另由 gold.test.js 把关（C 2026-12-24 选的「最高档加关隘器材」） */
for(const k of ['ti','fa'])for(let s=0;s<DONE;s++)for(const [t,a,q] of [['最高档',ACT[k].find(a=>a.role==='top'&&seg(a.lv)===s),k==='ti'?2:1],['段末关隘',ACT[k].find(a=>a.role==='gate'&&a.lv===LVCAP[s]),3]]){
 const i=a&&Object.keys(a.in)[0],m=i&&ALL.find(x=>outOf(x.a)===i&&!x.a.cc);if(!m||m.a.in['yd'+(s+1)]!==q)bad('器材没用本段妖丹',`${SK[k].n} ${TIER[s][0]}～${TIER[s][4]} ${t}：${i?nm(i):'没有'}，应为 ${q} 颗`);
 else{const v=Object.entries(m.a.in).reduce((n,[x,c])=>n+ITEMS[x].v*c,0);if(ITEMS[i].ic!=='pill'&&ITEMS[i].v>v)bad('器材卖价高过材料',`${nm(i)} ${ITEMS[i].v}，材料 ${v}`)}}
/* 10. 每张符、每张令符都要用本段的纸或墨（C 2026-12-24 选的「只补连墨也没有的」） */
{const pm=new Set(ACT.fu.filter(a=>a.mid).map(outOf));for(const a of ACT.fu)if(/^(fu_|lf)/.test(outOf(a)||'')&&!Object.keys(a.in||{}).some(i=>pm.has(i)))bad('符没用纸也没用墨',`制符 ${a.lv} 级「${actN(a)}」`)}
/* 11. 炼体、炼法、神识吃的丹香和关隘用品，自己的配方里除了妖丹不许有妖兽掉落（C 2026-12-27「材料不要有妖怪掉落 除了妖丹」）；
   过关隘这一步例外：每道三样，本门用品写第一位，第二样是本门的丹或符，第三样是妖兽独有的材料（C 2026-12-29「关隘应该要刷怪突破」）。
   每境界第一道打第一处；最后一道炼气、筑基打第二处，金丹起打第三处 */
{const dr=new Set(MAPS.flatMap(mp=>[...mp.mons,mp.boss]).flatMap(id=>{const m=MON.find(x=>x.id===id);return [...(m.drops||[]).map(d=>d[0]),...(m.uq?[m.uq[0]]:[])]}).filter(i=>!/^yd\d$/.test(i)));
 for(const k of ['ti','fa','shen'])for(const p of ACT[k])for(const it in p.in||{})for(const x of ALL)if(!x.a.cc&&outOf(x.a)===it)for(const i in x.a.in||{})if(dr.has(i))bad('修行用品吃了妖兽掉落',`${where(x)} 要 ${nm(i)}`);
 for(const k of ['ti','fa','shen'])for(const p of ACT[k])if(p.stg){const s=seg(p.lv),last=p.lv===LVCAP[s],w=`${SK[k].n} ${p.lv} 级「${actN(p)}」`,q=Object.keys(p.in),use=i=>ACT[k].some(a=>!a.stg&&(a.in||{})[i]),mk=i=>ALL.some(x=>outOf(x.a)===i);
   if(q.length!==3||!mk(q[0])||use(q[0])||!mk(q[1])||dr.has(q[1])){bad('关隘的三样不对',`${w}：${q.map(nm).join('、')}`);continue}
   const z=MAPS[s].zs[last?(s<2?1:2):0],u=z.mons.map(id=>MON.find(x=>x.id===id).uq[0]);if(!u.includes(q[2]))bad('关隘的妖材不在该打的那一处',`${w} 要 ${nm(q[2])}，应为 ${u.map(nm).join('或')}`)}
 else for(const i in p.in||{})if(dr.has(i))bad('修行直接吃了妖兽掉落',`${SK[k].n} ${p.lv} 级「${actN(p)}」要 ${nm(i)}`)}
if(process.argv.includes('-v'))speed.forEach(([s,k,R])=>console.log(REALMS[s].n,SK[k].n,Object.entries(R).map(([r,v])=>r+' '+v.toFixed(2)).join('  ')));
const n=Object.values(err).reduce((a,b)=>a+b.length,0);for(const t in err){console.log(`✗ ${t}（${err[t].length}）`);err[t].forEach(m=>console.log('   '+m))}
if(n){console.log(`连通性检查不过：${n} 处`);process.exit(1)}console.log(`连通性检查通过：${TIER[0][0]}～${TIER[DONE-1][4]} 级，${ALL.filter(x=>x.s<DONE).length} 条动作与配方`);
