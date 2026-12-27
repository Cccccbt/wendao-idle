/* ===================== 特殊装备与共鸣两侧（v0.172.0，规格 32C） =====================
   特殊装备：五十件，每境界十件，每件一条固定效果，写在 fx 里的 ts_ 键上（data.js 的 TSL、TSV）；随身就有，不随品质变。
   每件归一个流派，只有出招顺序真的是那个流派时才起作用（tsUp）：
     dan 单系＝法术只排一系；lian 元素链＝法术排了两系以上；men 单门＝武技只排一门；poz 破绽＝武技排了两门以上；jian 兼修＝法术武技都有；all 通用。
   共鸣：法、武两侧各自挑一种（reso）。法侧是同系（同一系铭三件、五件）或五行（铭了几种不同的系），武侧是同门或四门。 */
const TSUP={dan:()=>lianEls().length===1,lian:()=>lianEls().length>1,men:()=>wuMens().length===1,poz:()=>wuMens().length>1,jian:()=>lianEls().length>0&&wuMens().length>0,all:()=>true};
const tsUp=s=>TSUP[s](),ts=k=>!!B[k]&&tsUp(TSM[k].sc),tv=k=>TSV[k];
/* 单系、单门修的是哪一路 */
const tsPath=k=>FA5.includes(k)?lianEls()[0]===k&&lianEls().length===1:wuMens()[0]===k&&wuMens().length===1;
/* 战斗中的零碎：n 同系连放几招，l 上一招是法是武，pm 上一招武技的门，cd 各件的间隔，以及等着用掉的几样 */
const tsNew=()=>({n:0,l:'',pm:'',wn:0,cd:{}}),tsC=()=>C.ts=C.ts||tsNew();
/* 有间隔的效果：到时候了就记下这一次并返回真 */
const tsCd=(k,s)=>{const c=tsC().cd,t=S.time;if(c[k]!=null&&t<c[k]&&c[k]-t<=s)return false;c[k]=t+s;return true};
/* ---------- 招牌触发（灼爆、冰封、毒满、凝盾、连击、崩解、破甲满、倒地、剑意斩） ---------- */
function tsSig(p){if(!C.mon||!P9.includes(p)||!tsPath(p))return;if(p==='掌'&&wsOf('掌')<stCap('掌'))return;const c=tsC();c.sig=C.ft||0;
 if(FA5.includes(p)){if(ts('ts_ninghua')&&tsCd('nh',TSV.cd.nh))c.nh=1;if(ts('ts_taiyi')&&tsCd('ty',TSV.cd.ty))c.ty=1}
 else{if(ts('ts_liefeng')&&tsCd('lf',TSV.cd.lf))C.zy=Math.min(zyMax(),(C.zy||0)+tv('ts_liefeng'));if(ts('ts_zhenyue')&&tsCd('zy',TSV.cd.zy))c.zc=1;if(ts('ts_pojun')&&tsCd('pj',TSV.cd.pj))c.pj=1}}
/* 招牌正热：刚触发过不久 */
const tsHot=()=>{const c=tsC();return c.sig!=null&&(C.ft||0)-c.sig<TSV.hot};
/* 招牌整档加强：崩山护腕（本门）、百裂冠（妖兽身上三种伤时，各门都加） */
const tsSg=p=>!MENS.includes(p)?0:(B.ts_bengshan&&tsPath(p)?tv('ts_bengshan'):0)+(B.ts_bailie&&wuMens().length>1&&pozN()>=3?tv('ts_bailie'):0);
/* ---------- 出一招要花多少、多久 ---------- */
/* 又快又省的几件：灵力、战意常常不够，只快不省等于没用 */
function tsBrisk(k,sp){const c=tsC();let m=1;
 if(k==='fa'){if(B.ts_sancai&&ts('ts_sancai')&&C.ln&&C.ln.r.length>=3)m*=1-tv('ts_sancai');if(B.ts_guiyi&&ts('ts_guiyi')&&(MKC[sp.el]||0)>=SLOTS.length)m*=1-tv('ts_guiyi')}
 else if(k==='wu'&&ts('ts_luanpi')&&c.pm&&c.pm!==sp.men)m*=1-tv('ts_luanpi');return m}
function tsCost(k,sp){const c=tsC();let m=tsBrisk(k,sp);
 if(k==='fa'){if(B.ts_wuqi&&ts('ts_wuqi'))m*=1-tv('ts_wuqi')*FA5.filter(p=>MKC[p]).length;if(c.pad&&ts('ts_xuduan'))m*=1-tv('ts_xuduan');if(c.l==='wu'&&ts('ts_bingdi'))m*=1-tv('ts_bingdi')}
 else{if(ts('ts_qianchui'))m*=1-Math.min(3,c.wn)*tv('ts_qianchui');if(c.l==='fa'&&ts('ts_bingdi'))m*=1-tv('ts_bingdi')}return m}
const tsTime=(k,sp)=>(tsC().first&&ts('ts_xianshou')?1-tv('ts_xianshou'):1)*tsBrisk(k,sp);
/* 出完一招记账 */
function tsAfter(k,sp){const c=tsC();c.first=0;if(k==='fa'){c.n=C.lastFa===sp.el?c.n+1:1;C.lastFa=sp.el;c.l='fa';c.pad=0;if(B.ts_guiyuan&&ts('ts_guiyuan')&&tsHot())S.hp=Math.min(maxHp(),S.hp+maxHp()*tv('ts_guiyuan'))}else if(k==='wu'){c.wn=c.pm===sp.men?c.wn+1:0;c.pm=sp.men;c.l='wu'}}
/* ---------- 一招打出去之前：伤害、暴击 ---------- */
function tsHit(k,sp,kw,ln){const c=tsC();let m=1;if(c.l&&c.l!==k&&ts('ts_yinyang'))m*=1+tv('ts_yinyang');
 if(k==='fa'){if(!FA5.includes(sp.el))return m;if(c.nh){c.nh=0;m*=1+tv('ts_ninghua')}if(ts('ts_shouyi')&&c.n>=2)m*=1+tv('ts_shouyi');if(ts('ts_yiqi')&&tsHot())m*=1+tv('ts_yiqi');
  if(B.ts_chunyang&&ts('ts_chunyang')&&MKC[sp.el]&&Object.keys(MKC).length===1)m*=1+tv('ts_chunyang');if(ts('ts_dayan')){c.dy=(c.dy||0)+1;if(c.dy>=TSV.n.dy){c.dy=0;kw.crit=1;m*=1+tv('ts_dayan')}}
  if(ln&&ln.sh&&ts('ts_shengsheng'))m*=1+tv('ts_shengsheng');if(c.zl){c.zl--;m*=1+tv('ts_zhouliu')}if(c.re)m*=tv('ts_buer')}
 else if(c.zc){c.zc=0;kw.crit=1}return m}
/* 打完之后的追加：不二冠再放一次，其余补一击 */
const tsBlow=(n,d,src,c)=>{if(!C.mon||C.mhp<=0)return;HITCAT=n;const r=hitMon(d,src,{});HITCAT='';if(r>0)ft(n+' '+fmt(r),c||'#ffe07a')};
function tsMore(k,sp,d,hit){const c=tsC();if(!C.mon||C.mhp<=0)return;
 if(k==='fa'){if(!FA5.includes(sp.el))return;if(c.ty){c.ty=0;tsBlow('太一',d*tv('ts_taiyi'),'fa')}if((c.ly||0)>=TSV.n.ly){c.ly=0;tsBlow('两仪',d*tv('ts_liangyi'),'fa')}
  if(ts('ts_buer')&&!c.re&&sp.dmg){c.bu=(c.bu||0)+1;if(c.bu>=TSV.n.bu){c.bu=0;const f=ordOn().find(e=>e.k==='fa'&&SPLM[e.id].dmg);if(f&&C.mhp>0){const hb=C.hb;c.re=1;C.hb=f.n||1;spCast(f.id,SPLM[f.id],false,0,C.mon);c.re=0;C.hb=hb}}}}
 else if(hit){if(ts('ts_chenjin')&&tsHot())tsBlow('沉劲',d*tv('ts_chenjin'),'ti','#e8b06a');if(c.pj){c.pj=0;tsBlow('破军',d*tv('ts_pojun'),'ti','#ff8a5a')}
  if(ts('ts_lianhuan')&&C.mhp>0&&pozN()>=3&&tsCd('lh',TSV.cd.lh)){const b=curBs();ft('连环','#ffe07a');doBasic(b.ty==='fa'?BSM.pugong:b,C.mon)}
  if(B.ts_qianchuang&&ts('ts_qianchuang')&&pozN()>=4)S.hp=Math.min(maxHp(),S.hp+maxHp()*tv('ts_qianchuang'))}}
/* ---------- 元素链 ---------- */
/* 顺序里相生、相克的环都有（生克盘） */
const tsBoth=()=>{const o=lianOf();if(o.bo==null){const v=Object.values(lianLinks());o.bo=v.includes('sheng')&&v.includes('ke')}return o.bo};
/* 每环多加多少：五行共鸣、四象戒、生克盘、周天披风 */
function tsRing(x,n){let v=x.k==='sheng'?LIAN.sheng:LIAN.ring;v+=resoF().ring;
 if(n>=4&&B.ts_sixiang)v+=tv('ts_sixiang');if(x.k!=='plain'&&B.ts_shengke&&tsBoth())v+=tv('ts_shengke');if(B.ts_zhoutian&&lianEls().length===5)v+=tv('ts_zhoutian');return v}
/* 圈满以后留几环：回环戒、留痕披风 */
const tsLeft=()=>(B.ts_huihuan?tv('ts_huihuan'):0)+(B.ts_liuhen?1:0);
/* 战意来得多快：无回戒 */
const tsZy=()=>B.ts_wuhui&&ts('ts_wuhui')?1+tv('ts_wuhui'):1;
/* ---------- 挨打少多少 ---------- */
const tsRed=()=>{let m=1;if(ts('ts_xunxia'))m*=1-tv('ts_xunxia')*pozN();if(ts('ts_cangfeng'))m*=1-tv('ts_cangfeng')*Math.min(1,(C.zy||0)/zyMax());return m};
const tsEva=()=>B.ts_youshen&&ts('ts_youshen')?tv('ts_youshen')*pozN():0;
/* 上限 */
const tsHpK=()=>(ts('ts_wenwu')?tv('ts_wenwu'):0)+(ts('ts_budong')?tv('ts_budong'):0),tsMpK=()=>ts('ts_wenwu')?tv('ts_wenwu'):0;
/* 全部伤害：太极袍（五系与四门都在顺序里） */
const tsAll=()=>(B.ts_taiji&&lianEls().length===5&&wuMens().length===4?tv('ts_taiji'):0)+resoFW();

/* ===================== 共鸣：法武两侧 ===================== */
let RSO={o:null,m:null};
/* 顺序里法术（武技）各路各占几成 */
function pathShare(k){const n={};let t=0;ordOn().forEach(e=>{if(e.k!==k)return;const x=SPLM[e.id],p=k==='fa'?x.el:x.men;if(!x.dmg)return;t++;n[p]=(n[p]||0)+1});for(const p in n)n[p]/=t;return n}
function resoCalc(){const o=ordPlan();if(RSO.o===o&&RSO.m===MKC)return RSO;const side=(ps,k,multi,T)=>{const sh=pathShare(k),same=ps.reduce((a,p)=>a+(sh[p]||0)*(MKC[p]>=5?RESG[1]:MKC[p]>=3?RESG[0]:0),0),n=ps.filter(p=>MKC[p]).length,mix=multi?T.g[n]||0:0;return {n,same,mix,on:mix>same?'mix':same>0?'same':n>=3&&!multi?'':''}};
 return RSO={o,m:MKC,f:side(FA5,'fa',lianEls().length>1,RES5E),w:side(MENS,'wu',wuMens().length>1,RES4M)}}
const NOMIX={ring:0,fin:0,t:0,m:0},resoF=()=>{const r=resoCalc().f;return !NO5&&r.on==='mix'?RES5E.v[r.n]:NOMIX},resoW=()=>{const r=resoCalc().w;return !NO5&&r.on==='mix'?RES4M.v[r.n]:NOMIX};
/* 法武齐鸣：九路齐全，而且两侧都用得上（五系四门都排进了顺序） */
const resoPaths=()=>P9.filter(p=>MKC[p]).length,resoFW=()=>{if(NO5)return 0;const {f,w}=resoCalc();return f.on==='mix'&&f.n===5&&w.on==='mix'&&w.n===4?RESFW:0};
/* 这一路的同系、同门共鸣算不算（那一侧选了五行、四门就不算） */
const resoSame=p=>{const r=resoCalc();return (FA5.includes(p)?r.f:r.w).on!=='mix'};

/* ---------- 得到（首领、妖王、秘境、奇缘） ---------- */
/* 一世一件，记在 S.tsg：被夺走或自己卖掉的不再补发 */
function tsGive(b,why){S.tsg=S.tsg||{};if(S.tsg[b])return null;S.tsg[b]=1;return zcGive(b,why)}
function tsBoss(m){const L=TSBO[m.id];if(!L)return;const g=S.tsg||{};if(!g[L[0]])tsGive(L[0],`首次击败${m.n}`);else if(!g[L[1]]&&((S.kills[m.id]||0)>=TSB2[1]||Math.random()<TSB2[0]))tsGive(L[1],`再次击败${m.n}`)}
/* 老存档补发：这一世早已做到的，读档时一次给齐，走获得提示的小卡，不一件件弹大窗 */
function tsBackfill(){const o=[],K=S.kills||{};S.tsg=S.tsg||{};const p=(b,why)=>{if(!S.tsg[b])o.push([b,why])};
 for(const b in TSBO){if(K[b]>=1)p(TSBO[b][0],`早先击败过${MONM[b].n}`);if(K[b]>=TSB2[1])p(TSBO[b][1],`早先击败过${MONM[b].n}`)}
 for(const y in TSYW)if(K[y]>=1)p(TSYW[y],`早先击败过${MONM[y].n}`);
 for(const d in TSDGS)if(S.dgc&&S.dgc.firsts&&S.dgc.firsts[d])TSDGS[d].forEach(b=>p(b,`早先通关过${DGS.find(x=>x.id===d).n}`));
 for(const q in ZCQY)if(GEAR[ZCQY[q]].ts&&S.qy&&S.qy[q]&&S.qy[q].done)p(ZCQY[q],`早先走完奇缘「${QYCM[q].n}」`);
 o.forEach(([b,why])=>{S.tsg[b]=1;S.meta.zcs=S.meta.zcs||{};if(!S.meta.zcs[b])S.meta.zcs[b]={t:Date.now(),bt:S.bt,why};cxSee('g_'+b);gearAdd({u:S.uid++,b,q:2,af:[]});log(`★ 得珍藏「${GEAR[b].n}」（${why}）`,'good')});return o.length}

/* ===================== 界面 ===================== */
/* 流派徽记：[名, 什么时候起效, 图]；共鸣另有五行（wx）、四门（sm）两个 */
const TSUI={fw:['法武齐鸣','','<circle cx="9" cy="12" r="6" fill="none" stroke="#6fc4ff" stroke-width="2.400"/><circle cx="15" cy="12" r="6" fill="none" stroke="#ffb27a" stroke-width="2.400"/><path d="M12 6.900a6 6 0 0 1 0 10.200 6 6 0 0 1 0-10.200Z" fill="#ffe9a8"/>'],
dan:['单系','法术只排一系时起效','<circle cx="12" cy="15.500" r="5.500" fill="#2f6aa8" stroke="#bfe4ff" stroke-width="1.700"/><path d="M12 7V2.500M6.500 9L3.800 5.600M17.500 9l2.700-3.400" stroke="#bfe4ff" stroke-width="2.200" stroke-linecap="round"/><circle cx="10.300" cy="13.800" r="1.500" fill="#fff"/>'],
lian:['元素链','法术排两系以上时起效',''],
men:['单门','武技只排一门时起效','<path d="M2.500 5.500h19M5 9.500h14" stroke="#ffc79a" stroke-width="2.600" stroke-linecap="round"/><path d="M7 5.500V21M17 5.500V21" stroke="#c8703a" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="16" r="2.600" fill="#ffe0bf"/>'],
poz:['破绽','武技排两门以上时起效',''],
jian:['兼修','法术武技都排了时起效','<path d="M12 3a9 9 0 0 0 0 18z" fill="#4f8ad0"/><path d="M12 3a9 9 0 0 1 0 18z" fill="#d07a3f"/><path d="M12 3v18" stroke="#fff3d0" stroke-width="1.800"/>'],
all:['通用','怎么排都起效','<path d="M12 3l2.700 5.900 6.300.700-4.700 4.300 1.300 6.300L12 17l-5.600 3.200 1.300-6.300L3 9.600l6.300-.700z" fill="#e8c56a" stroke="#8a6a1a" stroke-width="1.200" stroke-linejoin="round"/>'],
wx:['五行共鸣','','<path d="M12 2.500l9.500 7-3.600 11.300H6.100L2.500 9.500z" fill="#2a3a38" stroke="#d8e8c8" stroke-width="1.500" stroke-linejoin="round"/><path d="M12 12V5" stroke="#f0dc8a" stroke-width="3"/><path d="M12 12l6.200-2" stroke="#6fb8f5" stroke-width="3"/><path d="M12 12l3.900 5.500" stroke="#7fd46a" stroke-width="3"/><path d="M12 12l-3.900 5.500" stroke="#ff7a4a" stroke-width="3"/><path d="M12 12L5.800 10" stroke="#d0a070" stroke-width="3"/>'],
sm:['四门共鸣','','<path d="M3 3h8v8H3z" fill="#e8b06a"/><path d="M13 3h8v8h-8z" fill="#e89a7a"/><path d="M3 13h8v8H3z" fill="#e8c56a"/><path d="M13 13h8v8h-8z" fill="#cfe8ff"/><circle cx="12" cy="12" r="3" fill="#3a2a20" stroke="#fff3d0" stroke-width="1.300"/>']};
const tsi=k=>`<svg class="ori" viewBox="0 0 24 24" aria-hidden="true">${TSUI[k][2]||ORI[{lian:'ring'}[k]||k]}</svg>`;/* 元素链、破绽沿用出招顺序那两个图 */
/* 每件一句话。逗号后面垫一个不占位的字符，效果串按逗号拆条时（fxCut）不拆开这一句 */
const TSTX={shouyi:v=>`同一系连着放时，第三招起伤害 +${pct(v)}`,ninghua:v=>`本系招牌触发后，下一招法术伤害 +${pct(v)}（每 ${TSV.cd.nh} 秒一次）`,liangyi:v=>`元素链每接 ${TSV.n.ly} 环补一击，伤害为当前这一招的 ${pct(v)}`,shengsheng:v=>`接上相生环的那一招伤害 +${pct(v)}`,
kaishan:v=>`每场第一招武技伤害 +${pct(v)}，状态多叠两层`,liefeng:v=>`本门招牌触发后立刻得 ${v} 点战意（每 ${TSV.cd.lf} 秒一次）`,guanxi:v=>`妖兽身上有两种以上破绽时，武技暴击 +${pct(v)}`,youshen:v=>`妖兽身上每有一种破绽，你的闪避 +${pct(v)}`,wenwu:v=>`气血上限和灵力上限都 +${pct(v)}`,xianshou:v=>`每场第一招出手用时 -${pct(v)}`,
yiqi:v=>`本系招牌触发后 ${TSV.hot} 秒内，法术伤害 +${pct(v)}`,guiyuan:v=>`本系招牌触发后 ${TSV.hot} 秒内，每放一招法术回气血上限 ${pct(v)}`,sancai:v=>`元素链有三环以上时，法术灵耗与出手用时都 -${pct(v)}`,nike:v=>`相克相接必定暴击的那一招，暴击伤害 +${pct(v)}`,liuhen:v=>`元素链的环数上限 +${v}（原本修几系最多接几环）`,
chenjin:v=>`本门招牌触发后 ${TSV.hot} 秒内，每招武技再追加 ${pct(v)} 伤害`,qianchui:v=>`连着放同一门武技，每一招战意消耗再 -${pct(v)}（最多 -${pct(v*3)}）`,xunxia:v=>`妖兽身上每有一种破绽，你受到的伤害 -${pct(v)}`,lianhuan:()=>`妖兽身上有三种以上破绽时，放完武技立刻补一下战法（每 ${TSV.cd.lh} 秒一次）`,bingdi:v=>`法术与武技交替放时，后一招灵耗或战意消耗 -${pct(v)}`,
chunyang:v=>`全身只铭一系时，本系法术伤害 +${pct(v)}`,buer:v=>`每放 ${TSV.n.bu} 招法术，顺序里第一招伤害法术再放一次（威力 ${pct(v)}，不耗灵力）`,sixiang:v=>`元素链有四环以上时，每环再 +${pct(v)}`,xuduan:v=>`灵力不够、用战法垫了一手之后，下一招法术灵耗 -${pct(v)}`,zhouliu:v=>`放完辅助招，接下来两招法术伤害 +${pct(v)}`,
zhenyue:()=>`本门招牌触发后，下一招武技必定暴击（每 ${TSV.cd.zy} 秒一次）`,cangfeng:v=>`战意越满受伤越少（战意全满时受到的伤害 -${pct(v)}）`,bailie:v=>`妖兽身上有三种以上破绽时，各门招牌效果 +${pct(v)}`,luanpi:v=>`武技换了一门时，这一招战意消耗与出手用时都 -${pct(v)}`,liangyip:v=>`「体法合一」的伤害加成变成原来的 ${n2(1+v)} 倍`,
taiyi:v=>`本系招牌触发后，下一招法术补一击 ${pct(v)} 伤害（每 ${TSV.cd.ty} 秒一次）`,shouzhong:v=>`战斗中回灵速度 +${pct(v)}`,huihuan:v=>`打出五行圆转之后，元素链保留 ${v} 环，不从头接`,shengke:v=>`顺序里既有相生又有相克时，相生、相克的环每环再 +${pct(v)}`,wuqi:v=>`身上每铭了一种不同的系，法术灵耗 -${pct(v)}`,
bengshan:v=>`本门招牌效果 +${pct(v)}`,wuhui:v=>`每次得到的战意 +${pct(v)}`,wanxia:v=>`妖兽身上四种破绽齐全时，武技伤害 +${pct(v)}`,chansi:()=>`破绽记住的时间翻倍，每多一种破绽武技再 +${pct(TSV.ts_chansi2)}`,yinyang:v=>`法术与武技交替放时，后一招伤害 +${pct(v)}`,
guiyi:v=>`全身九件都铭同一系时，本系法术灵耗与出手用时都 -${pct(v)}`,dayan:v=>`每第 ${TSV.n.dy} 招法术必定暴击，并且伤害 +${pct(v)}`,wuxinglun:v=>`五行圆转再追加一击（圆转伤害的 ${pct(v)}）`,hunyuan:v=>`五行圆转时回灵力上限 ${pct(v)}`,zhoutian:v=>`五系法术都排进顺序时，元素链每一环再 +${pct(v)}`,
pojun:v=>`本门招牌触发后，下一招武技补一击 ${pct(v)} 伤害（每 ${TSV.cd.pj} 秒一次）`,budong:v=>`气血上限 +${pct(v)}`,qianchuang:v=>`妖兽身上四种破绽齐全时，每招武技回气血上限 ${pct(v)}`,wuding:()=>`每场一开打，妖兽身上就带着你排了的每一门的破绽`,taiji:v=>`五系四门都排进顺序时，全部伤害 +${pct(v)}`};
const tsTxt=id=>TSTX[id.slice(3)](TSV[id]).replace(/，/g,'，\u2060');
/* 流派小签：现在起效就亮 */
const tsChip=id=>{const s=TSM[id].sc,u=tsUp(s),t=TSUI[s];return `<span class="tsch${u?' on':''}"${tipA(`${t[0]}流派的特殊装备，${t[1]}\n${u?'照现在的出招顺序，起效':'照现在的出招顺序，不起效'}`)}>${tsi(s)}${t[0]}</span>`};
/* 共鸣条前头的两格：五行（法侧）、四门（武侧）。铭了两种起才列；只说到眼下能再多铭一种的那一档 */
function resoMix(){const R=resoCalc(),one=(k,s,T,V,ps,unit,multi)=>{const n=s.n;if(n<2)return '';const mx=Math.min(ps.length,n+1),on=s.on==='mix',L=Object.keys(V).filter(i=>+i<=Math.max(3,mx)),t=i=>k==='wx'?`每环再 +${pct(V[i].ring)}${V[i].fin?`、五行圆转伤害 +${pct(V[i].fin)}`:''}`:`破绽多记 ${pct(V[i].t)} 的时间、每多一种破绽武技再 +${pct(V[i].m)}`;
 const why=on?'现在生效':n<3?'':!multi?`${k==='wx'?'法术只排了一系':'武技只排了一门'}，用不上`:`${k==='wx'?'同系':'同门'}共鸣更强，现在用那一种`;
 return `<span class="rs${on?' r3':''}"${tipA(`${TSUI[k][0]} · 铭了 ${n} 种${unit}\n${L.map(i=>`${i} 种：${t(i)}`).join('\n')}\n${k==='wx'?'和同系共鸣二选一，自动取强的':'和同门共鸣二选一，自动取强的'}${why?'\n'+why:''}`)}>${tsi(k)}<b>${TSUI[k][0].slice(0,2)}</b>${vPips(n,Math.max(3,mx),k==='wx'?'#8fe0b0':'#ffb27a')}<em>${n} 种</em></span>`};
 const n9=resoPaths(),fw=n9>5?`<span class="rs${resoFW()?' r5':''}"${tipA(`法武齐鸣 · 全部伤害 +${pct(RESFW)}\n九件各铭一路，九路齐全时生效\n${resoFW()?'现在生效':n9===9?'五行共鸣、四门共鸣都在用时才生效':'已铭 '+n9+' 路，还差'+P9.filter(p=>!MKC[p]).join('、')}`)}>${tsi('fw')}<b>齐鸣</b>${vPips(n9,9,'#e8d28a')}<em>${resoFW()?'+'+pct(RESFW):n9+' / 9'}</em></span>`:'';
 return fw+one('wx',R.f,RES5E.g,RES5E.v,FA5,'系',lianEls().length>1)+one('sm',R.w,RES4M.g,RES4M.v,MENS,'门',wuMens().length>1)}
/* 战斗里正等着用、正在数的几样：每条带这件的图 */
function tsFx(){const c=tsC(),o=[],ft0=C.ft||0,A=(id,v,rows,x)=>{if(B[id]&&ts(id))o.push({k:id,g:id,n:GEAR[id].n,v,rows,good:true,from:'特殊装备',...x})};
 if(c.sig!=null&&tsHot())for(const [id,n,v] of [['ts_yiqi','法术伤害','+'+pct(tv('ts_yiqi'))],['ts_guiyuan','每招法术回气血',pct(tv('ts_guiyuan'))],['ts_chenjin','武技余劲',pct(tv('ts_chenjin'))]])A(id,null,[[n,v]],{left:TSV.hot-(ft0-c.sig),dur:TSV.hot});
 if(c.nh)A('ts_ninghua','下一招',[['下一招法术伤害','+'+pct(tv('ts_ninghua'))]],{keep:'放出一招法术为止'});if(c.ty)A('ts_taiyi','下一招',[['下一招法术补一击',pct(tv('ts_taiyi'))]],{keep:'放出一招法术为止'});
 if(c.zc)A('ts_zhenyue','下一招',[['下一招武技','必定暴击']],{keep:'放出一招武技为止'});if(c.pj)A('ts_pojun','下一招',[['下一招武技补一击',pct(tv('ts_pojun'))]],{keep:'打中一招武技为止'});
 if(c.zl)A('ts_zhouliu',c.zl+' 招',[['每招法术伤害','+'+pct(tv('ts_zhouliu'))]],{keep:'接下来几招用掉'});
 for(const [id,x,mx,t] of [['ts_liangyi',c.ly,TSV.n.ly,'环，满了补一击'],['ts_dayan',c.dy,TSV.n.dy,'招，满了必定暴击'],['ts_buer',c.bu,TSV.n.bu,'招，满了再放一次']])if(x)A(id,x+'/'+mx,[['已数',`${x} / ${mx} ${t}`]],{bar:[x,mx],keep:'数满就用掉'});
 return o}
