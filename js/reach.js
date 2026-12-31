/* ===================== 本境界够得着什么（v0.139.0） =====================
   规矩（C 定）：这个境界碰不到的东西一律不显示，灰的也不留，名字也不提；已经得到过的照常显示。
   每样东西最早哪个境界能碰到，从脉络图（mai.js）现算，不另外手写名单：
     物品取最早的来源；动作取等级段、系统开放、原料三者里最晚的；妖兽、秘境按地图境界。
   界面上统一用 rOk(节点) 判断；tests/ahead.test.js 会逐页逐境界扫一遍，漏了就不过。 */
let RCH=null;
const rSeg=l=>{const i=LVCAP.findIndex(c=>l<=c);return i<0?LVCAP.length-1:i};
/* 系统节点自己哪个境界才有：培养各步按 js/grow.js 的门槛，宗门、洞府一类按开放境界 */
const RGW={puri0:1,puri1:2,puri2:3,cui0:1,cui1:2,cui2:3,jpc:1,suic:2,yinling:1,yijin:2,tongmai:1,mut:2,tz:2,hd:4,dt:4};
function rSysV(id){const s=id.slice(2);if(s.startsWith('gw:'))return RGW[s.slice(3)]||0;if(s.startsWith('x:cc:'))return CCS[s.slice(5)].t;if(s.startsWith('zb:'))return 4;if(s==='x:zzb'||s==='town'||s.startsWith('x:zz:')||s==='x:src:pu_tiangang')return 2;if(s==='kl'||s==='jx')return 1;if(s==='tame')return 1;return GATE[MAI.n[id].sys]||0}
/* 动作自己的门槛：等级段、技艺开放、写明的境界；神识感应的等级也算 */
const rActBase=a=>Math.max(rSeg(a.lv),GATE[a.sk]||0,(SK[a.sk]||{}).req||0,a.req||0,a.shen?rSeg(a.shen):0,a.cc?(CCS[a.cc]||{t:0}).t:0);
/* 零散所得：掘矿会带出朱砂、灵晶 */
const RCHX={zhusha:0,lingjing:0};
function rchBuild(){if(!MAI.ok)maiBuild();
 const R={},N=MAI.n,shop={};
 /* 坊市声望换的货，各写着哪个境界起能换 */
 [...XCH,...XCHG].forEach(x=>shop[x.id]=x.r);
 const mon={};MAPS.forEach(mp=>[...mp.mons,mp.boss].forEach(i=>mon[i]=mp.req));YW.forEach(y=>mon[y.id]=MAPS[y.map].req);
 DGS.forEach(d=>d.list.forEach(i=>{if(mon[i]==null)mon[i]=d.req}));QYC.forEach(q=>q.steps.forEach(s=>{if(s.fight)mon[s.fight]=rSeg(q.lv)}));
 const made=new Set();for(const id in ALLACT)for(const o in ALLACT[id].out||{})made.add(o);
 /* 系统节点发某样东西的境界；null = 不算来源（宝库会提前卖后面境界的丹，不作数） */
 const sysR=(s,i)=>{if(s==='s:shop')return shop[i]??null;
  if(s==='s:vault'||s.startsWith('s:x:sv:')){if(/^mj_/.test(i)){const x=SPLM[i.slice(3)];return Math.max(1,x.cc?CCS[x.cc].t:rSeg(x.need||1))}if(/^ccf_/.test(i))return CCS[i.slice(4)].t;if(/^pu_/.test(i))return 2;if(/^df_/.test(i))return 1;return made.has(i)?null:1}
  if(s.startsWith('s:luck:'))return /^zt_/.test(i)?rSeg(75):i==='lg_seed'?rSeg(50):0;
  if(s.startsWith('s:x:cc:'))return CCS[s.slice(7)].t;if(s.startsWith('s:x:zz')||s==='s:x:src:pu_tiangang')return 2;if(s==='s:x:shen30')return 1;if(s.startsWith('s:gw:'))return s==='s:gw:suic'?2:1;return 0};
 /* 用得上才算：器谱丹方图谱随它的方子，令牌残图随秘境，精魄筑基起、灵髓金丹起 */
 const use={};for(const id in ALLACT){const a=ALLACT[id];if(a.pu)use[a.pu]=Math.min(use[a.pu]??9,Math.max(rActBase(a),a.gear&&GEAR[a.gear]?Math.min(4,(GEAR[a.gear].tier||1)-1):0))}
 DGS.forEach(d=>{if(d.key)use[d.key]=d.req});ELS.forEach(e=>{use[JPOF[e]]=RGW.puri0;use[SUIOF[e]]=RGW.mut});use.pu_renwang=4;for(const c in CROPS)use[c]=GATE.farm;
 const get=x=>R[x]??99,src=id=>MAI.i[id]||[];
 const calc=id=>{const n=N[id];switch(n.k){
  case 'a':{const a=ALLACT[n.x];let r=rActBase(a);src(id).forEach(e=>{r=Math.max(r,get(e.t))});return r}
  case 'm':case 'y':return mon[n.x]??99;
  case 'b':return Math.max(GATE.yushou,mon[n.x]??99);
  case 'd':return Math.max(GATE.dg,DGS.find(d=>d.id===n.x).req);
  case 'c':return Math.max(GATE.farm,rSeg(CROPS[n.x].lv));
  case 'q':return Math.max(rSeg(QYCM[n.x].lv),GATE[QYCM[n.x].sk]||0);
  case 's':return rSysV(id);
  default:{const x0=n.x;if(id.startsWith('e:kx:'))return Math.max(1,get('m:'+id.slice(5)));let r=99,g0=n.k==='e'?GATE[n.sys]||0:0;src(id).forEach(e=>{const v=N[e.t].k==='s'?(n.k==='i'||n.k==='g'?sysR(e.t,n.x):0):get(e.t);if(v!=null)r=Math.min(r,v)});
   if(n.k==='i'){if(shop[x0]!=null)r=Math.min(r,shop[x0]);if(x0 in RCHX)r=Math.min(r,RCHX[x0]);if(use[x0]!=null)r=Math.max(r,use[x0])}
   /* 玉简要够等级才参悟得了 */if(n.k==='i'&&/^mj_/.test(n.x)&&SPLM[n.x.slice(3)])r=Math.max(r,rSeg(SPLM[n.x.slice(3)].need||1));return Math.max(r,g0)}}};
 for(let ch=true,g=0;ch&&g<60;g++){ch=false;for(const id in N){const v=calc(id);if(v<get(id)){R[id]=v;ch=true}}}
 /* 图上没有来处的（开局自带、零散发放）当作一开始就有，免得误藏 */
 for(const id in N)if(R[id]==null)R[id]=N[id].k==='g'?Math.min(4,(GEAR[N[id].x].tier||1)-1):src(id).length?4:0;
 return RCH=R}
const rOf=id=>(RCH||rchBuild())[id]??0;
/* 招式、功法、关隘不在图上，各按来源算 */
function rSpl(id){const x=SPLM[id];if(!x)return 0;if(x.src==='book')return rOf('i:mj_'+id);if(x.src==='skill')return Math.max(rSeg(x.lv),GATE[x.sk]||0);if(x.src==='stg')return Math.max(rSeg(STG.fa[AUXG[0]-1].lv),GATE.fa||0);if(x.src==='evo'){const p=SPL.find(y=>y.evo===id),t=spTier(id);return p?Math.max(rSpl(p.id),BAL.evo.findIndex(n=>n>=t)):0}/* 大招：九路炼气首领起就有，两个大的看哪个境界开始有数 */if(x.src==='dz')return x.dz?balB0(BAL.dz[x.dz].v):0;return 0}
function rGf(g){switch(g.src){case 'vault':return Math.max(GATE.sect,g.req||0);case 'master':return GATE.sect;case 'dungeon':return rOf('d:'+g.dg);case 'boss':return rOf('m:'+g.boss);case 'yw':return rOf('y:'+YW[g.yw].id);
 case 'insight':return Math.max(GATE[g.isk]||0,(SK[g.isk]||{}).req||0);case 'qy':return rOf('q:'+g.qy);case 'jie':return g.jt;case 'book':return g.mv?rSpl(g.mv):0;case 'gfevo':return rGf(GFM[g.from]);default:return 0}}
/* 眼下能不能显示：本境界够得着，或手上正有。前世得到过的只在见闻录里显示（那边自己判断） */
function rOk(id){if(rOf(id)<=S.bt)return true;const N=MAI.n[id];if(!N)return true;
 switch(N.k){case 'i':return (S.bank[N.x]||0)>0;case 'g':return S.gear.some(g=>g.b===N.x);case 'b':return (S.beasts||[]).some(b=>b.sp===N.x);case 'c':return (S.bank[N.x]||0)>0&&gateOk('farm');default:return false}}
const rAct=a=>rOf('a:'+a.id)<=S.bt;
/* 本境界用得上这样材料的动作 */
const consR=id=>consOf(id).filter(rAct);
/* 脉络图上从这一点出去、进来的边，只留够得着的 */
const maiOut=id=>(MAI.o[id]||[]).filter(e=>rOk(e.t)),maiIn=id=>(MAI.i[id]||[]).filter(e=>rOk(e.t));
/* 成段的说明按境界收放：{2|这一段} 金丹起才写，{<2|这一段} 金丹前才写 */
const rTx=s=>String(s).replace(/\{(<?)(\d)\|([^}]*)\}/g,(m,lt,b,t)=>{let bt=0;try{bt=S.bt}catch(e){}return (lt?bt<+b:bt>=+b)?t:''});
[ITEMS,SECTS,...Object.values(ACT)].forEach(o=>Object.values(o).forEach(x=>{if(x)['d','tag'].forEach(k=>{const d=x[k];if(typeof d==='string'&&/\{<?\d\|/.test(d))Object.defineProperty(x,k,{get:()=>rTx(d),enumerable:true,configurable:true})})}));
/* 加成说明里，还没开放的系统的那几项不写（系统开放后自然出现，数值一直有效） */
const RFX={zch:2,war:2,pupEff:3,beast:1,byp:1,mount:1,farm:1,fu:0,fuSave:0,shenCap:1,soul:1,sfeng:1,jzr:1,quality:0};
const rFx=k=>{const m=/^(?:xp|spd|dbl|sv|cuts?|yld|low)_(.+)$/.exec(k);return (m&&SK[m[1]]?Math.max(GATE[m[1]]||0,SK[m[1]].req||0):RFX[k]||0)<=S.bt};
/* 成就最早哪个境界够得着；没写的都是一开始就行 */
const RACH={jindan:1,yuanying:2,huashen:3,trib5:4,life2:4,life5:4,lv30:1,lv50:2,lv85:4,lv99:4,tot300:1,tot800:2,resAll:4,zb9:4,zb1:4,fu500:1,gujiang:1,yanlong:2,xuanwu:3,tianmozun:4,hit10k:2,dg1:2,dgall:4,spl20:1,spl40:2,evo2:2,tame:1,beast4:3,pup:3,join:1,elder:4,leader:2,dao3:2,gf10:1,niming1:4,niming2:4,yuanman:4};
/* 道果同理，金丹起才有这一页 */
const RDAO={qianji:3,daoxin:3,nitian:3,zhengmo:4,lieshou:4},rDao=id=>S.dao.includes(id)||(RDAO[id]||0)<=S.bt;
/* 妖兽掉落里眼下用得上的 */
const dropSee=m=>(m.drops||[]).filter(d=>rOk('i:'+d[0]));
const rAch=id=>!!S.meta.ach[id]||(RACH[id]||0)<=S.bt;
/* 跨世的东西（轮回、转世、人界圆满）：化神起，或已经轮回过 */
const rLife=()=>S.bt>=4||(S.meta.lives||1)>1;
