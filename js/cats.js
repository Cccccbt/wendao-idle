/* ===================== 页内分类（v0.166.0） =====================
   炼丹、炼器、储物袋、功法、招式五页共用的筛选条：每个分类都有图标、次序写死在表里，说明放悬停。
   第一排按用途（炼器按材质），第二排按境界、部位或得没得到；两排互相影响件数，选不出东西的那格变暗点不了。 */
const CF={};/* 第二排和功法、招式两排的当前选择，只在本次打开里记着 */
const cfGet=(k,ok)=>ok.includes(CF[k])?CF[k]:'all';
const csvg=s=>`<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">${s}</svg>`;
const ALLIC=csvg('<path d="M6 6h8v8H6zM18 6h8v8h-8zM6 18h8v8H6zM18 18h8v8h-8z" fill="#8fb8a8"/>');
/* 五个境界：气旋、道台、金丹、元婴、化神 */
const RLMIC=[
'<path d="M16 16q1-4 5-3 5 2 3 8-4 7-12 4-8-5-5-14 5-8 15-5" fill="none" stroke="#9fe0c8" stroke-width="2.8" stroke-linecap="round"/>',
'<path d="M10 9h12v5H10z" fill="#e8d2a0"/><path d="M7 15h18v5H7z" fill="#cda96a"/><path d="M4 21h24v5H4z" fill="#a8834a"/>',
'<circle cx="16" cy="16" r="10" fill="#f2b632"/><circle cx="13" cy="12.500" r="3.200" fill="#fff3c0"/>',
'<circle cx="16" cy="10" r="5.500" fill="#ffd9b8"/><path d="M7 26q0-10 9-10t9 10z" fill="#e98aa8"/>',
'<circle cx="16" cy="11" r="9.500" fill="none" stroke="#c890ff" stroke-width="2"/><circle cx="16" cy="11" r="4.500" fill="#ffe9d0"/><path d="M7 28q0-11 9-11t9 11z" fill="#9a7bff"/>'].map(csvg);
const CK=k=>icon(SK[k].ic,SK[k].c);
/* 名字 → [图标, 悬停说明] */
const DANC={修炼:[()=>CK('cult'),'修炼时服的丹，涨修为'],炼体:[()=>CK('ti'),'炼体时服的丹，和直接涨炼体经验的丹'],炼法:[()=>CK('fa'),'炼法时服的丹'],神识:[()=>CK('shen'),'练神识用的丹和香'],疗伤:[()=>icon('pill','#ff7a7a'),'斩妖时自动服用，回复气血'],破境:[()=>icon('lotus','#f2b632'),'渡劫时用的破境丹'],战斗:[()=>icon('cross','#ff9a7a'),'一段时间内加战斗收获、伤害，或涨五行亲和'],灵兽:[()=>icon('paw','#d9b07a'),'喂养、温养灵兽用'],奇丹:[()=>icon('tea','#8fe0b0'),'寿元、感悟、换根骨等特殊用处，和炼丹用的宝物']};
const FPART={兵器:[()=>icon('sword','#9fd0ff'),'各路兵器'],防具:[()=>icon('robe','#8fc0a0'),'发冠、法衣、披风、护腕、云靴'],饰物:[()=>csvg('<circle cx="16" cy="20" r="8.500" fill="none" stroke="#e8c56a" stroke-width="3.400"/><path d="M11 4h10l2 4-7 6-7-6z" fill="#7fd0f0"/>'),'玉佩、灵戒、法器'],器具:[()=>icon('sandbag','#c99a6a'),'炼体器具和魂灯，放进加成格用'],工具:[()=>icon('pick','#b9c4cc'),'采集用的工具，加采集速度'],锭石:[()=>icon('ingot','#d98a5a'),'各种锭和升品用的磨石'],至宝:[()=>icon('furnace','#f2b632'),'百艺至宝，留在储物袋里就生效']};
const BAGC={灵草:[()=>CK('herb'),'入药的草木花果'],灵木:[()=>CK('wood'),'取灵木得来'],矿石:[()=>CK('mine'),'掘灵矿得来'],妖材:[()=>icon('bone','#e6dcc0'),'斩妖得来的皮骨血魂和妖丹'],灵田:[()=>icon('seed','#8fe0b0'),'灵种、灵谷、药渣'],锭石:FPART.锭石,纸墨:[()=>icon('ink','#8a90b8'),'制符用的纸和墨'],器具:FPART.器具,丹药:[()=>icon('pill','#e98aa8'),'丹、香、茶'],符箓:[()=>icon('fu','#e8c56a'),'画好的各种符和令符'],阵盘:[()=>icon('pan','#c890ff'),'布阵用'],培养:[()=>icon('root','#7fd0b8'),'培养灵根、根骨、体质的材料'],秘籍:[()=>icon('book','#7fb8f0'),'参悟后学会招式'],图谱:[()=>icon('slip','#c890ff'),'丹方、器谱、至宝图谱和线索'],剑谱:[()=>icon('sword','#cfe8ff'),'剑谱和待修复的残剑'],珍宝:[()=>icon('gem','#7fd8ff'),'灵晶、百艺至宝和奇物']};
const GFBIG={攻伐:[()=>icon('sword','#ff9a7a'),'法术、武技、暴击，和对首领、对妖兽的伤害'],护体:[()=>icon('robe','#8fc0ff'),'气血、减伤、闪避和省灵力'],修行:[()=>CK('cult'),'修炼、炼体、炼法、神识和全部经验'],百艺:[()=>icon('ding','#d98a5a'),'百艺和采集的经验、速度、间隔'],渡劫:[()=>csvg('<path d="M18 3L7 18h7l-3 11 14-17h-8l4-9z" fill="#ffe07a"/>'),'降低天劫的雷威']};
const PTHS=['火','水','木','土','金','拳','掌','腿','剑'];
/* ---------- 筛选条 ---------- */
/* it: [值, 名字, 图标, 选了会剩几件, 悬停说明]；attr(值) 给出点击属性 */
function catRow(cur,all,it,attr,label,cls=''){
 const chip=(v,n,ic,c,tip)=>`<button class="zchip ${cur===v?'on':''}" ${attr(v)} aria-pressed="${cur===v}" ${c||cur===v?'':'disabled'}${tip?tipA(tip):''}>${ic}${n} <small>${c}</small></button>`;
 return `<div class="${cls||'catbar'}" role="group" aria-label="${label}">${chip('all','全部',ALLIC,all,'')}${it.map(x=>chip(...x)).join('')}</div>`}
const cfAttr=k=>v=>`data-cf="${k}:${v}"`;
/* 境界一排：只到当前境界；炼气只有一格就不摆 */
const rlmRow=(k,cur,L,of)=>S.bt<1?'':catRow(cur,L.length,REALMS.slice(0,S.bt+1).map((r,i)=>[String(i),r.n,RLMIC[i],L.filter(x=>of(x)===i).length,`${r.n}起能得到的`]),cfAttr(k),'按境界筛选','catb2');
const rlmCur=k=>S.bt<1?'all':cfGet(k,REALMS.slice(0,S.bt+1).map((_,i)=>String(i)));
const rlmOf=id=>Math.min(S.bt,rOf(id));
const catH=(ic,n,ex='')=>`<h4 class="cath">${ic}${n}${ex}</h4>`;
const noHit='<p class="empty">这样选没有东西，换一格看看。</p>';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cf]');if(!b||b.disabled)return;const [k,v]=b.dataset.cf.split(':');CF[k]=v;force=dirty=true});

/* ---------- 炼丹、炼器 ---------- */
/* 一颗丹归哪类：先看药效，再看谁拿它当料 */
function danCat(o){const it=ITEMS[o];if(!it)return '奇丹';if(it.heal)return '疗伤';if(BTPILL.includes(o)||o==='jiuzhuanjin')return '破境';if(it.use==='tixp')return '炼体';
 const c=consOf(o).find(x=>['cult','ti','fa','shen'].includes(x.sk));if(c)return {cult:'修炼',ti:'炼体',fa:'炼法',shen:'神识'}[c.sk];
 if(it.use==='beastxp'||o==='tonglingdan'||consOf(o).some(x=>x.sk==='yushou'))return '灵兽';
 if(it.use==='elaff'||it.use==='buff'&&/只妖兽/.test(it.d||''))return '战斗';return '奇丹'}
const forgePart=a=>{forgeMat(a);return {0:'锭石',1:'兵器',2:'防具',3:'饰物',4:'器具',5:'工具',6:'锭石',7:'至宝'}[forgeOrd(a)]};
/* 两排都选过之后的动作页；k 是 alch 或 forge */
function catActs(k,acts){const forge=k==='forge';if(forge){forgeMat(acts[0]);acts=forgeSort(acts)}else acts=[...acts].sort((a,b)=>a.lv-b.lv);
 const has1=[...new Set(acts.map(catOf))],cats=forge?has1:Object.keys(DANC).filter(c=>has1.includes(c)),f=cats.includes(actF[k])?actF[k]:'all';
 const matI=c=>Object.keys(FMLV).find(i=>ITEMS[i].n===c+'锭'),cic=c=>forge?(m=>m?icon(ITEMS[m].ic,ITEMS[m].c):'')(matI(c)):DANC[c][0]();
 const k2=k+'2',parts=forge?Object.keys(FPART).filter(p=>acts.some(a=>forgePart(a)===p)):[],s=forge?cfGet(k2,parts):rlmCur(k2),of2=forge?forgePart:a=>rlmOf('a:'+a.id),v2=forge?s:+s;
 const A1=s==='all'?acts:acts.filter(a=>of2(a)===v2),A2=f==='all'?acts:acts.filter(a=>catOf(a)===f),A=A1.filter(a=>f==='all'||catOf(a)===f);
 const r1=catRow(f,A1.length,cats.map(c=>[c,c,cic(c),A1.filter(a=>catOf(a)===c).length,forge?`主要用${c}锭的方子`:DANC[c][1]]),v=>`data-actf="${k}:${v}"`,forge?'按材质筛选':'按用途筛选');
 const r2=forge?catRow(s,A2.length,parts.map(p=>[p,p,FPART[p][0](),A2.filter(a=>forgePart(a)===p).length,FPART[p][1]]),cfAttr(k2),'按部位筛选','catb2'):rlmRow(k2,s,A2,of2);
 return `<div class="cbars">${r1}${r2}</div>`+(cats.map(c=>{const l=A.filter(a=>catOf(a)===c);return l.length?`${f==='all'?catH(cic(c),c):''}<div class="grid">${l.map(actCard).join('')}</div>`:''}).join('')||noHit)}

/* ---------- 储物袋 ---------- */
/* 比见闻录的 itemCat 分得细；见闻录那套不动 */
const GROWI=['leijing','jiaozhu','hunjing','jinyan','yingu','shisui','xuanjia','xinghe'],BOSSI=['weimao','gusui','longxin','wuxue','mogu'];
function bagCat(i){const it=ITEMS[i],c=itemCat(i);if(i==='yanshou')return '丹药';
 if(/^(cb_|pu_(hongchen|wuxing|wanyao|tiangang|taigu|renwang)$)/.test(i))return '剑谱';if(i==='xuehe_clue'||/^(pu|df|zt|ccf|k)_/.test(i))return '图谱';
 if(['xiling','jingpo','mutate'].includes(it.use)||GROWI.includes(i)||/^by_/.test(i))return '培养';if(BOSSI.includes(i))return '妖材';
 if(c==='炼材')return ['paper','ink'].includes(it.ic)?'纸墨':/锭$|磨石$|石$|砂$/.test(it.n)&&['ingot','whet','sand','ore'].includes(it.ic)?'锭石':'器具';return BAGC[c]?c:'珍宝'}
/* 筛选条加格子；slot(id) 画一格 */
function bagHtml(ks,slot){const L=[...ks].sort((a,b)=>ITEMS[a].v-ITEMS[b].v),of=i=>rlmOf('i:'+i),cats=Object.keys(BAGC).filter(c=>L.some(i=>bagCat(i)===c)),f=cats.includes(bankF)?bankF:'all',s=rlmCur('bank2');
 const L1=s==='all'?L:L.filter(i=>of(i)===+s),L2=f==='all'?L:L.filter(i=>bagCat(i)===f),A=L1.filter(i=>f==='all'||bagCat(i)===f);
 const val=l=>`<span class="tool"> · ${l.length} 种 · 值 ${fmt(l.reduce((a,k)=>a+ITEMS[k].v*S.bank[k],0))} 灵石</span>`,grid=l=>`<div class="bank">${l.map(slot).join('')}</div>`;
 const body=cats.map(c=>{const l=A.filter(i=>bagCat(i)===c);if(!l.length)return '';
  /* 只看丹药时再按炼丹页的分类分小段 */
  return catH(BAGC[c][0](),c,val(l))+(f==='丹药'?Object.keys(DANC).map(d=>{const m=l.filter(i=>danCat(i)===d);return m.length?`<h5 class="cath5">${DANC[d][0]()}${d} <small>${m.length}</small></h5>${grid(m)}`:''}).join(''):grid(l))}).join('');
 return `<div class="cbars">${catRow(f,L1.length,cats.map(c=>[c,c,BAGC[c][0](),L1.filter(i=>bagCat(i)===c).length,BAGC[c][1]]),v=>`data-bankf="${v}"`,'按种类筛选')}${rlmRow('bank2',s,L2,of)}</div>${body||noHit}`}

/* ---------- 功法、招式 ---------- */
function gfBig(k){if(['fa','melee','bossDmg','mobDmg','critDmg'].includes(k))return '攻伐';if(k==='bt')return '渡劫';if(/^(xp|spd|cuts?|low|dbl|yld)_/.test(k)){const t=k.replace(/^[a-z]+_/,'');return ['cult','all','ti','fa','shen'].includes(t)?'修行':'百艺'}return '护体'}
const OWNIC=[csvg('<circle cx="16" cy="16" r="11" fill="#2f8f7a"/><path d="M10 16l4.500 5L22 11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),csvg('<circle cx="16" cy="16" r="10.500" fill="none" stroke="#8fa8a0" stroke-width="2.600" stroke-dasharray="5 4"/>')];
const ownRow=(k,cur,L,own,nm)=>catRow(cur,L.length,[['got',nm[0],OWNIC[0],L.filter(own).length,''],['no',nm[1],OWNIC[1],L.filter(x=>!own(x)).length,'']],cfAttr(k),'按得没得到筛选','catb2');
/* 两排筛选共用：big(x) 是第一排的值；返回 {bar, L} */
function pickTwo(key,L,T,big,own,nm,label){const cats=Object.keys(T).filter(c=>L.some(x=>big(x)===c)),f=cfGet(key+'1',cats),s=cfGet(key+'2',['got','no']);
 const ok=x=>s==='all'||(s==='got')===!!own(x),L1=L.filter(ok),L2=f==='all'?L:L.filter(x=>big(x)===f);
 return {cats,f,L:L1.filter(x=>f==='all'||big(x)===f),bar:`<div class="cbars">${catRow(f,L1.length,cats.map(c=>[c,c,T[c][0](),L1.filter(x=>big(x)===c).length,T[c][1]]),cfAttr(key+'1'),label)}${ownRow(key+'2',s,L2,own,nm)}</div>`}}
const ZSC=Object.fromEntries(PTHS.map((p,i)=>[p,[()=>p==='金'?csvg('<circle cx="16" cy="16" r="8" fill="none" stroke="#f2d36b" stroke-width="4"/><path d="M16 1l3 6h-6zM16 31l-3-6h6zM1 16l6-3v6zM31 16l-6 3v-6z" fill="#f2d36b"/>'):slotIc('weapon',PCOL[p],p),i<5?`${p}系法术`:`${p}门武技`]]).concat([['通用',[()=>icon('wheel','#9fb8b0'),'不分系、不分门的招式和神魂法术']]]));
const mvPath=x=>{const p=x.k==='wu'?x.men:x.el;return PTHS.includes(p)?p:'通用'};
