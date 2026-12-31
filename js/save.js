/* ===================== 存档保护（规格 14） =====================
   读档：校验 → 备份 → 按版本依次迁移 → 每次读档都做的整理 → 记下变更说明
   写档：先校验能被解析，先写临时键再写正式键
   出错：不覆盖原存档，弹出说明，可导出原存档或还原备份
   本文件只定义函数，由 core.js 在 KEY、freshLife 定义之后调用 loadSave()。 */
let QMAX=5,FQMAX=8;const FQID='_fq';/* 测试模式在 core.js 里放长 */
const BAKN=3;
let SAVE_RAW=null,LOADFAIL=null,BOOT=true;
const bakKey=()=>KEY+'-bak',tmpKey=()=>KEY+'-tmp',lostKey=()=>KEY+'-lost';/* lost：放弃的、读不出的原存档，单独一格，不占 3 份自动备份的名额 */
const lostGet=()=>{const o=tryParse((()=>{try{return localStorage.getItem(lostKey())}catch(e){return null}})());return o&&typeof o.raw==='string'?o:null};
const vcmp=(a,b)=>{const x=String(a||'0').split('.').map(n=>+n||0),y=String(b||'0').split('.').map(n=>+n||0);for(let i=0;i<3;i++){const d=(x[i]||0)-(y[i]||0);if(d)return d<0?-1:1}return 0};
/* 存档的版本：v0.98 起写在 sv；更早的用上次读它的版本（meta.lastVer）；再早的从头迁移 */
const saveVer=o=>(o&&(o.sv||(o.meta&&o.meta.lastVer)))||'0.0.0';
const tryParse=s=>{try{return s==null?null:JSON.parse(s)}catch(e){return null}};
const isObj=x=>x!=null&&typeof x==='object'&&!Array.isArray(x);
const enc64=s=>btoa(unescape(encodeURIComponent(s)));
const dec64=s=>decodeURIComponent(escape(atob(String(s).replace(/\s+/g,''))));

/* ---------- 结构校验：返回出错说明，没问题返回空串 ---------- */
function checkSave(o){
if(!isObj(o))return '不是存档数据';
if(o.v!==5)return `存档格式标记不对（v = ${JSON.stringify(o.v)}）`;
for(const k of ['meta','xp','bank'])if(!isObj(o[k]))return `「${k}」损坏`;
for(const k of ['root','gear'])if(!Array.isArray(o[k]))return `「${k}」损坏`;
for(const k of ['kills','mast','mxp','eq','sect','dong','st','grade','jie','pool','buffs','tools'])if(o[k]!==undefined&&!isObj(o[k]))return `「${k}」损坏`;
for(const k of ['spells','spl','gf','queue','pend','beasts','pups','farm','orders','fights'])if(o[k]!==undefined&&o[k]!==null&&!Array.isArray(o[k]))return `「${k}」损坏`;
if(!Number.isInteger(o.bt)||o.bt<0||o.bt>=REALMS.length)return `境界「bt」损坏（${JSON.stringify(o.bt)}）`;
for(const k of ['gold','time','hp','mp','age'])if(o[k]!=null&&typeof o[k]!=='number')return `「${k}」损坏（${JSON.stringify(o[k]).slice(0,40)}）`;
for(const k of ['xp','bank','kills','mast','mxp'])if(isObj(o[k]))for(const i in o[k])if(o[k][i]!=null&&typeof o[k][i]!=='number')return `「${k}.${i}」损坏（${JSON.stringify(o[k][i]).slice(0,40)}）`;
const M=o.meta;
for(const k of ['codex','perks','st','ach'])if(M[k]!==undefined&&M[k]!==null&&!isObj(M[k]))return `「meta.${k}」损坏`;
for(const k of ['daoxin','lives'])if(M[k]!=null&&typeof M[k]!=='number')return `「meta.${k}」损坏`;
if(o.sv!=null&&typeof o.sv!=='string')return '版本号「sv」损坏';
for(const g of o.gear)if(!isObj(g))return '「gear」里有损坏的法宝';
return ''}
/* 数值里的 null（多半是以前算出 NaN 存进去的）按 0 计，返回修了几处 */
function fixNums(o){let n=0;
for(const k of ['xp','kills','mast','mxp'])if(isObj(o[k]))for(const i in o[k])if(o[k][i]==null){o[k][i]=0;n++}
for(const i in o.bank)if(o.bank[i]==null){delete o.bank[i];n++}
if(o.gold===null){o.gold=0;n++}if(o.time===null){o.time=0;n++}if(o.hp===null){o.hp=1;n++}if(o.mp===null){o.mp=0;n++}
if(o.meta.daoxin===null){o.meta.daoxin=0;n++}
return n}

/* ---------- 备份：每个存档键各自最多留 3 份 ---------- */
function bakList(){const a=tryParse((()=>{try{return localStorage.getItem(bakKey())}catch(e){return null}})());return Array.isArray(a)?a.filter(b=>b&&typeof b.raw==='string'):[]}
function bakWrite(list){for(;;){try{localStorage.setItem(bakKey(),JSON.stringify(list));return true}catch(e){if(!list.length)return false;list.shift()}}}
function backupPush(raw,ver,why){if(typeof raw!=='string'||!raw)return false;const list=bakList();list.push({t:Date.now(),ver:ver||'?',why:why||'',raw});while(list.length>BAKN)list.shift();return bakWrite(list)}

/* ---------- 迁移链：按版本从低到高，只跑比存档版本新的；每一步另有标记，跑两次结果也一样 ----------
   note(文字) 记一条只和这个存档有关的变更说明 */
/* v0.108.0 各系统上手引导（js/guide.js）：老存档里已开放的系统一律记为已引导 */
/* 老存档：已开放的系统一律记为已引导（迁移用，只读存档数据，不碰没定义的函数） */
function sgMigrate(S){const M=S.meta=S.meta||{};if(M.sg)return;const bt=S.bt||0,d={},T={shen:1,farm:1,fu:1,yushou:1,sect:1,dong:1,dg:2,zhen:2,dao:2,yy:3,kui:3,avatar:4,cc:2,lsz:2};
 for(const k in T)if(bt>=T[k])d[k]=1;
 if((S.gf||[]).length)d.gf=1;if(bt>=1)d.grow=1;if(bt>=4||((S.jie||{})[4]!=null))d.life=1;
 if(MAPS.some(mp=>((S.kills||{})[mp.boss]||0)>=YWOPEN))d.yw=1
 M.sg={d,p:{},cur:null,off:false}}
/* v0.110 先尝后造（规格 22） 老存档：已达到发放时机的一律记为已发，不补发（save.js 的迁移调用） */
function smpMigrate(S){const M=S.meta.smp=S.meta.smp||{},k=S.kills||{},bt=S.bt||0,lv=lvl((S.xp||{}).cult||0,XPD);/* 迁移到 0.116.4 之前调用，用原始曲线 */
 if((S.meta.lives||1)>1){['yy1','fu','yy2','hufa','lf3','jx','jp','kui','dz'].forEach(x=>M[x]=1);return}
 if(k.huwang||lv>=12)M.yy1=1;if(bt>=1)M.fu=1;if(k.gujiang){M.yy2=1;M.jp=1}if(bt>=2){M.hufa=1;M.lf3=1}if(k.yanlong)M.jx=1;if(bt>=3)M.kui=1;if(bt>=4||(S.meta.codex&&S.meta.codex.mons||{}).yinhun)M.dz=1}
/* v0.124 规格 28 去除魔道：老存档改回正道并逐项折算。物品、招式、动作在数据表里都已删掉，这里自带一份名字和原价。
   排在迁移链最前面跑：后面的步骤会去查法宝、招式、功法的数据表，要先把已删掉的东西换走。S.sha、S.karma、g.xl、S.xc、S.wh 等字段保留不读 */
const V28={it:{xueshadan:['血煞丹',400],gaiming:['改命丹',1500],xuedan:['血丹',40],huaxuedan:['化血丹',900],z_xue:['血煞阵盘',200],mj_xueshen:['《血神子》玉简',500],mj_baigu:['《白骨爪》玉简',625],mj_xueying:['《血影刀》玉简',500]},
 sp:{xueshen:['血神子','火',2000],baigu:['白骨爪','掌',2500],xueying:['血影刀','剑',2000]},
 gf:{xuehejing:'血河经',xuesha:'血煞诀',xueying:'血影遁'},bs:{shixue:'噬血式',xuemo:'血魔式'},
 act:['x7','x9','t6','fa6','n5','a16','f15','z10','k9'],ach:{demon:'堕入魔道',wh5:'万魂归一',xl5:'血炼五重'},ch:{zheng:['正道轮回',{bt:.02,red:.01}],mo:['魔道轮回',{steal:.01,dmg:.02}]},
 trunk:{火:'huoqiu',水:'bingzhui',木:'tengfu',土:'luoshi',金:'gengjin',拳:'bengquan',掌:'kaishan',腿:'saotang',剑:'liuyun'}};
function mig28(S,note){if(S.v28)return;const M=S.meta,V=V28,got=[],was=!!S.demon,bank=S.bank=S.bank||{},st=S.st=S.st||{},LOG=S.v28={demon:was?1:0,dx:0,gold:0};
 const dx=(n,t)=>{M.daoxin=(M.daoxin||0)+n;LOG.dx+=n;got.push(`${t}：道心 +${n}`)},gold=(n,t)=>{n=Math.round(n);if(!(n>0))return;S.gold=(S.gold||0)+n;LOG.gold+=n;got.push(`${t}：灵石 +${n.toLocaleString('en-US')}`)};
 /* 主修哪一路：招式栏里最多的那一系或那一门；没有就看学过的 */
 const pOf=id=>{const x=SPLM[id];return x&&!x.gone?(x.k==='wu'?x.men:x.el):null},main=l=>{const c={};(l||[]).forEach(id=>{const p=pOf(id);if(V.trunk[p])c[p]=(c[p]||0)+1});return Object.keys(c).sort((a,b)=>c[b]-c[a])[0]};
 const rmSp=(S.spl||[]).filter(id=>V.sp[id]),path=main(S.spells)||(rmSp.length?V.sp[rmSp[0]][1]:null)||main(S.spl)||'剑';
 /* 入魔 → 正道；宗门：血河宗照旧，其余恢复为无宗门，被逐出的记录一并清掉 */
 if(was){S.demon=false;const c=S.sect=S.sect||{};if(!c.own&&c.id!=='xh')Object.assign(c,{id:null,rank:0,contrib:0,ctotal:0,master:null,faction:0,q:[],ex:[],cd:0,left:false});else if(c.id==='xh')c.ex=(c.ex||[]).filter(x=>x!=='xh')}
 /* 功法：每部道心 +5 */
 {const L=(S.gf||[]).filter(x=>V.gf[x]);S.gf=(S.gf||[]).filter(x=>!V.gf[x]);for(const k in V.gf)if(S.gfm)delete S.gfm[k];
  for(const o of [S.gfe,...(S.presets||[]).map(P=>P&&P.gfe)])if(isObj(o))for(const k in o)if(Array.isArray(o[k]))o[k]=o[k].map(x=>V.gf[x]?null:x);
  if(L.length)dx(5*L.length,`移除功法${L.map(x=>`《${V.gf[x]}》`).join('')}`)}
 /* 招式：每招折灵石，空出来的位置补本路的招（熟练度层数带过去） */
 if(rmSp.length){S.spl=S.spl.filter(x=>!V.sp[x]);S.shm=S.shm||{};S.spells=S.spells||[];const fill={};
  rmSp.forEach(id=>{const at=S.spells.indexOf(id);if(at<0)return;const left=S.spl.filter(x=>pOf(x)===path&&SPLM[x].dmg>0&&!S.spells.includes(x)).sort((a,b)=>SPLM[b].dmg-SPLM[a].dmg);let n=left[0];
   if(!n&&!S.spells.includes(V.trunk[path]))n=V.trunk[path];if(!n)n=S.spl.filter(x=>SPLM[x]&&!SPLM[x].gone&&SPLM[x].dmg>0&&!S.spells.includes(x)).sort((a,b)=>SPLM[b].dmg-SPLM[a].dmg)[0]||null;
   if(n){if(!S.spl.includes(n))S.spl.push(n);S.shm[n]=Math.max(S.shm[n]||0,S.shm[id]||0);fill[id]=n}S.spells[at]=n||null});
  (S.presets||[]).forEach(P=>{if(P&&Array.isArray(P.spells))P.spells=P.spells.map(x=>V.sp[x]?(fill[x]&&!P.spells.includes(fill[x])?fill[x]:null):x)});
  gold(rmSp.reduce((a,x)=>a+V.sp[x][2],0),`移除招式${rmSp.map(x=>`「${V.sp[x][0]}」`).join('')}`);const f=Object.values(fill);if(f.length)got.push(`空出的招式栏补上${f.map(x=>`「${SPLM[x].n}」`).join('')}，熟练度带过去`);rmSp.forEach(x=>delete S.shm[x])}
 /* 基础战法 */
 {const L=(S.bsl||[]).filter(x=>V.bs[x]);if(L.length)S.bsl=S.bsl.filter(x=>!V.bs[x]);const fix=o=>{if(o)for(const k of ['bs','bs2'])if(V.bs[o[k]])o[k]=k==='bs'?'pugong':null};fix(S);(S.presets||[]).forEach(fix);if(L.length)got.push(`${L.map(x=>`「${V.bs[x]}」`).join('')}移除，改用普通攻击`)}
 /* 法宝：血炼每重折一层祭炼，超过十层的折灵石；噬魂幡、万魂幡换成同阶极品本路兵器胚子 */
 {const wn=(S.wh||{}).n||0;let xl=0,over=0;(S.gear||[]).forEach(g=>{if(g.b==='hunfan'){const t=Math.min(6,Math.max(3,g.t||3,wn>=6000?Math.min(5,(S.bt||0)+1):0));g.b=BLKID('weapon',t,path);g.q=3;g.af=g.af||[];delete g.t;delete g.fm;got.push(`${wn>=6000?'万魂幡':'噬魂幡'}换成极品「${GEAR[g.b].n}」`)}
   if(g.xl>0&&!g.x28){g.x28=1;const j=g.jx||0,n=Math.max(0,Math.min(g.xl,10-j)),t=Math.min(6,g.t||(GEAR[g.b]||{}).tier||1);g.jx=j+n;xl+=n;over+=(g.xl-n)*JXBASE[t]*1.6**9}});
  if(xl)got.push(`法宝血炼折成祭炼，共 ${xl} 层`);gold(over,'超过十层的祭炼')}
 /* 血池：每层退妖血 200，没满一层的原数退 */
 {const z=S.xc;if(z&&((z.L||0)>0||(z.x||0)>0)){const n=(z.L||0)*200+(z.x||0);bank.yaoxue=(bank.yaoxue||0)+n;got.push(`血池 ${z.L||0} 层退还妖血 ×${n}`)}}
 /* 物品、已布的阵盘：按卖价折灵石 */
 {let v=0;const L=[];for(const k in V.it)if(bank[k]!==undefined){if(bank[k]>0){v+=bank[k]*V.it[k][1];L.push(`${V.it[k][0]} ×${bank[k]}`)}delete bank[k]}
  const zc=(S.zc||[]).filter(z=>z&&z.id==='z_xue');if(zc.length){S.zc=S.zc.filter(z=>z.id!=='z_xue');v+=V.it.z_xue[1]*zc.length;L.push('已布的血煞阵')}gold(v,L.join('、'));
  if(S.buffs&&S.buffs.huaxue){S.buffs.chihe=S.buffs.huaxue;delete S.buffs.huaxue}
  const food=(bank.peiyuan||0)>0?'peiyuan':'huichun';if(S.food==='xuedan')S.food=food;(S.presets||[]).forEach(P=>{if(P&&P.food==='xuedan')P.food=food})}
 /* 体质、疆域 */
 {const g=S.gw||{},has=S.body==='xuemoti'||(S.bodies||[]).includes('xuemoti');if(S.body==='xuemoti')S.body=null;if(S.body2==='xuemoti')S.body2=null;if(S.bodies)S.bodies=S.bodies.filter(x=>x!=='xuemoti');if(M.bodyHad)M.bodyHad=M.bodyHad.filter(x=>x!=='xuemoti');for(const o of [(g.old||{}).body,g.tzN])if(o)delete o.xuemoti;
  if(has){const gu=(S.gu||[]).filter(m=>MENS.includes(m)),m=gu.includes(path)?path:gu[0];S.guP=S.guP||{};if(m&&(S.guP[m]||0)<3){S.guP[m]=(S.guP[m]||0)+1;got.push(`血魔体换成${m}门淬骨一次（${S.guP[m]}/3）`)}else dx(10,'血魔体（各门淬骨已满）')}
  const t=M.town;if(t&&t.site==='you'){t.site='qing';got.push('疆域「幽冥深渊」换成「青山福地」')}}
 /* 跨世 */
 if(M.mo)dx(20,'曾以魔修之身修到元婴');
 if((was&&((M.lives||1)>1||(S.lhSet&&!S.lhSet.pur))))dx(20,'魔种');
 if(S.ident==='mo'||(M.ids||{}).mo){if(S.ident==='mo')S.ident=null;if(M.ids)delete M.ids.mo;dx(20,'转世身份「魔尊转世」')}
 {const O=M.old28||{ach:[],b:{}},addB=(b,k=1)=>{for(const x in b)O.b[x]=+((O.b[x]||0)+b[x]*k).toFixed(4)};
  for(const k in V.ach)if((M.ach||{})[k]){O.ach.push(V.ach[k]);delete M.ach[k]}
  for(const k in V.ch)if((M.chal||{})[k]){O.ach.push(V.ch[k][0]);addB(V.ch[k][1]);delete M.chal[k]}
  if(O.ach.length){M.old28=O;got.push(`已得的${O.ach.map(x=>`「${x}」`).join('')}保留，标为旧`)}}
 /* 本世的小加成：血盾扛劫、心魔现形 */
 {const n=(S.tg||{}).xue||0,e=S.evb;if(n){S.evb=S.evb||{};S.evb.steal=(S.evb.steal||0)+.02*n;S.evb.dmg=(S.evb.dmg||0)+.03*n;delete S.tg.xue}if(e&&e.sha){e.xp_shen=(e.xp_shen||0)+Math.max(0,-e.sha)*.3;delete e.sha}}
 /* 见闻录：删掉的条目不再计数；化血丹记到赤河丹名下 */
 {const c=M.codex||{};I=c.items;if(I){if(I.huaxuedan)I.chihedan=I.huaxuedan;for(const k in V.it)delete I[k];delete I.g_hunfan}
  for(const [o,t] of [['gf',V.gf],['bs',V.bs],['hz',{xuemoti:1}]])if(c[o])for(const k in t)delete c[o][k]}
 /* 正在做的、排队的、差遣的、坊市里挂着的 */
 {const bad=id=>V.act.includes(id),A=S.act;if(A&&A.sk!=='combat'&&bad(A.id)){S.act=S.shaRet&&MONM[S.shaRet]?{sk:'combat',id:S.shaRet}:{sk:'cult',id:'x1'};S.prog=0}
  for(const k of ['queue','pend'])if(Array.isArray(S[k]))S[k]=S[k].filter(q=>!(q&&bad(q.id)));if(S.goal&&bad(S.goal.id))S.goal=null;if(S.qBack&&bad(S.qBack.id))S.qBack=null;if(S.track)S.track=S.track.filter(x=>!bad(x));
  (S.pups||[]).forEach(p=>{if(p&&bad(p.job)){p.job=null;p.prog=0}});if(S.orders)S.orders=S.orders.filter(o=>o&&!V.it[o.id]);
  if(S.sect&&Array.isArray(S.sect.q))S.sect.q.forEach(q=>{if(q&&q.t==='item'&&V.it[q.id])q.id='huichun'});
  const m=S.mk;if(m){for(const k of ['sell','buy','stock'])if(m[k])for(const i in V.it)delete m[k][i];if(m.tre)m.tre=m.tre.filter(t=>!(V.it[t.id]||t.b==='hunfan'));if(m.ord)m.ord=m.ord.filter(o=>!(o.items||[]).some(x=>V.it[x[0]]));
   if(m.auc&&m.auc.lots)m.auc.lots=m.auc.lots.filter(L=>{if(!(V.it[L.id]||L.b==='hunfan'))return true;if(!L.done&&L.my)S.gold+=L.my;return false})}
  const t=M.town;if(t&&t.dz)t.dz.forEach(d=>{if(V.gf[d.gf])d.gf=null})}
 /* 测灵碑的旧道号 */
 {const a='魔道独尊',b='唯我独尊';if(M.tj&&M.tj[a]){M.tj[b]=M.tj[b]||M.tj[a];delete M.tj[a]}if(S.mi)for(const k of ['r','g'])if(S.mi[k]===a)S.mi[k]=b}
 LOG.got=got;if(was||got.length)note(`魔道取消${was?'，你已重归正道'+(S.sect&&S.sect.own?'':S.sect&&S.sect.id==='xh'?'，仍是血河宗门人':'，可以重新拜入任何宗门'):''}。${got.length?'这份存档得到的折算（魔修原有的额外加成随魔道取消）：<ul style="list-style:none">'+got.map(x=>`<li>${x}</li>`).join('')+'</ul>':''}`)}
/* v0.126 弹窗奇遇取消：每件已遇过的补 3 道心；它们留下的本世小加成（S.evb）每 1% 折 2 道心。S.ev、S.evb 留在档里不再读。要排在 mig28 之后（那一步还会往 S.evb 里折算） */
const EVN={burnRed:'炸炉减免',trib:'天劫减伤',xp_shen:'神识经验',dmg:'伤害',steal:'吸血'};
function mig29(S,note){if(S.v29)return;const n=Object.keys((S.ev||{}).done||{}).length,e=S.evb||{},ks=Object.keys(e).filter(k=>e[k]>0),b=ks.reduce((a,k)=>a+Math.round(e[k]*200),0),dx=n*3+b;S.v29={n,b};
 if(!dx)return;S.meta.daoxin=(S.meta.daoxin||0)+dx;note(`弹窗奇遇取消，折成道心 +${dx}：${[n?`遇过 ${n} 件，+${n*3}`:'',b?`留下的本世加成（${ks.map(k=>`${EVN[k]||k} +${pct(e[k])}`).join('、')}），+${b}`:''].filter(Boolean).join('；')}。已经拿到的功法、灵兽、法宝都保留。`)}
/* v0.130 内容重排（规格 31A，1～40 级）：删掉的动作熟练度转给同段同类的新动作；关隘按加成对应到新的次序；已到过的地界四处地方全开；撤下的作物连地里长着的折成收成 */
const ACT31={xc0:'xb1',xc2:'xb2',xc3:'xb2',xp1:'xc1',t2:'tb2',tx1:'tb3',t3:'tb4',tx2:'tb5',tx3:'tb5',t4:'tb6',fx0:'fab1',fa2:'fab2',fx1:'fab3',fa3:'fab4',fx2:'fab4',fx3:'fab5',fa4:'fab6',nx0:'n2',n3:'nb2',ns1:'nb3',nx2:'nb3',ns2:'nb3',nx3:'nx1',n4:'nb4',mx3:'m4',a3:'ad3',ax2:'ad3',am2:'ad5',a8:'ax0',a12:'ax0',ap1:'ax1',ax4:'b13',u11:'u9',yx1:'yx0',yx2:'yx3',yx4:'yb3',yx5:'yb3',yx6:'yb4',yx7:'yb5'};
const FREE31={cult:'x1',ti:'t1',fa:'fa1',shen:'n1'};
/* 按对照表 T 把撤下的动作换掉：熟练度转给接替的，正在做、排队、目标里撤下的停掉，追踪和帮手的活接上。n=转了几门熟练度，st=有没有停掉正在做的 */
function reAct(S,T){const M=S.mast||{},gone=id=>T[id]&&!ALLACT[id],to=id=>gone(id)?T[id]:id,A=S.act;let n=0,st=0;
 for(const o in T)if(M[o]&&gone(o)){M[T[o]]=(M[T[o]]||0)+M[o];delete M[o];n++}
 if(A&&gone(A.id)){S.act={sk:FREE31[A.sk]?A.sk:'cult',id:FREE31[A.sk]||'x1'};S.prog=0;st=1}
 for(const k of ['queue','pend'])if(Array.isArray(S[k])){const m=S[k].length;S[k]=S[k].filter(q=>!(q&&gone(q.id)));if(S[k].length<m)st=1}
 for(const k of ['goal','qBack'])if(S[k]&&gone(S[k].id)){S[k]=null;st=1}
 if(S.track)S.track=[...new Set(S.track.map(to))];(S.pups||[]).forEach(p=>{if(p&&gone(p.job)){p.job=to(p.job);p.prog=0}});return {n,st}}
/* 到过的地界（下标 ids），四处地方全开 */
const zoOpen=(S,ids,from)=>{S.zo=S.zo||{};ids.forEach(i=>{const mp=MAPS[i];if(mp&&mp.zs&&mp.req<=(S.bt||0)&&(mp.req<(S.bt||0)||mp.zs.some((z,j)=>j>=from&&z.mons.some(m=>(S.kills||{})[m]>0))))S.zo[i]=mp.zs.length-1})};
function mig31(S,note){if(S.v31)return;S.v31=1;const bank=S.bank,{n,st}=reAct(S,ACT31);
 const g=S.stg=S.stg||{ti:0,shen:0},b0=(g.ti||0)+(g.shen||0);for(const k of ['ti','shen'])if(g[k]>0)g[k]=Math.min(STG[k].length,g[k]+1);g.fa=g.fa||0;
 zoOpen(S,[0,1],1);
 const crop=[];(S.farm||[]).forEach(p=>{if(!p||!p.seed||CROPS[p.seed])return;const o=p.seed.slice(2);if(ITEMS[o]){bank[o]=(bank[o]||0)+5;crop.push(ITEMS[o].n)}p.seed=null;p.t=0;p.fert=false});
 if(n)note(`一到四十级的动作和配方重新排过，撤下的 ${n} 个动作，熟练度次数已转给同一门技艺里接替它的动作。`);
 if(b0)note('炼体、神识各多了一道关隘，次序重排：你已破的关隘加成都保留，中间新增的那一道直接算过。');
 if(st)note('正在做或排队的动作有的已撤下，换成了同一门里不耗材料的那个，请重新安排。');
 if(crop.length)note(`灵田不再种安神草和九叶灵芝，地里长着的已按收成给你（${[...new Set(crop)].join('、')}每块 5 株），剩下的种子可以卖掉。`)}
/* v0.131 内容重排（规格 31B，41～80 级）：同上。炼体、神识在 41～80 段把原来一道拆成两道，加成合起来不变，所以洗髓及以后的关隘按拆分后的次序往后数 */
const ACT31B={xc5:'xc4',xc6:'xy3',xc8:'xp4',xc9:'xc7',xc10:'xc7',tx4:'tc1',tx5:'tc2',t5:'tc2',tx6:'tc3',tx7:'tc4',tx8:'tc4',tx9:'tc5',tx10:'tc6',fx4:'fac1',fx5:'fac2',fa5:'fac2',fx6:'fac3',fx7:'fac4',fx8:'fac5',fx9:'fac5',fx10:'fac6',nx4:'nc1',nx5:'nc2',nx7:'nc3',nx8:'nc4',nx9:'nc4',nx10:'nc4',ax7:'ad4',f10:'fm1',f11:'fm1',ux2:'u5c',ux8:'uc3',yx8:'yc1',yx9:'yc2',yx10:'yc3',yx11:'yc4',yx12:'yc5',yx13:'yc6',yx14:'yc7',yx15:'yc8'};
function mig31B(S,note){if(S.v31b)return;S.v31b=1;const {n,st}=reAct(S,ACT31B),g=S.stg=S.stg||{ti:0,shen:0,fa:0};let b=0;
 for(const k of ['ti','shen']){const v={5:6,6:8,7:9}[g[k]];if(v){g[k]=v;b=1}}
 zoOpen(S,[2,3],0);
 if(n)note(`四十一到八十级的动作和配方重新排过，撤下的 ${n} 个动作，熟练度次数已转给同一门技艺里接替它的动作。`);
 if(b)note('炼体、神识后面的关隘拆细了：你已破的关隘加成都保留，拆出来的也直接算过。');
 if(st)note('正在做或排队的动作有的已撤下，换成了同一门里不耗材料的那个，请重新安排。')}
/* v0.132 内容重排（规格 31C，81～99 级）：同上。金身、神念分身各拆成两道，已破的两道都算破 */
const ACT31C={xc11:'xp5',xc12:'xc13',tx11:'tc7',tx12:'tc8',tx13:'tc9',fx11:'fac7',fx12:'fac8',fx13:'fac9',nx12:'nc5',nx13:'nc6',nx14:'nc7',z1:'zx9',yx16:'yd1x',yx17:'yd2x',yx18:'yd3x'};
function mig31C(S,note){if(S.v31c)return;S.v31c=1;const {n,st}=reAct(S,ACT31C),g=S.stg=S.stg||{ti:0,shen:0,fa:0};let b=0;
 for(const k of ['ti','shen'])if(g[k]===9){g[k]=10;b=1}
 zoOpen(S,[4],0);
 if(n)note(`八十一级以上的动作和配方重新排过，撤下的 ${n} 个动作，熟练度次数已转给同一门技艺里接替它的动作。`);
 if(b)note('炼体的金身、神识的神念分身各拆成两道：你已破的加成都保留，拆出来的也直接算过。');
 if(st)note('正在做或排队的动作有的已撤下，换成了同一门里不耗材料的那个，请重新安排。')}
/* v0.135 熟练度从「做了几次」改成独立经验值：旧次数 × 这个动作现在一次给的熟练度（至少按 10 算，旧版 l 级要 l² 次，所以等级不会降）；做过的次数留在 st.acts */
function migMxp(S){const M=S.mast||{},X=S.mxp=S.mxp||{},T=(S.st=S.st||{}).acts=S.st.acts||{};for(const id in M){const a=ALLACT[id],n=M[id]||0;if(!a||n<=0)continue;T[id]=Math.max(T[id]||0,n);const g=mGain(a);if(g)X[id]=(X[id]||0)+n*Math.max(10,g)}delete S.mast}
/* v0.143 去掉回灵丹系列：配方的熟练度转给同级的丹，正在炼、排队、差遣的接上或停掉，丹药格、坊市挂单、师门任务清干净；手里的旧丹留着能卖 */
const ACTHL={am1:'b2',am3:'b11',am4:'ap2',am5:'ap3',cd4:'cd3'},ITHL=['huiling','yangling','xuanling','lingquanlu','taiqingye','qiongjiang'];
function migHl(S,note){if(S.vhl)return;S.vhl=1;const X=S.mxp||{},it=id=>ITHL.includes(id),{st}=reAct(S,ACTHL);
 for(const o in ACTHL)if(X[o]){X[ACTHL[o]]=(X[ACTHL[o]]||0)+X[o];delete X[o]}
 delete S.mpFood;(S.presets||[]).forEach(p=>{if(p)delete p.mpFood});if(S.pot){delete S.pot.mp;delete S.pot.mk;delete S.pot.mb}
 if(S.orders)S.orders=S.orders.filter(o=>o&&!it(o.id));if(S.sect&&Array.isArray(S.sect.q))S.sect.q.forEach(q=>{if(q&&q.t==='item'&&it(q.id))q.id='huichun'});
 const m=S.mk;if(m){for(const k of ['buy','stock'])if(m[k])ITHL.forEach(i=>delete m[k][i]);if(m.ord)m.ord=m.ord.filter(o=>!(o.items||[]).some(x=>it(x[0])))}
 if(st)note('正在炼或排队的回灵丹已撤下，请重新安排。')}
/* v0.200 去掉寿元，延寿丹停产：配方的熟练度转给同级的二阶妖元丹，正在炼、排队、差遣的停掉，师门任务和坊市收购单里清掉；手里的丹留着能卖 */
function migYs(S,note){if(S.vys)return;S.vys=1;const X=S.mxp||{},pups=(S.pups||[]).filter(p=>p&&p.job==='ays');pups.forEach(p=>{p.job=null;p.prog=0});
 const {st}=reAct(S,{ays:'ay2'});if(X.ays){X.ay2=(X.ay2||0)+X.ays;delete X.ays}
 if(S.sect&&Array.isArray(S.sect.q))S.sect.q.forEach(q=>{if(q&&q.t==='item'&&q.id==='yanshou')q.id='huichun'});
 if(S.mk&&S.mk.ord)S.mk.ord=S.mk.ord.filter(o=>!(o.items||[]).some(x=>x[0]==='yanshou'));
 if(st||pups.length)note('正在炼、排队或差遣去炼的延寿丹已撤下，请重新安排。')}
/* v0.208.3 掘矿 50 级的矿和雷鹰掉的灵材共用过编号 leijing，挖出来的就是灵材。矿改叫雷纹石（leiwenshi）。手里的分不清来路，全留作灵材；
   指着这种矿的目标、队列、师门任务改指雷纹石（打雷鹰的斩妖目标仍指灵材） */
function migLw(S,note){if(S.vlw)return;S.vlw=1;const mined=((S.mxp||{}).mx6>0)||(((S.st||{}).acts||{}).mx6>0),have=(S.bank||{}).leijing||0;
 const to=g=>{if(g&&g.item==='leijing'){g.item='leiwenshi';if(g.b0)g.b0=0}};
 if(S.goal&&!S.goal.f)to(S.goal);for(const k of ['queue','pend'])(S[k]||[]).forEach(q=>{if(q&&!q.f)to(q.g)});
 if(S.sect&&Array.isArray(S.sect.q))S.sect.q.forEach(q=>{if(q&&q.t==='item'&&q.id==='leijing'){const v=ITEMS.leiwenshi.v;q.id='leiwenshi';q.c=Math.ceil(v*q.n*.6)+5;q.g=Math.ceil(v*q.n*.8)}});
 const c=S.meta.codex;if(mined&&c&&c.items)c.items.leiwenshi=1;
 if(mined||have>0||(S.bank||{}).ljding>0)note(`掘灵矿挖的那种矿原来和雷鹰掉的灵材「雷晶」混成了一样，现在分开：矿改叫「雷纹石」，「雷晶锭」改叫「雷纹锭」。${have>0?`你手里的雷晶 ×${Math.floor(have).toLocaleString('en-US')} 全部按灵材保留。`:''}雷鸣丹、雷纹锭、五雷正法符、雷池等改用雷纹石，要掘矿另挖。`)}
/* v0.222 升品只融同件（规格 69）：五种磨石取消，手里的按卖价折灵石，方子的熟练度转给同级的器具；祭炼第六层起降价，祭过的把多花的灵石全退（不打折）；一世只给一件、又没有方子的珍藏提到极品。
   手上的、被妖兽夺走的、宗门封存的都算。旧的祭炼总价写死在这里，不能用 core.js 的函数 */
const ACT222={fb6:'fb3',fb12:'fb9',fc6:'fc3',fc12:'fc9',fd6b:'fd3',fd6:'fd5'},IT222={mofengsha:['磨锋砂',50],xingshamoshi:['星砂磨石',130],chiyangmoshi:['赤阳磨石',255],xingsuimoshi:['星髓磨石',815],hunyuanmoshi:['混元磨石',1272]};
/* 一世只给一件、没有方子的：首领、妖王、秘境、奇缘、洞府、天劫给的；宗门宝库换的（sect:、v）、自己能炼的不算；胜真传弟子得的镇派兵器记着 cc，算 */
const once222=g=>{const G=GEAR[g.b];return !!G&&(G.ts?!/^[fv]$/.test(TSM[g.b].src):G.zc?/^(qy:|dong|jie)/.test(G.how||''):/^sw_/.test(g.b)&&!!g.cc)};
function mig222(S,note){if(S.v222)return;S.v222=1;const N=x=>Math.round(x).toLocaleString('en-US'),A=[...(S.gear||[]),(S.lost||{}).g,...Object.values(S.cc||{}).map(c=>c&&c.g)].filter(g=>g&&GEAR[g.b]);
 let v=0,back=0;const got=[],B=S.bank=S.bank||{},up=[];for(const i in IT222){if(B[i]>0){v+=B[i]*IT222[i][1];got.push(`${IT222[i][0]} ×${N(B[i])}`)}delete B[i]}
 for(const g of A){const l=Math.min(10,g.jx||0),b=JXBASE[Math.min(6,g.t||GEAR[g.b].tier||1)]||0;let o=0,n=0;for(let i=0;i<l;i++){o+=b*1.6**i;n+=b*(i<5?1.6**i:1.6**4*1.25**(i-4))}back+=Math.round(o)-Math.round(n);if((g.q||0)<3&&once222(g)){g.q=3;up.push(GEAR[g.b].n)}}
 S.gold=(S.gold||0)+v+back;const X=S.mxp||{},{st}=reAct(S,ACT222);for(const o in ACT222)if(X[o]){X[ACT222[o]]=(X[ACT222[o]]||0)+X[o];delete X[o]}
 const it=id=>!!IT222[id];for(const k of ['queue','pend'])if(Array.isArray(S[k]))S[k]=S[k].filter(q=>!(q&&q.g&&it(q.g.item)));if(S.goal&&it(S.goal.item))S.goal=null;
 if(S.sect&&Array.isArray(S.sect.q))S.sect.q.forEach(q=>{if(q&&q.t==='item'&&it(q.id))q.id='huichun'});const m=S.mk;if(m){if(m.sell)Object.keys(IT222).forEach(i=>delete m.sell[i]);if(m.ord)m.ord=m.ord.filter(o=>!(o.items||[]).some(x=>it(x[0])))}
 {const c=S.meta&&S.meta.codex&&S.meta.codex.items;if(c)Object.keys(IT222).forEach(i=>delete c[i])}
 if(v)note(`磨石取消了，手里的按卖价折成 ${N(v)} 灵石：${got.join('、')}。`);if(back)note(`祭炼第六层起便宜了，你多花的 ${N(back)} 灵石全数退回，层数不变。`);
 if(up.length)note(`一世只给一件的珍藏到手就是极品：${[...new Set(up)].join('、')}已经提到极品。`);if(st)note('正在炼或排队的磨石已撤下，请重新安排。')}
const MIGS=[
['0.124.0',mig28],
['0.81.0',(S,note)=>{/* v0.80 及以前零散的兼容：跨世挑战补记、宗门 id */
 if(S.st&&S.st.chalV==null){S.st.chalV=1;if((S.time||0)>600){S.st.pill=1;S.st.faUse=1;if(S.sect&&(S.sect.id||(S.sect.ex||[]).length))S.st.joined=1;}}
 if(S.sect&&S.sect.id===undefined){S.sect.ex=[];S.sect.cd=0;S.sect.id=(!S.sect.left&&(S.sect.rank>=1||S.sect.ctotal>0||S.sect.master))?'ql':null;if(S.sect.master&&!['dan','jian','zhen'].includes(S.sect.master))S.sect.master=null}
 /* 「踏遍秘境」成就复核不补跑：迁移只补不拿，已得的成就、名号、奖励一律保留；今后新达成按 checkAch 里的正确条件判定 */}],
['0.90.0',(S,note)=>{/* 劫档：已突破的境界按第一档补记；旧品阶加成作废，按原品阶一次性补道心（本境界里从低到高每高一级 5 点） */
 if(S.jieV!=null)return;S.jieV=1;S.jie={};const bt=S.bt||0,G=S.grade||{};for(let i=0;i<Math.min(4,bt);i++)S.jie[i]=0;let c=0;const rows=[];for(const b of [1,2,3])if(b<=bt&&G[b]>0&&GRADE_OLD[b]){c+=G[b]*5;rows.push([GRADE_OLD[b][G[b]]||'',G[b]*5])}S.jieMig={c,rows,bt,paid:0,shown:1};
 if(bt>=1)note(`五次突破都要渡劫，渡前可选三档；你已突破的 ${Math.min(4,bt)} 个境界按第一档补记品阶，旧品阶加成作废${c?`，按原品阶补偿 ${c} 道心（${rows.map(r=>r[0]).join('、')}）`:''}。`)}],
['0.91.0',(S,note)=>{/* 秘境令符：老存档送 10 张同阶令符，只送一次 */
 if(S.lfV!=null)return;S.lfV=1;if((S.time||0)>600||(S.bt||0)>0){const k='lf'+(Math.min(S.bt||0,4)+1);S.bank[k]=(S.bank[k]||0)+10;S.lfGift={k,n:10,shown:1};note(`进一趟秘境要耗一张同阶秘境令符（制符页制作，不能买卖），已送你 10 张${ITEMS[k]?ITEMS[k].n:'令符'}。`)}}],
['0.94.0',(S,note)=>{/* 灵兽不再劳作（收回）；记下本体做过的活动，供弟子傀儡代劳 */
 if(S.wkV!=null)return;S.wkV=1;let n=0;(S.beasts||[]).forEach(b=>{if(b.role&&String(b.role).startsWith('work')){b.role='idle';n++}});S.sd={};for(const id in (S.mast||{}))if(S.mast[id]>0)S.sd[id]=1;
 if(n)note(`灵兽不再劳作，原来劳作的 ${n} 只已收回；灵兽改为养着就按小时产副产物（离线也产）。`)}],
['0.95.0',(S,note)=>{/* 轮回：影响测灵的旧道心天赋（灵根改良、定向灵根）作废，按原价退道心；补记传承份数 */
 const M=S.meta;if(M.lhV!=null)return;M.lhV=1;const pk=M.perks=M.perks||{};let c=0;const rows=[];const lr=pk.root||0;if(lr){let v=0;for(let l=0;l<lr;l++)v+=20+l*30;c+=v;rows.push([`灵根改良 ${lr} 级`,v]);pk.root=0}if(pk.dinggen){c+=120;rows.push(['定向灵根',120]);pk.dinggen=0}if(c){M.daoxin=(M.daoxin||0)+c;M.lhMig={c,rows,shown:1}}M.ccN=M.ccN||{};for(const id in (S.cc||{}))M.ccN[id]=(M.ccN[id]||0)+((S.cc[id]||{}).n||0);if(S.hd)M.hdHad=1;
 if(c)note(`「灵根改良」「定向灵根」作废（它们会改测灵结果），已按原价退还 ${c} 道心（${rows.map(r=>r[0]).join('、')}）。`)}],
['0.98.1',(S,note)=>{/* 轮回三步：补「本世已结算」标记。旧流程停在转世页的（S.dead）道心还没入账，进页面时按新流程结算一次 */
 if(S.lhV!=null)return;S.lhV=1;if(S.lhSet===undefined)S.lhSet=null;
 if(S.dead&&!S.lhSet)note('轮回改为三步：先结算本世道心，再在「转世准备」里买道心天赋、选前世传承，最后确认。你停在转世页，这一世的道心会在打开时结算。')}],
['0.99.0',(S,note)=>{/* 宗门供养档位（t.gy）默认 0；聚灵阵档位范围扩到 0-5，老值不变 */
 const t=S.meta&&S.meta.town;if(t&&t.gy==null)t.gy=0;if(S.lsz!=null&&!(S.lsz>=0&&S.lsz<=5))S.lsz=0}],
['0.100.0',(S,note)=>{/* 引导改造：已显示的系统记为已看过（不亮光点）；引导中途的存档按引导进度，只记已放开的页，其余系统带光点；规则点亮标记补齐 */
 const M=S.meta=S.meta||{};if(M.seenV!=null)return;M.seenV=1;M.seen=M.seen||{};M.help=M.help||{};M.lit=M.lit||{};
 const g=M.guide,bt=S.bt||0,GP=['cult','herb','wood','alch','combat','combat','cult','cult','mine','forge','forge','combat','ti','zs','cult'];
 const midG=g&&!g.off&&(g.i||0)<GP.length&&bt<1&&!(S.sv&&vcmp(S.sv,'0.100.0')>=0);
 const allow=midG?new Set(GP.slice(0,(g.i||0)+1).concat(['opt','bank','gear','shop','ach','codex','ledger'])):null;
 for(const k of ['cult','ti','fa','shen','combat','dg','yw','herb','wood','mine','farm','alch','forge','fu','zhen','kui','yushou','sect','dong','gf','zs','dao','life','bank','gear','shop','ledger','ach','codex','opt']){
  const vis=k==='yw'?MAPS.some(mp=>((S.kills||{})[mp.boss]||0)>0):(!GATE[k]||bt>=GATE[k]||(k==='sect'&&!!M.town))&&!(SK[k]&&SK[k].req&&bt<SK[k].req);
  if(vis&&(!allow||allow.has(k))){M.seen[k]=1;M.help[k]=1}}
 if(!midG||(g.i||0)>=1){M.lit.ke=M.lit.def=M.lit.burn=1}
 M.guide={i:99,off:true,done:true}}],
['0.101.0',(S,note)=>{/* 灵根根骨密令：本世道号正好是密令的，补记进天机录，不补发任何东西；仍带着定向灵根的，退 120 道心（只补不拿） */
 const M=S.meta=S.meta||{};if(M.tjV!=null)return;M.tjV=1;
 const pk=M.perks=M.perks||{};if(pk.dinggen){pk.dinggen=0;M.daoxin=(M.daoxin||0)+120;note('定向灵根已取消，退回 120 道心。灵根如今每一世开局自己挑。')}
 const t=S.daohao,sec=t&&Object.prototype.hasOwnProperty.call(TJOLD,t)?TJOLD[t]:null;
 if(sec){const mi=S.mi=S.mi||{r:'',g:'',rn:'',gn:''};let used=false;if(sec.root&&((S.tested||0)&1)){mi.r=t;used=true}if(sec.gu&&((S.tested||0)&2)){mi.g=t;used=true}
  if(used){M.tj=M.tj||{};if(!M.tj[t])M.tj[t]={l:M.lives||1,n:1}}}}],
['0.106.0',(S,note)=>{/* 帮手分工（规格 19）：分身只修炼体炼法神识，化身只历练，劳作傀只采集，工匠傀只加工（须本体做成过、不做破境丹工具本命祭炼）；不合新分工的差事清成待命 */
 if(S.hpV!=null)return;S.hpV=1;let n=0;const sd=S.sd||{};
 (S.pups||[]).forEach(p=>{if(!p||!p.job)return;const a=ALLACT[p.job];let bad=!a;
  if(a){if(p.kind==='avatar')bad=true;else if(p.kind==='yy')bad=!['ti','fa','shen'].includes(a.sk)||!!a.self||!!a.stg||!!a.tool;else if(p.kind==='labor')bad=!GATHER.includes(a.sk);else if(p.kind==='craft')bad=!['alch','forge','fu','zhen'].includes(a.sk)||!!a.tool||!!a.zbao||!!a.gin||(a.sk==='alch'&&Object.keys(a.out||{}).some(o=>['zhuji','jinyuan','ningying','huashen'].includes(o)))||!sd[a.id]}
  if(bad&&['avatar','yy','labor','craft'].includes(p.kind)){p.job=null;p.prog=0;n++}});
 if(n)note('帮手重新分工：分身只管修行，化身只管历练，劳作傀采集，工匠傀加工。原先派的活已停，请重新安排。')}],
['0.107.0',(S,note)=>{/* 恢复炼气期新手引导：新字段 meta.hg；所有老存档视为已完成，不补引导、不上锁 */
 const M=S.meta=S.meta||{};if(!M.hg)M.hg={i:99,off:true,done:true}}],
['0.108.0',(S,note)=>{/* 各系统上手引导：已开放的系统记为已引导 */sgMigrate(S)}],
['0.110.0',(S,note)=>{/* 先尝后造：已达到发放时机的样品记为已发，不补发 */smpMigrate(S)}],
['0.113.0',(S,note)=>{/* 规格 27 五系四门：身法招式转成功法（火候换成功法层数）；根骨「身法」门换成随机一门未通的；已有的异变灵根、特殊体质标旧，效果照旧（下一世不再带） */
 if(S.v113)return;S.v113=1;const g=S.gw=S.gw||{jp:{},sui:0,awk:{},old:{mut:{},body:{}}};g.old=g.old||{mut:{},body:{}};g.old.mut=g.old.mut||{};g.old.body=g.old.body||{};
 for(const e in (S.mut||{}))if(S.mut[e])g.old.mut[e]=1;[S.body,...(S.bodies||[])].forEach(x=>{if(x)g.old.body[x]=1});
 const MAP={youshen:'sf_youshen',lingbo:'sf_lingbo',suodi:'suodi',huying:'sf_huying'},mv=[];S.gf=S.gf||[];S.gfm=S.gfm||{};S.shm=S.shm||{};
 for(const id in MAP){if(!(S.spl||[]).includes(id))continue;const gid=MAP[id];if(!GFM[gid])continue;const x=S.shm[id]||0;let l=0;while(l<9&&x>=MOVEXP[l+1])l++;if(!S.gf.includes(gid))S.gf.push(gid);S.gfm[gid]=Math.max(S.gfm[gid]||0,LAYERXP[l]);{const sn=SPLM[id]?SPLM[id].n:id;mv.push(`${sn===GFM[gid].n?sn:sn+'→'+GFM[gid].n}（${l?['','一','二','三','四','五','六','七','八','九'][l]+'层':'未入门'}）`)}}
 S.spl=(S.spl||[]).filter(id=>!MAP[id]);S.spells=(S.spells||[]).map(x=>MAP[x]?null:x);(S.presets||[]).forEach(P=>{if(P&&Array.isArray(P.spells))P.spells=P.spells.map(x=>MAP[x]?null:x)});
 if(mv.length)note('身法不再是招式，改为功法「身法 · 闪避」：'+mv.join('、')+'。');
 if(Array.isArray(S.gu)&&S.gu.includes('身法')){const R=seedRng(`${S.daohao||''}|${(S.meta&&S.meta.lives)||1}|${S.uid||0}|${Math.round(S.time||0)}`,'gu113');const left=MENS.filter(m=>!S.gu.includes(m));S.gu=S.gu.filter(m=>m!=='身法');let pk=null;if(left.length){pk=left[Math.floor(R()*left.length)];S.gu.push(pk);S.guP=S.guP||{};if(S.guP['身法'])S.guP[pk]=Math.max(S.guP[pk]||0,S.guP['身法'])}if(S.guP)delete S.guP['身法'];note(pk?`根骨「身法」一门取消，换成「${pk}」（淬骨次数随之带过去）。`:'根骨「身法」一门取消。')}
 if(S.fixTi==='身法')S.fixTi=null}],
['0.114.0',(S,note)=>{/* 规格 25A 九种兵器与铭刻：本命取消（字段保留不读）；九尾狐王已首破的不补样品；主修不是剑而穿着基础剑、或拳掌腿空手的，补发一件本路兵器胚子并换上 */
 if(S.v114)return;S.v114=1;const M=S.meta=S.meta||{};if(((M.bossRec||{}).huwang||{}).best||(S.kills||{}).huwang||((M.kills||{}).huwang))M.mkS=1;
 const c={};(S.spells||[]).forEach(id=>{const x=SPLM[id];if(!x)return;const p=x.k==='wu'?x.men:x.el;if(P9.includes(p))c[p]=(c[p]||0)+1});const p=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];if(!p||p==='剑')return;
 S.gear=S.gear||[];S.eq=S.eq||{};const w=S.eq.weapon!=null?S.gear.find(g=>g.u===S.eq.weapon):null;let t,q=1,jx=0;
 if(w){const b=GEAR[w.b];if(!b||b.wt!=='剑'||b.fx||b.yb||b.nr||b.rw)return;t=b.tier;q=w.q;jx=w.jx||0}else{if(FA5.includes(p))return;t=Math.max(1,Math.min(5,(S.bt||0)+1))}
 const id='wp_'+WT[p].k+t;if(!GEAR[id])return;const g={u:S.uid++,b:id,q,af:[]};if(jx)g.jx=jx;S.gear.push(g);S.eq.weapon=g.u;
 note(`兵器分成九种，每一路一种。按你的主修「${p}」补发一件${QN[q]}「${GEAR[id].n}」${jx?`（祭炼 ${jx} 层照搬）`:''}，已经换上${w?`，原来的「${GEAR[w.b].n}」留在法宝囊里`:''}。`)}],
['0.115.0',(S,note)=>{/* 规格 25B：老存档里的高级兵器按当时主修成形一次（剑修不变）；老 19 件保留、标旧 */
 if(S.v115)return;S.v115=1;const c={};(S.spells||[]).forEach(id=>{const x=SPLM[id];if(!x)return;const p=x.k==='wu'?x.men:x.el;if(P9.includes(p))c[p]=(c[p]||0)+1});const p=Object.keys(c).sort((a,b)=>c[b]-c[a])[0]||'剑';
 const ns=[];(S.gear||[]).forEach(g=>{const G=GEAR[g.b];if(!G||g.fm||G.slot!=='weapon'||G.sect||G.rw===2||G.wt||!(G.fx||G.yb||G.nr||G.rw||G.arch))return;g.fm=p;if(p!=='剑')ns.push(`「${G.n}」→「${fmName(G.n,p)}」`)});
 if(ns.length)note(`高级兵器随主修「${p}」成形：${ns.join('、')}。成形后不再改变。`);
 if((S.gear||[]).some(g=>GEAR[g.b]&&GEAR[g.b].old))note('老的十九件流派法宝不再能炼制，已有的保留，名字旁标「旧」，独门效果换成了通用效果。')}],
['0.116.4',(S,note)=>{/* 升级门槛换曲线（见 data.js 的 XPT、XPC）：等级和本级进度不变，经验数换算过去 */
 const mv=(x,k)=>{if(!(x>0))return 0;const T=xpT(k),l=lvl(x,XPD);if(l>=99)return T[98]+(x-XPD[98]);if(x>=XPD[l]-1)return T[l]-1;const p=XPD[l-1];return T[l-1]+(x-p)/(XPD[l]-p)*(T[l]-T[l-1])};
 for(const k in S.xp||{})S.xp[k]=mv(S.xp[k],k);
 const g=S.goal;if(g&&g.x0!=null&&ALLACT[g.id])g.x0=mv(g.x0,ALLACT[g.id].sk)}],
['0.118.0',(S,note)=>{/* 灵兽进化不再选形态：已得的特技和雷劫攻击记在 b.old 里照旧生效；见闻录的形态按种数折成阶位 */
 const K={雷:{kw:{thunder:1}},冰:{kw:{freeze:.25}},火:{kw:{burn:1}},血:{kw:{steal:.08}},雷劫:{kw:{thunder:1,stun:.2},atk:1.3}};
 (S.beasts||[]).forEach(b=>{if(K[b.br])b.old=JSON.parse(JSON.stringify(K[b.br]));delete b.br});
 const c=S.meta&&S.meta.codex;if(c&&c.forms){const n={},o={};for(const k in c.forms){const [a,f]=k.split(':');if(f===undefined)o[a]=1;else if(/^[1-4]$/.test(f))o[k]=1;else n[a]=(n[a]||0)+1}
  for(const a in n)for(let i=1;i<=Math.min(4,n[a]);i++)o[a+':'+i]=1;(S.beasts||[]).forEach(b=>{o[b.sp]=1;for(let i=1;i<=(b.tier||0);i++)o[b.sp+':'+i]=1});c.forms=o}}],
['0.126.0',mig29],
['0.128.8',(S,note)=>{/* 炼体两个徒手动作合成一个：旧的举鼎（tx0）并进 t1，熟练度次数相加，正在做的、排队的、差遣的接上 */
 const o='tx0',n='t1',M=S.mast||{},had=!!(M[o]||M[n]);if(M[o]){M[n]=(M[n]||0)+M[o];delete M[o]}
 for(const D of [S.sd,S.st&&S.st.acts])if(D&&D[o]!=null){D[n]=D===S.sd?1:(D[n]||0)+D[o];delete D[o]}
 for(const q of [S.act,S.goal,S.qBack,...(S.queue||[]),...(Array.isArray(S.pend)?S.pend:[])])if(q&&q.id===o)q.id=n;
 if(S.track)S.track=[...new Set(S.track.map(x=>x===o?n:x))];(S.pups||[]).forEach(p=>{if(p&&p.job===o)p.job=n});
 if(had)note('炼体的「负石扎马」并入「举鼎」，两边的熟练度次数已相加。')}],
['0.130.0',mig31],
['0.131.0',mig31B],
['0.132.0',mig31C],
['0.200.0',migYs],/* 同下，要排在 0.135.0 前面 */
['0.143.0',migHl],/* 要排在 0.135.0 前面：那一步会丢掉没有动作的旧熟练度 */
['0.135.0',migMxp],
['0.140.0',S=>{/* 妖兽研究降次数，每种圆满的全局加成 1% 改 0.4%：按旧门槛已圆满的种数留底，加成不低于从前 */
 if(S.meta.resOld!=null)return;const k=S.meta.res||S.kills||{};/* 读档时 core.js 还没加载，不能用 RESMON */S.meta.resOld=MON.filter(m=>!m.boss&&!m.qy&&(k[m.id]||0)>=1500).length}],
['0.153.0',(S,note)=>{/* 丹方参悟（每张丹方一份心得）合成丹火淬体一份进度：心得相加，层数不低于练得最深的那张丹方 */
 const D=S.dfy;delete S.dfy;delete S.dfAll;if(!D)return;const v=Object.values(D).filter(x=>x>0);if(!v.length)return;
 const T0=[15,50,120,260,500],T=[200,800,2000,5000,12000],l=T0.filter(t=>Math.max(...v)>=t).length;S.dhz=Math.max(S.dhz||0,v.reduce((a,b)=>a+b,0),l?T[l-1]:0);
 note(`丹鼎谷「丹方参悟」改为「丹火淬体」：各丹方的心得合成一份，现在第 ${T.filter(t=>S.dhz>=t).length} 层，每层气血 +2%、全部伤害 +1%；不再减炸炉、省料、多出丹。`)}],
['0.160.0',(S,note)=>{/* 炼法、炼体改服丹：动作编号没变，熟练度照旧；正在做的手里没有新丹就换成不耗材料的那个；手里的旧符旧器具各挑最好的放进加成格 */
 if(S.v160)return;S.v160=1;S.bank=S.bank||{};S.aid=S.aid||{};S.aidT=S.aidT||{};const old=a=>a&&a.in&&!a.stg&&['ti','fa'].includes(a.sk)&&(a.sk==='ti'||a.lv>20),lack=a=>Object.keys(a.in).some(i=>!(S.bank[i]>=a.in[i]));
 let st=0;const A=S.act&&ALLACT[S.act.id];if(old(A)&&lack(A)){S.act={sk:A.sk,id:FREE31[A.sk]};S.prog=0;S.goal=null;st=1}
 for(const k of ['queue','pend'])if(Array.isArray(S[k])){const n=S[k].length;S[k]=S[k].filter(q=>{const a=q&&ALLACT[q.id];return !(old(a)&&lack(a))});if(S[k].length<n)st=1}
 for(const i in AIDT){const g=ITEMS[i].aid;if(S.bank[i]>0){const c=S.aid[g.k];if(!c||ITEMS[c].aid.t<g.t)S.aid[g.k]=i}}
 const l=Object.values(S.aid).filter(Boolean).map(i=>ITEMS[i].n);if(l.length)note(`旧的符和器具改成一段时间的加成，手里最好的已替你放进加成格：${l.join('、')}。做对应的事时自动用，点格子能换。`);
 if(st)note('正在做或排队的炼体、炼法改吃新丹药，手里还没有，已换成不耗材料的练法，请重新安排。')}],
['0.161.0',S=>{/* 每处第一只、筑基起第一处两只的气血攻击大改（炼气第一处变动小，不动）：旧的几秒一只作不得数，删掉重测，不然身外化身会按旧速度领新奖励 */
 if(S.mrec)MAPS.forEach((mp,k)=>mp.zs.forEach((z,i)=>{if(i||k)delete S.mrec[z.mons[0]];if(k&&!i)delete S.mrec[z.mons[1]]}))}],
['0.164.0',(S,note)=>{/* 限时加成改按次数：剩下的秒数每 3 秒折一次（练法最短也要 3 秒），只多不少 */
 if(S.v164)return;S.v164=1;const c=s=>Math.ceil(s/3);let n=0;for(const k in S.buffs||{})if(S.buffs[k]>0){S.buffs[k]=c(S.buffs[k]);n=1}
 for(const k in S.aidT||{}){const x=S.aidT[k];if(x&&x.left>0){x.left=c(x.left);n=1}}
 if(n)note('正在起效的丹符、器具已按剩下的时间折成次数，只多不少。')}],
['0.169.0',(S,note)=>{/* 四到六个招位各走各的冷却 → 一条出招顺序：原来的招位照原样排在前面，基础战法补在最后（'@bs'）；配装方案同样处理 */
 if(S.v169)return;S.v169=1;const n=2+(S.bt||0),f=l=>{l=(Array.isArray(l)?l:[]).map(x=>x==='wuxingmie'?'dz_wx':x/* 五行灭绝 v0.210 换了 id，不先换会当成没有的招删掉 */).filter(x=>x!=='@bs').slice(0,n).filter(x=>x&&SPLM[x]&&!SPLM[x].gone);l.push('@bs');return l};
 S.spells=f(S.spells);(S.presets||[]).forEach(P=>{if(P&&Array.isArray(P.spells))P.spells=f(P.spells)})}],
['0.184.0',(S,note)=>{/* 基础战法移出出招顺序，只选一种：排得最多的那一招留下当选中的（一样多取排在前面的），其余从顺序和配装方案里删去，法术武技的先后不动 */
 const f=o=>{if(!Array.isArray(o.spells))return 0;const n={};let b='';o.spells.forEach(x=>{if(!String(x).startsWith('@bs'))return;const id=x==='@bs'?o.bs:x.slice(4);if(BSM[id])n[id]=(n[id]||0)+1});for(const id in n)if(!b||n[id]>n[b])b=id;
  const l=o.spells.length;o.spells=o.spells.filter(x=>!String(x).startsWith('@bs'));if(b)o.bs=b;return l-o.spells.length};
 const n=f(S);(S.presets||[]).forEach(P=>P&&f(P));if(n>1)note(`出招顺序里的 ${n} 招基础战法只留下「${BSM[S.bs]?BSM[S.bs].n:'普通攻击'}」。`)}],
/* 修行丹去掉妖兽掉落，单颗经验跟着降：手里的按新旧经验折成更多颗，总经验不变 */
['0.184.2',(S,note)=>{let n=0;for(const i in PILLFOLD)if((S.bank||{})[i]>0){S.bank[i]=Math.ceil(S.bank[i]*PILLFOLD[i]);n++}if(n)note(`${n} 种修行丹按新经验折成更多颗，总经验不变。`)}],
/* 二阶及以下的祭炼灵晶减半：以前按全价祭的，把差的那一半退回来，正被妖兽夺去的、随传承封存的也算。
   读档时 core.js 后半段还没定义，这里不能用 jxLjs，l 层要退的颗数直接写死 */
['0.191.0',(S,note)=>{if(S.v191)return;S.v191=1;const D=[0,0,1,3,5,8,11,15,19,24,29];let n=0;for(const g of [...(S.gear||[]),(S.lost||{}).g,...Object.values(S.cc||{}).map(c=>c&&c.g)]){const b=g&&GEAR[g.b];if(b&&(g.t||b.tier)<=2)n+=D[Math.min(10,g.jx||0)]}if(n){S.bank=S.bank||{};S.bank.lingjing=(S.bank.lingjing||0)+n;note(`二阶及以下法宝祭炼的灵晶减半，已祭炼过的退你灵晶 ×${n}。`)}}],
/* 合并招位加大（规格 49）：以前一招都没合并过的，替他把空位合并一次。读档时还排不了招，先记下来，main.js 启动时由 hbUp 去做；aoq 是同一次里还要拿现在的排法和自动排招比，弱得多就替他换上（ordauto.js aoUp） */
['0.193.0',S=>{if(S.v193)return;S.v193=1;S.aoq=1;if(!(Array.isArray(S.spn)&&S.spn.some(n=>n>1)))S.hbq=1}],
/* 规格 52：疗伤丹一炉多颗，凡按颗数记的都乘上去，只乘一次；坊市不再卖货，拍卖冻结的灵石退回，自动补货清掉 */
['0.197.0',(S,note)=>{if(S.v197)return;S.v197=1;const K=PILLK,B=S.bank=S.bank||{},got=[];
 for(const i in K)if(B[i]>0){B[i]=Math.round(B[i]*K[i]);got.push(`${ITEMS[i].n} ×${B[i].toLocaleString('en-US')}`)}
 /* 保留几颗：按正带着的那种丹乘，取不小于它的一档 */
 const p=S.pot,o=[0,20,50,100,200,500,1000];if(p&&p.hk>0){const n=p.hk*(K[S.food]||1);p.hk=o.find(x=>x>=n)||1000}
 /* 「凑够 N 个」「剩 N 个」的目标 */const g=x=>{if(x&&K[x.item]&&(x.type==='have'||x.type==='item')){x.v*=K[x.item];if(x.b0)x.b0*=K[x.item]}};g(S.goal);for(const k of ['queue','pend'])(S[k]||[]).forEach(q=>q&&g(q.g));
 if(S.sect&&Array.isArray(S.sect.q))S.sect.q.forEach(q=>{if(q&&q.t==='item'&&K[q.id])q.n*=K[q.id]});
 const m=S.mk;let back=0;if(isObj(m)){for(const i in m.sell||{})if(K[i])m.sell[i]*=K[i];(m.ord||[]).forEach(o=>(o.items||[]).forEach(x=>{if(K[x[0]])x[1]*=K[x[0]]}));
  ((m.auc||{}).lots||[]).forEach(L=>{if(L&&!L.done&&L.my>0)back+=L.my});if(back>0)S.gold=(S.gold||0)+back;m.rp=m.rep||0;for(const k of ['auc','buy','stock','tre','minG','rsAt','trAt'])delete m[k]}
 S.orders=[];delete S.ordT;
 if(got.length)note(`疗伤丹一炉改出多颗，手里的按同样倍数折算：${got.join('、')}。保留颗数、差事和目标也一起折了。`);
 if(back>0)note(`拍卖会取消，出价时冻结的 ${back.toLocaleString('en-US')} 灵石已退回。`)}],
['0.208.3',migLw],
/* 升阶改算法（规格 54）：升过阶的法宝要写明气血、伤害从多少到多少，读档时还算不了，先记下来，main.js 启动时由 tjUp 去算 */
['0.210.0',(S,note)=>{if(S.v210)return;S.v210=1;mig210(S,note);S.wlq=1;if((S.gear||[]).some(g=>g&&g.t&&GEAR[g.b]&&g.t!==GEAR[g.b].tier))S.tjq=1}],
['0.220.0',S=>{/* 入门十五步合成十三步：做到一半的换到对应那步；制符上手前面加了两步 */const M=S.meta||{};if(M.hgv)return;M.hgv=1;const h=M.hg,m=[0,1,2,3,4,4,5,6,6,7,8,9,10,12,13,13],p=((M.sg||{}).p||{}).fu;if(h&&!h.off&&h.i<m.length)h.i=m[h.i];if(p&&p.i>0)p.i+=2}],
['0.222.0',mig222]
];
/* 0.210：旧的五行灭绝换成大招「五行灭绝」，熟练照留；这一世打赢过的首领、妖王按只数补残卷；没学的五行灭绝秘籍换成五行灭绝残卷。只做一次 */
function mig210(S,note){{const t=S.tg||{};if(t.lei>0||t.fa>0){S.tgn=S.tgn||{};if(t.lei>0)S.tgn.lei=1;if(t.fa>0)S.tgn.fa=1}}
 const O='wuxingmie',N='dz_wx',b=S.bank=S.bank||{},mv=a=>Array.isArray(a)?a.map(x=>x===O?N:x):a;
 if(Array.isArray(S.spl)&&S.spl.includes(O))S.spl=[...new Set(mv(S.spl))];if(S.shm&&S.shm[O]!=null){S.shm[N]=Math.max(S.shm[N]||0,S.shm[O]);delete S.shm[O]}
 S.spells=mv(S.spells);/* 首领那套照现有顺序抄一份。读档后还要替他并空位、重新排招的（hbq、aoq）先空着，跟着平时那套走，不然只改到一套 */{const l=(S.hbq||S.aoq?[]:S.spells||[]).map((x,i)=>[x,(Array.isArray(S.spn)&&S.spn[i])||1]).filter(x=>x[0]&&SPLM[x[0]]);S.osc=S.osl='w';S.os={w:null,b:l.length?{sp:l.map(x=>x[0]),sn:l.map(x=>x[1]),bs:S.bs,ocv:S.ocv|0}:null}}(S.presets||[]).forEach(P=>{if(P)P.spells=mv(P.spells)});((S.meta||{}).got||[]).forEach(e=>{if(e.k==='sp'&&e.x===O)e.x=N;if(e.k==='i'&&e.x==='mj_'+O)e.x='cj_wx'});
 const K=S.kills||{},own=(S.spl||[]).includes(N),g={};S.cj=S.cj||{};
 for(const m in CJM)if(K[m]>0&&!S.cj[m]){S.cj[m]=1;CJM[m].forEach(i=>{if(i==='cj_wx'&&own)return;g[i]=(g[i]||0)+1})}
 if(b['mj_'+O]>0){if(!own)g.cj_wx=1;delete b['mj_'+O]}
 {const c=S.meta&&S.meta.codex&&S.meta.codex.items;if(c&&c['mj_'+O])delete c['mj_'+O]}
 for(const i in g){b[i]=(b[i]||0)+g[i];if(S.meta&&S.meta.codex&&S.meta.codex.items)S.meta.codex.items[i]=1}
 if(own)note(`你学会的五行灭绝换成了新的大招「五行灭绝」，熟练照留。`);const l=Object.keys(g);if(l.length)note(`大招要用残卷参悟：这一世打赢过的首领、妖王，残卷补给你了：${l.map(i=>`${ITEMS[i].n} ×${g[i]}`).join('、')}。去招式页看哪几路能悟。`)}
function runMigs(S,from,note){for(const [ver,fn] of MIGS)if(vcmp(ver,from)>0)fn(S,t=>note(ver,t))}

/* ---------- 只和这个存档有关的变更说明：按读档前的样子判断 ---------- */
const hasWu=o=>(o.spl||[]).some(x=>SPLM[x]&&SPLM[x].k==='wu');
const played=o=>((o.meta.st||{}).kills||0)>0||((o.st||{}).kills||0)>0;
/* 第四项为 1：影响这份存档的东西（身上的东西变了或被替换、给了补偿、正在进行的事改了规则），放上层；其余收进「其他变更」 */
const MIGNOTE=[
['0.222.0',o=>(o.gear||[]).length>0,'升品只融同件，不再用磨石：一共 2 件良品、4 件上品、7 件极品，融的那件是几品就抵几件，多的留着算。你手上法宝的品质不变。',1],
['0.222.0',o=>(o.gear||[]).length>0,'法宝改成加固定的攻击点数，云靴改成加身法点数。穿本境界法宝的和以前差不多，旧一阶的更耐用；养到顶的伤害多一成半左右。',1],
['0.222.0',o=>(o.gear||[]).some(g=>g&&g.jl>0),'劫淬不再占祭炼的层：兵器祭满十层以后，淬过的照样再加。',1],
['0.222.0',o=>((o.meta||{}).gsell??-1)>0,'自动卖出会先留够升品要的同件，多的才卖。',1],
['0.219.0',()=>true,'开局改了，从下一世起：一系灵根、一门根骨，自己挑；道号只是名字。你这一世的灵根、根骨、道号都不动。'],
['0.219.0',o=>!!o.ni,'你这一世的逆命照旧规则走完，成就和道心照给，引灵、通脉的材料不加倍。',1],
['0.219.0',o=>Object.keys(((o.meta||{}).tj)||{}).length>0,'定灵根、定根骨的密令停用了，用过的仍记在玉简的「天机录」里。逆命还在，开局时写在「天机」里。',1],
['0.210.0',o=>(o.spl||[]).length>0,'招式的威力、消耗、出手用时都重新定过，练到第几层不变。排好的顺序照旧能用；想更快，可以在出招顺序里点一次「自动排招」。',1],
['0.210.0',o=>(o.spells||[]).length>0,'出招顺序分成了两套：平时斩妖、打首领和妖王。首领那套现在和平时一样，要分开排，在顺序上方的下拉里换过去改。',1],
['0.210.0',o=>Object.keys(((o.gw||{}).ry)||{}).length+Object.keys(((o.gw||{}).gy)||{}).length>0,'灵根、根骨圆满改成那一路伤害 +25%，不再是招牌加强一档。养到圆满的都算数，不用重来。',1],
['0.210.0',o=>!!o.hd,'混沌灵根不再加五行伤害，五系法术都能放、渡劫雷威 -10% 照旧。',1],
['0.210.0',o=>!!o.law,'大道换了：每走一步全部伤害 +4%，单独再乘一次，四步共 +16%。已经走的步数照算。',1],
['0.210.0',o=>((o.tg||{}).lei||0)+((o.tg||{}).fa||0)>0,o=>`「引雷入体」「燃灵御雷」不再加伤害，改成下一次渡劫天雷伤害少几成：你${[[(o.tg||{}).lei,'引雷入体（-5%）'],[(o.tg||{}).fa,'燃灵御雷（-3%）']].filter(x=>x[0]).map(x=>x[1]).join('、')}得过，下一次渡劫生效一次，用掉就没。`,1],
['0.210.0',o=>['poxie','zhanyao','yw_wanhun'].some(x=>(o.gf||[]).includes(x)),'破邪诀、斩妖诀、万魂归一经不再加伤害：破邪诀让首领掉落和灵石 +3%，另外两部各让小妖掉落和灵石 +3%（九层圆满）。',1],
['0.210.0',o=>(o.beasts||[]).length>0||(o.pups||[]).some(p=>p.kind==='war'),'灵兽、战傀的伤害重新定过：带满时合计各约占你伤害的一成二。炼气的战傀变弱，金丹往后的都变强。',1],
['0.210.0',played,'斩一只野外普通妖兽不再回 8% 气血。挂机的话，疗伤丹多带一些。',1],
['0.210.0',o=>(o.gear||[]).some(g=>{const b=g&&GEAR[g.b];return b&&g.t&&g.t!==b.tier&&(b.fx||b.yb||b.nr||b.rw||b.arch)}),'妖宝、高级法宝升阶换了算法：新一阶普通法宝的属性，加上它原来比同阶普通法宝多出的那一点。你升过阶的那几件，属性多数会变小，少数略涨；独门效果、铭刻、祭炼都没动。',1],
['0.208.0',o=>[1,2,3,4,5].some(t=>(o.bank||{})['zsp'+t]>0),o=>`手里的妖宝碎片都算通用碎片了，一片不少：${[1,2,3,4,5].filter(t=>(o.bank||{})['zsp'+t]>0).map(t=>`${'一二三四五'[t-1]}阶 ${fmt(o.bank['zsp'+t])} 片`).join('、')}。炼器里一片合成一片专用碎片，本境界哪只妖兽的都行。`,1],
['0.208.0',played,'专属妖宝各对一只妖兽：普通妖兽只掉自己那种碎片，想合哪件就去斩哪只，炼器的用料里写着是谁的碎片。已经合好的不变。',1],
['0.207.0',o=>Object.values(o.stg||{}).some(n=>n>0),'关隘的加成换了，已过的不用重过：每境界第一道只给气血、灵力上限或暴击，大头挪到了每境界最后一道，所以第三、五、七、九道比以前薄。',1],
['0.207.0',played,'没过的关隘要多备两样：本门的丹（或符）和一样妖兽独有的材料，神识的香每道要 3 炷。',1],
['0.200.0',o=>((o.bank||{}).yanshou>0)||!!((o.mxp||o.mast||{}).ays),'寿元去掉了（它本来就不影响任何东西），延寿丹随之停产：手里的可以卖掉，炼它的熟练度已转给二阶妖元丹。',1],
['0.200.0',o=>played(o)&&!(((o.bank||{}).yanshou>0)||!!((o.mxp||o.mast||{}).ays)),'寿元去掉了（它本来就不影响任何东西），延寿丹停产。'],
['0.197.0',played,'坊市换成一条夜市街：什么都不卖了，六家势力收你采的、做的东西，给灵石和声望，声望换护法阵盘、秘籍、灵晶等几样，不限量。以前买过、学会的都留着；攒下的声望直接能用。',1],
['0.197.0',o=>Object.keys((o.mk||{}).buy||{}).length>0,'坊市不再卖货，你设的自动补货已清掉。',1],
['0.197.0',played,'斩妖页「疗伤」旁边多了「备药」：选挂几小时，按最近吃丹的快慢把采药和炼丹排进队列。'],
['0.193.0',played,'合并招位加大：每多占一位伤害 +10%（原 3%），两个挨着的空位还能转化成一个另一类的位，再并进去。各路底数跟着调低，合并好以后和以前差不多强；只练一路又有空位不合并的，炼气弱一成多，越往后差得越多，化神弱三成多。',1],
['0.192.0',played,'野外斩妖输一次就停手：不再疗伤后接着打，也不再连败三次退回上一处。挂机前挑一只打得稳的妖兽。',1],
['0.191.0',o=>(o.gear||[]).length>0,'法宝强化换了规则：炼出来都是凡品，品质只靠升品；升品磨石降到四分之一，还能融同件减半；升阶要补品质和铭刻的差价。你手上法宝的品质、铭刻、阶位和强化都没动，也不追补。',1],
['0.191.0',o=>(o.gear||[]).some(g=>g.jx>0),'祭炼过的法宝可以把祭炼转给同部位的另一件（灵石折八成、灵晶全数），卖掉或融掉时自动取回。',1],
['0.188.0',played,'空着的招位能并给一招，每多占一位伤害 +3%：点开招式配置里的招，在「占位」里选。金丹火修变弱，筑基火修变强；首领气血抬高，打一场的时间和以前差不多。',1],
['0.184.2',played,'炼法、炼体、神识五个境界服的丹、点的香和关隘用品，材料里除了妖丹不再要妖兽掉落。少打的那份妖兽已从单颗经验里折掉，手里的旧丹按经验折成更多颗，总经验不变。',1],
['0.184.0',played,'基础战法移出出招顺序，只选一种，灵力或战意不够放下一招时自动打它；不再耗灵力，也不再给对手上灼烧、寒气、中毒这些状态。你排的法术武技先后不变，招式配置里多了「自动排招」。',1],
['0.182.0',played,'炼法符、炼体器具、魂灯改成加对应修行的经验（+18%～+37%），不再有几率不耗丹。存货和加成格里剩的次数照旧用。',1],
['0.172.0',played,'新增五十件特殊装备（珍藏里带流派小签的），这一世已经打过的首领、妖王、秘境和走完的奇缘，对应的几件已经补给你。九个部位现在都能铭任意一路；三件、五件共鸣重新拉平，掌、木、拳比以前低，水、腿、土比以前高。'],
['0.171.0',played,'有对应的灵根、根骨才能用那一路的招。你顺序里没有灵根根骨的招还留着，只是标成「未通」、不出手，到「根骨灵根」补上就能用；要是一招都用不了，会替你排上自己那一路的开局招。灵根根骨补得比以前便宜，每份材料 40 减到 16。',1],
['0.170.0',played,'收服灵兽只能靠御兽符：做技艺时不再有灵兽自己跟来，秘境里的幼崽和通灵兽蛋也要用一张对应境界的御兽符。你已有的灵兽都保留。',1],
['0.169.0',played,'斗法改成按你排的顺序一招一招出：招式没有冷却了，放完一招等它的出手用时走完就轮下一招。你原来的招已照原来的次序排好，基础战法排在最后；到「招式配置」可以换先后、把同一招排几次。',1],
['0.165.0',played,'斩妖用的符和器具不再加伤害、气血，改成多得修为神识、掉落、双倍，打得吃力的妖兽先换弱一处。存货和加成格里的照旧用。',1],
['0.164.0',played,'限时的丹符、器具、香都改成按次数：做完一次扣一次，斩妖打完一只扣一次，闲着不扣。',1],
['0.164.0',o=>(o.bt||0)<1,'神识从炼气就能练了，安神香、清心丹、定神丹也从炼气开始炼。',1],
['0.164.0',played,'神识新增魂灯，放进神识页的加成格用，在「炼器」做。清心丹不再单独加速神识，只当练神识的丹；已经服下的照旧用完。',1],
['0.163.0',played,'战败会被对手夺走身上随机一个部位的法宝（空部位没事，同时最多丢一件）；斩了它就夺回。',1],
['0.162.0',played,'五系法术、四门武技的伤害系数重标，各路斩妖快慢拉近：你原来那路若偏快会慢一些，偏慢会快一些。学会的招和熟练度都不变。',1],
['0.161.0',played,'妖兽不再分轻松、苦战，一张图八只从前到后一只比一只强。原来轻松的那只变难也给得更多，挂机前先看它的最大一击和耗丹；缺丹或连败会退回上一处。身外化身打的若是这类妖兽，要你亲手再打几只重新记实测。研究统一 80 只圆满，以前斩的都算数。',1],
['0.160.0',played,'炼体、炼法每个境界都改服丹药，丹方在「炼丹」里；原来炼体吃的器具、炼法吃的符不作废，改成一段时间的加成，放进加成格自动续用。练法的熟练度都保留。',1],
['0.160.0',()=>true,'制符从炼气就能学。',1],
['0.158.0',played,'一批阵盘、功法、关隘、大道的经验加成换成了间隔更短、双倍或收获量更多；东西都在，只是效果换了。灵感的四档也跟着换，悬停灵感条能看。',1],
['0.154.0',o=>(o.bt||0)>=1,'护身符斩妖时每下只挡一半伤害，另一半照掉气血，一张也更耐用；渡劫时不变。丹鼎谷丹火淬体每层再加全部伤害 +1%。',1],
['0.153.0',o=>(o.bt||0)>=1,'宗门专属玩法都改成战斗加成：青岚宗丹峰加丹药效果、阵峰加减伤、三峰同修加全部伤害，万符门加法术伤害，血河宗新增「血河掌势」加掌法伤害；天剑阁、御灵山不变。原来的进度都保留。',1],
['0.143.0',played,'回灵丹系列取消：战斗中每秒自己回灵力上限的 15%（原来 11%），不用再备丹；渡劫时回灵也快了。手里的旧丹可以卖掉，配方的熟练度已转给同级的丹。',1],
['0.140.0',played,'妖兽研究要的次数大减：普通妖兽斩 80～120 只圆满，首领 10 次。以前斩的都算数，层数只升不降；普通妖兽每种圆满的全局斩妖伤害改为 +0.4%，你原来已经圆满的不会变少。',1],
['0.138.0',()=>true,'妖皮、妖血、妖骨改成同境界的兽类都掉，灵体、骷髅、傀和魔掉妖魂。二阶以上的防具、饰物改用本阶妖皮、妖骨，旧材料还能做御兽符、阵盘，或卖掉；一阶妖皮、妖血、妖骨的售价降到 2 灵石。',1],
['0.135.0',o=>Object.values(o.mast||{}).some(n=>n>0),'熟练度改成独立的经验值，上限 99 级：每个动作做一次加若干熟练度，高级的给得多。以前做过的次数已经折成熟练度，等级只升不降。技艺到顶后多出来的经验会转成熟练度。',1],
['0.132.0',o=>(o.bt||0)>=4,'化神段（81～99 级）的内容整个重排，材料全在本段可得。撤下的旧动作，熟练度已转给接替它的动作；手里的旧东西照旧能用能卖。',1],
['0.132.0',o=>(o.bt||0)>=4,'天外魔域分成四处地方，斩过一处的第二种妖兽才开下一处。你去过的话已经全开。六阶法宝升品改用混元磨石。'],
['0.132.0',o=>(o.bt||0)>=2,'洞府升品要的核心阵纹换成聚灵阵盘，宗门「护山大阵」要的换成周天星斗阵盘；核心阵纹不再产出，剩下的可以卖。'],
['0.131.0',o=>(o.bt||0)>=2,'金丹、元婴两段（41～80 级）的内容整个重排：修炼、炼体、炼法、神识只用本段做得出的东西，采集物不再直接拿来修行。手里的旧丹药、旧材料还能卖。',1],
['0.131.0',o=>(o.bt||0)>=1,'低一境的草、木、矿可以投给弟子和傀儡当口粮：在右栏「同时在做」最后一行投，有口粮时他们出活快 25%。'],
['0.131.0',o=>(o.bt||0)>=2,'焚天原、寒渊各分成四处地方，各有两种妖兽，斩过一处的第二种妖兽才开下一处。你到过的地界已经全开。'],
['0.130.0',()=>true,'炼气、筑基两段（1～40 级）的内容整个重排：修炼、炼体、炼法、神识只用本段做得出的东西，采集物不再直接拿来修行；灵晶不进配方，只当通货和祭炼升品用。手里的旧丹药、旧材料还能卖。',1],
['0.130.0',played,'青岚山、落霞谷各分成四处地方，各有两种妖兽，斩过一处的第二种妖兽才开下一处，首领在最后一处。你到过的地界已经全开。'],
['0.126.0',played,'修行时弹出来的奇遇去掉了。其中三件改成奇缘：前辈遗骸（斩妖）、幼兽求救（御兽）、炉中丹方（炼丹），奇缘共七条；每个技艺页右上角有个卷轴，悬停看有没有奇缘、几级开启，到等级后最迟 600 次动作必遇到。'],
['0.124.0',played,'煞气和善缘恶业取消：斩妖不再涨煞气，没有档位、没有加成也没有惩罚；修为 +5%、灵力恢复 +10%（原来煞气清零时才有）人人常驻；心魔劫只看道心。「清心化煞」取消，筑基起斩妖直接长修为和神识，每只给的和原来攒煞气再化掉的一样多。',1],
['0.124.0',played,'道果「广结善缘」改为一世交付散修联盟收购单 30 张，「杀伐果断」改为一世斩妖 5,000 只，「道心坚定」「两世同修」「逆天而行」换了条件，已得的保留。'],
['0.124.0',()=>true,'血河宗成了普通的掌法宗门，人人可拜；强夺别宗传承只剩记仇和山门关闭。'],
['0.118.0',o=>(o.beasts||[]).some(b=>b.br),'灵兽进化不再选雷、冰、火这些形态，名字前面的字去掉了。你的灵兽以前靠形态得来的特技和攻击都保留，数值没变；见闻录里收集过的形态按数量折成了阶位。',1],
['0.118.0',o=>(o.beasts||[]).length>0,'灵兽进化只用兽丹，不再用雷击木、寒晶这些材料；每升一阶样子都会变。'],
['0.116.4',()=>true,'修为和经验的门槛换算了一遍：同一个动作的收获不再随等级、境界变少，每级要花的时间不变；你的等级和进度保留，数字会和以前不同。'],
['0.114.0',o=>o.benming!=null,'「本命」取消：本命法宝属性 ×1.5、阶位 +0.5、占 10 神识都去掉了。剑冢改为温养当前装备的兵器，温养进度不变。',1],
['0.114.0',played,'「飞剑」部位改名「兵器」，每一路一种兵器（羽扇、宝珠、灵杖、法印、飞轮、拳套、掌套、胫甲、剑），在炼器里打造。拳套、掌套、胫甲戴着仍算空手。'],
['0.114.0',played,'新增铭刻：基础法宝可在法宝囊里铭一路（用同阶妖兽材料和灵石），铭过的路切回不花钱；同一路穿满三件、五件有共鸣。九尾狐王首破会送一件铭好主修那一路的玉佩或护腕（已首破过的不补）。'],
['0.113.0',played,'五系四门：每系每门只留一个招牌（火灼烧、水冰封、木中毒、土护盾、金连击、拳崩解、掌破甲、腿倒地、剑剑意斩），旧的眩晕、雷击、暴击穿透等关键词并进威力；九条路重新拉平。',1],
['0.113.0',o=>Object.keys(o.mut||{}).length>0,'异变灵根不再出现，培养线第三步改为「灵根圆满」。你已有的异变灵根保留原效果，标为旧，下一世不再带。',1],
['0.113.0',o=>!!o.body||(o.bodies||[]).length>0,'特殊体质不再出现（百艺体质保留），根骨培养第三步改为「根骨圆满」。你已有的体质保留原效果，标为旧，下一世不再带。',1],
['0.113.0',o=>Array.isArray(o.gu)&&o.gu.includes('身法'),'武修只剩拳掌腿剑四门，根骨里的「身法」换成一门随机的未通之门。',1],
['0.113.0',played,'灵根、根骨从筑基起可以添系添门，价格随已有数量递增；混沌灵根改为五系提纯加三系圆满，先天道体改为四门淬骨加三门圆满。'],
['0.113.0',o=>(o.root||[]).length===1,'单灵根不再有「渡劫雷威 -10%」（混沌灵根保留）：灵根多少不再分高下，同系法术加成人人一样。',1],
['0.113.0',played,'碎冰只由水系法术触发，武技不再碎冰；腿法新增穿云腿（坊市）、连环腿（炼体 60 级）。'],
['0.112.0',played,'战斗精简：法武联动、五行相生与轮转、武技连携、一气呵成、战意八成加速、法武互给全部去掉；同系共鸣与同门专精合成「专精」；新增「体法合一」；三条路的数值已重新拉平。',1],
['0.112.0',o=>(o.bodies||[]).includes('wuxingti')||o.body==='wuxingti',"五行灵体的「五行轮转伤害 +50%」改为法术伤害再 +5%。",1],
['0.82.0',played,'野外战败不再空转：先疗伤 20 秒再接着打，同一只连败三次退回前一只。'],
['0.82.0',o=>(o.farm||[]).some(p=>p&&p.seed),'灵田作物成熟后自动收获，种子够就补种同一种，离线也算。'],
['0.83.0',()=>true,'界面换成左栏系统列表、中间主栏、右栏队列与消息，场景画在每页正中；悬停（手机长按）可看说明。'],
['0.83.0',o=>(o.track||[]).length>0,'追踪目标不再显示（记录仍在存档里）。',1],
['0.84.0',played,'战斗重做：普通妖兽之间不再清零，多出的伤害带到下一只，出场间隔 0.5 秒；妖兽和首领的气血攻击重新标定。'],
['0.84.0',o=>(o.bank.huichun||0)+(o.bank.peiyuan||0)>0,'回春丹回复 40 改 90，培元丹 150 改 250。'],
['0.85.0',played,'妖兽分成一类（轻松）、二类（耗丹）和首领；打二类没丹了自动退回本图一类。'],
['0.86.0',o=>(o.root||[]).length>0,'灵根只管法术（同系加成 +30% 改 +15%），新的「根骨」只管武技，你的根骨已按存档自动验出。',1],
['0.86.0',o=>Object.keys(o.mut||{}).length>0||!!o.body||!!o.hd||(o.bodies||[]).length>0,'你已有的异变、特殊体质、混沌灵根照旧保留原效果；以后新得的改为后天培养。',1],
['0.87.0',hasWu,'武技分拳掌腿剑身法五门，各叠一种状态，按顺序接招有连携，法术与武技之间有联动。'],
['0.88.0',o=>Object.values(o.rootP||{}).some(v=>v>0),'灵根提纯每次改为该系法术 +5%（原 +10%），已提纯的次数保留。',1],
['0.88.0',o=>(o.bank.xisui||0)>0,'洗髓丹不再重测灵根，改作易筋（换一门根骨）的材料。',1],
['0.89.0',o=>(o.gf||[]).length>0,'功法不再需要运转，学会即永久生效，熟练随斩妖、修炼、技艺自动增长，同类加成有上限。',1],
['0.91.0',o=>(o.gear||[]).some(g=>(g.jx||0)>0),'祭炼按法宝阶位重新定价，已祭炼的层数不退不补。'],
['0.91.0',o=>Object.values((o.dong||{}).b||{}).some(v=>v>0),'洞府建筑的灵石造价 ×3，已建好的不补收。'],
['0.92.0',o=>MON.some(m=>m.boss&&(o.kills||{})[m.id]>0),'每张地图新增一只妖王，本图首领本世斩满 10 次后开启。'],
['0.93.0',o=>(o.bt||0)>=2,'宗门页新增「诸宗传承」：金丹起可论道或强夺各宗的三份传承。'],
['0.94.0',o=>(o.beasts||[]).length>0&&!(o.beasts||[]).some(b=>b.role&&String(b.role).startsWith('work')),'灵兽养着就按小时产副产物（离线也产），不再劳作。'],
['0.94.0',o=>(o.pups||[]).length>0,'采集可交给弟子、傀儡代工，只有本体亲自做过的活才能派。'],
['0.94.1',o=>(o.pups||[]).some(p=>p&&p.kind==='war'),'战傀制造材料 ×5，已造好的不补收。'],
['0.95.0',o=>(o.gf||[]).length>0,'功法从这一版起随轮回保留（连同熟练层数）。',1],
['0.95.0',o=>((o.meta.perks||{}).wisdom||0)>0,'宿慧每级全部经验 +5% 改为 +12%。',1],
['0.95.0',o=>(o.bt||0)>=4,'化神大圆满后要渡过圆满劫才能轮回。'],
['0.97.0',o=>(o.queue||[]).length>0&&(o.queue||[]).length<=QMAX-(o.goal?1:0),'队列改为最多五项，可设「做 N 次 / 练到 N 级 / 凑够 N 个」。',1],
['0.97.0',o=>(o.queue||[]).length>QMAX-(o.goal?1:0),o=>`队列改为最多五项，多出的 ${(o.queue||[]).length-Math.max(0,QMAX-(o.goal?1:0))} 项转入「待排」，前面做完自动补上。`,1],
['0.98.1',()=>true,'破境丹的炼丹等级降低：筑基丹 8、金元丹 20、凝婴丹 40、化神丹 60；筑基丹的赤炎花换成青叶草，金元丹的玄冰莲换成安神草。'],
['0.98.1',o=>(o.bt||0)>=4&&!o.dead,'轮回改为三步：先结算本世道心，再用结算后的道心在「转世准备」里买天赋、选前世传承，最后确认。',1],
['0.98.1',o=>(o.bt||0)>=0&&Object.keys(((o.dgc||{}).clears)||{}).length>0,'秘境宝箱灵石提高（落霞、万骨冢、焚天、寒渊），重复刷秘境更划算；入口悬停可看上次结果。'],
['0.98.1',played,'二类妖兽对症：疗伤丹、回灵丹、防御符、战傀随行四样改为伤害 -15%，五行灵兽和战阵仍是 -30%。'],
['0.99.0',o=>(o.bt||0)>=2,'聚灵阵多了第四、五档；自建宗门后宗门页多了「供养」下拉（默认都是关，不影响你现在的东西）。'],
['0.100.0',o=>!!(o.meta&&o.meta.guide&&!o.meta.guide.off&&(o.meta.guide.i||0)<15&&(o.bt||0)<1),'新手引导已取消，所有炼气期系统直接开放；还没看过的系统在左栏带光点，悬停有说明。',1],
['0.100.0',()=>true,'新手引导和各境界的道途清单改为左栏光点、悬停说明和玉简里的「修行指南」；没有「下一步」提示了。'],
['0.101.0',()=>true,'测灵碑道号新增一批天机密令（整句道号一致才生效，每世可用、免费，只定灵根的系和根骨的门）；根骨由密令定下后不能重验；玉简修行指南末尾新增「天机录」。',0],
['0.106.0',o=>(o.pups||[]).some(p=>p&&['labor','craft','yy','avatar'].includes(p.kind)),'帮手一类事只归一种：弟子做 40 级以下采集和令符，劳作傀只采集，工匠傀只加工（配方等级到傀的阶位上限，须你亲手做成过），元婴分身只修炼体、炼法、神识且不超过本体修炼等级，身外化身替你斩妖、重复打秘境（半速、不得经验，合计收益不超过本体）。'],
['0.99.0',()=>true,'坊市常驻货补齐破境丹用料（梧桐木、雷击木、灵晶）。'],
['0.113.3',()=>true,'「火候」改叫「熟稔」（动作、功法、招式、战法都一样，数值不变）；丹方的第二档改叫「上手」。'],
['0.111.1',()=>true,'一些叫法改了：熟练度→火候、精通池→灵感、技能→技艺、图鉴→见闻录、任务→差事、称号→名号、首通→首破、空闲/派工/代工→待命/差遣/代劳。数值规则不变。'],
['0.111.0',()=>true,'动作和物品的悬停多了「效率」（每小时次数、经验、火候，剩余可做几次）；炼丹新增延寿丹丹方（30 级）。'],
['0.110.0',()=>true,'物品和动作的悬停里多了「脉络」（来处、去处各两层，带数值），点物品可看完整脉络图；没见过的东西显示成「？？？」。'],
];

/* ---------- 每次读档都做的整理（补缺省字段、修不变量），可重复执行 ---------- */
function normalize(S){
 if(S.lost&&!(isObj(S.lost.g)&&GEAR[S.lost.g.b]))S.lost=null;
 (S.gear||[]).forEach(g=>{if(g&&g.qp!=null&&!(g.q<3&&g.qp>0&&g.qp<(g.q===2?3:g.q===1?2:1)))delete g.qp});
 S.bsl=S.bsl||['pugong'];S.yf=S.yf&&typeof S.yf==='object'?S.yf:{};
 {const M=S.meta;M.jieMax=M.jieMax||{};for(const i in (S.jie||{}))if(S.jie[i]!=null)M.jieMax[i]=Math.max(M.jieMax[i]??-1,S.jie[i]);for(const i in (M.jie3||{}))M.jieMax[i]=2}
 if(S.dead&&!((S.bt||0)>=4&&S.jie&&S.jie[4]!=null))S.dead=false;
 /* v0.98.1 本世已结算（S.lhSet）就停在转世准备，不能回到这一世接着玩 */
 if(S.lhSet&&(S.bt||0)>=4&&S.jie&&S.jie[4]!=null)S.dead=true;
 if(!S.gw){const ob={};[S.body,...(S.bodies||[])].forEach(x=>{if(x)ob[x]=1});S.gw={jp:{},sui:0,awk:{'金':Math.max(0,(S.bt||0)-2)},old:{mut:{...(S.mut||{})},body:ob}}}
 if(!S.guP)S.guP={};
 if(!Array.isArray(S.gu))S.gu=rollGu(seedRng(`${S.daohao||''}|${(S.meta&&S.meta.lives)||1}|${S.uid||0}|${Math.round(S.time||0)}`,'gu'));
 {const fm=freshMeta();for(const k in fm)if(S.meta[k]===undefined)S.meta[k]=fm[k];if(!isObj(S.meta.st))S.meta.st={};for(const k in fm.st)if(S.meta.st[k]===undefined)S.meta.st[k]=fm.st[k];if(!isObj(S.meta.codex))S.meta.codex=fm.codex;for(const k in fm.codex)if(!isObj(S.meta.codex[k]))S.meta.codex[k]={}}
 const f=freshLife(S.meta);for(const k in f)if(S[k]===undefined)S[k]=f[k];for(const k in f.xp)if(S.xp[k]===undefined)S.xp[k]=0;for(const k in f.st)if(S.st[k]===undefined)S.st[k]=f.st[k];for(const k in f.dong.b)if(S.dong.b[k]===undefined)S.dong.b[k]=0;
 S.ocv=clamp(S.ocv|0,-9,9)||0;
 if(!S.spl)S.spl=['huoqiu'];{const l=Array.isArray(S.spells)?S.spells:['huoqiu'],n=Array.isArray(S.spn)&&S.spn.length===l.length?S.spn:[];S.spn=l.map((_,i)=>clamp(Math.floor(+n[i])||1,1,9)).filter((_,i)=>SPLM[l[i]]);S.spells=l.filter(x=>SPLM[x])}
 {const o=isObj(S.os)?S.os:{},cl=x=>{if(!isObj(x)||!Array.isArray(x.sp))return null;const n=Array.isArray(x.sn)&&x.sn.length===x.sp.length?x.sn:[];return {sp:x.sp.filter(i=>SPLM[i]),sn:x.sp.map((_,i)=>clamp(Math.floor(+n[i])||1,1,9)).filter((_,i)=>SPLM[x.sp[i]]),bs:BSM[x.bs]?x.bs:'pugong',ocv:clamp(x.ocv|0,-9,9)||0}};S.os={w:cl(o.w),b:cl(o.b)};for(const k of ['osc','osl'])if(S[k]!=='b'||!S.os.w)S[k]='w'}
 for(let b=1;b<=Math.min(S.bt,3);b++)if(S.grade[b]===undefined)S.grade[b]=0;
 if(S.body==='hundun'){S.body=null;S.hd=true;S.root=[...ELS]}
 if(S.bt>=3&&!S.pups.some(p=>p.kind==='yy'))S.pups.push({u:S.uid++,kind:'yy',tier:5,corpse:0,dur:100,job:null,prog:0,fight:false});
 if(S.jieMig&&!S.jieMig.paid){S.meta.daoxin=(S.meta.daoxin||0)+S.jieMig.c;S.jieMig.paid=1}
 if(!isObj(S.fq))S.fq={l:[],on:0,end:'stay'};if(S.fq.bf==null)S.fq.bf=1;S.fq.l=(Array.isArray(S.fq.l)?S.fq.l:[]).filter(q=>q&&q.g&&MAPS.some(x=>x.boss===q.id||x.mons.includes(q.id))&&(q.g.type!=='have'||ITEMS[q.g.item])).slice(0,FQMAX);
 /* 队列最多五项（含正在做的），多出的转入待排 */
 S.pend=S.pend||[];S.queue=S.queue||[];{const keep=Math.max(0,QMAX-(S.goal?1:0));if(S.queue.length>keep)S.pend=S.queue.splice(keep).concat(S.pend)}if(!['stop','cult','back'].includes(S.qEnd))S.qEnd='cult';
}

/* ---------- 读档 ---------- */
function loadFail(raw,why,kind){LOADFAIL={raw,why,kind:kind||'bad'};NOSAVE=true;const f=freshLife(freshMeta());S=f;try{normalize(f)}catch(e){}return f}
function loadSave(){
 let raw=null,tmp=null;try{raw=localStorage.getItem(KEY);tmp=localStorage.getItem(tmpKey())}catch(e){}
 /* 上次写到一半：临时键是好的、且比正式键新（或正式键坏了）就用临时键 */
 let src=raw;if(tmp!=null){const t=tryParse(tmp);if(t&&!checkSave(t)){const r=tryParse(raw);if(!r||checkSave(r)||(t.last||0)>=(r.last||0))src=tmp}}
 if(src==null){const f=freshLife(freshMeta());S=f;normalize(f);return f}
 SAVE_RAW=src;
 return readSave(src)}
function readSave(src){
 let o;try{o=JSON.parse(src)}catch(e){return loadFail(src,'存档数据不完整，没法解析（可能是写到一半或被截断了）。')}
 const bad=checkSave(o);if(bad)return loadFail(src,`存档里的${bad}。`);
 const from=saveVer(o);
 if(vcmp(from,VERSION)>0)return loadFail(src,`这份存档来自更新的版本 v${from}，当前页面是 v${VERSION}，读进来可能丢东西。请刷新页面换到新版本再读。`,'newer');
 const rows=[];let fixed=0;
 try{
  S=o;fixed=fixNums(o);
  if(fixed&&vcmp(from,VERSION)>=0)backupPush(src,from,'修数值前');
  if(vcmp(from,VERSION)<0){
   const snap=JSON.parse(src);fixNums(snap);
   for(const [ver,cond,txt,me] of MIGNOTE)if(vcmp(ver,from)>0&&cond(snap))rows.push([ver,typeof txt==='function'?txt(snap):txt,me?1:0]);
   backupPush(src,from,'升级前');
  }
  runMigs(o,from,(ver,t)=>rows.push([ver,t,1]));
  normalize(o);
  if(fixed)rows.push([VERSION,`存档里有 ${fixed} 处坏掉的数值（空值），已按 0 计（原样存档已先备份）。`,1]);
 }catch(e){return loadFail(src,`把存档升级到 v${VERSION} 时出错：${e&&e.message||e}`)}
 if(rows.length&&(vcmp(from,VERSION)<0||fixed)){rows.sort((a,b)=>vcmp(a[0],b[0]));o.meta.migNote={from,to:VERSION,t:Date.now(),rows,shown:0}}
 o.sv=VERSION;
 return o}

/* ---------- 写档：先校验，先写临时键再写正式键 ---------- */
let saveWarnT=0;
function saveWarn(t){if(Date.now()-saveWarnT<60000)return;saveWarnT=Date.now();try{log(t,'warn')}catch(e){}}
function writeSave(o){let str;
 try{str=JSON.stringify(o);const p=JSON.parse(str),bad=checkSave(p);if(bad)throw new Error(bad)}catch(e){saveWarn(`存档校验没通过，这次没有写入：${e&&e.message||e}`);return false}
 const put=()=>{localStorage.setItem(tmpKey(),str);localStorage.setItem(KEY,str);localStorage.removeItem(tmpKey())};
 try{put();return true}catch(e){
  /* 多半是空间满了：先丢最旧的备份再试 */
  try{localStorage.removeItem(tmpKey())}catch(e2){}
  const list=bakList();while(list.length){list.shift();bakWrite(list);try{put();return true}catch(e3){try{localStorage.removeItem(tmpKey())}catch(e4){}}}
  saveWarn('浏览器的存储空间不够，存档没写进去。请在玉简页导出存档码保存。');return false}}

/* ---------- 读档后初始化出错（存档里某个值让游戏跑不起来）：同样走保护流程 ---------- */
addEventListener('error',e=>{if(!BOOT||LOADFAIL||SAVE_RAW==null)return;if(e.filename&&!/\/js\/[a-z0-9]+\.js/.test(e.filename))return;
 LOADFAIL={raw:SAVE_RAW,why:`读档后游戏没能正常启动：${e.message||e.error}`,kind:'boot'};NOSAVE=true;setTimeout(failUI,0)});

/* ---------- 界面 ---------- */
const bakWhen=t=>{const d=new Date(t),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`};
function svDownload(str,name){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([str],{type:'text/plain'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}catch(e){}}
const svFile=v=>`问道长生存档-v${v}-${bakWhen(Date.now()).replace(/[ :]/g,'-')}.txt`;
/* 出错时的弹窗：不能关掉；只给导出和还原 */
function failUI(){const F=LOADFAIL;if(!F||typeof modal!=='function')return;const bk=bakList(),last=bk[bk.length-1];
 modal(`<h3>${F.kind==='newer'?'存档版本比页面新':'存档没能读出来'}</h3><p>${F.why}</p><p>原存档没有被改动，在你选择之前也不会被覆盖。可以先导出原存档保存好，再还原上一份自动备份。</p>
<div class="fig"><h4>原存档</h4><textarea id="svRaw" readonly style="width:100%;height:70px">${enc64(F.raw)}</textarea><div class="acts"><button class="btn pri" data-sv="rawcopy">复制原存档</button><button class="btn" data-sv="rawdl">下载为文件</button></div></div>
<div class="fig"><h4>上一份备份</h4>${last?`<p>${bakWhen(last.t)} · v${last.ver}${last.why?' · '+last.why:''}</p><div class="acts"><button class="btn pri" data-sv="bakres:${bk.length-1}">还原这份备份</button></div>`:'<p class="tool">这个浏览器里还没有自动备份。</p>'}</div>
<p class="tool">都不行的话：<button class="btn sm" data-sv="wipe">放弃这份存档，从头开始</button>（备份保留）</p>`);
 const mx=document.getElementById('mx');if(mx)mx.hidden=true}
setInterval(()=>{if(LOADFAIL&&typeof $==='function'&&$('#modal')&&$('#modal').hidden)failUI()},1000);
/* 玉简页里的「存档保护」一栏 */
function vSave(){const bk=bakList();const N=S.meta.migNote;
 return `<div class="fig"><h3>存档保护</h3><p>每次版本升级、导入或还原之前，都会把原来的存档自动备份一份，最多留最近 ${BAKN} 份（测试存档和正式存档各自分开）。</p>
${bk.length?`<table class="tl svbak"><tbody>${bk.map((b,i)=>`<tr><td>${bakWhen(b.t)}</td><td>v${b.ver}</td><td>${b.why||''}</td><td class="tool">${Math.ceil(b.raw.length/1024)} KB</td><td><button class="btn sm" data-sv="bakres:${i}">还原</button> <button class="btn sm" data-sv="bakexp:${i}">导出</button></td></tr>`).reverse().join('')}</tbody></table>`:'<p class="tool">还没有备份。</p>'}${(L=>L?`<p class="tool">放弃的原存档：${bakWhen(L.t)} · ${Math.ceil(L.raw.length/1024)} KB（${L.err||'读不出'}） <button class="btn sm" data-sv="bakres:lost">还原</button> <button class="btn sm" data-sv="bakexp:lost">导出</button></p>`:'')(lostGet())}
<div class="acts">${N?`<button class="btn" data-sv="note">再看变更说明（v${N.from} → v${N.to}）</button>`:''}<button class="btn" data-sv="dl">把当前存档下载为文件</button></div></div>`}
function noteHtml(N){const li=r=>`<li><span class="tool">v${r[0]}</span> ${r[1]}</li>`,me=N.rows.filter(r=>r[2]),ot=N.rows.filter(r=>!r[2]);
 return `<h3>变更说明</h3><p class="tool">这份存档上次在 v${N.from} 玩，之后的变化（旧存档可以直接继续；读档前已自动备份原存档，可在玉简页「存档保护」还原）：</p><div class="mignote" style="max-height:62vh;overflow:auto">${wlHtml(N)}${tjHtml(N)}<div id="aou">${aouHtml()}</div>${me.length?`<h4>影响你这份存档的</h4><ul class="tl">${me.map(li).join('')}</ul>`:'<p class="tool">没有影响你这份存档的改动。</p>'}${ot.length?`<details><summary>其他变更（${ot.length} 条）</summary><ul class="tl">${ot.map(li).join('')}</ul></details>`:''}</div><p class="tool">完整的更新日志在玉简里，这份说明以后也可以在玉简页「存档保护」再看。</p>`}
function svRestore(i){const bk=bakList(),b=i==='lost'?lostGet():bk[i];if(!b)return;
 const p=tryParse(b.raw),bad=p?checkSave(p):'数据不完整';const nv=p&&vcmp(saveVer(p),VERSION)>0;
 if(bad||nv){modal(`<h3>这份备份读不了</h3><p>${bad?'备份里的'+bad:'备份来自更新的版本'}。</p>`);return}
 modal(`<h3>还原备份？</h3><p>还原到 ${bakWhen(b.t)}（v${b.ver}${b.why?' · '+b.why:''}）的存档。${LOADFAIL?'':'当前进度会先另存为一份备份。'}</p>`,()=>{
  if(!LOADFAIL){try{backupPush(JSON.stringify(S),VERSION,'还原前')}catch(e){}}
  try{localStorage.setItem(KEY,b.raw);localStorage.removeItem(tmpKey())}catch(e){modal('<h3>还原失败</h3><p>浏览器存储写不进去。</p>');return}
  NOSAVE=true;location.reload()},'还原')}
/* 导入：先校验结构和版本，认不出的更高版本拒绝；通过后写入原样存档并刷新，由读档流程迁移和备份 */
function svImport(txt){let o;try{o=JSON.parse(dec64(txt.trim()))}catch(e){modal('<h3>存档码无效</h3><p>解不开这段存档码，可能没复制完整。</p>');return}
 const bad=checkSave(o);if(bad){modal(`<h3>存档码无效</h3><p>存档里的${bad}。</p>`);return}
 if(o.tst&&!TESTMODE){modal('<h3>不能导入</h3><p>这是测试模式改过的存档，只能在测试模式里读取。你的正式进度没有变化。</p>');return}
 const v=saveVer(o);if(vcmp(v,VERSION)>0){modal(`<h3>不能导入</h3><p>这份存档来自更新的版本 v${v}，当前页面是 v${VERSION}。请刷新页面换到新版本再导入。</p>`);return}
 modal(`<h3>读取这份存档？</h3><p>${o.daohao?`道号「${o.daohao}」，`:''}${REALMS[o.bt].n}，第 ${o.meta.lives||1} 世，存档版本 v${v}。当前进度会先另存为一份备份。</p>`,()=>{
  try{backupPush(JSON.stringify(S),VERSION,'导入前');localStorage.setItem(KEY,JSON.stringify(o));localStorage.removeItem(tmpKey())}catch(e){modal('<h3>导入失败</h3><p>浏览器存储写不进去。</p>');return}
  NOSAVE=true;location.reload()},'读取')}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-sv]');if(!b)return;const [k,v]=b.dataset.sv.split(':');
 if(k==='rawcopy'){const t=document.getElementById('svRaw');if(t){t.select();(navigator.clipboard?navigator.clipboard.writeText(t.value):Promise.reject()).catch(()=>{try{document.execCommand('copy')}catch(e){}})}}
 else if(k==='rawdl'&&LOADFAIL)svDownload(enc64(LOADFAIL.raw),svFile('原存档'));
 else if(k==='bakres')svRestore(v==='lost'?'lost':+v);
 else if(k==='wipe'&&LOADFAIL)modal('<h3>放弃这份存档？</h3><p>从头开始一个新档。读不出的原存档会原样另存一份「放弃的原存档」（单独一格，不占 3 份自动备份的名额），以后修好了还能在玉简页「存档保护」还原或导出；自动备份都保留。</p>',()=>{try{localStorage.setItem(lostKey(),JSON.stringify({t:Date.now(),ver:'?',why:'放弃的原存档',raw:LOADFAIL.raw,err:LOADFAIL.why}))}catch(e){modal('<h3>没能另存原存档</h3><p>浏览器存储写不进去，这份存档还没清掉。请先复制或下载原存档。</p>');return}try{localStorage.removeItem(KEY);localStorage.removeItem(tmpKey())}catch(e){}LOADFAIL=null;NOSAVE=true;location.reload()},'确认放弃');
 else if(k==='bakexp'){const b2=v==='lost'?lostGet():bakList()[+v];if(b2)svDownload(enc64(b2.raw),svFile(v==='lost'?'放弃的原存档':b2.ver))}
 else if(k==='dl'){try{svDownload(enc64(JSON.stringify(S)),svFile(VERSION))}catch(e){}}
 else if(k==='note'&&S.meta.migNote)modal(noteHtml(S.meta.migNote));
 else if(k==='imp'){const t=document.getElementById('imp');if(t)svImport(t.value)}});
