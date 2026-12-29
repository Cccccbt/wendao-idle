/* 测试模式（v0.127.0）：独立存档，随意改数值。八个标签：角色、物品、装备、斩妖、奇缘、灵兽、时间、存档。
   存档带 S.tst 标记，正式模式不收；正式存档只会被读一份副本过来，从不写回。
   每个按钮是 data-t="命令:参数"，统一走 testAct，动手前把存档压进撤销栈。 */
let TTAB='role';const TUNDO=[],TF={god:0,kill:0,pile:0};
const TTABS=[['role','角色','lotus'],['item','物品','bag'],['gear','装备','sword'],['mon','斩妖','cross'],['qy','奇缘','slip'],['beast','灵兽','paw'],['time','时间','hetu'],['save','存档','seal']];
/* 面板里的输入值：重画、切标签都留着 */
const TV={};['input','change'].forEach(n=>document.addEventListener(n,e=>{const t=e.target;if(!t||!t.id||!t.closest||!t.closest('#tpage'))return;TV[t.id]=t.value;if(t.dataset.tq){const r=$('#tres');if(r)setH(r,t.dataset.tq==='item'?tItems():tGears())}},true));
const tNum=(id,def,a,b)=>{const v=Math.floor(+(TV[id]??def));return clamp(isFinite(v)?v:def,a,b)};
const tB=(t,l,cls='',x='')=>`<button class="btn sm ${cls}" data-t="${t}" ${x}>${l}</button>`;
const tIn=(id,def,min,max,w=64)=>`<input id="${id}" type="number" min="${min}" max="${max}" value="${TV[id]??def}" style="width:${w}px">`;
const tSel=(id,opts,def)=>`<select id="${id}">${opts.map(([v,n])=>`<option value="${v}" ${String(TV[id]??def)===String(v)?'selected':''}>${n}</option>`).join('')}</select>`;
const tBox=(ic,n,body,tip='')=>`<div class="fig tbx2"><h3${tipA(tip)}>${icon(...ic)}${n}</h3>${body}</div>`;
const tRow=(...a)=>`<div class="acts">${a.join('')}</div>`;
/* 一世只该有一件的东西：图谱、丹方、钥匙、玉简、至宝 */
const tUniq=id=>!!(ITEMS[id].pu||ITEMS[id].zbao||/^(pu|df|zt|ccf|cb|k|mj|zb)_|^lg_seed$|_clue$/.test(id));
/* 直接放进袋里，不走 add()：不记见闻录、不记首次获得 */
const tPut=(id,n)=>{S.bank[id]=tUniq(id)?1:(S.bank[id]||0)+n};

function vTest(){if(!TESTMODE)return '';return `<div id="tpage"><div class="sh"><span class="big">${icon('gear','#f2b632')}</span><div><h2>测试模式</h2><p>这里的存档和正式存档分开，怎么改都不影响正式进度。</p></div></div>
<div class="ttop"><div class="seg" role="tablist">${TTABS.map(([k,n,ic])=>`<button role="tab" aria-selected="${TTAB===k}" class="${TTAB===k?'on':''}" data-t="tab:${k}">${icon(ic,TTAB===k?'#fff':'#7fd0b8')}${n}</button>`).join('')}</div>${tB('undo',`撤销${TUNDO.length?`（${TUNDO.length}）`:''}`,'',TUNDO.length?'':'disabled')}</div>${({role:tRole,item:tItem,gear:tGear,mon:tMon,qy:tQy,beast:tBeast,time:tTime,save:tSave})[TTAB]()}</div>`}

/* ---------- 角色 ---------- */
function tRole(){const jie=tSel('tstJie',[[0,'第一档'],[1,'第二档'],[2,'第三档']],0);
 return `<div class="tgr">
${tBox(['lotus','#e89ac0'],'境界',tRow(...REALMS.map((r,i)=>tB('bt:'+i,r.n,S.bt===i?'pri':'')))+`<label>渡劫档次 ${jie}</label>`+tRow(tB('trib','看渡劫动画')),'修为直接拉到该境界大圆满，可以马上试突破。往上跳时逐个境界补发突破奖励，按选定的劫档发；往下跳只改境界')}
${tBox(['sword','#9fd0ff'],'一键成型',`<label>境界 ${tSel('tsbt',REALMS.map((r,i)=>[i,r.n]),S.bt)}</label><label>主修 ${tSel('tsp',P9.map(p=>[p,p]),'火')}</label>`+tRow(tB('setup','成型','pri')),'一步到位：跳到该境界，各技艺练到本境上限，配好这一路的招式（九层）、全身同阶极品装备和铭刻，带满丹药')}
${tBox(['coin','#f2b632'],'补给',tRow(tB('full','满血满灵'),tB('gold:1000000','灵石 +100 万'),tB('dao:100','道心 +100'),tB('contrib','宗门贡献 +1 万')))}
${tBox(['book','#7fb8f0'],'招式与功法',tRow(tB('allspl','学会全部招式'),tB('allgf','学会全部功法'),tB('maxly','全部九层')))}
${tBox(['flag','#2f8f7a'],'宗门',tRow(...SECTS.map(s=>tB('sect:'+s.id,s.n,S.sect.id===s.id&&!S.sect.own?'pri':'')))+tRow(tB('rank:4','升为长老'),tB('leader','自立门户当宗主')))}
</div>
<h4>技艺等级</h4><div class="fig"><div class="tsk">${Object.keys(SK).map(k=>`<label title="${SK[k].n}">${icon(SK[k].ic,SK[k].c)}<span>${SK[k].n}</span><input id="tl_${k}" aria-label="${SK[k].n}等级" type="number" min="1" max="99" value="${TV['tl_'+k]??L(k)}"></label>`).join('')}</div>
${tRow(tB('lvset','应用','pri'),`<span class="tool">全部设为</span>`,...[1,20,40,60,80,99].map(n=>tB('lvall:'+n,n)))}</div>
<h4>灵根与体质</h4><div class="fig"><p>当前：${rootHtml()} ${rootName()}</p>${tRow('<button class="btn sm" data-retest="root">重测灵根</button>','<button class="btn sm" data-retest="body">重验体质</button>')}
<div class="trs">${ELS.map(e=>`<label>${e}灵根 ${tSel('tr_'+e,[[0,'无'],[1,'有'],['m','变异 · '+MUT[e].n]],!S.root.includes(e)?0:S.mut[e]?'m':1)}</label>`).join('')}
<label>混沌灵根 ${tSel('tr_hd',[[0,'否'],[1,'是（五系齐全）']],S.hd?1:0)}</label>
${MENS.map(m=>`<label>根骨·${m} ${tSel('tr_gu_'+m,[[0,'不通'],[1,'通']],guHas(m)?1:0)}</label>`).join('')}
<label>先天体质 ${tSel('tr_body',[['','无（凡体）'],...TIZHI.filter(t=>t.w>0).map(t=>[t.id,t.n])],S.body||'')}</label>
<label>后天体质 ${tSel('tr_body2',[['','无'],...Object.keys(HOUTZ).filter(id=>TIZHIM[id]).map(id=>[id,TIZHIM[id].n])],S.body2||'')}</label></div>${tRow(tB('setroot','应用自选','pri'))}</div>`}

/* ---------- 物品、装备：按名字搜，点一下就给 ---------- */
const TCAP=60,tFind=(g,cat,q)=>dexList().filter(x=>!!x.g===g&&(cat==='all'||x.c===cat)&&(!q||x.n.includes(q)));
const tMore=(L,h)=>L.length?`<div class="dxg">${L.slice(0,TCAP).map(h).join('')}</div>${L.length>TCAP?`<p class="tool">还有 ${L.length-TCAP} 种，输入名字缩小范围。</p>`:''}`:'<p class="empty">没有叫这个名字的。</p>';
function tItems(){return tMore(tFind(false,TV.tic||'all',(TV.tiq||'').trim()),x=>`<button class="dxt${tUniq(x.i)?' zc':''}" data-t="give:${x.i}" data-tipk="item:${x.i}"><span class="dxi">${icon(ITEMS[x.i].ic,ITEMS[x.i].c)}</span><b>${x.n}</b><small>${S.bank[x.i]?'有 '+fmt(S.bank[x.i]):'—'}</small></button>`)}
function tItem(){const cs=[...new Set(dexList().filter(x=>x.i).map(x=>x.c))];
 return `<div class="fig tfil"><input id="tiq" data-tq="item" type="search" placeholder="搜物品名" aria-label="搜物品名" autocomplete="off" value="${esc(TV.tiq||'')}"><label>类别 ${tSel('tic',[['all','全部'],...cs.map(c=>[c,c])],'all').replace('<select','<select data-tq="item"')}</label><label>每次给 ${tIn('tin',100,1,1e9,96)}</label>${tB('mats','普通材料各给一份','',tipA('图谱、丹方、钥匙、玉简、至宝不在内，要的话单独点'))}${tB('clrbag','清空袋子')}</div>
<p class="tool"${tipA('直接放进储物袋，不记见闻录，所以不会带出收集类成就')}>点一下就给；金边的一世只有一件。</p><div id="tres">${tItems()}</div>`}
function tGears(){return tMore(tFind(true,TV.tgc||'all',(TV.tgq||'').trim()),x=>`<button class="dxt${isZC(x.g)?' zc':''}" data-t="gear:${x.g}" title="${GSLOTN[GEAR[x.g].slot]} · ${GEAR[x.g].tier||1} 阶${mkBlank(x.g)?'':GEAR[x.g].rw===2?' · 切形态，不铭刻':' · 自带铭刻，可改'}"><span class="dxi">${gArtIc(x.g)}</span><b>${x.n}</b><small>${GEAR[x.g].tier||1} 阶</small></button>`)}
function tGear(){const cs=[...new Set(dexList().filter(x=>x.g).map(x=>x.c))];
 return `<div class="tgr">${tBox(['body','#8fc0a0'],'全身一套',`<label>路 ${tSel('tsp',P9.map(p=>[p,p]),'火')}</label><label>阶 ${tSel('tst',[1,2,3,4,5,6].map(n=>[n,n+' 阶']),S.bt+1)}</label>`+tRow(tB('suit','给并穿上','pri')),'九个部位各一件，能铭这一路的都铭上')}
${tBox([SK.forge.ic,'#d98a5a'],'给的时候',`<label>品质 ${tSel('tgq2',QN.map((n,i)=>[i,n]),3)}</label><label>祭炼 ${tIn('tgj',0,0,10)}</label><label>铭刻 ${tSel('tgm',[['','不铭'],...P9.map(p=>[p,p])],'')}</label><label>给完 ${tSel('tge',[[1,'穿上'],[0,'放袋里']],1)}</label>`)}</div>
<div class="fig tfil"><input id="tgq" data-tq="gear" type="search" placeholder="搜装备名" aria-label="搜装备名" autocomplete="off" value="${esc(TV.tgq||'')}"><label>类别 ${tSel('tgc',[['all','全部'],...cs.map(c=>[c,c])],'all').replace('<select','<select data-tq="gear"')}</label>${tB('clrgear','清空装备')}</div><div id="tres">${tGears()}</div>`}
function tMkGear(b,o={}){const g={u:S.uid++,b,q:o.q??3,af:[]};if(o.jx)g.jx=o.jx;fmShape(g);const p=o.mk;let miss=false;if(p){if(mkAble(g)&&mkPaths(g).includes(p)){if(p!==mkOwn(g)){g.mk=p;g.mks=[p]}}else miss=true}S.gear.push(g);if(o.eq)S.eq[GEAR[b].slot]=g.u;return miss}
function tSuit(t,p,jx){SLOTS.forEach(sl=>{const b=BLKID(sl,t,p);if(b)tMkGear(b,{q:3,jx,mk:MKSL[sl]==='own'||MKSL[sl].includes(p)?p:null,eq:1})})}

/* ---------- 斩妖 ---------- */
const tMonT=(x,k,n)=>`<button class="dxt" data-t="${k}:${x.id}" data-tipk="mon:${x.id}"><span class="dxi tsp">${sprite(x)}</span><b>${x.n}</b><small>${n}</small></button>`;
function tMon(){return `<div class="tgr">${tBox(['body','#7fd0b8'],'战斗开关',tRow(tB('tf:god','不会死',TF.god?'pri':'',tipA('每一刻气血、灵力回满')),tB('tf:kill','一击必杀',TF.kill?'pri':'',tipA('妖兽气血只剩 1')),tB('tf:pile','木桩',TF.pile?'pri':'',tipA('妖兽气血每一刻回满，用来看秒伤；一击就能打死的除外'))))}
${tBox(['cross','#e2786a'],'解锁',tRow(tB('bosses','全部首领各斩一次'),tB('res','妖兽研究全满')))}</div>
<div class="tmaps">${MAPS.map(mp=>{const y=YW.find(z=>MAPS[z.map]===mp);return `<div><h4>${mp.n}</h4><div class="dxg">${[...mp.mons.map(i=>[i,'mon','']),[mp.boss,'mon','首领'],...(y?[[y.id,'yw','妖王']]:[])].map(([i,k,n])=>tMonT(MONM[i],k,n||REALMS[mp.req].n)).join('')}</div></div>`}).join('')}</div>
<h4>秘境 <span class="tool">令符、钥匙、身份自动备齐</span></h4><div class="acts">${DGS.map(d=>tB('dg:'+d.id,`${icon('portal','#c890ff')}${d.n}`,'',S.bt<d.req?tipA(`会先跳到${REALMS[d.req].n}`):'')).join('')}</div>`}
/* 战斗开关挂在 combat 外面，正式模式不挂 */
if(TESTMODE){const cb=combat;combat=function(dt){if(TF.god){S.hp=maxHp();S.mp=maxMp()}if(C.mon&&C.mhp>0){if(TF.kill)C.mhp=Math.min(C.mhp,1);else if(TF.pile)C.mhp=C.mon.hp}cb(dt)}}

/* ---------- 奇缘 ---------- */
function tQy(){return `<div class="tgr">${QYC.map(q=>{const o=(S.qy||{})[q.id];return `<div class="fig tbx2"><h3>${icon('slip',o?'#c890ff':'#8a8a8a')}${q.n}</h3><p class="tool">${qyLvT(q)} · ${!o?'未遇到':o.done?'已圆满':`第 ${o.s+1}/${q.steps.length} 步`}</p>${vPips(o?(o.done?q.steps.length:o.s):0,q.steps.length)}${tRow(!o?tB('qyo:'+q.id,'遇到','pri'):!o.done?tB('qyn:'+q.id,'推进一步','pri'):'',!o||!o.done?tB('qyd:'+q.id,'直接圆满'):'',o?tB('qyr:'+q.id,'重置'):'',`<button class="btn sm" data-go="${q.sk}">去看</button>`)}</div>`}).join('')}</div>${tRow(tB('qyall','七条都遇到'),tB('qyrall','全部重置'))}`}
const tQyOpen=id=>{S.qy=S.qy||{};if(!S.qy[id])S.qy[id]={s:0,t0:S.time,b0:qyBase(QYCM[id].steps[0])}};
/* 重置：加成按还圆满着的重算；已给的物品、功法不收回 */
const tQyReset=ids=>{ids.forEach(id=>{delete (S.qy||{})[id];if(S.pity)delete S.pity['qy_'+id]});S.qyB={};for(const id in S.qy||{})if(S.qy[id].done)for(const k in QYCM[id].b)S.qyB[k]=(S.qyB[k]||0)+QYCM[id].b[k]};

/* ---------- 灵兽 ---------- */
function tBeast(){const lv=b=>tNum('tbl',50,1,bLvCap(b));
 return `<div class="fig tfil"><label>阶位 ${tSel('tbt',BTN.map((n,i)=>[i,n]),0)}</label><label>等级 ${tIn('tbl',50,1,50)}</label><label>契约 ${tSel('tby',YLQN.map((n,i)=>[i,n]),0)}</label>${tB('bclr','全部放归')}<span class="tool"${tipA('每种灵兽的特技是固定的，悬停看；等级不超过该阶位上限')}>点一种就收，超过园子上限也收</span></div>
<div class="dxg">${TAMEM().map(m=>`<button class="dxt" data-t="beast:${m.id}" title="${bSk({sp:m.id}).n||''}"><span class="dxi tsp">${sprite(m)}</span><b>${m.n}</b><small>${bSk({sp:m.id}).n||''}</small></button>`).join('')}</div>
<h4>我的灵兽 ${S.beasts.length}</h4><div class="tgr">${S.beasts.map(b=>`<div class="fig tbx2"><h3><span class="tsp">${bSprite(b.sp,b.tier)}</span>${bName(b)}</h3><p class="tool">${BTN[b.tier]} · ${b.lv}/${bLvCap(b)} 级 · ${b.role==='fight'?'出战':b.role==='mount'?'坐骑':'待命'}</p>${tRow(...BTN.map((n,i)=>tB(`btier:${b.u}:${i}`,n,b.tier===i?'pri':'')))}${tRow(tB('blv:'+b.u,`设为 ${lv(b)} 级`),tB('bfight:'+b.u,b.role==='fight'?'收回':'出战'),tB('bdel:'+b.u,'放归'))}</div>`).join('')||'<p class="empty">还没有灵兽。</p>'}</div>`}

/* ---------- 时间 ---------- */
function tTime(){return `${tqCard()}<div class="tgr">${tBox(['hetu','#9fd0ff'],'速度',tRow(...[1,10,50,100].map(n=>tB('spd:'+n,'×'+n,TSPD===n?'pri':''))),'在线加速，按真实规则一刻一刻走')}
${tBox(['lotus','#c890ff'],'快进',tRow(tB('off:3600','1 小时'),tB('off:28800','8 小时'),tB('off:86400','24 小时'))+`<label>自定 ${tIn('toh',2,1,240)} 小时</label>`+tRow(tB('offh','快进')),'按离线规则结算一段时间，会受离线时长上限限制')}
${tBox(['field','#8fe0b0'],'马上好',tRow(tB('ripe','灵田成熟'),tB('heal','灵兽伤愈'),tB('orders','换一批收购单')))}</div>`}

/* ---------- 重置与存档 ---------- */
/* [键,名,图标,本世字段,跨世字段]：用新档的值盖回去，新档没有的字段删掉 */
const TRST=[['sk','技艺等级','lotus','mxp pool tools stg',''],['zs','招式与战法','book','spl spells shm bsl bsm bs bs2',''],['gf','功法','book','gf gfe gfm',''],['gear','装备','sword','gear eq presets jz lost',''],['bank','储物袋与灵石','bag','bank gold loot aid aidT','got gotN'],['beast','灵兽','paw','beasts ylq',''],['pup','傀儡','gear','pups',''],['gw','灵根根骨培养','fruit','gw guP rootP body2 bodies',''],['dong','洞府与灵田','field','dong farm lsz','lg'],['sect','宗门','flag','sect tg','town'],['dg','秘境','portal','dgc dgRun',''],['mon','斩妖记录与研究','cross','kills bossC yw zo sbo sbx','res ywT bossRec'],['qy','奇缘','slip','qy qyB','qy'],['dao','道果','seal','dao daoe',''],['codex','见闻录','codex','','codex colc colm colTot zcs itf'],['ach','成就与名号','seal','','ach title chal']];
const TSNAP=KEY+'-snap',tSnaps=()=>{try{const a=JSON.parse(localStorage.getItem(TSNAP)||'[]');return Array.isArray(a)?a:[]}catch(e){return []}};
function tSave(){const sn=tSnaps();return `<h4>存档位</h4><div class="tgr">${[0,1,2].map(i=>{const s=sn[i];return tBox(['seal',s?'#f2b632':'#8a8a8a'],'存档位 '+(i+1),`<p class="tool">${s?`${esc(s.n)} · ${new Date(s.t).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})}`:'空'}</p>`+tRow(tB('ssave:'+i,'存到这里'),s?tB('sload:'+i,'读取','pri'):''))}).join('')}</div>
<h4>导入导出</h4><div class="fig">${tRow(tB('fromreal','复制正式存档过来',''),tB('exp','复制存档码'),`<button class="btn sm" data-go="opt">导入存档码</button>`)}<p class="tool"${tipA('存档带测试标记，正式模式会拒收，不会混进正式的成就和跨世进度')}>测试存档只能在测试模式读取。</p></div>
<h4>重置某个系统</h4><div class="trst">${TRST.map(([k,n,ic])=>`<button class="dxt" data-t="rst:${k}"><span class="dxi">${icon(ic,'#d9b07a')}</span><b>${n}</b></button>`).join('')}</div><p class="tool">点错了可以按右上角「撤销」。</p>
<h4>整档</h4>${tRow(tB('wipe','清空测试存档'),tB('exit','退出测试模式','pri'))}`}
/* 换上一份存档内容，走正常读档检查，不刷新页面 */
function tLoad(raw){const S0=S,ns=NOSAVE,n=readSave(raw);if(LOADFAIL||!n){LOADFAIL=null;S=S0;NOSAVE=ns;log('这份存档读不出来','warn');return false}S=n;S.tst=1;S.view='test';resetC();C.mon=null;S.dgRun=null;recalc();S.hp=Math.min(S.hp,maxHp());for(const k in TV)if(/^(tl_|tr_)/.test(k))delete TV[k];return true}
function tReset(k){const r=TRST.find(x=>x[0]===k),f=freshLife(freshMeta()),put=(o,n,ks)=>ks.split(' ').filter(Boolean).forEach(i=>{if(n[i]===undefined)delete o[i];else o[i]=n[i]});stop();
 if(k==='qy')tQyReset(QYC.map(q=>q.id));put(S,f,r[3]);put(S.meta,f.meta,r[4]);
 if(k==='sk'){for(const s in SK)if(s!=='cult')S.xp[s]=0}if(k==='beast')S.pets={};if(k==='sect')S.meta.town=null;
 return tLoad(JSON.stringify(S))}

/* 跳境界：往上逐个补发突破奖励 */
function tRealm(to){if(to>S.bt)while(S.bt<to){S.xp.cult=cultCap();finishBreak(false,'',true,+(TV.tstJie||0))}else S.bt=to;recalc();S.xp.cult=cultCap();checkSpells()}
const tLv=(s,n)=>{S.xp[s]=xpT(s)[clamp(n,1,99)-1]||0};
function tSetup(bt,p){tRealm(bt);const cap=LVCAP[bt];for(const s in SK)if(s!=='cult')tLv(s,cap);{const n=k=>STG[k].filter(g=>g.lv<=cap&&!(g.bt>bt)).length;S.stg={ti:n('ti'),fa:n('fa'),shen:n('shen')}}
 const fa=FA5.includes(p);if(fa){if(!S.root.includes(p))S.root.push(p)}else S.gu=[...new Set([...(S.gu||[]),p])];
 /* 每条进化线只取本境界用得上的最高一式 */
 const evo=new Set(SPL.map(x=>x.evo).filter(Boolean)),L1=SPL.filter(x=>!x.gone&&!x.dodge&&(fa?x.k==='fa'&&x.el===p:x.k==='wu'&&x.men===p)),dep=x=>{let d=0,y=x;while((y=SPL.find(z=>z.evo===y.id)))d++;return d},ok=L1.filter(x=>dep(x)<=Math.ceil(bt/2)),top=ok.filter(x=>!(x.evo&&ok.some(y=>y.id===x.evo))).sort((a,b)=>b.dmg-a.dmg).slice(0,fa?faSlots():wuSlots());
 ok.forEach(x=>{if(!S.spl.includes(x.id))S.spl.push(x.id)});top.forEach(x=>S.shm[x.id]=MOVEXP[9]);
 tSuit(bt+1,p,0);const by=f=>Object.keys(ITEMS).filter(f),hs=by(i=>ITEMS[i].heal).sort((a,b)=>ITEMS[a].heal-ITEMS[b].heal);
 const h=hs[Math.min(bt,hs.length-1)];if(h){tPut(h,500);S.food=h}checkSpells();S.spells=top.map(x=>x.id);recalc();S.hp=maxHp();S.mp=maxMp();for(const k in TV)if(k.startsWith('tl_'))delete TV[k];log(`测试：${REALMS[bt].n}${p}修已成型`,'good')}

function testAct(t){if(!TESTMODE)return;const [k,v,v2]=t.split(':'),num=+v;
 if(k==='tab'){TTAB=v;force=dirty=true;return}
 if(k==='exit'){setMode(false);return}
 if(k==='undo'){const r=TUNDO.pop();if(r&&tLoad(r))log('测试：已撤销上一步','');force=dirty=true;save();return}
 if(k==='wipe'){modal('<h3>清空测试存档？</h3><p>只清空测试存档，正式存档和三个存档位不受影响。</p>',()=>{try{localStorage.removeItem(KEY)}catch(e){}NOSAVE=true;location.reload()});return}
 if(k==='exp'){const s=enc();(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>log('测试：存档码已复制','good')).catch(()=>modal(`<h3>存档码</h3><textarea readonly>${s}</textarea>`));return}
 if(k==='settle'){settleStart();return}
 if(k==='setlast'){settleShow();return}
 if(k==='tf'){TF[v]=TF[v]?0:1;if(v==='kill'&&TF.kill)TF.pile=0;if(v==='pile'&&TF.pile)TF.kill=0;force=dirty=true;return}
 if(k==='spd'){TSPD=num;force=dirty=true;return}
 if(k==='ssave'){const a=tSnaps();S.tst=1;a[num]={t:Date.now(),n:`${REALMS[S.bt].n} · 第 ${S.meta.lives||1} 世`,raw:JSON.stringify(S)};try{localStorage.setItem(TSNAP,JSON.stringify(a));log(`测试：已存到存档位 ${num+1}`,'good')}catch(e){log('浏览器存储满了，没存进去','warn')}force=dirty=true;return}
 TUNDO.push(JSON.stringify(S));if(TUNDO.length>10)TUNDO.shift();
 if(k==='sload'){const s=tSnaps()[num];if(s&&tLoad(s.raw))log(`测试：已读取存档位 ${num+1}`,'good')}
 else if(k==='fromreal'){let r=null;try{r=localStorage.getItem('wendao-full-v5')}catch(e){}if(!r)log('这个浏览器里没有正式存档。','warn');else if(tLoad(r))log('测试：已复制正式存档，正式进度没有动','good')}
 else if(k==='rst'){if(tReset(v))log(`测试：${TRST.find(x=>x[0]===v)[1]}已重置`,'good')}
 else if(k==='setroot'){const g=(id,d)=>String(TV[id]??d),cur=e=>!S.root.includes(e)?'0':S.mut[e]?'m':'1',hd=g('tr_hd',S.hd?1:0)==='1',root=hd?[...ELS]:ELS.filter(e=>g('tr_'+e,cur(e))!=='0'),mut={};ELS.forEach(e=>{if(g('tr_'+e,cur(e))==='m'&&root.includes(e))mut[e]=1});if(!root.length){log('至少选一系灵根','warn');return}
  const b2=g('tr_body2',S.body2||'');S.tested|=3;applyRoot({root,mut,hd,rootP:S.rootP,body:g('tr_body',S.body||'')||null,gu:MENS.filter(m=>g('tr_gu_'+m,guHas(m)?1:0)==='1')});S.bodies=S.bodies||[];if(b2&&!S.bodies.includes(b2))S.bodies.push(b2);S.body2=b2||null;recalc();checkSpells();log(`已设为：${rootName()}${S.body?' · '+TIZHIM[S.body].n:''}${S.body2?' · 后天 '+TIZHIM[S.body2].n:''}`,'good')}
 else if(k==='off')offline(num,true);else if(k==='offh')offline(tNum('toh',2,1,240)*3600,true);
 else if(k==='ripe')S.farm.forEach(p=>{if(p.seed&&CROPS[p.seed])p.t=farmT(CROPS[p.seed])});
 else if(k==='heal')S.beasts.forEach(b=>{b.inj=0;b.hp=bMaxHp(b)});
 else if(k==='orders')mkOrdersFill()
 else if(k==='tmclr'){S.meta.tm={t:0,old:0,b:[]};log('测试：总时长已清零','')}
 else if(k==='gold')S.gold+=num;else if(k==='dao')S.meta.daoxin=(S.meta.daoxin||0)+num;
 else if(k==='full'){S.hp=maxHp();S.mp=maxMp()}
 else if(k==='contrib'){if(inSect())addContrib(10000);else log('还没有拜入宗门。','warn')}
 else if(k==='sect'){S.sect={...freshLife(freshMeta()).sect,id:v,contrib:S.sect.contrib||0}}
 else if(k==='rank'){if(!inSect())S.sect.id='ql';S.sect.rank=num}
 else if(k==='leader'){if(!inSect())S.sect.id='ql';S.sect.rank=4;becomeLeader('jiren')}
 else if(k==='lvset'){for(const s in SK)if(TV['tl_'+s]!=null)tLv(s,tNum('tl_'+s,1,1,99));for(const s in SK)delete TV['tl_'+s];checkSpells()}
 else if(k==='lvall'){for(const s in SK){if(s!=='cult')tLv(s,num);delete TV['tl_'+s]}checkSpells()}
 else if(k==='bt')tRealm(num);else if(k==='trib')FX.push({k:'trib',ok:true,xm:false});
 else if(k==='setup')tSetup(tNum('tsbt',S.bt,0,REALMS.length-1),TV.tsp||'火');
 else if(k==='allspl')SPL.forEach(x=>{if(!x.gone&&!S.spl.includes(x.id))S.spl.push(x.id)});
 else if(k==='allgf')GF.forEach(g=>{if(!S.gf.includes(g.id))S.gf.push(g.id)});
 else if(k==='maxly'){S.spl.forEach(id=>S.shm[id]=MOVEXP[9]);S.gf.forEach(id=>S.gfm[id]=LAYERXP[9])}
 else if(k==='give'){const n=tNum('tin',100,1,1e9);tPut(v,n);log(`测试：得 ${ITEMS[v].n} ×${tUniq(v)?1:fmt(n)}`,'')}
 else if(k==='mats'){const n=tNum('tin',100,1,1e9);Object.keys(ITEMS).forEach(i=>{if(!tUniq(i))tPut(i,n)})}
 else if(k==='clrbag')S.bank={};
 else if(k==='gear'){const p=TV.tgm||'',eq=+(TV.tge??1);if(tMkGear(v,{q:tNum('tgq2',3,0,3),jx:tNum('tgj',0,0,10),mk:p,eq}))log(`${GEAR[v].n}铭不了「${p}」，按原样给了`,'warn');log(`测试：得 ${GEAR[v].n}${eq?'，已穿上':''}`,'')}
 else if(k==='suit'){tSuit(tNum('tst',S.bt+1,1,6),TV.tsp||'火',tNum('tgj',0,0,10));log('测试：全身换好了','good')}
 else if(k==='clrgear'){S.gear=[];for(const s in S.eq)S.eq[s]=null}
 else if(k==='bosses')MAPS.forEach(m=>S.kills[m.boss]=Math.max(1,S.kills[m.boss]||0));
 else if(k==='res'){S.meta.res=S.meta.res||{};RESMON().forEach(m=>{const T=resT(m);S.meta.res[m.id]=Math.max(S.meta.res[m.id]||0,T[T.length-1])})}
 else if(k==='mon'){const mp=MAPS.find(x=>x.boss===v);stop();if(mp){bossC(mp);S.bossC[mpK(mp)]=BOSSN}{const i=MAPS.findIndex(x=>x.zs&&(x.boss===v||x.mons.includes(v)));if(i>=0)(S.zo=S.zo||{})[i]=MAPS[i].zs.length-1}/* 测试直接打：四处地方全开 */fight(v);S.view='combat'}
 else if(k==='yw'){const y=YW.find(x=>x.id===v),bs=MAPS[y.map].boss;stop();S.kills[bs]=Math.max(YWOPEN,S.kills[bs]||0);y.yin.forEach(([i,n])=>{if(!has(i,n))S.bank[i]=n});S.gold=Math.max(S.gold,YWYIN[y.map]);ywFight(v);S.view='combat'}
 else if(k==='dg'){const d=DGS.find(x=>x.id===v);stop();if(S.bt<d.req)tRealm(d.req);if(d.sect&&!hasTown()){if(!inSect())S.sect.id='ql';S.sect.rank=Math.max(S.sect.rank,d.sect)}if(d.clue)S.clue=true;if(d.key&&!has(d.key))S.bank[d.key]=1;const lf='lf'+(d.req+1);if(!has(lf))S.bank[lf]=1;if(d.seal&&!has('z_pojin')&&!has('fu_pojin'))S.bank.fu_pojin=1;enterDg(v);S.view='dg'}
 else if(k==='qyo')tQyOpen(v);else if(k==='qyall')QYC.forEach(q=>tQyOpen(q.id));
 else if(k==='qyn'){if(qyStep(v))qyAdv(v)}
 else if(k==='qyd'){tQyOpen(v);while(qyStep(v))qyAdv(v)}
 else if(k==='qyr')tQyReset([v]);else if(k==='qyrall')tQyReset(QYC.map(q=>q.id));
 else if(k==='beast'){const b={u:S.uid++,sp:v,lv:1,xp:0,tier:tNum('tbt',0,0,4),hp:0,inj:0,role:'idle'};b.lv=tNum('tbl',50,1,bLvCap(b));b.hp=bMaxHp(b);S.beasts.push(b);const y=tNum('tby',0,0,5);if(y){S.ylq=S.ylq||{};S.ylq[v]=Math.max(S.ylq[v]||0,YLQT[y-1])}log(`测试：收了${bName(b)}`,'')}
 else if(k==='bclr')S.beasts=[];
 else if(k[0]==='b'&&S.beasts.some(b=>b.u===num)){const b=S.beasts.find(x=>x.u===num);if(k==='btier'){b.tier=+v2;b.lv=Math.min(b.lv,bLvCap(b))}else if(k==='blv')b.lv=tNum('tbl',50,1,bLvCap(b));else if(k==='bfight')setRole(num,b.role==='fight'?'idle':'fight');else if(k==='bdel')S.beasts=S.beasts.filter(x=>x!==b);b.hp=bMaxHp(b)}
 if(k==='mon'||k==='yw'||k==='dg'){C.heal=0;C.resp=.2}/* 跳过疗伤和赶路，马上开打 */
 recalc();S.hp=Math.min(S.hp,maxHp());force=dirty=true;save()}

/* ---------- 立刻结算队列、总时长（v0.204.0） ----------
   照在线的主循环一步一步走（tick、sideTick、goalTick），结果和真挂一遍一样，只是不等。
   离线结算那样设 gains，收获记在一处、不弹窗。一项一段，记下各用了多少游戏时间。 */
let SETTLE=null;const SETCAP=10*86400;
const tmTxt=s=>{s=Math.round(s);if(s<60)return `${s} 秒`;if(s<3600)return `${Math.floor(s/60)} 分 ${s%60} 秒`;const m=Math.round(s/60),h=Math.floor(m/60);return `${h} 小时 ${m%60} 分`};
const setI=()=>icon('hetu','#9fd0ff');
/* 右栏队列顶上那一条 */
function tqBar(){const T=tmOf();return `<div class="tqb"><button class="btn sm pri" data-t="settle"${tipA('把队列里的事一口气做完，告诉你每项和一共要挂多久。收获、消耗、战败都照常结算，测试页可以撤销')}>${setI()}立刻结算</button><span${tipA('累计挂机时长：手上有事在做的游戏时间，跨世累加。点测试页「时间」看各境界')}>${clockI}${tmTxt(T.t)}</span></div>`}
/* 测试页「时间」顶上那张卡 */
function tqCard(){const T=tmOf(),max=Math.max(1,T.old||0,...T.b.map(x=>x||0)),row=(n,v)=>`<div class="tqr"><span>${n}</span><i class="fgbar"><i style="width:${(v/max*100).toFixed(1)}%"></i></i><b>${tmTxt(v)}</b></div>`;
 return `<div class="fig tbx2 tqc"><h3${tipA('手上有事在做的游戏时间，在线、快进、立刻结算都算；闲着不算')}>${setI()}总时长 <em>${tmTxt(T.t)}</em></h3>${REALMS.map((r,i)=>T.b[i]?row(r.n,T.b[i]):'').join('')}${T.old>=1?row('开始记之前',T.old):''}${tRow(tB('settle',`${setI()}立刻结算队列`,'pri'),S.meta.tm.last?tB('setlast','上次结算'):'',tB('tmclr','总时长清零'))}</div>`}
/* 现在手上是哪一项。o 用来认是不是换了项 */
function setNow(){const Q=S.fq;if(oneShot())return {o:S.dgRun||S.act,one:1};
 if(Q.on&&Q.l[0]&&!Q.l[0].x){const q=Q.l[0];return {o:q,fq:1}}
 if(!S.act)return null;if(S.goal&&S.goal.type!=='none'&&goalAlive(S.goal))return {o:S.goal};return {o:S.act,free:1}}
function setSeg(k){const o=k.o,s={k,t:0,dn:k.fq?o.dn||0:0,done0:S.st.acts||0};
 if(k.fq){s.n=MONM[o.id].n;s.g=fqTxt(o);s.mon=o.id}
 else if(k.one){s.n=actWhat();s.g='打完为止';s.ic=['portal','#c890ff']}
 else{const id=k.h||(k.free?S.act.id:o.id),m=MONM[id],a=ALLACT[id];s.n=m?m.n:a?actName(a):SK[S.act.sk].n;s.g=k.free?'不限':goalTxt(o);if(m)s.mon=id;else{const x=a?actIt(a):null;s.ic=x?[x.ic,x.c]:[SK[S.act.sk].ic,SK[S.act.sk].c]}}
 return s}
const setRow=(s,ok,why)=>SETTLE.rows.push({n:s.n,g:s.g,t:Math.round(s.t),ok:ok?1:0,why:ok?'':why||'',mon:s.mon,ic:s.ic});
/* 这一段完了：做到了没有、没做到是为什么 */
function setClose(){const s=SETTLE.seg;if(!s)return;SETTLE.seg=null;const {o,fq,one,free}=s.k;
 let ok;if(one)ok=!SETTLE.warn;else if(fq)ok=!o.x&&(!S.fq.l.includes(o)||fqMet(o)||!!(o.r||o.rd)||s.looped);else if(free)ok=true;else ok=goalMet(o);
 setRow(s,ok,fq&&o.x?o.x:SETTLE.warn||'中途停下了')}
/* 手上没事了，或只剩不限次数的事：战斗队列里还有没斩过的就接着斩 */
function setFight(){if(SETTLE.fqRan||S.fq.on||!S.fq.l.some(q=>!q.x))return false;SETTLE.fqRan=1;fqStart();return !!S.fq.on}
/* 走一步。返回停下的原因，null 是接着走 */
function setStep(){const R=SETTLE,busy=S.queue.length||(S.pend||[]).length;
 let k=setNow();
 if(k&&k.free&&!busy&&setFight())k=setNow();
 if(R.seg&&(!k||R.seg.k.o!==k.o))setClose();
 if(!k){const h=S.queue[0],w=h&&!h.f&&h.id!==FQID&&lvShort(h.id);if(w){const x=setSeg({o:h.g,h:h.id});x.t=0;setRow(x,false,w);return `停在「${goalName(h)}」：${w}`}
  if(!setFight()){if(busy){S.goal=null;nextInQueue()}if(!S.act)return '队列做完了'}k=setNow();if(!k)return '队列做完了'}
 if(k.fq){R.fqRan=1;if(R.looped.has(k.o))return '队列做完了（战斗队列设的是从头再来，只算一轮）'}
 if(k.free&&qLocked()){const h=S.queue[0],a=ALLACT[h.id],need=L(a.sk)<aLv(a)?a.sk:'shen';if(!S.act||S.act.sk!==need){const w=lvShort(h.id),x=setSeg({o:h.g,h:h.id});x.t=0;setRow(x,false,w);return `停在「${goalName(h)}」：${w}`}}/* 手上这件不限的事练的正是差的那门：接着练，够级了自动转过去 */
 if(k.free&&!(S.queue.length||(S.pend||[]).length))return `队列做完了；之后是不限次数的「${setSeg(k).n}」，不结算`;
 if(!R.seg){R.seg=setSeg(k);R.warn=''}
 const s=R.seg;tick(STEP);sideTick();goalTick();s.t+=STEP;R.t+=STEP;
 /* 从头再来的一轮做满了：次数归零 */
 if(k.fq){if((k.o.dn||0)<s.dn){s.looped=1;R.looped.add(k.o);setClose()}else s.dn=k.o.dn||0}
 if(S.dead)return '寿尽身死，停在这里';
 if(R.seg&&s.t>=SETCAP){setRow(s,false,'超过 10 天还没做完');R.seg=null;return '有一项超过 10 天还没做完，停在这里'}
 return null}
/* 借离线结算的记法跑一段代码：收获记进这次结算，不弹窗；顺手记下最后一句提醒 */
function setWrap(fn){const R=SETTLE,oL=log;gains=R.gain;GOTOF=R.gl;log=(m,c)=>{if(c==='warn'){R.warn=m;if(/^队列：跳过/.test(m))R.rows.push({n:(m.match(/「(.+?)」/)||[])[1]||'',g:'',t:0,ok:0,why:m.replace(/^队列：/,'')})}oL(m,c)};try{return fn()}finally{gains=null;GOTOF=null;log=oL}}
function settleStart(){if(!TESTMODE||SETTLE||S.dead)return;
 TUNDO.push(JSON.stringify(S));if(TUNDO.length>10)TUNDO.shift();
 SETTLE={rows:[],seg:null,t:0,warn:'',fqRan:0,looped:new Set(),gain:{items:{},xp:{},gold:0},gl:[],stop:0};
 setWrap(()=>{if(!S.act){if(S.queue.length||(S.pend||[]).length){S.goal=null;nextInQueue()}else setFight()}});
 setLoop()}
function setLoop(){const R=SETTLE;if(!R)return;let end=R.stop?'你叫停了':null;
 try{if(!end)setWrap(()=>{const t0=performance.now();while(!end&&performance.now()-t0<80)end=setStep()})}catch(e){console.error(e);end='结算出错：'+(e&&e.message||e)}
 if(!end){const h=`<h3>${setI()} 正在结算</h3><p class="tqbig">${tmTxt(R.t)}</p><p class="tool">${R.seg?`${R.seg.n} · ${R.seg.g} · 这一项 ${tmTxt(R.seg.t)}`:''}</p><div class="acts"><button class="btn" data-tqstop="1">停在这里</button></div>`;
  if($('#tqrun'))$('#tqrun').innerHTML=h;else modal(`<div id="tqrun">${h}</div>`,null,'','');$('#mx').hidden=true;$('#modal').hidden=false;setTimeout(setLoop,0);return}
 setWrap(()=>{if(R.seg){const s=R.seg;if(R.stop){setRow(s,false,'你叫停了');R.seg=null}else setClose()}});
 const g=R.gain;SETTLE=null;tmOf().last={rows:R.rows,t:Math.round(R.t),end};recalc();S.hp=Math.min(S.hp,maxHp());checkDao();force=dirty=true;save();settleShow(g,R.gl)}
function settleShow(g,gl=[]){const L=S.meta.tm&&S.meta.tm.last;if(!L)return;
 const ic=r=>r.mon&&MONM[r.mon]?sprite(MONM[r.mon]):r.ic?icon(...r.ic):icon('slip','#8a8a8a');
 const list=o=>Object.entries(o).map(([k,n])=>`<li>${o===g.items?`${icon(ITEMS[k].ic,ITEMS[k].c)} ${ITEMS[k].n} ×`:`${icon(SK[k].ic,SK[k].c)} ${SK[k].n} +`}${fmt(n)}</li>`).join('');
 modal(`<h3>${setI()} 结算结果</h3><p class="tool">${esc(L.end)}</p><div class="tql">${L.rows.map(r=>`<div class="tqi ${r.ok?'':'no'}"><span class="tqic">${ic(r)}</span><div><b>${r.n}</b><small>${r.g}${r.why?` · ${esc(r.why)}`:''}</small></div><em>${tmTxt(r.t)}</em><i>${r.ok?'✓':'!'}</i></div>`).join('')||'<p class="empty">队列是空的。</p>'}</div>
<div class="tqs"><div>${clockI}<small>这次用时</small><b>${tmTxt(L.t)}</b></div><div>${setI()}<small>总时长</small><b>${tmTxt(S.meta.tm.t)}</b></div></div>
${g?`${loseOffHtml(g.df,L.t)}${gotOff(gl)}${g.gold?`<p>得灵石 ${fmt(g.gold)}</p>`:''}${Object.keys(g.items).length?`<ul class="cols">${list(g.items)}</ul>`:''}${Object.keys(g.xp).length?`<ul class="cols">${list(g.xp)}</ul>`:''}`:''}`,null,'','关闭')}
document.addEventListener('click',e=>{if(SETTLE&&e.target.closest&&e.target.closest('[data-tqstop]'))SETTLE.stop=1});

if(TESTMODE)S.tst=1;
