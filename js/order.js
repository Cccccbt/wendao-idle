/* 出招顺序界面（v0.169.0，规格 32A）
   ordPanel()：招式配置和招式页共用的一排招位，旁边单独一格是基础战法（S.bs，不进顺序）。拖动换序；点一下弹出招式详情（mvinfo.js），左移、右移、再排一次、换招、拿掉都在里面。
   ordBar()：战斗里的一排招位，亮起的是下一招，填满就出手（smoothBars 逐帧推进）。
   规则（招位数、转化、合并、轮到谁）都在 core.js「出招顺序」那一段，这里只管画和改 S.spells。 */
const ORI={
/* 出手用时：钟面 */clk:'<circle cx="12" cy="12.600" r="8.6" fill="#123038" stroke="#8fd8ea" stroke-width="1.9"/><path d="M12 7.800v5l3.400 2.100" fill="none" stroke="#ffd97a" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.700 1.700h4.600" stroke="#8fd8ea" stroke-width="2.100" stroke-linecap="round"/>',
/* 一轮：首尾相接的箭头 */loop:'<path d="M5 13.500a7.200 7.200 0 0 1 12.600-6.200M19 10.500a7.200 7.200 0 0 1-12.600 6.200" fill="none" stroke="#8fe0b0" stroke-width="2.200" stroke-linecap="round"/><path d="M18.900 3.300v5h-5zM5.100 20.700v-5h5z" fill="#8fe0b0"/>',
/* 法位：灵珠 */fa:'<circle cx="12" cy="12" r="7.600" fill="#2c5f96" stroke="#9cd0ff" stroke-width="1.800"/><path d="M8.300 10.600c1-2.300 3-3.200 5-3" stroke="#e6f6ff" stroke-width="1.900" fill="none" stroke-linecap="round"/>',
/* 武位：拳 */wu:'<path d="M5 10.500c0-2 1.200-3 2.800-3 .500-1.200 2.900-1.200 3.500 0 .700-1 2.800-1 3.400.200 1.900-.600 3.800.500 3.800 2.700v4.300c0 3-2.200 5-6 5s-7.500-2-7.500-5.400z" fill="#c8703a" stroke="#ffc79a" stroke-width="1.600" stroke-linejoin="round"/><path d="M8.200 8v3.500M11.600 7.700v3.800M15 8v3.500" stroke="#ffc79a" stroke-width="1.400" stroke-linecap="round"/>',
/* 基础战法：一道起手剑光 */bs:'<path d="M4 20L17.500 4.500l2 .2.200 2L6 20.200z" fill="#f2e2b0" stroke="#a8843a" stroke-width="1.300" stroke-linejoin="round"/><path d="M4.800 14.300l5 5" stroke="#e8c56a" stroke-width="2.400" stroke-linecap="round"/>',
/* 转化：两格叠成一格 */x:'<rect x="3" y="4.500" width="11.500" height="11.500" rx="2.500" fill="#3a2c5c" stroke="#c9a8ff" stroke-width="1.700"/><rect x="9.500" y="9" width="11.500" height="11.500" rx="2.500" fill="#6a48a8" stroke="#e2d0ff" stroke-width="1.700"/>',
/* 合并招位：两格并成一格宽的 */hb:'<rect x="2" y="5" width="20" height="14" rx="3" fill="#5a4312" stroke="#ffd76a" stroke-width="1.900"/><path d="M4.800 12h4.400M19.200 12h-4.400" stroke="#fff0c0" stroke-width="2.200" stroke-linecap="round"/><path d="M8.200 8.600l3.400 3.400-3.400 3.400zM15.800 8.600L12.400 12l3.400 3.400z" fill="#fff0c0"/>',
/* 拆开：一格往两边分 */cut:'<path d="M10 5H5.500A2.500 2.500 0 0 0 3 7.500v9A2.500 2.500 0 0 0 5.500 19H10M14 5h4.500A2.500 2.500 0 0 1 21 7.500v9a2.500 2.500 0 0 1-2.500 2.500H14" fill="none" stroke="#ffd76a" stroke-width="1.900"/><path d="M12 3v18" stroke="#fff0c0" stroke-width="1.900" stroke-dasharray="2.500 2.500"/><path d="M9.800 8.800L6.600 12l3.200 3.200zM14.200 8.800l3.200 3.200-3.200 3.200z" fill="#fff0c0"/>',
/* 排不下 */off:'<circle cx="12" cy="12" r="8.500" fill="#2a2224" stroke="#ff9a8a" stroke-width="1.900"/><path d="M6.300 17.700L17.700 6.300" stroke="#ff9a8a" stroke-width="2"/>',
/* 垫手 */pad:'<path d="M12 3l9.500 17h-19z" fill="#4a3412" stroke="#ffc65a" stroke-width="1.700" stroke-linejoin="round"/><path d="M12 9.500v5M12 17.200v.3" stroke="#ffe6a8" stroke-width="2.200" stroke-linecap="round"/>',
left:'<path d="M14.500 5.500L8 12l6.500 6.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
right:'<path d="M9.500 5.500L16 12l-6.500 6.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>',
copy:'<rect x="4" y="4" width="11" height="11" rx="2.200" fill="none" stroke="currentColor" stroke-width="1.900"/><rect x="9" y="9" width="11" height="11" rx="2.200" fill="var(--pan2)" stroke="currentColor" stroke-width="1.900"/><path d="M14.500 11.800v5.400M11.800 14.500h5.400" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/>',
swap:'<path d="M4 8.500h14M14 4.500l4.200 4-4.200 4M20 15.500H6M10 11.500l-4.200 4 4.200 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
out:'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>',
/* 大招：一道印记，四面放光 */dz:'<path d="M12 1.500l2.600 5.200 5.900-1.200-1.200 5.900L22.500 12l-3.200 2.600 1.200 5.900-5.900-1.200L12 22.500l-2.600-3.200-5.900 1.200 1.200-5.900L1.500 12l3.200-2.600-1.200-5.900 5.900 1.200z" fill="#8a2f1e" stroke="#ffd76a" stroke-width="1.300" stroke-linejoin="round"/><circle cx="12" cy="12" r="4" fill="#ffd76a"/><circle cx="12" cy="12" r="1.700" fill="#fff"/>',
/* 相生：一叶抽芽，顺着往前 */sheng:'<path d="M3 12h12" stroke="#8fe08a" stroke-width="2.800" stroke-linecap="round"/><path d="M13 5.500l7.500 6.500-7.500 6.500z" fill="#8fe08a"/><path d="M5 11q0-6 6-6.500 .300 6-6 6.500z" fill="#c8f5b8"/>',
/* 相克：两刃相撞 */ke:'<path d="M4 4l16 16M20 4L4 20" stroke="#ff8a6a" stroke-width="2.800" stroke-linecap="round"/><path d="M12 5.500l1.900 4.600 4.600 1.900-4.600 1.900-1.900 4.600-1.900-4.600L5.500 12l4.600-1.900z" fill="#ffd9a0"/>',
/* 换系：一环扣一环 */plain:'<rect x="2.500" y="8" width="11" height="8" rx="4" fill="none" stroke="#9fc4d8" stroke-width="2.200"/><rect x="10.500" y="8" width="11" height="8" rx="4" fill="none" stroke="#d3e6ef" stroke-width="2.200"/>',
/* 元素链：五点成环 */ring:'<circle cx="12" cy="12.500" r="7.500" fill="none" stroke="#6d8a86" stroke-width="1.600"/><circle cx="12" cy="4.500" r="3" fill="#f2d36b"/><circle cx="19.600" cy="10" r="3" fill="#6fb8f5"/><circle cx="16.700" cy="19" r="3" fill="#7fd46a"/><circle cx="7.300" cy="19" r="3" fill="#ff7a4a"/><circle cx="4.400" cy="10" r="3" fill="#d9b07a"/>',
/* 专精：同一样叠得高 */deep:'<path d="M12 2.500l8 4-8 4-8-4z" fill="#ffd97a"/><path d="M4 11l8 4 8-4M4 15.500l8 4 8-4" fill="none" stroke="#e8b84a" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"/>',
/* 破绽：护甲裂开一道 */poz:'<path d="M12 2.500l8 3v6q0 7-8 10-8-3-8-10v-6z" fill="#4a3a34" stroke="#e0a890" stroke-width="1.700"/><path d="M13.500 3l-4 7 5 2.500-4.500 9" fill="none" stroke="#ffcf6a" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round"/>',
/* 未通：锁 */lock:'<rect x="5" y="10.500" width="14" height="10" rx="2.200" fill="#8a8f98" stroke="#d3d8de" stroke-width="1.500"/><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3" fill="none" stroke="#d3d8de" stroke-width="2.200"/><path d="M12 14v3" stroke="#22282c" stroke-width="2.200" stroke-linecap="round"/>',
/* 每秒伤害：剑过留数 */dps:'<path d="M4 20L16 8" stroke="#ffb27a" stroke-width="3" stroke-linecap="round"/><path d="M14 4l6 0 0 6-3 2-5-5z" fill="#ffe0b8"/><path d="M13 20h2.500v-3H13zM17 20h2.500v-7H17z" fill="#ff8a5a"/>',
/* 自动排招：三格招位排好，一颗星点拨 */auto:'<rect x="2" y="13.500" width="5.600" height="7.500" rx="1.500" fill="#6fb0f0"/><rect x="9.200" y="13.500" width="5.600" height="7.500" rx="1.500" fill="#f0925a"/><rect x="16.400" y="13.500" width="5.600" height="7.500" rx="1.500" fill="#8fe08a"/><path d="M12 1.500l1.700 3.900 3.900 1.700-3.900 1.700L12 12.700l-1.700-3.900-3.900-1.700 3.900-1.700z" fill="#ffe07a" stroke="#a8843a" stroke-width=".8" stroke-linejoin="round"/>',
/* 自动搭配：一柄剑、一格招位扣在一起，一颗星点拨 */fit:'<path d="M3 21L12.500 11" stroke="#e8f4ff" stroke-width="2.800" stroke-linecap="round"/><path d="M12.300 8.200l3 3L20.500 4l-.8-.8z" fill="#cfe4f5"/><path d="M4.200 16.200l3.800 3.800" stroke="#c9955a" stroke-width="2.200" stroke-linecap="round"/><rect x="13" y="13.500" width="8.500" height="8.500" rx="2" fill="#f0925a" stroke="#ffd9b8" stroke-width="1.200"/><path d="M6 1l1.400 3.300 3.300 1.400-3.300 1.400L6 10.400 4.600 7.100 1.300 5.700l3.300-1.400z" fill="#ffe07a" stroke="#a8843a" stroke-width=".8" stroke-linejoin="round"/>',
/* 木桩：草靶子，横臂、箍绳、靶心 */pile:'<path d="M12 3v18.500" stroke="#8a5a2c" stroke-width="3.200" stroke-linecap="round"/><path d="M4 10.500h16" stroke="#b27a40" stroke-width="3" stroke-linecap="round"/><rect x="7.800" y="6.500" width="8.400" height="11.500" rx="3" fill="#d9b26a" stroke="#8a5a2c" stroke-width="1.400"/><path d="M8 9h8M8 15.500h8" stroke="#8a5a2c" stroke-width="1.300"/><circle cx="12" cy="12.200" r="2.100" fill="#e2574a"/><path d="M8 21.500h8" stroke="#8a5a2c" stroke-width="2" stroke-linecap="round"/>',
/* 撤回：回头的箭头 */undo:'<path d="M5 9.500h9a5 5 0 0 1 0 10H8.500" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/><path d="M9.500 4.500l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>',
/* 占比：一块扇形 */pie:'<circle cx="12" cy="12" r="8.800" fill="#24423e" stroke="#8fd0c0" stroke-width="1.700"/><path d="M12 12V3.200a8.800 8.800 0 0 1 8 12.400z" fill="#ffb27a"/>',
/* 平时斩妖那套：兽爪印上一道剑痕 */osw:'<circle cx="7" cy="8" r="2.300" fill="#d9b07a"/><circle cx="12" cy="5.800" r="2.300" fill="#d9b07a"/><circle cx="17" cy="8" r="2.300" fill="#d9b07a"/><path d="M12 10.500c3.600 0 6 2.600 6 5.400 0 2.500-2.200 3.600-6 3.600s-6-1.100-6-3.600c0-2.800 2.400-5.400 6-5.400z" fill="#b98a5a"/><path d="M3.500 21L20.500 4" stroke="#eaf6ff" stroke-width="2.200" stroke-linecap="round"/>',
/* 打首领和妖王那套：带角的兽首压着王冠 */osb:'<path d="M5 10C1.500 8.500 1.500 4.500 3 2.500c.8 2.800 2.800 3.800 5 4.700zM19 10c3.500-1.500 3.500-5.500 2-7.500-.8 2.800-2.800 3.800-5 4.700z" fill="#f2d9a0"/><path d="M5.500 11.500q0-5 6.500-5t6.500 5l-1.800 6L12 22l-4.700-4.500z" fill="#c8463a"/><path d="M8.200 12l3 1.500-2.800.9zM15.800 12l-3 1.500 2.800.9z" fill="#ffe27a"/><path d="M7.500 6.500l.7-4 2.300 2L12 1.500l1.500 3 2.300-2 .7 4z" fill="#f2b632" stroke="#8a5a1a" stroke-width=".7"/>',
ok:'<path d="M4.500 12.500l5 5L19.500 7" fill="none" stroke="#7fe08a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
/* 参悟：残卷摊开，一点灵光 */canwu:'<path d="M3 14.500q4.500-2 9 0 4.500-2 9 0V21q-4.500-2-9 0-4.500-2-9 0z" fill="#ecd9ae" stroke="#8a4a2a" stroke-width="1.100"/><path d="M12 14.500V21" stroke="#8a4a2a" stroke-width="1"/><circle cx="12" cy="6.500" r="3.400" fill="#ffe27a"/><path d="M12 .8v1.800M6 6.500H4.200M19.800 6.500H18M7.800 2.300l1.200 1.200M16.200 2.300L15 3.500" stroke="#ffd36b" stroke-width="1.400" stroke-linecap="round"/>',
plus:'<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};
const ori=k=>`<svg class="ori" viewBox="0 0 24 24" aria-hidden="true">${ORI[k]}</svg>`;
const ORN={fa:'法位',wu:'武位',bs:'战法'},ORK={fa:'法术',wu:'武技',bs:'基础战法'};
/* 出手用时统一写法：钟面加秒数 */
const spTm=s=>`${ori('clk')}${n2(s)} 秒`;
const ordName=id=>(SPLM[id]||BSM[id]).n,ordTime=id=>SPLM[id]?spT(id):bsIv(BSM[id]),ordIc=id=>moveIcon(SPLM[id]||BSM[id]);
let ordSel=-1,ORPK=null;

const ordX=e=>e.k==='fa'?'转化：法位用完了，两个空武位变成一个法位放它':'转化：武位用完了，两个空法位变成一个武位放它';
/* 合并招位的说明：占几位、直接伤害加多少 */
const hbTip=(n,c)=>`占 ${n} 位，伤害 +${pct(hbM(n)-1)}${c?`\n其中 ${c} 位是转化来的，两个对面空位变一位`:''}`;
const ordOffWhy=e=>e.lk?lockWhy(SPLM[e.id])+'\n留在顺序里先跳过':e.du?'每种辅助招一轮只能排一次，多出来的跳过':`${ORN[e.k]}用完了，也没有两个空着的${ORN[e.k==='fa'?'wu':'fa']}可以转化，这一招不出手\n拿掉前面一招${ORK[e.k]}，它就补上`;
/* 战斗里那一排的悬停；招式配置里点开看详情，不再悬停 */
const ordTip=(e,n)=>{const id=e.id,b=SPLM[id],c=e.k==='fa'?`灵力 ${n2(spPay(b))}`:`战意 ${n2(zyPay(b))}`;return b.aux?`data-tipk="oaux:${e.i}"`:tipA(`${e.on?`第 ${n} 招 · `:''}${b.n}（${ORK[e.k]}）\n出手用时 ${n2(ordTime(id))} 秒 · ${c}${e.x?'\n'+ordX(e):''}${e.on&&e.n>1?'\n'+hbTip(e.n,e.c):''}${e.on?'':'\n'+ordOffWhy(e)}`)};
/* 法位、武位各用了几个 */
/* 两套顺序用下拉切换；正在打的用的是哪套，在名字后面写明 */
const OSN={w:['平时斩妖','osw','斩普通妖兽时用这一套'],b:['打首领和妖王','osb','首领、妖王这类硬仗出场时自动换成这一套，打完换回来']};
function osSel(){const on=S.act&&S.act.sk==='combat',o=k=>{const [n,ic]=OSN[k],same=k==='b'&&!S.os.b;return `<option value="${k}" data-face="${ori(ic).replace(/"/g,'&quot;')}${n}" data-ori="${ic}" data-sub="${on&&S.osl===k?'正在用':same?'还和平时一样':''}"${S.osc===k?' selected':''}>${n}</option>`};
 return `<select class="chip" data-osv="1" data-cls="aos" aria-label="看哪一套出招顺序"${tipA(`出招顺序存两套，基础战法也各选各的\n${OSN.w[0]}：${OSN.w[2]}\n${OSN.b[0]}：${OSN.b[2]}\n首领那套没单独排过时，跟着平时那套走\n熟练度按两套里占的招位合起来分`)}>${o('w')}${o('b')}</select>${on&&S.osl!==S.osc?`<span class="vch y osl"${tipA('正在打的这一场用的是另一套，改这一套不影响眼下')}>${ori(OSN[S.osl][1])}<small>正在用</small>${OSN[S.osl][0]}</span>`:''}`}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.osv===undefined)return;OSV=t.value==='b'?'b':'w';if(OSV==='b')gflag('osb');ordSel=-1;force=dirty=true});
function ordMeters(){const f=ordFree(),cv=ocvN(),row=(k,c0,sk)=>{const k2=opK(k),t=ocvUse(k2)+(cv.k===k2?cv.n:0),g=ocvUse(k)+(cv.k===k?cv.n:0),cap=c0+t-g*2,u=cap-f[k]-(cv.k===k?-cv.n*2:cv.n),seg=c0<Math.min(6,2+S.bt)?LVCAP[c0-2]+1:0;return `<span class="orm o-${k}"${tipA(`${ORN[k]} ${u} / ${cap}${t?`\n其中 ${t} 个是用 ${t*2} 个${ORN[k2]}转化来的`:''}${g?`\n有 ${g*2} 个转化成了 ${g} 个${ORN[k2]}`:''}\n放${ORK[k]}，跟着${SK[sk].n}长${seg?`：${SK[sk].n}到 ${seg} 级再多一个`:''}\n转化：两个挨着的空${ORN[k]}能变成一个${ORN[k2]}\n合并：空着的同类招位能并给一招，那一招变大、伤害更高`)}>${ori(k)}<b>${ORN[k]}</b>${vPips(u,cap)}<em>${u} / ${cap}</em></span>`};
 return `<div class="orms">${osSel()}${row('fa',faSlots(),'fa')}${row('wu',wuSlots(),'ti')}${hbHint()}</div>`}
/* 有空位能并（包括合并过以后新开的）：只提醒，点了打开能并的那招，占几位还是自己选 */
const hbCan=()=>ordOn().filter(e=>spanMax(e)>(e.n||1));
function hbHint(){const l=hbCan();if(!l.length)return '';const D=ordDpsNow(),e=l.reduce((a,x)=>D&&(D.by[x.i]||0)>(D.by[a.i]||0)?x:a,l[0]);
 return `<button class="orm hbh" data-oi="${e.i}" aria-label="空位并给一招，每位伤害 +${pct(ORD.hb)}"${tipA(`空位并给一招，每位伤害 +${pct(ORD.hb)}\n点一招右边的合并按钮并一位；点这里打开「${ordName(e.id)}」，一次选好占几位`)}>${ori('hb')}<b>可合并</b></button>`}
/* 基础战法那一格：不在顺序里，灵力或战意不够时自动打 */
const bsWhy=()=>{const b=curBs();return `基础战法「${b.n}」：不进顺序，不耗灵力\n灵力或战意不够放下一招时打它，攒够了再接着放${b.ty==='fa'?'\n法术类的不攒战意，等战意时换成普通攻击':'\n打中还攒战意'}`};
function ordBsTile(){const b=curBs(),D=ordDpsNow(),sh=D?(D.by.pad||0)/D.d:null;return `<div class="obs"><em>${ori('bs')}基础战法</em><button class="ot o-bs" data-obs="1" aria-haspopup="dialog" aria-label="基础战法 ${b.n}"${tipA(bsWhy()+(sh!=null?`\n占全部伤害 ${pct(sh)}`:''))}><i class="on">${ori('bs')}</i><span class="oic">${ordIc(b.id)}</span><b>${b.n}</b><small>${spTm(bsIv(b))}</small>${sh!=null?`<i class="osh"><i style="width:${(sh*100).toFixed(1)}%"></i></i>`:''}</button></div>`}
function ordTiles(){let n=0;const pl=ordPlan().filter(e=>!e.lk||S.bt>0),f=ordFree(),LK=lianLinks(),D=ordDpsNow(),cv=ocvN(),
 /* 每招右边的合并、拆开；两个空位中间的转化 */sm=(c,a,ic,nm,tip)=>`<button class="osm ${c}" ${a} aria-label="${nm}"${tipA(tip)}>${ori(ic)}</button>`,
 seam=e=>{const n=e.n||1,up=spanNow(e)>n,nm=ordName(e.id);return (up?sm('in','data-ohb="'+e.i+'"','hb','合并一个空位给'+nm,`合并：并进一个空${ORN[e.k]}，占 ${n+1} 位\n伤害 +${pct(hbM(n+1)-1)}`):'')+(n>1?sm('in'+(up?' i2':''),'data-ocf="'+e.i+'"','cut','从'+nm+'拆出一位',`拆开：放回一个空位，${n>2?`还占 ${n-1} 位，伤害 +${pct(hbM(n-1)-1)}`:'不再合并'}`):'')},
 t=pl.map(e=>{if(e.on)n++;const lk=LK[e.i],sh=D&&e.on?(D.by[e.i]||0)/D.d:null;const hb=e.on&&e.n>1,hc=hb&&e.c;return `<button class="ot o-${e.k}${e.x?' ox':''}${hb?' hb':''}${e.on?'':' off'}${e.lk?' lk':''}${ordSel===e.i?' osel':''}"${hb?` style="--n:${e.n}${hc?`;--c:${e.c}`:''}"`:''} data-oi="${e.i}" aria-haspopup="dialog" aria-label="${e.on?`第 ${n} 招 `:'没出手 '}${ordName(e.id)}${hb?`，${hbTip(e.n,e.c).replace('\n','，')}`:''}">${hc?`<i class="ohc o-${opK(e.k)}"${tipA(`${e.c*2} 个空${ORN[opK(e.k)]}转化成 ${e.c} 位并了进来，伤害 +${pct(ORD.hb*e.c)}`)}>${`<u>${ori(opK(e.k))}${ori(opK(e.k))}</u>`.repeat(e.c)}</i>`:''}<i class="on">${e.on?n:ori(e.lk?'lock':'off')}</i>${lk?`<i class="olk k-${lk}">${ori(lk)}</i>`:''}${e.x?`<i class="oxi">${ori('x')}</i>`:''}<span class="oic">${ordIc(e.id)}</span><b>${ordName(e.id)}</b><small>${e.lk?`${ori('lock')}未通`:spTm(ordTime(e.id))}</small>${hb?`<i class="ohb"${tipA(hbTip(e.n,e.c))}>${ori('hb')}×${e.n}</i>`:''}${sh!=null?`<i class="osh"><i style="width:${(sh*100).toFixed(1)}%"></i></i>`:''}</button>${e.on?seam(e):''}`}).join('');
 const hl=gHl('ord')?sgKind(f)||ordHl(f):'',emp=k=>{const n=f[k]-(cv.k===k?cv.n*2:0),k2=opK(k),z=!(cv.n&&cv.k!==k)&&S.spl.some(id=>SPLM[id]&&!SPLM[id].gone&&mvOpen(SPLM[id])&&(SPLM[id].k==='wu'?'wu':'fa')===k2);const t=Array.from({length:Math.max(0,n)},(_,i)=>`<button class="ot emp o-${k}${hl===k&&!i?' gdhl':''}" data-onew="${k}" aria-label="空${ORN[k]}"${tipA(`空${ORN[k]}：点一下选一招${ORK[k]}\n空着不占时间，直接轮到下一招`)}><span class="oic">${ori('plus')}</span><b>${ORN[k]}</b><small>${ori(k)}空</small></button>`);
  /* 两个一对，中间是转化；一对不拆行 */return t.map((h,i)=>!z||i===n-1&&n%2?h:i%2?'':`<span class="otp">${h}${sm('','data-ozh="'+k+'"','x','两个空'+ORN[k]+'转成一个'+ORN[k2],`转化：这两个空${ORN[k]}变成一个${ORN[k2]}\n变好以后能放一招${ORK[k2]}，也能并给一招${ORK[k2]}`)}${t[i+1]}</span>`).join('')};
 /* 转化来的位画在原处，两格宽，换成新类的颜色：空着的能放招、能转回去；已经并给一招的里面是那一招的淡影，大招格右边同时多出一段（ohc） */const two=k=>`<i class="ofr">${ori(k)}${ori(k)}</i>`,
 cz=Array.from({length:cv.n},()=>{const k=opK(cv.k);return `<button class="ot emp cm cz o-${k}" data-onew="${k}" aria-label="转化来的空${ORN[k]}"${tipA(`两个空${ORN[cv.k]}转化成的${ORN[k]}：点一下选一招${ORK[k]}\n也可以并给一招${ORK[k]}`)}>${two(cv.k)}<span class="oic">${ori('plus')}</span><b>${ORN[k]}</b><small>${ori('x')}转化来的</small></button>${sm('in','data-ozb="1"','undo','转回两个'+ORN[cv.k],`转回去：变回两个空${ORN[cv.k]}`)}`}).join(''),
 cm=pl.filter(e=>e.on&&e.c).map(e=>{const k=opK(e.k),nm=ordName(e.id);return `<button class="ot cm o-${e.k}" data-omv="${e.i}" aria-label="两个空${ORN[k]}转化后并给了${nm}"${tipA(`两个空${ORN[k]}转化成一个${ORN[e.k]}，并给了「${nm}」，伤害 +${pct(ORD.hb)}\n在那一招上点拆开，就空出来`)}>${two(k)}<span class="oic">${ordIc(e.id)}</span></button>`.repeat(e.c)}).join('');
 return `<div class="ots" id="ots">${t}${emp('fa')}${cv.k==='wu'?cz:''}${emp('wu')}${cv.k==='fa'?cz:''}${cm}</div>`}
/* 招位下面一行：怎么操作，能按相生排时给一键排好 */
function ordActs(){const q=lianSorted();return `<div class="ora"><p class="orh">${ori('swap')}拖动换先后，点一下看详情、再排一次、换招或拿掉</p>${atBtn()}${aoBtn()}${q&&q.join()!==S.spells.join()?`<button class="chip" data-oact="sheng"${tipA('把法术按金→水→木→火→土排好，相邻的都是相生，环环加倍；武技不动')}>${ori('sheng')}按相生排</button>`:''}</div>`}
/* 一轮下来：用时、耗灵、战意 */
function ordSum(){const l=ordOn();if(!l.length)return `<p class="orh warn">${ori('pad')}一招都没排，战斗里只打「${curBs().n}」</p><div class="orss">${ordDpsChip()}</div>`;
 const o=ordStat(),b=mpBudget(),of=ordPlan().filter(e=>!e.on&&(!e.lk||S.bt>0)),off=of.length,lkn=of.filter(e=>e.lk).length,c=(ic,t,v,tip,cls='')=>`<span class="ors ${cls}"${tipA(tip)}>${ic}<small>${t}</small><b>${v}</b></span>`;
 return `<div class="orss">${ordDpsChip()}${c(ori('loop'),'一轮用时',`${n2(o.t)} 秒`,`${l.length} 招从左到右放完一遍要这么久，再从头来`)}${o.mp.length?c(asi('mp'),'每秒耗灵',n2(b.sp),`每一轮耗灵：\n${b.ls.map(([n,c])=>`${n} ${n2(c)}`).join('\n')}\n战斗中每秒回 ${n2(b.rg)}`)+c(asi('flow'),'放得出',mpCheng(b.out),'灵力见底以后，法术能放出的比例\n不够的时候打一次基础战法，顺序停在原处，攒够了再放',b.out<.995?'warn':''):''}${o.zy?c(asi('zy'),'一轮战意',n2(o.zy),'这一轮的武技总共要的战意\n战意靠基础战法打中、挨打和闪避积累；不够时也先打基础战法'):''}${off?c(ori('off'),'没出手',`${off} 招`,`标灰的招留在顺序里但不出手${off>lkn?`\n招位不够：${off-lkn} 招`:''}${lkn?`\n未通，缺灵根或根骨：${lkn} 招`:''}`,'warn'):''}${ordStyle(c)}</div>`}
/* 这一套走的是哪条路：法术看元素链或专精，武技看破绽或专精 */
function ordStyle(c){let h='';const f=lianEls(),w=wuMens(),A=lianAvg();
 if(A)h+=c(ori('ring'),'元素链',`+${pct(A.m)}`,`${f.length} 系法术，最多接 ${lianMax()} 环，链转起来后法术平均 +${pct(A.m)}\n换一系接一环 +${pct(lianV('ring'))}，顺着相生接的一环 +${pct(lianV('sheng'))}${f.length===5?`\n五环都顺相生时补一击「五行圆转」${A.fin?`，一轮 ${n2(A.fin)} 次`:'，现在的顺序接不满'}`:''}`);
 else if(f.length===1&&deepOn(f[0]))h+=c(ori('deep'),f[0]+'系专精',`上限 +${LIAN.deepC}`,`整个顺序只排${f[0]}系：${SIGN[f[0]][0]}每次多叠 ${LIAN.deepN} 层，层数上限高 ${LIAN.deepC} 层\n再排别的一路就没有了`);
 if(w.length>1)h+=c(ori('poz'),'破绽',`${w.length} 种 +${pct(pozM(w.length))}`,`${w.map(m=>m+'（'+(WUST[m]||{}).n+'）').join('、')}\n妖兽 ${n2(pozT())} 秒里挨过你排的几门武技，武技就多痛几分：${[2,3,4].filter(i=>i<=w.length).map(i=>`${i} 种 +${pct(pozM(i))}`).join('、')}，与先后无关。正在打的这一门也算`);
 else if(w.length===1&&deepOn(w[0]))h+=c(ori('deep'),w[0]+'门专精',`上限 +${LIAN.deepC}`,`整个顺序只排${w[0]}门：${WUST[w[0]].n}每次多叠 ${LIAN.deepN} 层，层数上限高 ${LIAN.deepC} 层\n再排别的一路就没有了`);return h}
/* ---------- 蓝量图、战意图 ----------
   照当前顺序推算 T 秒：满灵开打；放不起就打基础战法、顺序停住，一招没排就一直打它，和 ordGo 同一套规则。
   战意从零攒（首领开场半满）：武类的基础战法打中得一份，挨打 8、闪避 12。挨打、闪避和命中按木桩（dpPile）取平均，和伤害图同一个对手；测试里可以另给一只。
   腿法会改攒战意的快慢：倒地时按挨打算、五件腿铭还出手快三成；倒地后的抗性里失衡叠着，妖兽出手慢（同 wuStack、monRate）。
   返回每一次出手 {t 时刻,d 用时,a/b 灵力前后,za/zb 战意前后,n 名字,w 本该放的招,p 垫手原因,fl 满战意放的} */
const MPT=60;
const ordFoe=()=>{const l=(S.meta||{}).lastFoe;return keTgt()||(MONT[l]<=S.bt?MONM[l]:null)};/* 没在打就按上次打的那只；转世后境界还没到的不提 */
function ordSim(T=MPT,m=dpPile()){/* 特殊装备要看链和交替，借战斗里那几样状态来推，算完放回去 */const sv=[C.ts,C.ln,C.lastFa,S.hp,C.d9,C.ft,C.zx,C.chill,S.mp,C.zy];C.zx=zxNew();C.chill=0;C.d9={};C.ts=tsNew();C.ts.first=1;C.ln=lianNew();C.lastFa=null;try{return ordSim0(T,m)}finally{[C.ts,C.ln,C.lastFa,S.hp,C.d9,C.ft,C.zx,C.chill,S.mp,C.zy]=sv}}
/* 会改灵力、战意、出手快慢的专属妖宝：花多少、多久直接问它们自己的规矩（zxCost、zxWait、zxTime），这里只推寒气、冰封、连击、剑意斩什么时候来，命中和几率取平均 */
function ordZx(m){const z=zxC(),h=(sp,wu)=>m?hitCh(m,!wu,sp.el):1,arm=armed();let q=0,imm=0,mo=0,jy=0;const cut=n=>{if(!arm||!zx('star'))return;jy+=n*(1+mkv('剑','rate'));if(jy>=20){jy=0;zxJyz()}};
 return {cost(sp,c,mp,zy){S.mp=mp;C.zy=zy;return zxWait(sp,c)?Infinity:zxCost(sp,c)},
  /* 一招放完 */cast(sp,t,wu){const p=h(sp,wu);if(!wu&&sp.el==='水'&&!sp.aux){if(zx('frost'))C.chill=Math.min(stCap('水'),C.chill+(WUK.chillN+deepN('水'))*p);else if(zx('dew')&&(q+=(WUK.chillN+deepN('水'))*p)>=stCap('水')&&t>=imm){q=0;imm=t+WUK.frz+(B.frzT||0)+WUK.frzImm;zxFrz()}}
   if(zx('mo')&&!wu&&sp.el==='金'&&!sp.aux){const c=((sp.kw||{}).combo||0)+(splLv(sp.id)>=9||faIdx()>=5?ELKW.金.combo:0);mo+=p*Math.min(1,(c*wk('comboP')+(B.comboUp||0))*(1+mkv('金','rate')+deepN('金')*WUK.deepJin));if(mo>=1){mo--;z.mo=1}}
   if(sp.wq)cut(5*p);zxEnd(sp);/* 雷豹：攒满就必闪一次，闪开比挨打多得的战意按原来会挨打的几率补上 */if(zx('dodge')&&m&&z.dg>=ZXV.dodge.n){z.dg=0;return 4*monCh(m)*tsZy()}return 0},
  pad(b){if(b.jy)cut(b.jy*(m?hitCh(m,false,''):1))},gap:zxGap}}
function ordSim0(T,m){const l=ordOn(),mx=maxMp(),rg=mpRegen(true),zx0=zyMax(),ch=m?monCh(m):0,zr=(m?(ch*8+(1-ch)*12)/m.spd:0)*tsZy(),o=[],full=(S.zyStrat||'now')==='full';
 const zg=b=>{if(b.ty==='fa')return 0;const h=m?1-Math.pow(1-hitCh(m,false,''),b.hits||1):1;return h*(10+bodyIdx()*2)*b.iv/2.4*ORD.zyg*(b.zym||1)*(bsLv(b.id)>=6?1.25:1)*tsZy()};
 const zMax=stCap('腿'),slo=Math.max(.25,1-wk('shiheng')*zMax);const ZQ=ordZx(m);let xc=0,q=0,qv=0,t=0,mp=mx,zy=m&&m.boss?zx0*.5:0,i=0,bur=false,dn=0,di=0,tf=0,sl=false,zn=0,zb=0;const bk=m&&m.boss?WUK.ccBoss:1,kd=(wk('down')+(B.downT||0)+mkv('腿','cap'))*bk,ki=WUK.downImm*(1-mkv('腿','rate'))+kd,fast=r5('腿')?1.3:1;
 while(t<T&&o.length<400){C.ft=t;const e=l[i%l.length]||{i:'pad',k:''},no=!e.k,sp=no?null:SPLM[e.id];
  if(sp&&sp.cc&&ccSealed(sp.cc,2)){if(l.every(x=>SPLM[x.id].cc&&ccSealed(SPLM[x.id].cc,2)))break;i++;continue}
  let c=e.k==='fa'?spPay(sp)*(q>0?1-qv:1)*tsCost('fa',sp):0,hx=0;/* 火灵心：灵力不够就扣气血放（推算里当气血够） */if(mp<c&&zx('blood')&&zxFire(sp)&&t>=xc){c=mp;hx=1;xc=t+ZXV.blood.cd}let z=e.k==='wu'?zyPay(sp)*tsCost('wu',sp):0;if(e.k==='fa')c=ZQ.cost(sp,c,mp,zy);else if(e.k==='wu')z=ZQ.cost(sp,z,mp,zy);let p='';
  if(mp<c)p='mp';else if(e.k==='wu'){if(full&&!bur){if(zy>=zx0)bur=true;else p='zy'}if(!p&&zy<z){bur=false;p='zy'}}
  const a=mp,za=zy,fl=!p&&e.k==='wu'&&zy>=zx0;let d,pb=null;if(p||no){if(p==='mp')C.ts.pad=1;pb=padBs(p);d=bsIv(pb);ZQ.pad(pb);zy=Math.min(zx0,zy+zg(pb))}else{mp-=c;zy-=z;d=zxTime(sp,spT(e.id)*tsTime(e.k,sp));zy=Math.min(zx0,zy+ZQ.cast(sp,t,e.k==='wu'));if(lianSp(e.id)&&lianStep(C.ln,sp.el).fin&&B.ts_hunyuan)mp=Math.min(mx,mp+mx*tv('ts_hunyuan'));tsAfter(e.k,sp);if(q>0){q--;d*=1-qv}if(sp.aux==='mp')mp=Math.min(mx,mp+mx*auxV(sp));if(sp.aux==='cd'){q=sp.n2;qv=auxV(sp)}i++;
   /* 怒涛连拳：拳法变快变省，每次崩解再续几秒 */if(sp.d9==='拳')C.d9.quan=t+BAL.d9.拳.t;else if(m&&sp.men==='拳'){zn+=hitCh(m,false,'')*(1+deepN('拳'));if(zn>=stFull('拳',WUK.beng0,zb)){zn=0;zb++;if(d9A('quan'))C.d9.quan+=BAL.d9.拳.ext}}if(m&&sp.men==='腿'){if(t>=di&&wk('down')){dn=t+kd+(tf++?0:mkv('腿','pre')*bk);di=t+ki}else if(t>=dn)sl=true}}
  if(t<dn)d/=fast;const r=t<dn?8/m.spd*tsZy():zr*(sl?slo:1);
  o.push({i:e.i,t,d,r,a,b:mp,za,zb:zy,n:pb?pb.n:sp.n,w:p?sp.n:'',p,fl,hx});t+=d;ZQ.gap(d);mp=Math.min(mx,mp+rg*d);zy=Math.min(zx0,zy+r*d);if(t>=di)sl=false}
 return {o,T,mx,rg,zx:zx0,zr,m}}
/* 一张图：k 是 mp（灵力）或 zy（战意） */
function ordCurve(k,R,last,old){const {o,T,m}=R,mp=k==='mp',mx=mp?R.mx:R.zx,A=mp?'a':'za',B=mp?'b':'zb',N=mp?'灵力':'战意',X=t=>(Math.min(T,t)/T*100).toFixed(2),Y=v=>((1-v/mx)*100).toFixed(2);
 const pt=[];o.forEach(c=>{const rg=mp?R.rg:c.r;pt.push([c.t,c[A]],[c.t,c[B]]);const e=Math.min(c.d,T-c.t);if(rg>0&&(mx-c[B])/rg<e)pt.push([c.t+(mx-c[B])/rg,mx]);pt.push([c.t+e,Math.min(mx,c[B]+rg*e)])});
 const oL=old?old.o.flatMap(c=>{const e=Math.min(c.d,T-c.t),rg=mp?old.rg:c.r,om=mp?old.mx:old.zx;return [[c.t,c[A]],[c.t,c[B]],[c.t+e,Math.min(om,c[B]+rg*e)]]}).map(([t,v])=>X(t)+','+((1-v/(mp?old.mx:old.zx))*100).toFixed(2)).join(' '):'';
 const L=pt.map(([t,v])=>X(t)+','+Y(v)).join(' '),low=o.filter(c=>c.p===k),f=low[0],n=o.length,mn=Math.min(...o.map(c=>c[B])),fl=o.filter(c=>c.fl).length;
 const K=(ic,t,v,tip,cls='')=>`<span class="ors ${cls}"${tipA(tip)}>${ic}<small>${t}</small><b>${v}</b></span>`;
 const how=mp?`照现在的顺序推算：满灵开打，${T} 秒里灵力怎么变\n每秒回 ${n2(R.rg)}`:`照现在的顺序推算：${T} 秒里战意怎么攒、怎么花，${m&&m.boss?'打首领开场就有一半':'从零攒起'}\n武类的基础战法打中会攒${m?`；按本境界妖兽的出手快慢，挨打和闪避平均每秒再攒 ${n2(o.reduce((a,c)=>a+c.r*c.d,0)/o.reduce((a,c)=>a+c.d,0))}`:'；挨打、闪避也会攒，选了妖兽才算得进来'}`+(old?'\n淡色虚线是换顺序之前的':'');
 return sgNote(k)+`<div class="omp k-${k}${sgAt(k)?' sgh':''}${last?'':' nx'}"><div class="orss"><b class="omt"${tipA(how)}>${asi(k)}${mp?'蓝量图':'战意图'}</b>${f?K(ori('pad'),'第一次不够',`${n2(f.t)} 秒`,`轮到「${f.w}」时${!mp&&(S.zyStrat||'now')==='full'?'战意还没攒满':N+'不够'}，先打基础战法\n图底红色的小段就是打它的时候`,'warn')+K(ori('bs'),'打战法',`${low.length} / ${n} 次`,`${T} 秒里出手 ${n} 次，有 ${low.length} 次是等${N}时打的战法`,'warn'):K(asi(k),'最低剩',fmt(Math.round(mn)),`${T} 秒里${N}一直够用，最低剩 ${fmt(Math.round(mn))}`)}${!mp&&fl?K(asi('zy'),'满战意放',`${fl} 次`,'战意满的时候放出的武技：伤害 +'+pct(WUK.zyFull)+'，状态多叠两层'):''}</div>
<div class="omg"><i class="omy">${fmt(mx)}</i><i class="omy z">0</i><div class="omc" role="img" aria-label="${T} 秒${N}曲线，${f?`第 ${n2(f.t)} 秒第一次不够`:'一直够用'}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="omr" d="M0 50H100M25 0V100M50 0V100M75 0V100"/>${oL?`<polyline class="old" points="${oL}"/>`:''}<polygon points="0,100 ${L} ${X(pt[pt.length-1][0])},100"/><polyline points="${L}"/></svg>${o.map(c=>`<i class="omb${c.p===k?' lo':''}" style="left:${X(c.t)}%;width:${(X(c.t+c.d)-X(c.t)).toFixed(2)}%"${tipA(`第 ${n2(c.t)} 秒 · ${c.p?`${c.n}（${c.p==='mp'?'灵力':'战意'}不够放「${c.w}」）`:c.n}${!mp&&c.fl?'（满战意）':''}${mp&&c.hx?'（火灵心扣气血放的）':''}\n${N} ${fmt(Math.round(c[A]))}${Math.round(c[A])!==Math.round(c[B])?` → ${fmt(Math.round(c[B]))}`:''}`)}></i>`).join('')}</div>${last?`<div class="omx">${[0,15,30,45,60].map(t=>`<i style="left:${t/T*100}%">${t}${t===60?' 秒':''}</i>`).join('')}</div>`:''}</div></div>`}
function ordMp(){const l=ordOn(),f=l.some(e=>e.k==='fa'),w=l.some(e=>e.k==='wu');const R=ordSim();if(!R.o.length)return '';const q=dpOld(),old=q&&q.sim&&q.sim.o.length?q.sim:null,f0=old&&old.o.some(c=>c.a!==c.b),w0=old&&old.o.some(c=>c.za>c.zb);return `<div class="omps">${ordDmg(R)+ordHp(R,!f&&!w,q&&q.hp)+(f?ordCurve('mp',R,!w,f0?old:null):'')+(w?ordCurve('zy',R,1,w0?old:null):'')}</div>`}
const ordPanel=()=>ordV(ordPanel0),ordPanel0=()=>`<div class="ord">${ordMeters()}${sgNote('top')}<div class="otr">${lianEls().length?lianRing():''}${ordTiles()}${ordBsTile()}</div>${ordActs()}${sgNote('chg')}${ordSum()}${S.view==='combat'?'':ordMp()}</div>`;
/* 斩妖页的四张图放在「战况」（v0.183.0）；招式页，秘境、妖王页的招式配置没有战况，仍跟在招位下面 */
const ordMaps=()=>{const h=ordMp();return h&&`<div class="cfg zkt">${h}</div>`};

/* 玩家亲手排进过一招（入门引导第 14 步看这个），换先后、换招不算 */
const ordUsed=()=>gc0('ord')>0,ordMine=()=>{if(!ordUsed())gflag('ord')};
/* 上手引导教元素链、辅助法术亮法位，教破绽亮武位；没空位就不亮 */
const sgKind=f=>{const n=sgNow();if(!n)return '';const k=n.g.k==='poz'?'wu':'fa';return f[k]>0?k:'-'};
/* 引导亮哪一种空格：先找学了还没排的招，没有就挑能再排一次的 */
function ordHl(f){const l=k=>S.spl.filter(id=>SPLM[id]&&!SPLM[id].gone&&mvOpen(SPLM[id])&&(SPLM[id].k==='wu'?'wu':'fa')===k),K=['fa','wu'].filter(k=>f[k]>0&&l(k).length);return K.find(k=>l(k).some(id=>!S.spells.includes(id)))||K[0]||''}
/* ---------- 改顺序 ---------- */
function ordMove(i,j){const l=[...S.spells],n=[...spnL()],[x]=l.splice(i,1),[y]=n.splice(i,1);if(j>i)j--;l.splice(j,0,x);n.splice(j,0,y);ordSet(l,0,n);return j}
/* 设第 i 招占几位（1～本侧还空着的，加上对面空位的一半） */
const opK=k=>k==='fa'?'wu':'fa',spanMax=e=>{if(!e.on||!hbOk(e.id))return 1;const f=ordFree();return (e.n||1)+Math.max(0,f[e.k])+Math.max(0,Math.floor(f[opK(e.k)]/2))};
/* 不再转化的话最多能占几位：本侧空位，加上已经转好还空着的 */
const spanNow=e=>{if(!e.on||!hbOk(e.id))return 1;const v=ocvN();return (e.n||1)+Math.max(0,ordFree()[e.k]-(v.k===e.k?v.n*2:0))+(v.k!==e.k?v.n:0)};
/* 只用本侧空位最多能占几位；再往上就要转化对面的空位，两个变一位 */
const spanOwn=e=>(e.n||1)-(e.c||0)+Math.max(0,ordFree()[e.k]);
/* 老存档升到 v0.193：一招都没合并过、又有空位的，替他把空位并给直接伤害占比最大的那一招，只做一次，写进变更说明 */
function hbUp(){if(!S.hbq)return;delete S.hbq;const l=hbCan();if(!l.length||ordOn().some(e=>e.n>1))return;const by={};for(let i=0;i<4;i++){const r=dpFight(i*7919+17);if(r)for(const k in r.by)by[k]=(by[k]||0)+r.by[k]}
 const e=l.reduce((a,x)=>(by[x.i]||0)>(by[a.i]||0)?x:a,l[0]),n=[...spnL()],m=spanMax(e);n[e.i]=m;S.spn=n;recalc();const c=(ordPlan().find(x=>x.i===e.i)||{}).c||0,t=`你的空招位已经替你并给「${ordName(e.id)}」：占 ${m} 位，伤害 +${pct(hbM(m)-1)}${c?`，其中 ${c} 位是用 ${c*2} 个空${ORN[opK(e.k)]}转化来的`:''}。只替你并这一次，想改就到「招式配置」点这一招上的拆开按钮，转化的位也能转回去。`,N=S.meta.migNote;if(N&&!N.shown)N.rows.push(['0.193.0',t,1,'hb']);else log(t,'good')}
/* 占几位变小时，拆出来的转化位先空着，不马上变回去 */
function ordSpan(i,v){const n=[...spnL()],e=ordPlan().find(x=>x.i===i),k=opK(e&&e.k),c=e&&e.c||0;n[i]=Math.max(1,v|0);ordSet([...S.spells],0,n);const e2=ordPlan().find(x=>x.i===i),d=c-(e2&&e2.c||0),z=ocvN();if(d>0&&(!z.n||z.k===k))ocvSet(k,z.n+d);if(v>1)ordMine()}
/* 转化：两个空着的 k 变成一个对面的位；ordBack 转回去 */
function ordConv(k){const z=ocvN();if(z.n&&z.k!==k||ordFree()[k]-z.n*2<2)return;ocvSet(k,z.n+1);force=dirty=true}
function ordBack(){const z=ocvN();ocvSet(z.k,z.n-1);force=dirty=true}
function ordAct(a){if(a==='sheng'){const q=lianSorted();if(q)ordSet([...q],0,q.sn);return}const i=ordSel,id=S.spells[i];if(id===undefined)return;
 if(a==='l'&&i>0)ordSel=ordMove(i,i-1);else if(a==='r'&&i<S.spells.length-1)ordSel=ordMove(i,i+2);
 else if(a==='dup'){ordMine();const l=[...S.spells],n=[...spnL()];l.splice(i+1,0,id);n.splice(i+1,0,1);ordSet(l,0,n);ordSel=i+1}
 else if(a==='out'){ordSet(S.spells.filter((_,k)=>k!==i),0,spnL().filter((_,k)=>k!==i));ordSel=-1}
 else if(a==='swap')ordPick(SPLM[id].k==='wu'?'wu':'fa',i)}
/* 从招式页直接排进来：放在末尾 */
function ordAdd(id){const w=ordCan(id);if(w&&w!=='x')return;ordSet([...S.spells,id],0,[...spnL(),1]);ordMine()}
/* 选中一种基础战法 */
function bsSet(id){if(S.bs===id)return;dpMark();S.bs=id;osSync();recalc();force=dirty=true}
/* 选招窗口：at 不为空是把那一格换掉，否则补一个空招位 */
function ordPick(k,at){ORPK={k,at};
 if(k==='bs'){const lk=BASIC.filter(b=>!bsHas(b.id)&&(!b.adv||bsHas(b.adv))&&({b_yujian:1,pojunj:1}[b.id]||0)<=S.bt),cur=curBsId();
  modal(`<h3>${ori('bs')} 选一种基础战法</h3><p class="orh">${ori('pad')}灵力或战意不够放下一招时打它，不耗灵力，只能选一种</p><div class="sll2">${BASIC.filter(b=>bsHas(b.id)&&(mvOpen(b)||S.bt>0)).sort((a,b)=>mvOpen(b)-mvOpen(a)).map(b=>slCard({...bsCardO(b.id),cur:b.id===cur,attr:mvOpen(b)?`data-opk="${b.id}"`:'disabled',right:!mvOpen(b)?ori('lock'):b.id===cur?'在用':'选用'})).join('')}</div>${lk.length?`<p class="sk2">未领悟</p><div class="sll2 lkd">${lk.map(b=>slCard({...bsCardO(b.id),attr:'disabled',right:'未得'})).join('')}</div>`:''}`);return}
 const rest=S.spells.filter((_,j)=>j!==at),fit=id=>{const l=[...rest];l.splice(at==null?l.length:at,0,id);const e=ordPlan(l).find(x=>x.i===(at==null?l.length-1:at));return e&&e.on?(e.x?'x':''):null};
 const cur=at==null?null:S.spells[at],L=S.spl.filter(id=>SPLM[id]&&!SPLM[id].gone&&mvOpen(SPLM[id])).sort((a,b)=>splDmg(SPLM[b])/spT(b)-splDmg(SPLM[a])/spT(a)).map(id=>[id,fit(id),SPLM[id].k==='wu'?'wu':'fa']),nIn=id=>S.spells.filter(z=>z===id).length;
 const card=([id,x])=>{const n=nIn(id),o=spCardO(id);return slCard({...o,cur:id===cur,attr:`data-opk="${id}"`,right:id===cur?'在用':x==='x'?'转化放':n?`已排 ${n} 次`:'选用'})};
 const A=L.filter(e=>e[2]===k&&e[1]!=null),X=L.filter(e=>e[2]!==k&&e[1]!=null),K=S.bt>0&&at==null?S.spl.filter(id=>SPLM[id]&&!SPLM[id].gone&&!mvOpen(SPLM[id])&&(SPLM[id].k==='wu'?'wu':'fa')===k):[];
 modal(`<h3>${ori(k)} ${at==null?`选一招${ORK[k]}`:`换掉「${ordName(cur)}」`}</h3><div class="sll2">${A.map(card).join('')||`<p class="empty">还没有${ORK[k]}可用。</p>${SLOTHINT.sp||''}`}${X.length?`<p class="sk2">${at==null&&X[0][1]==='x'?`${ori('x')} 转化：两个空${ORN[k]}变成一个位，放一招${ORK[k==='fa'?'wu':'fa']}`:`${ori(k==='fa'?'wu':'fa')} ${ORK[k==='fa'?'wu':'fa']}`}</p>${X.map(card).join('')}`:''}${K.length?`<p class="sk2">${ori('lock')} 未通：缺灵根或根骨</p>${K.map(id=>slCard({...spCardO(id),attr:'disabled',right:ori('lock')})).join('')}`:''}</div>`)}
function ordPicked(id){const {k,at}=ORPK||{};$('#modal').hidden=true;if(k==='bs'){bsSet(id);return}if(at==null)ordMine();
 if(at==null)ordAdd(id);else ordSet(S.spells.map((x,j)=>j===at?id:x),0,[...spnL()])}
/* 点击统一入口，ui.js 的点击分派先问这里 */
/* 战斗里那一排点开的是正在用的那套，界面也跟着翻到它 */function ordClick(d){if(d.cdi!==undefined||d.obs==='2')OSV=S.osl;return ordV(()=>ordClick0(d))}
function ordClick0(d){if(d.at!==undefined)atClick(d.at);else if(d.ao!==undefined)aoClick(d.ao);else if(d.obs!==undefined)mvdOpen('bs',+d.obs>1);else if(d.oi!==undefined)mvdOpen(+d.oi);else if(d.omv!==undefined)mvdOpen(d.omv==='bs'?'bs':+d.omv,MVD&&MVD.f);else if(d.onew)ordPick(d.onew,null);else if(d.ohb!==undefined)ordSpan(+d.ohb,spanAt(+d.ohb)+1);else if(d.ocf!==undefined)ordSpan(+d.ocf,spanAt(+d.ocf)-1);else if(d.ozh)ordConv(d.ozh);else if(d.ozb)ordBack();else if(d.oact==='bs')ordPick('bs',null);else if(d.oact){const k=d.oact;ordAct(k);if(MVD&&k!=='sheng'&&k!=='swap'){if(k==='out')$('#modal').hidden=true;else MVD.i=ordSel;mvdSync()}force=true}else if(d.opk){ordPicked(d.opk);force=true}else if(d.oadd){ordAdd(d.oadd);force=true}
 else if(d.ocfg){$('#modal').hidden=true;S.view='combat';cSec='cfg';S.cfgTab='zs';force=true}else if(d.cdi!==undefined)mvdOpen(+d.cdi,1);else return false;return true}

/* ---------- 拖动：鼠标一移就拖，手指按住三分之一秒再拖，免得挡住上下滑 ---------- */
{let D=null,skip=0,tm=0;const tiles=()=>[...document.querySelectorAll('#ots .ot[data-oi]')];
const clear=()=>tiles().forEach(t=>t.classList.remove('ib','ia'));
const at=(x,y)=>{const o=D.r;if(x>o.left&&x<o.right&&y>o.top&&y<o.bottom)return null;let b=null,bd=1e9;for(const t of tiles()){if(t===D.el)continue;const r=t.getBoundingClientRect(),dy=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0,dx=Math.abs(x-(r.left+r.width/2)),v=dy*50+dx;if(v<bd){bd=v;b=[t,x>r.left+r.width/2]}}return b};
const lift=()=>{if(!D||D.on)return;D.on=true;D.el.classList.add('drag');document.body.classList.add('ordg');if(navigator.vibrate&&D.touch)navigator.vibrate(12)};
const end=drop=>{clearTimeout(tm);if(!D)return;const d=D;D=null;if(!d.on)return;clear();d.el.classList.remove('drag');d.el.style.transform='';document.body.classList.remove('ordg');skip=performance.now();
 if(drop&&d.to){const i=+d.el.dataset.oi,j=+d.to[0].dataset.oi+(d.to[1]?1:0);if(j!==i&&j!==i+1){ordV(()=>ordMove(i,j));ordSel=-1}force=dirty=true}};
document.addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('#ots .ot[data-oi]');if(!el||e.button)return;D={el,r:el.getBoundingClientRect(),x:e.clientX,y:e.clientY,touch:e.pointerType!=='mouse',on:false};if(D.touch)tm=setTimeout(lift,320)});
document.addEventListener('pointermove',e=>{if(!D)return;const dx=e.clientX-D.x,dy=e.clientY-D.y;if(!D.on){if(Math.hypot(dx,dy)<7)return;if(D.touch){clearTimeout(tm);D=null;return}lift()}
 D.el.style.transform=`translate(${dx}px,${dy}px) scale(1.06)`;clear();const t=at(e.clientX,e.clientY);D.to=t;if(t)t[0].classList.add(t[1]?'ia':'ib')});
document.addEventListener('touchmove',e=>{if(D&&D.on)e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(D&&D.touch)e.preventDefault()});
document.addEventListener('pointerup',()=>end(true));document.addEventListener('pointercancel',()=>end(false));
document.addEventListener('click',e=>{if(performance.now()-skip<80){e.stopPropagation();e.preventDefault()}},true)}

/* ---------- 战斗里的指针 ---------- */
function ordBar(){const l=ordOn();return sgNote('ring')+`<div class="cdw">${lianMax()?lianRing(1):''}<div class="cdr${l.length>7?' cp':''}">${l.map((e,j)=>`<button class="cdi o-${e.k}${e.x?' ox':''}${e.n>1?' hb':''}"${e.n>1?` style="--n:${e.n-(e.c||0)}"`:''} data-cdi="${e.i}" id="cdi${j}" ${ordTip(e,j+1)} aria-label="${ordName(e.id)}">${ordIc(e.id)}<i class="cdm" id="cdm${j}"></i>${e.x?`<i class="oxi">${ori('x')}</i>`:''}${e.n>1?`<i class="ohb">${ori('hb')}×${e.n}</i>`:''}<em>${ordName(e.id)}<small>${spTm(ordTime(e.id))}</small></em><b id="cds${j}"></b></button>`).join('')||`<p class="orh warn">${ori('pad')}没排招式</p>`}<button class="cdi o-bs cbs" data-obs="2" id="cdib"${tipA(bsWhy())} aria-label="基础战法 ${curBs().n}">${ordIc(curBsId())}<i class="cdm" id="cdmb"></i><em>${curBs().n}<small>${ori('pad')}不够时打</small></em></button></div></div>`}
/* 逐帧：下一招那一格从下往上填满就出手；放不起时亮橙边，写明缺什么 */
function ordTick(e){lianLive();const l=ordOn(),pz=C.pfz>0,left=Math.max(0,C.ow-(pz?0:e)),p=clamp(1-left/(C.ol||1),0,1),i=l.length?C.oi%l.length:-1,now=performance.now(),cur=l[i],pad=C.pad;
 const wt=document.getElementById('pt');if(wt)wt.style.width=p*100+'%';
 const tn=$('#pbsn');if(tn){const t=(pad==='mp'?'灵力不够，先打'+(BSM[C.bsCur]||curBs()).n:pad==='zy'?'战意不够，先打'+(BSM[C.bsCur]||curBs()).n:cur?'下一招 '+ordName(cur.id):curBs().n)+(pz?' · 被制住':'');if(tn.textContent!==t)tn.textContent=t;$('#pbst').textContent=pz?'暂停':left.toFixed(2)+'秒'}
 {const el=document.getElementById('cdib'),on=pad&&pad!=='';if(el){const c='cdi o-bs cbs'+(on||!l.length?' cur':'');if(el.className!==c)el.className=c;document.getElementById('cdmb').style.height=!l.length?(1-p)*100+'%':'0'}}
 l.forEach((x,j)=>{const el=document.getElementById('cdi'+j);if(!el)return;const on=j===i;const c='cdi o-'+x.k+(x.x?' ox':'')+(on?' cur':'')+(pz?' pz':'')+(on&&pad==='mp'?' nomp':'')+(on&&pad==='zy'?' nozy':'')+(C.oF&&C.oF[0]===x.i&&now-C.oF[1]<350?' flash':'');if(el.className!==c)el.className=c;
  document.getElementById('cdm'+j).style.height=on?(1-p)*100+'%':'0';const s=on?(pz?'制':left.toFixed(1)):'',b=document.getElementById('cds'+j);if(b.textContent!==s)b.textContent=s})}
