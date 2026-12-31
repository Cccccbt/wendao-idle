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
const DANC={修炼:[()=>CK('cult'),'修炼时服的丹，涨修为'],炼体:[()=>CK('ti'),'炼体时服的丹，和直接涨炼体经验的丹'],炼法:[()=>CK('fa'),'炼法时服的丹'],神识:[()=>CK('shen'),'练神识用的丹和香'],疗伤:[()=>icon('pill','#ff7a7a'),'斩妖时自动服用，回复气血'],破境:[()=>icon('lotus','#f2b632'),'渡劫时用的破境丹'],战斗:[()=>icon('cross','#ff9a7a'),'一段时间内加战斗收获、伤害，或让五行亲和涨得更快'],灵兽:[()=>icon('paw','#d9b07a'),'喂养、温养灵兽用'],奇丹:[()=>icon('tea','#8fe0b0'),'感悟、换根骨等特殊用处，和炼丹用的宝物']};
const FPART={兵器:[()=>icon('sword','#9fd0ff'),'各路兵器'],防具:[()=>icon('robe','#8fc0a0'),'发冠、法衣、披风、护腕、云靴'],饰物:[()=>csvg('<circle cx="16" cy="20" r="8.500" fill="none" stroke="#e8c56a" stroke-width="3.400"/><path d="M11 4h10l2 4-7 6-7-6z" fill="#7fd0f0"/>'),'玉佩、灵戒、法器'],器具:[()=>icon('sandbag','#c99a6a'),'分三种，看图标角上的小标\n炼体：加炼体经验的，和过关隘用的\n神识：魂灯，加神识经验\n斩妖：寻材的加掉落，猎妖的加双倍'],工具:[()=>icon('pick','#b9c4cc'),'采集用的工具，加采集速度'],锭石:[()=>icon('ingot','#d98a5a'),'各种锭和升品用的磨石'],至宝:[()=>icon('furnace','#f2b632'),'百艺至宝，留在储物袋里就生效'],碎片:[()=>icon('zsp'+(Math.min(4,S.bt)+1)),'通用碎片合成专用碎片，用不上的妖兽碎片换成通用碎片']};
const BAGC={灵草:[()=>CK('herb'),'入药的草木花果'],灵木:[()=>CK('wood'),'取灵木得来'],矿石:[()=>CK('mine'),'掘灵矿得来'],妖材:[()=>icon('bone','#e6dcc0'),'斩妖得来的皮骨血魂和妖丹'],灵田:[()=>icon('seed','#8fe0b0'),'灵种、灵谷、药渣'],锭石:FPART.锭石,纸墨:[()=>icon('ink','#8a90b8'),'制符用的纸和墨'],器具:FPART.器具,丹药:[()=>icon('pill','#e98aa8'),'丹、香、茶'],符箓:[()=>icon('fu','#e8c56a'),'画好的各种符和令符'],阵盘:[()=>icon('pan','#c890ff'),'布阵用'],培养:[()=>icon('root','#7fd0b8'),'培养灵根、根骨、体质的材料'],秘籍:[()=>icon('book','#7fb8f0'),'参悟后学会招式'],图谱:[()=>icon('slip','#c890ff'),'丹方、器谱、至宝图谱和线索'],剑谱:[()=>icon('sword','#cfe8ff'),'剑谱和待修复的残剑'],珍宝:[()=>icon('gem','#7fd8ff'),'灵晶、百艺至宝和奇物']};
const GFBIG={攻伐:[()=>icon('sword','#ff9a7a'),'法术、武技、暴击，和对首领、对妖兽的伤害'],护体:[()=>icon('robe','#8fc0ff'),'气血、减伤、闪避和省灵力'],修行:[()=>CK('cult'),'修炼、炼体、炼法、神识和全部经验'],百艺:[()=>icon('ding','#d98a5a'),'百艺和采集的经验、速度、间隔'],渡劫:[()=>csvg('<path d="M18 3L7 18h7l-3 11 14-17h-8l4-9z" fill="#ffe07a"/>'),'降低天劫的雷威']};
const PTHS=['火','水','木','土','金','拳','掌','腿','剑'];
const ZBC=[()=>icon('furnace','#f2b632'),'百艺至宝，和这一行独有的高级法宝'];
/* 制符、布阵、傀儡、御兽、四门修行（v0.167.0） */
const FUC={纸墨:[()=>icon('ink','#8a90b8'),'画符用的纸和墨'],炼法:[()=>CK('fa'),'过炼法关隘用的符'],加成:[()=>icon('fu','#8fe0b0'),'放进加成格，用一次扣一次'],采集:[()=>icon('hoe','#8fcf7a'),'一段时间内采集更快或收获更多'],攻伐:[()=>icon('flame','#ff7a3a'),'斩妖时自动用，打出伤害'],护身:[()=>icon('robe','#8fc0ff'),'挡伤害的护盾，和渡劫时自动用的符'],御兽:[()=>icon('paw','#d9b07a'),'斩妖时收服妖兽用'],令符:[()=>icon('slip','#c890ff'),'各处的通行令符'],至宝:ZBC};
const ZHC={修行阵:[()=>CK('cult'),'加修炼、炼体、炼法、神识'],百艺阵:[()=>icon('ding','#d98a5a'),'加采集和炼丹、炼器、制符'],战阵:[()=>icon('cross','#ff9a7a'),'斩妖时布下，占神识'],护法:[()=>icon('robe','#8fc0ff'),'渡劫护身和破除禁制的阵盘'],至宝:ZBC};
const KUC={劳作:[()=>icon('hoe','#8fcf7a'),'替你采集'],丹房:[()=>icon('pill','#e98aa8'),'替你炼丹、制符'],器室:[()=>icon('hammer','#b9c4cc'),'替你炼器、布阵'],护法:[()=>icon('robe','#8fc0ff'),'渡劫时替你挡雷'],战傀:[()=>icon('cross','#ff9a7a'),'跟你一起斩妖'],化身:[()=>icon('puppet','#f2b632'),'替你在外斩妖'],至宝:ZBC};
const YSC={驯养:[()=>icon('grain','#e8c56a'),'徒手驯兽，或用灵谷灵米喂'],温养:[()=>icon('pill','#e98aa8'),'用灵兽吃的丹药养'],化形:[()=>icon('feather','#8fd0ff'),'用妖羽、妖珠助灵兽化形'],共修:[()=>icon('lotus','#c890ff'),'和灵兽一起服丹修炼'],至宝:ZBC};
const XXC={徒手:[()=>icon('lotus','#8fe0b0'),'不耗材料'],妖丹:[()=>icon('core','#ff9a5a'),'直接炼化斩妖得来的妖丹'],服丹:[()=>icon('pill','#e98aa8'),'服用炼好的丹'],妖元丹:[()=>icon('pill','#f2b632'),'用妖丹炼成的丹，修为更多'],燃香:[()=>icon('incense','#c890ff'),'点炼好的香'],用符:[()=>icon('fu','#e8c56a'),'用画好的符'],器具:FPART.器具,天材地宝:[()=>icon('herb','#7fcf7a'),'直接用天材地宝'],关隘:[()=>icon('flag','#f2b632'),'过一关得一份永久加成，每关只过一次']};
const ACTC={alch:DANC,fu:FUC,zhen:ZHC,kui:KUC,yushou:YSC,cult:XXC,ti:XXC,fa:XXC,shen:XXC};
/* 兵器、阵盘以外各行的归类；炼丹见 danCat，炼器见 forgeMat */
const zhenCat=(a,it)=>!it||a.gear?'至宝':it.zl==='war'?'战阵':it.zl!=='life'?'护法':Object.keys(it.zb||{}).some(k=>/_(cult|all|ti|fa|shen)$/.test(k))?'修行阵':'百艺阵';
const kuiCat=a=>a.pup?{labor:'劳作',dan:'丹房',qi:'器室',hufa:'护法',war:'战傀',avatar:'化身'}[a.pup.kind]:'至宝';
const ysCat=a=>{const n=actName(a);return a.gear?'至宝':/温养$/.test(n)?'温养':/化形|淬羽/.test(n)?'化形':/共修|同修/.test(n)?'共修':'驯养'};
/* ---------- 筛选条 ---------- */
/* it: [值, 名字, 图标, 选了会剩几件, 悬停说明]；attr(值) 给出点击属性 */
function catRow(cur,all,it,attr,label,cls=''){
 const chip=(v,n,ic,c,tip)=>`<button class="zchip ${cur===v?'on':''}" ${attr(v)} aria-pressed="${cur===v}" ${c||cur===v?'':'disabled'}${tip?tipA(tip):''}>${ic}${n} <small>${c}</small></button>`;
 return `<div class="${cls||'catbar'}" role="group" aria-label="${label}">${chip('all','全部',ALLIC,all,'')}${it.map(x=>chip(...x)).join('')}</div>`}
const cfAttr=k=>v=>`data-cf="${k}:${v}"`;
/* 境界一排：只到当前境界；炼气只有一格就不摆 */
const rlmRow=(k,cur,L,of,all=L,tip=n=>`${n}起能得到的`)=>S.bt<1?'':catRow(cur,L.length,REALMS.slice(0,S.bt+1).map((r,i)=>[String(i),r.n,RLMIC[i],L.filter(x=>of(x)===i).length,tip(r.n),i]).filter(x=>cur===x[0]||all.some(y=>of(y)===x[5])).map(x=>x.slice(0,5)),cfAttr(k),'按境界筛选','catb2');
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
const forgePart=a=>{if(a.sp)return '碎片';forgeMat(a);return {0:'锭石',1:'兵器',2:'防具',3:'饰物',4:'器具',5:'工具',6:'锭石',7:'至宝'}[forgeOrd(a)]};
/* 炼丹页「炼法」「神识」两组：过关隘才用的丹和香排在同境界平时服的后面，和两门修行页关隘排最后一致 */
const gateUse=a=>{const o=Object.keys(a.out||{})[0];return a.sk==='alch'&&['炼法','神识'].includes(danCat(o))&&consOf(o).every(x=>x.stg)?1:0};
/* ---------- 卡片先后（v0.221.0，所有系统页共用） ----------
   一段 = 一个境界的等级。技艺页：你这门技艺正练到的那段在最前，往下是更早的各段，等级还没到的那几段垫底；同一段里从低到高。
   过完的关、有了的工具和至宝不会再做，排在本组最后。没有技艺等级的页（储物袋、秘境、宝库、招式）按境界从新到旧。 */
const segK=(s,c)=>s<=c?c-s:9+s,segR=(s,k)=>segK(s,rSeg(L(k)));
const actDone=a=>/已圆满|已过此关|已拥有|已有一件/.test(canDo(a,1)||'')?1:0;
const sortBy=(l,...f)=>l.map(x=>[x,f.map(g=>g(x))]).sort((x,y)=>{for(let i=0;i<f.length;i++)if(x[1][i]!==y[1][i])return x[1][i]-y[1][i];return 0}).map(x=>x[0]);
/* 每组各看各的：以这组里眼下做得了的最高一样定「正练到的那段」，刚进新一段、这组还没有做得了的，头几张就仍是上一段的。关隘要一关接一关过，没过的一律从低到高，头一张就是下一关 */
const actSort=l=>{const T={};l.forEach(a=>{const c=catOf(a);if(L(a.sk)>=aLv(a))T[c]=Math.max(T[c]||0,rSeg(a.lv))});return sortBy(l,actDone,a=>a.stg?0:segK(rSeg(a.lv),T[catOf(a)]||0),gateUse,a=>a.lv)};
/* 采集和灵田没有用途可分，按段分组，每组一个境界小标题；炼气只有一段，不摆标题 */
const segGrid=(l,lv,sk,card)=>{const G=[...new Set(l.map(x=>rSeg(lv(x))))].sort((a,b)=>segR(a,sk)-segR(b,sk));return G.map(s=>`${G.length>1?catH(RLMIC[s],REALMS[s].n):''}<div class="grid">${sortBy(l.filter(x=>rSeg(lv(x))===s),lv).map(card).join('')}</div>`).join('')};
/* 两排都选过之后的动作页；k 是技艺，炼器第二排按部位，其余按境界 */
function catActs(k,acts){const forge=k==='forge';if(forge){forgeMat(acts[0]);acts=forgeSort(acts)}else acts=actSort(acts);
 const has1=[...new Set(acts.map(catOf))],T=ACTC[k],cats=forge?has1:Object.keys(T).filter(c=>has1.includes(c)),f=cats.includes(actF[k])?actF[k]:'all';
 const matI=c=>Object.keys(FMLV).find(i=>ITEMS[i].n===c+'锭'),zsI=()=>icon('zsp'+(Math.min(4,S.bt)+1),ITEMS['zsp'+(Math.min(4,S.bt)+1)].c),cic=c=>forge?c==='专属妖宝'?zsI():(m=>m?icon(ITEMS[m].ic,ITEMS[m].c):'')(matI(c)):T[c][0]();
 const k2=k+'2',parts=forge?Object.keys(FPART).filter(p=>acts.some(a=>forgePart(a)===p)):[],s=forge?cfGet(k2,parts):rlmCur(k2),of2=forge?forgePart:a=>Math.min(S.bt,rSeg(a.lv)),v2=forge?s:+s;
 const A1=s==='all'?acts:acts.filter(a=>of2(a)===v2),A2=f==='all'?acts:acts.filter(a=>catOf(a)===f),A=A1.filter(a=>f==='all'||catOf(a)===f);
 const r1=catRow(f,A1.length,cats.map(c=>[c,c,cic(c),A1.filter(a=>catOf(a)===c).length,forge?c==='专属妖宝'?`用妖宝碎片合的，和碎片互换的方子，都不看炼器等级`:`主要用${c}锭的方子`:T[c][1]]),v=>`data-actf="${k}:${v}"`,forge?'按材质筛选':'按用途筛选');
 const r2=forge?catRow(s,A2.length,parts.map(p=>[p,p,FPART[p][0](),A2.filter(a=>forgePart(a)===p).length,FPART[p][1]]),cfAttr(k2),'按部位筛选','catb2'):rlmRow(k2,s,A2,of2,acts,n=>`${n}那一段等级的`);
 return `<div class="cbars">${r1}${r2}</div>`+(cats.map(c=>{const l=A.filter(a=>catOf(a)===c);return l.length?`${f==='all'?catH(cic(c),c):''}<div class="grid">${l.map(actCard).join('')}</div>`:''}).join('')||noHit)}

/* ---------- 储物袋 ---------- */
/* 比见闻录的 itemCat 分得细；见闻录那套不动 */
const GROWI=['leijing','jiaozhu','hunjing','jinyan','yingu','shisui','xuanjia','xinghe'],BOSSI=['weimao','gusui','longxin','wuxue','mogu'];
function bagCat(i){const it=ITEMS[i],c=itemCat(i);if(i==='yanshou')return '丹药';
 if(/^(cb_|pu_(hongchen|wuxing|wanyao|tiangang|taigu|renwang)$)/.test(i))return '剑谱';if(i==='xuehe_clue'||/^(pu|df|zt|ccf|k)_/.test(i))return '图谱';
 if(['xiling','jingpo','mutate'].includes(it.use)||GROWI.includes(i)||/^by_/.test(i))return '培养';if(BOSSI.includes(i))return '妖材';
 if(c==='炼材')return ['paper','ink'].includes(it.ic)?'纸墨':/锭$|磨石$|石$|砂$/.test(it.n)&&['ingot','whet','sand','ore','leiwen'].includes(it.ic)?'锭石':'器具';return BAGC[c]?c:'珍宝'}
/* 筛选条加格子；slot(id) 画一格 */
function bagHtml(ks,slot){const of=i=>rlmOf('i:'+i),L=sortBy(ks,i=>-of(i),i=>ITEMS[i].v),cats=Object.keys(BAGC).filter(c=>L.some(i=>bagCat(i)===c)),f=cats.includes(bankF)?bankF:'all',s=rlmCur('bank2');
 const L1=s==='all'?L:L.filter(i=>of(i)===+s),L2=f==='all'?L:L.filter(i=>bagCat(i)===f),A=L1.filter(i=>f==='all'||bagCat(i)===f);
 const val=l=>`<span class="tool"> · ${l.length} 种 · 值 ${fmt(l.reduce((a,k)=>a+ITEMS[k].v*S.bank[k],0))} 灵石</span>`,grid=l=>`<div class="bank">${l.map(slot).join('')}</div>`;
 const body=cats.map(c=>{const l=A.filter(i=>bagCat(i)===c);if(!l.length)return '';
  /* 只看丹药时再按炼丹页的分类分小段 */
  return catH(BAGC[c][0](),c,val(l))+(f==='丹药'?Object.keys(DANC).map(d=>{const m=l.filter(i=>danCat(i)===d);return m.length?`<h5 class="cath5">${DANC[d][0]()}${d} <small>${m.length}</small></h5>${grid(m)}`:''}).join(''):grid(l))}).join('');
 return `<div class="cbars">${catRow(f,L1.length,cats.map(c=>[c,c,BAGC[c][0](),L1.filter(i=>bagCat(i)===c).length,BAGC[c][1]]),v=>`data-bankf="${v}"`,'按种类筛选')}${rlmRow('bank2',s,L2,of,L)}</div>${body||noHit}`}

/* ---------- 功法、招式 ---------- */
function gfBig(k){if(['fa','melee','bossDmg','mobDmg','critDmg'].includes(k))return '攻伐';if(/^(mob|boss)(Drop|Gold)$/.test(k))return '百艺';if(k==='bt')return '渡劫';if(/^(xp|spd|cuts?|low|dbl|yld)_/.test(k)){const t=k.replace(/^[a-z]+_/,'');return ['cult','all','ti','fa','shen'].includes(t)?'修行':'百艺'}return '护体'}
const OWNIC=[csvg('<circle cx="16" cy="16" r="11" fill="#2f8f7a"/><path d="M10 16l4.500 5L22 11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),csvg('<circle cx="16" cy="16" r="10.500" fill="none" stroke="#8fa8a0" stroke-width="2.600" stroke-dasharray="5 4"/>')];
const ownRow=(k,cur,L,own,nm)=>catRow(cur,L.length,[['got',nm[0],OWNIC[0],L.filter(own).length,''],['no',nm[1],OWNIC[1],L.filter(x=>!own(x)).length,'']],cfAttr(k),'按得没得到筛选','catb2');
/* 两排筛选共用：big(x) 是第一排的值；返回 {bar, L} */
function pickTwo(key,L,T,big,own,nm,label){const cats=Object.keys(T).filter(c=>L.some(x=>big(x)===c)),f=cfGet(key+'1',cats),s=cfGet(key+'2',['got','no']);
 const ok=x=>s==='all'||(s==='got')===!!own(x),L1=L.filter(ok),L2=f==='all'?L:L.filter(x=>big(x)===f);
 return {cats,f,L:L1.filter(x=>f==='all'||big(x)===f),bar:`<div class="cbars">${catRow(f,L1.length,cats.map(c=>[c,c,T[c][0](),L1.filter(x=>big(x)===c).length,T[c][1]]),cfAttr(key+'1'),label)}${ownRow(key+'2',s,L2,own,nm)}</div>`}}
const ZSC=Object.fromEntries(PTHS.map((p,i)=>[p,[()=>p==='金'?csvg('<circle cx="16" cy="16" r="8" fill="none" stroke="#f2d36b" stroke-width="4"/><path d="M16 1l3 6h-6zM16 31l-3-6h6zM1 16l6-3v6zM31 16l-6 3v-6z" fill="#f2d36b"/>'):slotIc('weapon',PCOL[p],p),i<5?`${p}系法术`:`${p}门武技`]]).concat([['通用',[()=>icon('wheel','#9fb8b0'),'不分系、不分门的招式和神魂法术']]]));
const mvPath=x=>{const p=x.k==='wu'?x.men:x.el;return PTHS.includes(p)?p:'通用'};

/* ---------- 法宝囊 ---------- */
const GSLC={weapon:'#9fd0ff',armor:'#8fc0a0',head:'#e8c56a',neck:'#7fd0b8',back:'#c98ad8',off:'#8fb8ff',hand:'#d9a06a',feet:'#b9a08a'};
/* 第一排按部位加「珍藏」，选了兵器再多一排按九路；返回 {bar, L} */
function gearPick(){const G=S.gear,sl=g=>GEAR[g.b].slot,n=k=>G.filter(g=>k==='zc'?isZC(g.b):sl(g)===k).length,ok=[...SLOTS,...(n('zc')?['zc']:[])],f=ok.includes(S.gearF)?S.gearF:'all';
 let L=f==='all'?G:G.filter(g=>f==='zc'?isZC(g.b):sl(g)===f),r2='';
 const r1=catRow(f,G.length,ok.map(k=>k==='zc'?[k,'珍藏',icon('seal','#f2d36b'),n(k),'高级法宝，一键卖出和自动卖出都不碰']:[k,GSLOTN[k],k==='ring'?FPART.饰物[0]():k==='neck'?csvg('<path d="M7 4q9 16 18 0" fill="none" stroke="#c9b27a" stroke-width="2.400"/><circle cx="16" cy="20" r="8" fill="#7fd0b8"/><circle cx="16" cy="20" r="2.600" fill="#17332c"/>'):slotIc(k,GSLC[k]),n(k),'']),v=>`data-gearf="${v}"`,'按部位筛选');
 if(f==='weapon'){const W=L,c=cfGet('gear2',PTHS);r2=catRow(c,W.length,PTHS.map(p=>[p,p,ZSC[p][0](),W.filter(g=>wtOf(g)===p).length,`${p}这一路的兵器`]),cfAttr('gear2'),'按路筛选','catb2');if(c!=='all')L=W.filter(g=>wtOf(g)===c)}
 return {f,L,bar:`<div class="cbars">${r1}${r2}</div>`}}
