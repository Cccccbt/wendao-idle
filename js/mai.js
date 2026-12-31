/* ===================== 规格 22：用途脉络 + 先尝后造（v0.110.0） =====================
   脉络：启动时从现有数据（ACT、掉落、秘境、灵田、坊市、培养、祭炼、令符、妖王、渡劫、洞府宗门建造……）
   自动建一张图，节点是物品、动作和效果，不手写。悬停浮层加「脉络」两行，点击开完整脉络图。
   只摆事实和数，不写任何「更划算」之类的评语。没见过的节点显示成「？？？」。
   样品：九种成品在指定时机各送一次（见文件末尾）。 */

/* ---------- 图 ---------- */
const MAI={n:{},o:{},i:{},ok:false};
function maiN(id,o){if(!MAI.n[id]){MAI.n[id]=Object.assign({id},o);MAI.o[id]=[];MAI.i[id]=[]}return MAI.n[id]}
/* 边的方向就是东西流动的方向：来处 → 去处。n 为数量 */
function maiE(a,b,n,p){if(!MAI.n[a]||!MAI.n[b]||a===b)return;if(MAI.o[a].some(e=>e.t===b))return;MAI.o[a].push({t:b,n:n||0,p});MAI.i[b].push({t:a,n:n||0,p})}
const mI=id=>ITEMS[id]?maiN('i:'+id,{k:'i',x:id}).id:null;
const mG=b=>GEAR[b]?maiN('g:'+b,{k:'g',x:b}).id:null;
const mFx=(key,o)=>maiN('e:'+key,Object.assign({k:'e'},o)).id;
const mSys=(key,o)=>maiN('s:'+key,Object.assign({k:'s'},o)).id;
const MAIU={cult:'修为',ti:'炼体经验',fa:'炼法经验',shen:'神识经验',yushou:'御兽经验'};

function maiBuild(){
 const T0=performance.now();
 for(const id in ITEMS)mI(id);
 /* 1. 所有动作：in / gin → 动作 → out / gear / tool / pup / 效果 */
 for(const k in ACT)ACT[k].forEach(a=>{
  const A=maiN('a:'+a.id,{k:'a',x:a.id});
  for(const i in a.in||{})maiE(mI(i),A.id,a.in[i]);
  (a.gin||[]).forEach(b=>{maiE(mG(b),A.id,1);if(RWALT[b])maiE(mG(RWALT[b]),A.id,1)});
  for(const i in a.out||{})maiE(A.id,mI(i),a.out[i]);
  if(a.gear)maiE(A.id,mG(a.gear),1);
  if(a.tool)maiE(A.id,mFx('tool:'+a.id,{nd:1,sys:a.sk,lab:()=>`${SK[a.tool.sk].n}速度 +${a.tool.t*10}%`}));
  if(a.pup)maiE(A.id,mFx('pup:'+a.id,{nd:1,sys:'kui',lab:()=>a.pup.kind==='avatar'?'替你历练':a.pup.kind==='war'?'随你出战':'代劳采集、加工'}));
  if(a.pu)maiE(mI(a.pu),A.id,0);
  if(a.seed)maiE(A.id,mI(a.seed),0);
  if(a.sk==='alch'&&a.out&&ITEMS.yaozha)maiE(A.id,'i:yaozha',0);
  if(a.stg&&a.stg.sk==='fa'&&AUXG.includes(a.stg.i+1))SPL.filter(x=>x.aux).forEach(x=>maiE(A.id,mFx('sp:'+x.id,{sys:'zs',lab:()=>`悟出辅助法术「${x.n}」`}),1));
  if(!a.out&&!a.gear&&!a.tool&&!a.pup&&MAIU[a.sk])maiE(A.id,mFx('a:'+a.id,{sys:a.sk,act:a.id,lab:()=>`${fmt(Math.round(xpGain(a)))} ${MAIU[a.sk]}`}));
 });
 /* 2. 妖兽、首领：掉落表、特殊材料、精魄、秘境钥匙、器谱、丹方、妖宝、玉简 */
 MON.forEach(m=>{const M=maiN('m:'+m.id,{k:'m',x:m.id});
  (m.drops||[]).forEach(d=>maiE(M.id,mI(d[0]),d[2]||1,d[1]));
  [SPMAT[m.id],KEYDROP[m.id],PUDROP[m.id],DFDROP[m.id]].forEach(x=>{if(x)maiE(M.id,mI(x[0]),1)});
  /* 筑基起斩妖直接长修为和神识 */if(MONT[m.id]!=null)maiE(M.id,mFx('kx:'+m.id,{sys:'cult',lab:()=>S.bt<1?'修为、神识（筑基起）':`${killXpS(m)?n2(killXpS(m))+' 修为':'修为已圆满'} · ${n2(killShS(m))} 神识`}));
  if(BOSSJP[m.id])maiE(M.id,mI(BOSSJP[m.id]),1);
  if(m.gd)maiE(M.id,mG(m.gd[0]),1);
  /* 灵兽副产物：养着这种灵兽就按小时产 */
  if(BYP[m.id]){const B2=maiN('b:'+m.id,{k:'b',x:m.id});maiE(M.id,B2.id,0);maiE(B2.id,mI(BYP[m.id][0]),0)}});
 /* 首领十次保底的灵髓 */
 MON.filter(m=>m.boss&&m.cls===3).forEach(m=>{const e=m.el;if(SUIOF[e])maiE('m:'+m.id,mI(SUIOF[e]),1)});
 SPL.filter(x=>x.src==='book').forEach(x=>{const b='mj_'+x.id;if(x.boss)maiE('m:'+x.boss,mI(b),1)});
 /* 3. 妖王：引子 → 妖王 → 本源、灵髓、器谱 */
 YW.forEach(y=>{const Y=maiN('y:'+y.id,{k:'y',x:y.id});(y.yin||[]).forEach(([i,n])=>maiE(mI(i),Y.id,n));
  [y.sui,y.pu,'by_'+MAPS[y.map].boss].forEach(i=>maiE(Y.id,mI(i),1))});
 /* 3b. 残卷：首领、妖王头一回打赢 → 残卷 → 参悟大招 */
 for(const m in CJM)CJM[m].forEach(i=>maiE((ywOf(m)?'y:':'m:')+m,mI(i),1));
 maiE('i:cj_jx',mFx('dz:jx',{sys:'zs',lab:()=>'参悟一路的大招'}),1);
 ['wx','ww'].forEach(k=>maiE('i:cj_'+k,mFx('dz:'+k,{sys:'zs',lab:()=>`参悟学会「${SPLM['dz_'+k].n}」`}),1));
 /* 4. 秘境：令符、钥匙 → 秘境 → 宝箱、残兵 */
 DGS.forEach(d=>{const D=maiN('d:'+d.id,{k:'d',x:d.id});maiE(mI('lf'+(d.req+1)),D.id,1);if(d.key)maiE(mI(d.key),D.id,0);
  (d.loot||[]).forEach(l=>maiE(D.id,mI(l[0]||l),l[2]||1));((d.hidden||{}).loot||[]).forEach(l=>maiE(D.id,mI(l[0]),l[2]||1));
  if(DGRELIC[d.id])maiE(D.id,mI(DGRELIC[d.id]),1);
  (d.list||[]).forEach(mid=>{if(MONM[mid])maiE('m:'+mid,D.id,0)})});
 /* 5. 灵田 */
 for(const s in CROPS){const C=maiN('c:'+s,{k:'c',x:s});maiE(mI(s),C.id,1);maiE(C.id,mI(CROPS[s].out),1)}
 if(ITEMS.yaozha)for(const s in CROPS)maiE('i:yaozha','c:'+s,0);
 /* 6. 坊市声望换、宗门宝库 */
 {const sh=mSys('shop',{sys:'shop',n:'坊市声望可换',ic:['coin','#f2b632']});XCH.forEach(x=>maiE(sh,mI(x.id),x.n));XCHG.forEach(x=>maiE(sh,mG(x.id),1));
  const v=mSys('vault',{sys:'sect',n:'宗门宝库',ic:['flag','#2f8f7a']});VAULT.forEach(x=>maiE(v,mI(x[0]),0))}
 /* 7. 奇缘：耗材 → 奇缘 → 奖励 */
 QYC.forEach(q=>{const Q=maiN('q:'+q.id,{k:'q',x:q.id});(q.steps||[]).forEach(st=>{for(const i in st.cost||{})maiE(mI(i),Q.id,st.cost[i])});for(const i in q.items||{})maiE(Q.id,mI(i),q.items[i]);if(ZCQY[q.id])maiE(Q.id,mG(ZCQY[q.id]),1);(q.gf||[]).forEach(g=>maiE(Q.id,mFx('gf:'+g,{sys:'gf',lab:()=>`学会《${GFM[g].n}》`}),1))});
 /* 8. 培养：提纯、淬骨、凝精魄、凝灵髓、引灵、易筋、通脉、异变、特殊体质、混沌、道体 */
 {const P=(key,n,ins,lab)=>{const s=mSys('gw:'+key,{sys:'gen',n,ic:['lotus','#c890ff'],grow:1});ins.forEach(([i,c])=>maiE(mI(i),s,c));if(lab)maiE(s,mFx('gw:'+key,{sys:'gen',lab:()=>lab}));return s};
  GROW.lc.slice(0,3).forEach((m,i)=>P('puri'+i,`第 ${i+1} 次提纯灵根`,[[m,GROW.n[i]],...Object.values(JPOF).map(j=>[j,1])],'该系法术 +5%'));
  GROW.gc.slice(0,3).forEach((m,i)=>P('cui'+i,`第 ${i+1} 次淬骨`,[[m,GROW.n[i]],[GROW.yd[i],5]],'该门武技 +5%'));
  const jc=mSys('gw:jpc',{sys:'gen',n:'凝炼精魄',ic:['lotus','#c890ff']}),sc=mSys('gw:suic',{sys:'gen',n:'凝炼灵髓',ic:['lotus','#c890ff']});
  GROW.lc.forEach(m=>{maiE(mI(m),jc,GROW.jpCraft);maiE(mI(m),sc,GROW.suiCraft)});Object.values(JPOF).forEach(j=>maiE(jc,mI(j),1));Object.values(SUIOF).forEach(j=>maiE(sc,mI(j),1));
  P('yinling','添一系灵根',[[GROW.lc[1],GROW.yinling.n],...Object.values(JPOF).map(j=>[j,GROW.yinling.jp])]);
  P('yijin','易筋',[[GROW.yijin.m,GROW.yijin.n],['xisui',1]]);P('tongmai','添一门根骨',[[GROW.gc[1],GROW.tongmai.n],[GROW.tmBy[0],1]]);
  P('mut','灵根圆满',Object.values(SUIOF).map(j=>[j,1]),'本系法术伤害 +25%');P('tz','根骨圆满',MENS.map(m=>['by_'+TZREQ[GYTZ[m]][1],GROW.tzBy]).filter(x=>ITEMS[x[0]]),'本门武技伤害 +25%');
  P('hd','混沌灵根',[[GROW.hd.m,GROW.hd.n]]);P('dt','先天道体',[[GROW.dt.m,GROW.dt.n],[GROW.dt.by,GROW.dt.byn]])}
 /* 9. 祭炼、渡劫、洞府与宗门建造、对症、至宝 */
 {const up=mSys('up',{sys:'gear',n:'法宝升品、升阶',ic:['whet','#ffd76a']});['mofengsha','xingshamoshi','chiyangmoshi','xingsuimoshi','hunyuanmoshi'].forEach(i=>maiE(mI(i),up,1));maiE(up,mFx('up',{sys:'gear',lab:()=>'品质升一档'}),0);
  const tm=mSys('tame',{sys:'combat',n:'收服妖兽',ic:['paw','#7fcf7a']});['fu_ys1','fu_ys2','fu_ys3','fu_ys4','fu_ys5','fu_yushou'].forEach(i=>maiE(mI(i),tm,1));
  const kl=mSys('kl',{sys:'kui',n:'帮手的口粮',ic:['grain','#f2d36b']});GATHER.forEach(k=>ACT[k].forEach(a=>{if(a.lv<=80)maiE(mI(Object.keys(a.out)[0]),kl,1)}));maiE(kl,mFx('kl',{sys:'kui',lab:()=>'弟子和干活的傀儡出活 +25%'}),0);
  const jx=mSys('jx',{sys:'gear',n:'祭炼法宝',ic:['gear','#7fd0b8']});['lingjing','cuifeng'].forEach(i=>maiE(mI(i),jx,1));maiE(jx,mFx('jx',{sys:'gear',lab:()=>'每层伤害、防御、气血、准头都加'}),0);
 {const mkn=mSys('mk',{sys:'gear',n:'铭刻法宝',ic:['gear','#f2d36b']});MKMAT.flat().forEach(i=>maiE(mI(i),mkn,1));maiE(mkn,mFx('mk',{sys:'gear',lab:()=>'铭一路：本路加成，三件、五件共鸣'}),0)}
  const tb=mSys('trib',{sys:'cult',n:'渡劫',ic:['bolt','#9cc8ff']});BTPILL.forEach(i=>maiE(mI(i),tb,1));['fu_hufa','z_hufa'].forEach(i=>maiE(mI(i),tb,1));
  const dg=mSys('dong',{sys:'dong',n:'洞府建造',ic:['house','#d9b07a']});DONGMAT.forEach(([a,b])=>{maiE(mI(a),dg,0);maiE(mI(b),dg,0)});DONG.forEach(f=>{if(f.x)maiE(mI(f.x),dg,0)});
  const tw=mSys('town',{sys:'sect',n:'宗门建造',ic:['flag','#2f8f7a']});DONGMAT.forEach(([a])=>maiE(mI(a),tw,0));
  const dz=mSys('dz',{sys:'combat',n:'对症妖兽',ic:['cross','#e2786a']});for(const id in ITEMS){const I=ITEMS[id];if(I.fk==='def')maiE('i:'+id,dz,0)}
  ZBAO.forEach(z=>{if(!ALLACT[z.id]&&!MAI.n['a:'+z.id]){const Z=mSys('zb:'+z.id,{sys:z.sk||'forge',n:z.n,ic:[z.ic,z.c]});for(const i in z.in||{})maiE(mI(i),Z,z.in[i])}})}
 /* 9b. 偶得：做某门技艺时偶有所得（丹方、图谱、剑谱、灵种） */
 {const luck=(sk,n)=>mSys('luck:'+sk,{sys:sk,n,ic:[SK[sk]?SK[sk].ic:'slip',SK[sk]?SK[sk].c:'#c890ff']});
  DF.forEach(([id,,act,src])=>{const di='df_'+id;if(!ITEMS[di])return;if(/炼丹偶得/.test(src||''))maiE(luck('alch','炼丹时偶得'),mI(di),1);if(act&&MAI.n['a:'+act.id])maiE(mI(di),'a:'+act.id,0)});
    if(ITEMS.pu_hongchen)maiE(luck('forge','炼器时偶得'),'i:pu_hongchen',1);
  if(ITEMS.lg_seed)maiE(luck('herb','寻灵草时偶得'),'i:lg_seed',1);
  ZBAO.forEach(z=>{if(z.pu&&ITEMS[z.pu]){maiE(luck(z.isk,`${SK[z.isk].n}时偶有所悟`),mI(z.pu),1);if(MAI.n['a:'+z.id])maiE(mI(z.pu),'a:'+z.id,0)}});
  SPL.filter(x=>x.src==='book').forEach(x=>{const b='mj_'+x.id;if(!ITEMS[b])return;if(x.dg)maiE('d:'+x.dg,mI(b),1);maiE(mI(b),mFx('mj:'+x.id,{sys:'zs',lab:()=>`参悟学会「${x.n}」`}),1)})}
 /* 9c. 其他来源与去处（规格 22 补充表）：零散代码发放、不在数据表里的，按「物品、来源、去处」登记。
    以后新增零散发放的物品必须同时在这里登记，否则测试模式启动时会出现在孤立清单里。 */
 maiExtra();
 /* 10. 物品本身的直接用法：战斗服丹、用符、布阵、储物袋里使用、渡劫自动服；法宝穿戴 */
 for(const id in ITEMS){const I=ITEMS[id],me='i:'+id;
  if(I.heal)maiE(me,mFx('heal:'+id,{sys:'combat',lab:()=>`战斗中回复气血 ${I.heal}`}));
  if(I.fk)maiE(me,mFx('fu:'+id,{sys:'combat',lab:()=>`${I.fk==='atk'?'符伤':'护盾'} ${I.pw}`}));
  if(I.zb)maiE(me,mFx('zb:'+id,{sys:'zhen',lab:()=>`布阵：${fxText(I.zb)}`}));
  if(I.aid)maiE(me,mFx('aid:'+id,{sys:I.aid.sk[0],lab:()=>`${aidFxT(id).replace(I.aid.xm?SK[I.aid.k].n:'\n','')}，管 ${aidCnt(id)}`}));
  else if(I.use)maiE(me,mFx('use:'+id,{sys:'bank',lab:()=>String(I.d||'直接使用').split(/[；。]/)[0]}));
  if(BTPILL.includes(id))maiE(me,mFx('bt:'+id,{sys:'cult',lab:()=>'渡劫雷伤 -15%'}));
  if(I.zbao)maiE(me,mFx('zbao:'+id,{sys:I.zbao.isk,lab:()=>`留在储物袋：${fxText(I.zb||I.zbao.b||{})||'加持'+SK[I.zbao.isk].n}`}))}
 for(const b in GEAR){const g=mG(b);maiE(g,mFx('eq:'+b,{sys:'gear',lab:()=>{try{return '穿戴：'+gStatTxt({b,q:0,af:[]})}catch(e){return '穿戴'}}}))}
 MAI.ok=true;MAI.ms=performance.now()-T0;
 if(typeof TESTMODE!=='undefined'&&TESTMODE){const o=maiOrphans();console.log(`[脉络] ${Object.keys(MAI.n).length} 个节点，建图 ${MAI.ms.toFixed(1)} ms；无来源 ${o.noSrc.length}：${o.noSrc.join('、')}；无去处 ${o.noUse.length}：${o.noUse.join('、')}`)}}
/* 补充表：[物品, 来源说明, 去处说明]；说明为空表示那一边已由数据表覆盖 */
/* 代码里确实没有任何发放的物品（登记在此，自检不再报；待设计决定） */
const MAINOSRC=[];
const MAIX=[
 ['pu_tiangang','自建宗门打赢宗门战缴获',''],
 ['pu_renwang','集齐五柄合剑时悟出',''],
 ['xuehe_clue','',''],
];
function maiExtra(){const X=(key,n,sys,ic)=>mSys('x:'+key,{sys,n,ic:ic||['slip','#c890ff']});
 /* 各宗宝库（含诸宗传承新招与秘方、宗门器谱、天罡剑谱） */
 if(typeof SECTS!=='undefined')(Array.isArray(SECTS)?SECTS:Object.values(SECTS)).forEach(x=>{if(!x||!x.n)return;const v=X('sv:'+(x.id||x.n),`${x.n}宝库`,'sect',['flag','#2f8f7a']);
  (typeof sectVault==='function'?sectVault(x):(x.v||[])).forEach(([id])=>{if(ITEMS[id])maiE(v,mI(id),0);else if(GEAR[id])maiE(v,mG(id),0)})});
 /* 诸宗传承：胜传功长老得新招玉简；秘方笺解锁本宗方子 */
 if(typeof CCS!=='undefined')for(const id in CCS){const c=CCS[id],sn=(SECTM[id]||{}).n||id,e=X('cc:'+id,`${sn}传承`,'sect',['flag','#2f8f7a']);
  if(ITEMS['mj_'+c.mv])maiE(e,'i:mj_'+c.mv,1);if(ITEMS['ccf_'+id]&&MAI.n['a:'+c.rec])maiE('i:ccf_'+id,'a:'+c.rec,0)}
 /* 宗门器谱：法宝带 sect 的，从该宗宝库来（与上面同一个节点） */
 for(const b in GEAR){const sc=GEAR[b].sect;if(sc&&!(MAI.i['g:'+b]||[]).length)maiE(X('sv:'+sc,`${(SECTM[sc]||{}).n||'宗门'}宝库`,'sect',['flag','#2f8f7a']),mG(b),0)}
 /* 太古剑谱：秘境宝箱底层 */
 /* 特殊装备：首领、妖王、秘境首通（炼器、奇缘、宝库走各自的表） */
 for(const b in TSBO)TSBO[b].forEach(g=>maiE('m:'+b,mG(g),1));for(const y in TSYW)maiE('y:'+y,mG(TSYW[y]),1);for(const d in TSDGS)TSDGS[d].forEach(g=>maiE('d:'+d,mG(g),1));
 if(typeof PUDG!=='undefined')for(const d in PUDG)if(MAI.n['d:'+d])maiE('d:'+d,mI('pu_taigu'),1);if(typeof ZCDG!=='undefined')for(const d in ZCDG)if(MAI.n['d:'+d])maiE('d:'+d,mI('pu_'+ZCDG[d]),1);
 /* 镇宗之宝信物：各自的偶得来源 → 信物 → 自建宗门建造镇宗之宝 */
 if(typeof ZZB!=='undefined'){const bd=X('zzb','建造镇宗之宝','sect',['flag','#2f8f7a']);ZZB.forEach(z=>{if(!ITEMS[z.k])return;maiE(X('zz:'+z.id,z.src,'sect',[z.kic,z.c]),mI(z.k),1);maiE(mI(z.k),bd,1);for(const i in (z.cost||{}).items||{})maiE(mI(i),bd,z.cost.items[i])})}
 /* 血河碑拓、灵脉图：神识 30 级后修炼神识偶得；碑拓引出隐藏的血河秘境 */
 {const n=X('shen30','神识 30 级后修炼偶得','shen',['eye','#c890ff']);maiE(n,mI('xuehe_clue'),1);maiE(n,mI('lingmai'),1)}if(MAI.n['d:xuehe'])maiE(mI('xuehe_clue'),'d:xuehe',0);
 MAIX.forEach(([id,src,use])=>{if(!ITEMS[id])return;if(src)maiE(X('src:'+id,src,'bank'),mI(id),1);if(use)maiE(mI(id),X('use:'+id,use,'bank'),1)})}
/* 自检：物品里没有任何来源、或没有任何去处的 */
function maiOrphans(){const noSrc=[],noUse=[];for(const id in ITEMS){const k='i:'+id,I=ITEMS[id];if(!MAI.i[k].length&&!I.old&&!MAINOSRC.includes(id))noSrc.push(`${I.n}(${id})`);if(!MAI.o[k].length&&!(I.v>0))noUse.push(`${I.n}(${id})`)}
 const gNo=Object.keys(GEAR).filter(b=>!MAI.i['g:'+b].length).map(b=>`${GEAR[b].n}(${b})`);return {noSrc,noUse,gNo}}

/* ---------- 节点的名字、图标、所属系统、关键数字、是否见过 ---------- */
const MAIG={修行:'#c9a6ff',历练:'#e2786a',采集:'#8fe0b0',百艺:'#f2b632',宗门:'#4fc0a8',道途:'#9cc8ff',行囊:'#d9c79a'};
const MAISYS={};{let g='';NAV.forEach(e=>{if(e[0]==='#')g=e[1];else MAISYS[e[0]]=g})}
const maiCol=sys=>MAIG[MAISYS[sys]]||'#888';
const maiSysN=sys=>SK[sys]?SK[sys].n:((NAV.find(e=>e[0]===sys)||[])[1]||'');
function maiSys(id){const N=MAI.n[id];if(!N)return 'bank';
 switch(N.k){case 'a':return ALLACT[N.x].sk;case 'm':return 'combat';case 'y':return 'yw';case 'd':return 'dg';case 'c':return 'farm';case 'b':return 'yushou';case 'q':return 'bank';case 'g':return 'gear';
  case 'i':{const s=maiMain(id);if(!s)return 'bank';const n=MAI.n[s];return n.k==='i'?'bank':maiSys(s)}
  default:return N.sys||'bank'}}
function maiName(id){const N=MAI.n[id];if(!N)return '';
 switch(N.k){case 'i':return ITEMS[N.x].n;case 'g':return GEAR[N.x].n;case 'a':return actName(ALLACT[N.x]);case 'm':return MONM[N.x].n;case 'y':return (YW.find(y=>y.id===N.x)||{}).n||N.x;
  case 'd':return DGS.find(d=>d.id===N.x).n;case 'c':return `灵田种${ITEMS[CROPS[N.x].out].n}`;case 'b':return `养${MONM[N.x].n}（灵兽）`;case 'q':return `奇缘「${QYCM[N.x].n}」`;
  case 'e':try{return N.lab()}catch(e){return ''}default:return N.n||''}}
function maiIc(id){const N=MAI.n[id];
 switch(N.k){case 'i':return icon(ITEMS[N.x].ic,ITEMS[N.x].c);case 'g':return gArtIc(N.x,'',GEAR[N.x].c||'#7fd0b8');case 'a':{const a=ALLACT[N.x],o=a.out&&Object.keys(a.out)[0];return o?icon(ITEMS[o].ic,ITEMS[o].c):icon(SK[a.sk].ic,SK[a.sk].c)}
  case 'm':case 'y':return icon('cross','#e2786a');case 'd':return icon('portal','#c890ff');case 'c':return icon('field','#8fe0b0');case 'b':return icon('paw','#d9b07a');case 'q':return icon('slip','#c890ff');
  case 'e':return icon('lotus',maiCol(N.sys));default:return N.ic?icon(N.ic[0],N.ic[1]):icon('slip','#888')}}
function maiNum(id){const N=MAI.n[id];
 switch(N.k){case 'i':return `持有 ${fmt(S.bank[N.x]||0)}`;case 'g':{const n=S.gear.filter(g=>g.b===N.x).length;return n?`已有 ${n} 件`:''}
  case 'a':{const a=ALLACT[N.x];return `${SK[a.sk].n} ${a.lv} 级 · ${dur(a)>=100?tFmt(dur(a)):dur(a).toFixed(2)+' 秒'}`}
  case 'm':case 'y':return `已斩 ${fmt(S.kills[N.x]||0)}`;case 'd':return `需${REALMS[DGS.find(d=>d.id===N.x).req].n}`;case 'c':return `灵田 ${CROPS[N.x].lv} 级`;default:return ''}}
/* 见过：得到过（见闻录）、正持有、做过、达到解锁条件，或方子的成品已见过 */
/* 老存档的见闻录不全：做过产出它或用它的方子、斩过常掉它的妖兽（两成以上），也算见过 */
function maiIt(id){if((S.meta.codex.items||{})[id]||(S.bank[id]||0)>0)return true;const k='i:'+id,sd=S.sd||{};
 if((MAI.i[k]||[]).some(e=>{const N=MAI.n[e.t];return (N.k==='a'&&(sd[N.x]||maiActLv(ALLACT[N.x])))||(N.k==='m'&&(S.kills[N.x]||0)>0&&(e.p||0)>=.2)}))return true;
 return (MAI.o[k]||[]).some(e=>{const N=MAI.n[e.t];return N.k==='a'&&sd[N.x]})}
/* 方子已显示：等级够、境界开放、有器谱 */
const maiActLv=a=>!(a.pu&&!has(a.pu))&&(a.sk==='cult'||gateOk(a.sk))&&L(a.sk)>=aLv(a);
function maiActSeen(a){if(S.sd&&S.sd[a.id])return true;if(a.pu&&!has(a.pu))return false;
 if(a.sk!=='cult'&&!gateOk(a.sk))return false;if(L(a.sk)>=aLv(a))return true;
 const outs=Object.keys(a.out||{});if(outs.some(maiIt)||(a.gear&&S.meta.codex.items['g_'+a.gear]))return true;
 const ins=Object.keys(a.in||{});return !outs.length&&!a.gear&&!a.tool&&!a.pup&&ins.length>0&&ins.every(maiIt)}
function maiSeen(id){const N=MAI.n[id];if(!N)return false;if(MAIV&&MAIV.k===id)return true;
 switch(N.k){case 'i':return maiIt(N.x);case 'g':return !!S.meta.codex.items['g_'+N.x];case 'a':return maiActSeen(ALLACT[N.x]);
  case 'm':return !!S.meta.codex.mons[N.x]||MAPS.some(mp=>mp.req<=S.bt&&[...mp.mons,mp.boss].includes(N.x));case 'y':return !!S.meta.codex.mons[N.x];case 'd':{const d=DGS.find(x=>x.id===N.x);return d.key?(has(d.key)||!!(S.dgc&&S.dgc.clears&&S.dgc.clears[d.id])):S.bt>=d.req}
  case 'c':return maiIt(N.x);case 'b':return !!S.meta.codex.mons[N.x]&&S.bt>=0;case 'q':return !!((S.qy||{})[N.x]||(S.meta.qy||{})[N.x]);
  case 'e':{const p=MAI.i[id];return !p.length||p.some(e=>maiSeen(e.t))}
  default:return true}}
const maiNm=id=>maiSeen(id)?maiName(id):'？？？';

/* ---------- 主要来源、用途的排序 ---------- */
function maiSrcRank(id){const N=MAI.n[id];if(N.k==='a'){const a=ALLACT[N.x];return a.sp?700:100+a.lv}if(N.k==='c')return 200;if(N.k==='m')return 300+(MONM[N.x].boss?50:0);if(N.k==='b')return 380;if(N.k==='d')return 400;if(N.k==='y')return 450;if(N.k==='q')return 600;if(N.id==='s:shop')return 900;if(N.id==='s:vault')return 950;return 500}
function maiMain(id){const p=maiIn(id);if(!p.length)return null;return p.map(e=>e.t).sort((a,b)=>(maiSeen(b)-maiSeen(a))||maiSrcRank(a)-maiSrcRank(b))[0]}
/* 一个效果节点（叶子）或做完直接出效果的动作 */
const maiDirect=id=>{const N=MAI.n[id];if(N.k==='e')return !N.nd;if(N.k!=='a'||maiOut(id).length!==1)return false;const F=MAI.n[maiOut(id)[0].t];return F.k==='e'&&!F.nd};
function maiUseRank(id){const N=MAI.n[id];if(N.k==='e')return 0;if(maiDirect(id))return 10+(N.k==='a'?ALLACT[N.x].lv/100:0);if(N.k==='a'){const a=ALLACT[N.x];return (a.pup||a.tool?400:100)+a.lv}if(N.k==='s'&&N.grow)return 300;return 200}
function maiUses(id){return maiOut(id).map(e=>e.t).sort((a,b)=>(maiSeen(b)-maiSeen(a))||maiUseRank(a)-maiUseRank(b))}

/* ---------- 物品还是动作：只靠外形分，方框是物品，圆头是动作；效果是没有框的金字（v0.128.1） ---------- */
const maiKind=id=>{const k=MAI.n[id].k;return k==='i'||k==='g'?'i':k==='e'?'e':'a'};
const MAILEG='<span class="mleg"><span><i></i>物品</span><span><i class="a"></i>动作</span></span>';
/* ---------- 悬停里的迷你脉络：带图标的小标签，来处在左、当前居中加亮、去处在右（规格 22 + 设计补充） ---------- */
function maiChipIc(id){const N=MAI.n[id];if(N.k==='a'){const a=ALLACT[N.x];return icon(SK[a.sk].ic,SK[a.sk].c)}if(N.k==='e')return icon(SK[N.sys]?SK[N.sys].ic:'lotus',maiCol(N.sys));return maiIc(id)}
function maiChip(id,cls){const s=maiSeen(id),N=MAI.n[id],fx=N.k==='e',a=N.k==='a'&&!cls?ALLACT[N.x]:null,nm=a&&!a.n&&(a.out||a.gear)?SK[a.sk].n:maiName(id);return `<span class="mc k${maiKind(id)} ${s?'':'unk'} ${fx&&s?'fx':''} ${cls||''}" style="--sc:${maiCol(maiSys(id))}">${maiChipIc(id)}<b>${s?nm:'？？？'}</b></span>`}
/* 往下一层：动作直接出效果的跳到效果；出东西的跳到东西 */
function maiStep(id){const N=MAI.n[id],u=maiOut(id).map(e=>e.t);if(N.k==='a'){const outs=u.filter(t=>MAI.n[t].k!=='e');return outs.length?outs[0]:(u[0]||null)}return maiUses(id)[0]||null}
/* 一条去处：c 是直接消耗/产出的节点，再往下走一层，末端写数 */
function maiChain(c){const ch=[c];const n1=maiStep(c);if(n1){ch.push(n1);const N1=MAI.n[n1];if(N1.k!=='e'){const n2=maiStep(n1);if(n2&&MAI.n[n2].k==='e')ch.push(n2);else if(MAI.n[c].k==='a'&&n2)ch.push(n2)}}return ch.slice(0,3)}
/* 脉络入口的小图：左边来处、中间这件、右边去处，点数和颜色照这个动作的真实脉络画（每边最多三个，副产物不算）。来去关系不变，按动作存一份 */
const MAIGL={};
function maiGlyph(aid){const gk=aid&&aid+'|'+S.bt;if(aid&&MAIGL[gk])return MAIGL[gk];let L=[],R=[];
 if(aid&&MAI.ok&&MAI.n['a:'+aid]){const id='a:'+aid,outs=maiOut(id).map(e=>e.t),it=outs.filter(t=>MAI.n[t].k!=='e');L=maiIn(id).map(e=>e.t);R=it.length?maiOut(it[0]).map(e=>e.t):outs}
 const def=['#7fcf7a','#e8b06a','#7fb8f0'],col=(l,i)=>l[i]?maiCol(maiSys(l[i])):def[i],nl=aid?Math.min(3,L.length):2,nr=aid?Math.min(3,R.length):3,ys=[[],[12],[6,18],[4,12,20]];
 const side=(n,l,x,cx)=>ys[n].map((y,i)=>`<path d="M${x} ${y}C${(x+cx)/2} ${y} ${(x+cx)/2} 12 ${cx} 12" stroke="${col(l,i)}"/><circle cx="${x}" cy="${y}" r="2.9" fill="${col(l,i)}"/>`).join('');
 const h=`<svg class="mgl" viewBox="${!nl&&nr?10:nl&&!nr?-10:0} 0 52 24" aria-hidden="true">${side(nl,L,4,26)}${side(nr,R,48,26)}<circle cx="26" cy="12" r="5" class="mgc"/></svg>`;if(aid&&MAI.ok)MAIGL[gk]=h;return h}
const maiBtn=aid=>`<button class="maib" data-mai="a:${aid}" data-tipk="mai:${aid}" aria-label="看完整脉络：从哪来、有什么用">${maiGlyph(aid)}</button>`;
/* 悬停小图：和完整脉络图一样按列排、用分道彩色连线（电脑横排，手机竖排） */
function maiTip(id,act,from){if(!MAI.ok)return '';const mob=MOB.matches,maxR=mob?2:3,cols={},E=[];let moreR=0,moreL=0;
 const add=(c,t)=>{const L=cols[c]=cols[c]||[];let i=L.indexOf(t);if(i<0){i=L.length;L.push(t)}return c+':'+i},ed=(x,y)=>{if(!E.includes(x+'>'+y))E.push(x+'>'+y)},C='0:0';cols[0]=[id];
 const right=rows=>rows.forEach(ch=>{let prev=C;ch.forEach((t,j)=>{const k=add(j+1,t);ed(prev,k);prev=k})});
 if(act){const ins=maiIn(id).filter(e=>['i','g'].includes(MAI.n[e.t].k)).map(e=>e.t);ins.slice(0,3).forEach(t=>{const k=add(-1,t);ed(k,C);const s=maiMain(t);if(s&&!mob)ed(add(-2,s),k)});moreL=Math.max(0,ins.length-3);
  const outs=maiOut(id).map(e=>e.t);right(outs.slice(0,maxR).map(t=>MAI.n[t].k==='e'?[t]:maiChain(t)));moreR=Math.max(0,outs.length-maxR)}
 else{const s=maiMain(id);if(s){const k=add(-1,s);ed(k,C);const up=maiMain(s),ins=MAI.n[s].k==='a'?maiIn(s).filter(e=>['i','g'].includes(MAI.n[e.t].k)).map(e=>e.t).filter(t=>t!==id):[];
   if(!mob){if(ins.length)ed(add(-2,ins[0]),k);else if(up&&MAI.n[up].k!=='i')ed(add(-2,up),k)}moreL=Math.max(0,maiIn(id).length-1)}
  const U=maiUses(id),D=U.filter(maiDirect),P=U.filter(t=>!maiDirect(t)&&MAI.n[t].k==='a'),O=U.filter(t=>!D.includes(t)&&!P.includes(t)),pick=[];
  [D[0],P[0],...D.slice(1),...P.slice(1),...O].forEach(t=>{if(t&&!pick.includes(t))pick.push(t)});
  right(pick.slice(0,maxR).map(maiChain));moreR=Math.max(0,pick.length-maxR)}
 if(!E.length)return '';
 const ks=Object.keys(cols).map(Number).sort((x,y)=>x-y);
 const body=ks.map(c=>`<div class="mmk">${cols[c].map((t,i)=>`<span data-mk="${c}:${i}">${maiChip(t,c===0?'ctr':'')}</span>`).join('')}</div>`).join('');
 const note=[moreL?`来处另有 ${moreL} 处`:'',moreR?`另有 ${moreR} 种${act?'产出':'用途'}`:''].filter(Boolean).join(' · ');
 return `<div class="tts">脉络</div><div class="mm2 ${mob?'v':'h'}" data-e="${E.join('|')}"><svg class="mml"></svg>${body}</div>${MAILEG}${note?`<small class="mmn">${note}</small>`:''}<p class="ttp hint">${from==='got'?'点击前往':from==='bank'?'选中后在右侧看完整脉络':from==='btn'?'点开看完整脉络':act?`点右下角 ${maiGlyph()} 看完整脉络`:(mob?'轻点':'点击')+'看完整脉络'}</p>`}
/* 分道连线：同一间隔里每个来源走自己的线道、颜色各不相同；同一节点的多条线出入点按对端位置错开。E 的每项 {A,B,g}，A/B 带 k x y w h c */
const MAIPAL=['#7fd0b8','#f2b632','#c890ff','#ff7a3a','#6fb6ff','#f28aa0','#b5e06a','#e0c08a'];
function maiPaths(E,v){const ax=v?'x':'y',len=v?'w':'h',ctr=q=>q[ax]+q[len]/2,outs={},ins={},gap={},lane={};
 E.forEach(e=>{(outs[e.A.k]=outs[e.A.k]||[]).push(e);(ins[e.B.k]=ins[e.B.k]||[]).push(e);(gap[e.g]=gap[e.g]||new Map()).set(e.A.k,e.A)});
 const spread=(L,me,other,key)=>{L.sort((p,q)=>ctr(p[other])-ctr(q[other]));L.forEach((e,i)=>{const n=L.length,f=n===1?.5:.2+.6*i/(n-1);e[key]=e[me][ax]+e[me][len]*f})};
 Object.values(outs).forEach(L=>spread(L,'A','B','pa'));Object.values(ins).forEach(L=>spread(L,'B','A','pb'));
 Object.values(gap).forEach(M=>{const L=[...M.values()].sort((p,q)=>ctr(p)-ctr(q));L.forEach((A,i)=>{lane[A.k]={f:L.length===1?.5:.18+.64*i/(L.length-1),c:L.length>1?MAIPAL[i%MAIPAL.length]:null}})});
 let p='';E.forEach(e=>{const A=e.A,B=e.B,ln=lane[A.k];let d;
  if(v){const y1=A.y+A.h,y2=B.y,ly=y1+(y2-y1)*ln.f,r=Math.min(6,Math.abs(e.pb-e.pa)/2,(y2-y1)/4),sx=e.pb>e.pa?1:-1;
   d=Math.abs(e.pb-e.pa)<1?`M${e.pa} ${y1}V${y2}`:`M${e.pa} ${y1}V${ly-r}Q${e.pa} ${ly} ${e.pa+sx*r} ${ly}H${e.pb-sx*r}Q${e.pb} ${ly} ${e.pb} ${ly+r}V${y2}`}
  else{const x1=A.x+A.w,x2=B.x,lx=x1+(x2-x1)*ln.f,r=Math.min(6,Math.abs(e.pb-e.pa)/2,(x2-x1)/4),sy=e.pb>e.pa?1:-1;
   d=Math.abs(e.pb-e.pa)<1?`M${x1} ${e.pa}H${x2}`:`M${x1} ${e.pa}H${lx-r}Q${lx} ${e.pa} ${lx} ${e.pa+sy*r}V${e.pb-sy*r}Q${lx} ${e.pb} ${lx+r} ${e.pb}H${x2}`}
  p+=`<path data-a="${A.k}" data-b="${B.k}" style="stroke:${ln.c||A.c}" d="${d}"/>`});return p}
/* 悬停浮层显示后调用：量出各标签位置再画线（看不见的标签跳过） */
function maiMiniLines(root){const g=root&&root.querySelector('.mm2');if(!g)return;const svg=g.querySelector('.mml'),R=g.getBoundingClientRect(),v=g.classList.contains('v');
 svg.setAttribute('width',g.offsetWidth);svg.setAttribute('height',g.offsetHeight);const pos={};
 g.querySelectorAll('[data-mk]').forEach(el=>{if(!el.offsetParent)return;const r=el.getBoundingClientRect(),c=el.querySelector('.mc');pos[el.dataset.mk]={k:el.dataset.mk,x:r.left-R.left,y:r.top-R.top,w:r.width,h:r.height,c:'var(--mut)'}});
 const E=[];(g.dataset.e||'').split('|').forEach(s=>{const [a,b]=s.split('>');if(pos[a]&&pos[b])E.push({A:pos[a],B:pos[b],g:a.split(':')[0]})});svg.innerHTML=maiPaths(E,v)}
/* ---------- 完整脉络图（弹层） ---------- */
let MAIV=null; /* {c, hist:[], ex:{}} */
/* known：配方、货架上已经写着名字的东西，没得到过也能点开看从哪来 */
function maiOpen(id,known){if(!MAI.ok||!MAI.n[id])return;MAIV=null;if(!known&&!maiSeen(id))return;MAIV={c:id,hist:[],ex:{},msg:'',k:known?id:null};maiDraw()}
/* 一层里：先按与中心的关系排序（直接产出、主要用途在前），同一系统的动作有 3 个以上就合成一个「炼丹：N 种丹方」节点，点开再展开 */
const MAIGN={alch:'丹方',forge:'器谱',fu:'符谱',zhen:'阵图',kui:'傀儡图'};
function maiLayer(nx,dir,key){const rk=dir<0?maiSrcRank:maiUseRank;nx.sort((a,b)=>(maiSeen(b)-maiSeen(a))||rk(a)-rk(b));
 const by={};nx.forEach(t=>{const N=MAI.n[t];if(N.k==='a'){const sk=ALLACT[N.x].sk;(by[sk]=by[sk]||[]).push(t)}});
 const out=[],done={};nx.forEach(t=>{const N=MAI.n[t],sk=N.k==='a'?ALLACT[N.x].sk:null;
  if(sk&&by[sk].length>=3&&!MAIV.ex[key+':'+sk]){if(!done[sk]){done[sk]=1;out.push({g:sk,ids:by[sk],key:key+':'+sk})}}else out.push(t)});
 return out}
function maiCols(c,dir,depth){const cols=[],seen=new Set([c]);let cur=[c];
 for(let d=0;d<depth;d++){const nx=[],key=(dir<0?'l':'r')+d;cur.forEach(n=>{const E=dir<0?maiIn(n):maiOut(n);E.forEach(e=>{if(!seen.has(e.t)){seen.add(e.t);nx.push(e.t)}})});
  if(!nx.length)break;const L=maiLayer(nx,dir,key);cols.push(L);cur=L.slice(0,MAIV.ex[key]?999:6).filter(x=>typeof x==='string')}
 return cols}
function maiBox(id,cls){const s=maiSeen(id),sys=maiSys(id);return `<button class="mnd k${maiKind(id)} ${s?'':'unk'} ${cls||''}" data-maic="${id}" style="--sc:${maiCol(sys)}"${tipA(s?maiSysN(sys):'尚未见过')}><i class="mst"></i><span class="mic">${maiIc(id)}</span><b>${s?maiName(id):'？？？'}</b>${s&&MAI.n[id].k!=='e'?`<small>${maiNum(id)}</small>`:''}</button>`}
function maiGBox(G){const S0=SK[G.g],sn=G.ids.filter(maiSeen).length;return `<button class="mnd ka mgrp" data-maix="${G.key}" data-maig="${G.ids.join(',')}" style="--sc:${S0.c}"${tipA('点开展开这 '+G.ids.length+' 项'+(sn<G.ids.length?'（其中 '+(G.ids.length-sn)+' 项尚未见过）':''))}><i class="mst"></i><span class="mic">${icon(S0.ic,S0.c)}</span><b>${S0.n}：${G.ids.length} 种${MAIGN[G.g]||'做法'}</b><small>点开展开</small></button>`}
function maiColH(nodes,key){const lim=MAIV.ex[key]?999:6,sh=nodes.slice(0,lim);return `<div class="mcol" data-mk="${key}">${sh.map(n=>typeof n==='string'?maiBox(n):maiGBox(n)).join('')}${nodes.length>lim?`<button class="mmore" data-maix="${key}">其余 ${nodes.length-lim} 项</button>`:''}</div>`}
function maiDraw(){const V=MAIV;if(!V)return;const mob=MOB.matches,dp=mob?2:3,L0=maiCols(V.c,-1,dp),R0=maiCols(V.c,1,dp);
 const left=L0.map((c,i)=>maiColH(c,'l'+i)).reverse().join(''),right=R0.map((c,i)=>maiColH(c,'r'+i)).join('');
 let o=document.getElementById('maio');if(!o){o=document.createElement('div');o.id='maio';document.body.appendChild(o);
  o.addEventListener('click',e=>{const t=e.target;if(t===o||t.closest('[data-maiq]')){maiClose();return}const b=t.closest('[data-maic]');if(b){const id=b.dataset.maic;if(id===MAIV.c)return;if(!maiSeen(id)){MAIV.msg='尚未见过';maiDraw();return}MAIV.hist.push(MAIV.c);MAIV.c=id;MAIV.ex={};MAIV.msg='';maiDraw();return}
   const x=t.closest('[data-maix]');if(x){MAIV.ex[x.dataset.maix]=1;maiDraw();return}if(t.closest('[data-maib]')&&MAIV.hist.length){MAIV.c=MAIV.hist.pop();MAIV.ex={};MAIV.msg='';maiDraw()}});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&MAIV)maiClose()});addEventListener('resize',()=>{if(MAIV)maiLines()})}
 o.hidden=false;
 o.innerHTML=`<div class="mpan ${mob?'v':''}"><div class="mhd"><button class="btn sm" data-maib="1" ${V.hist.length?'':'disabled'}>← 返回上一个</button><b>脉络 · ${maiName(V.c)}</b>${apMai(V.c)}<span class="mmsg">${V.msg||''}</span><button class="x" data-maiq="1" aria-label="关闭">${crossI}</button></div>
 <div class="mlab"><span>${mob?'↑ 来处':'← 来处'}</span>${MAILEG}<span>${mob?'↓ 去处':'去处 →'}</span></div>
 <div class="mgr"><svg class="mln"></svg>${left||'<div class="mcol mnone"><span class="tool">没有来处</span></div>'}<div class="mcol mctr">${maiBox(V.c,'ctr')}</div>${right||'<div class="mcol mnone"><span class="tool">没有去处</span></div>'}</div></div>`;
 requestAnimationFrame(maiLines)}
/* 连线：每条线从源节点右边、目标节点左边按上下顺序错开出入点（不再挤在同一点），颜色随来源系统；悬停节点时只亮和它相连的线 */
function maiLines(){const o=document.getElementById('maio');if(!o||o.hidden)return;const g=o.querySelector('.mgr'),svg=o.querySelector('.mln');if(!g||!svg)return;
 const R=g.getBoundingClientRect(),v=o.querySelector('.mpan').classList.contains('v');svg.setAttribute('width',g.scrollWidth);svg.setAttribute('height',g.scrollHeight);
 const pos={},els=[],P=b=>{let i=els.indexOf(b);if(i<0){i=els.length;els.push(b);b.dataset.mk2=i}const r=b.getBoundingClientRect();return {k:i,x:r.left-R.left+g.scrollLeft,y:r.top-R.top+g.scrollTop,w:r.width,h:r.height,col:b.closest('.mcol'),c:b.style.getPropertyValue('--sc')||'var(--line)'}};
 g.querySelectorAll('[data-maic]').forEach(b=>{pos[b.dataset.maic]=P(b)});g.querySelectorAll('[data-maig]').forEach(b=>{const q=P(b);b.dataset.maig.split(',').forEach(t=>{if(!pos[t])pos[t]=q})});
 const cols=[...g.querySelectorAll('.mcol')],ci=el=>cols.indexOf(el),seenP=new Set(),E=[];
 for(const a in pos)maiOut(a).forEach(e=>{const A=pos[a],B=pos[e.t];if(!B||ci(B.col)!==ci(A.col)+1)return;const kk=A.k+'>'+B.k;if(seenP.has(kk))return;seenP.add(kk);E.push({A,B})});
 E.forEach(e=>e.g=ci(e.A.col));const p=maiPaths(E,v);
 svg.innerHTML=p;
 if(!g._hl){g._hl=1;const hl=k=>{svg.classList.toggle('hl',k!=null);svg.querySelectorAll('path').forEach(q=>q.classList.toggle('on',k!=null&&(q.dataset.a===k||q.dataset.b===k)))};
  g.addEventListener('mouseover',ev=>{const b=ev.target.closest('[data-mk2]');hl(b?b.dataset.mk2:null)});g.addEventListener('mouseleave',()=>hl(null))}}
function maiClose(){MAIV=null;const o=document.getElementById('maio');if(o){o.hidden=true;o.innerHTML=''}}
/* 点物品（非按钮的物品标签）打开；按钮类的物品格（储物袋）在详情里有入口；动作卡片右下角的小图（maiBtn） */
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const m=t.closest('[data-mai]');if(m){e.preventDefault();e.stopPropagation();closeModalIf();maiOpen(m.dataset.mai,!!m.closest('.ins'));return}
 const it=t.closest('[data-tipk^="item:"]');if(!it||it.closest('#maio'))return;if(it.matches('button,a,[data-sel],[data-repair]'))return;{const c=t.closest('button,a,input,select,label');if(c&&it.contains(c))return}e.preventDefault();e.stopPropagation();maiOpen('i:'+it.dataset.tipk.slice(5),true)},true);
function closeModalIf(){const m=document.getElementById('modal');if(m&&!m.hidden)m.hidden=true}

/* ===================== 先尝后造：样品 =====================
   每个存档每种只送一次；第二世起不送；样品就是普通物品，只写一条普通的获得消息。 */
const SMP={
 yy1:{n:'一阶妖元丹 ×4',it:{yy1:4}},
 fu:{n:'金光符、火鸦符各 ×3',it:{fu_jin:3,fu_huoyan:3}},
 yy2:{n:'二阶妖元丹 ×4',it:{yy2:4}},
 hufa:{n:'护法阵盘 ×1',it:{z_hufa:1}},
 lf3:{n:'入渊令 ×2',it:{lf3:2}},
 jx:{n:'祭炼过一层的法宝'},
 jp:{n:'精魄（首斩必掉，已覆盖）'},
 kui:{n:'旧木傀'},
 dz:{n:'太乙护身符 ×5',it:{fu_taiyi:5}}};
/* 祭炼样品（筑基首领首破送）：三阶下品兵刃，炼器能做的里等级最低的一件 */
const SMPJX=(()=>{const a=ACT.forge.filter(x=>x.gear&&GEAR[x.gear]&&GEAR[x.gear].slot==='weapon'&&GEAR[x.gear].tier===3&&!x.gin&&!GEAR[x.gear].rw).sort((x,y)=>x.lv-y.lv)[0];return a?a.gear:null})();
const smpOn=()=>(S.meta.lives||1)<=1;
function smpGive(k,why){const M=S.meta.smp=S.meta.smp||{};if(M[k])return '';M[k]=1;if(!smpOn())return '';const x=SMP[k];let got='';
 if(x.it){for(const i in x.it)add(i,x.it[i]);got=Object.entries(x.it).map(([i,n])=>`${ITEMS[i].n} ×${n}`).join('、')}
 else if(k==='jx'){if(!SMPJX)return '';const g={u:S.uid++,b:SMPJX,q:0,af:[],jx:1};gearAdd(g);cxSee('g_'+SMPJX);got=`${GEAR[SMPJX].n}（祭炼一层）`}
 else if(k==='kui'){const p={u:S.uid++,kind:'labor',tier:1,corpse:0,dur:30,nr:1,job:null,prog:0,fight:false};S.pups.push(p);got='一具旧木傀（磨损，修不好）'}
 if(!got)return '';log(`${why}，得${got}`,'good');force=dirty=true;return got}
/* 斩杀：青岚山、落霞谷、焚天原首领第一次 */
function smpKill(m,first){if(!first||!smpOn())return;if(m.id==='huwang')smpGive('yy1','斩九尾狐王');if(m.id==='gujiang'){smpGive('yy2','斩白骨魔将');smpGive('jx','斩白骨魔将');(S.meta.smp=S.meta.smp||{}).jp=1}if(m.id==='yanlong')smpGive('jx','斩炎龙');/* 白骨魔将早就斩过、还没领过的老存档在这里补 */
 if(S.bt>=1&&!(S.sect&&S.sect.id)&&MAPS[1].mons.includes(m.id))smpGive('fu','妖兽身上掉下一叠符箓')}
/* 第一次被寒渊阴魂击败 */
function smpLose(m){if(m&&m.id==='yinhun'&&!S.dgRun&&smpOn())smpGive('dz','败退时在寒渊边捡到一叠护身符')}
/* 渡过金丹小劫：结果页里多一行 */
function smpTrib(bt){if(bt!==1||!smpOn())return '';const g=smpGive('hufa','劫云散后，地上留着一面阵盘');return g?`<p>劫云散后，地上留着一面阵盘：${g}。</p>`:''}
/* 修炼到 12 级、进宗门页、秘境页、傀儡页：每 3 秒看一次 */
function smpTick(){if(!smpOn()||!S.meta)return;const M=S.meta.smp||{};
 if(!M.yy1&&L('cult')>=12)smpGive('yy1','山中遗落的丹瓶');
 if(!M.fu&&S.bt>=1&&S.view==='sect'&&S.sect&&S.sect.id)smpGive('fu','初入宗门，师兄塞给你一叠符箓');
 if(!M.lf3&&S.bt>=2&&S.view==='dg')smpGive('lf3','秘境入口旁的石缝里压着两枚令符');
 if(!M.kui&&S.bt>=3&&S.view==='kui')smpGive('kui','傀儡房角落里立着一具旧木傀')}
/* 老存档的样品记录见 save.js 的 smpMigrate */
try{maiBuild()}catch(e){console.error('脉络建图出错',e)}
