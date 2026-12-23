/* ===================== 规格 20 第六节：各系统首次开放的上手引导（v0.108.0）=====================
   和炼气期入门引导共用一张引导卡（场景画下面），同一时间只显示一段，不锁别的系统。
   存档（S.meta，跨世保留）：sg.d 已引导/不用教的系统，sg.p 进行中的{i 步数,b 起点计数}，sg.cur 当前显示的，sg.off 关闭；gc 小计数（秘境、妖王、论道、看过的页）。 */
const gcnt=k=>{const c=S.meta.gc=S.meta.gc||{};c[k]=(c[k]||0)+1};
const gflag=k=>{const c=S.meta.gc=S.meta.gc||{};if(!c[k]){c[k]=1;dirty=true}};
const gc0=k=>(S.meta.gc&&S.meta.gc[k])||0;
const sumP=()=>Object.values(S.rootP||{}).reduce((a,b)=>a+b,0)+Object.values(S.guP||{}).reduce((a,b)=>a+b,0);
const pupsX=()=>S.pups.filter(p=>!['dz','yy','avatar'].includes(p.kind));
const LFS=['lf1','lf2','lf3','lf4','lf5'];
/* 画成的战斗符（攻击符、护身符）张数，只做符纸、灵墨不算 */
const fuMade=()=>Object.values(ALLACT).reduce((a,x)=>x.sk==='fu'&&x.out&&Object.keys(x.out).some(o=>ITEMS[o]&&ITEMS[o].fk)?a+(S.st.acts[x.id]||0):a,0);
/* k 系统；nav 左栏哪一行亮光点；pg 打开哪些页时开始（cond 则条件一到就开始）；open 是否已开放；snap 起点计数；st 步骤 [页, 标题, 说明(≤40 字), f(b)→[已做,要做], 单位] */
const SG=[
{k:'shen',n:'神识',nav:'shen',pg:['shen'],open:()=>S.bt>=1,snap:()=>[S.st.acts.shen||0],st:[
 ['shen','观想一次','在「神识」页观想一次。神识上限决定能带几具战傀，也关系心魔劫的道心。',b=>[(S.st.acts.shen||0)-b[0],1],'次']]},
{k:'farm',n:'灵田',nav:'farm',pg:['farm'],open:()=>S.bt>=1,snap:()=>[S.st.harvest||0],st:[
 ['farm','种下一颗灵种','寻灵草时偶尔得灵种。在「灵田」选一块地种下，等它长大。',b=>[S.farm.some(p=>p.seed)||(S.st.harvest||0)>b[0]?1:0,1],'颗'],
 ['farm','等它成熟','成熟自动收获，闭关也照收；库里还有同种灵种就再耗 1 颗补种。',b=>[(S.st.harvest||0)-b[0],1],'次']]},
{k:'fu',n:'制符',nav:'fu',pg:['fu'],open:()=>S.bt>=1,snap:()=>[fuMade()],st:[
 ['fu',`画一张${gI('fu_huo')}`,`${gLv('u2')}用 ${gIn('u2')} 画${gI('fu_huo')}。护身的${gI('fu_jin')}要 ${ALLACT.u4.lv} 级，用 ${gIn('u4')}。`,b=>[fuMade()-b[0],1],'张'],
 ['combat','带上它','在斩妖页「招式配置 → 丹符」把它放进攻击符栏，战斗中自动打出。',()=>[(S.fuA&&has(S.fuA))||(S.fuD&&has(S.fuD))?1:0,1],'张','fu']]},
{k:'yushou',n:'御兽',nav:'yushou',pg:['yushou'],open:()=>S.bt>=1,snap:()=>[0],st:[
 ['combat','收服第一只灵兽',`制符里画${gI('fu_ys1')}，斩妖页勾上「收服」，打能收服的妖兽就有几率得到；灵兽蛋也能孵出。`,()=>[S.beasts.length,1],'只'],
 ['yushou','设为出战','在「御兽」页把它设为出战：分担伤害，平时还自己产出副产物。',()=>[S.beasts.some(x=>x.role==='fight')?1:0,1],'只']]},
{k:'sect',n:'宗门',nav:'sect',pg:['sect'],open:()=>S.bt>=1,snap:()=>[0],st:[
 ['sect','拜入一个宗门','在「宗门」选一家拜入，之后接差事、换宝物、一路做到宗主。',()=>[inSect()?1:0,1],'家'],
 ['sect','看看宝库和差事','在宗门页看一眼差事栏和宝库，做差事攒贡献来换宝物。',()=>[inSect()&&gc0('v_sect')?1:0,1],'']]},
{k:'dong',n:'洞府',nav:'dong',pg:['dong'],open:()=>S.bt>=1,snap:()=>[0],st:[
 ['dong','建第一间静室','在「洞府」建一间静室，它会加修炼和神识经验。',()=>[(S.dong.b.jingshi||0)>0?1:0,1],'间']]},
{k:'dg',n:'秘境',nav:'dg',pg:['dg'],open:()=>S.bt>=2,snap:()=>[gc0('dg')],st:[
 ['fu','做一张令符','进秘境要同阶令符，在「制符」里制作，不能买卖。',b=>[LFS.some(i=>has(i))||gc0('dg')>b[0]?1:0,1],'张'],
 ['dg','进一次秘境','在「秘境」选一座进去，一层层闯到宝箱为止。',b=>[gc0('dg')-b[0],1],'次']]},
{k:'zhen',n:'布阵',nav:'zhen',pg:['zhen'],open:()=>S.bt>=2,snap:()=>[S.st.acts.zhen||0,S.st.zhenPlaced||0],st:[
 ['zhen','做一个阵盘','在「布阵」炼一个阵盘，生活阵加经验，战阵助战。',b=>[(S.st.acts.zhen||0)-b[0],1],'个'],
 ['zhen','布下阵盘','在布阵页点阵盘把它布下，阵盘按次数起效。',b=>[(S.st.zhenPlaced||0)-b[1],1],'座']]},
{k:'dao',n:'大道',nav:'dao',pg:['dao','cult'],open:()=>S.bt>=2,snap:()=>[0],st:[
 ['cult','参悟大道雏形','在「修炼」页参悟一条大道，之后随修为逐层领悟；道果页收集永久加成。',()=>[S.law?1:0,1],'条']]},
{k:'gf',n:'功法',nav:'gf',cond:1,open:()=>S.gf.length>0,snap:()=>[0],st:[
 ['gf','看看功法加成','打开「功法」页，学会的功法永久生效，熟稔会自己涨。',()=>[gc0('v_gf')?1:0,1],'']]},
{k:'grow',n:'灵根根骨培养',nav:'ti',cond:1,open:()=>GROW.lc.concat(GROW.gc).some(i=>has(i)),snap:()=>[sumP()],st:[
 [()=>GROW.lc.some(i=>has(i))?'cult':'ti','提纯或淬骨一次','灵根提纯：在「修炼」页点灵根那一行打开；根骨淬骨：在「炼体」页。',b=>[sumP()-b[0],1],'次']]},
{k:'yy',n:'元婴分身',nav:'cult',pg:['cult'],open:()=>S.bt>=3,snap:()=>[0],st:[
 ['cult','给分身派一门修行','在右栏「同时在做」给元婴分身选一门修行，它不超过本体修炼等级。',()=>[S.pups.some(p=>p.kind==='yy'&&p.job)?1:0,1],'个']]},
{k:'kui',n:'傀儡',nav:'kui',pg:['kui'],open:()=>S.bt>=3,snap:()=>[0],st:[
 ['kui','造一具劳作傀',`在「傀儡术」造一具劳作傀，最低一阶用 ${gIn('k1')}。`,()=>[pupsX().length?1:0,1],'具'],
 ['cult','派它去采集','在右栏「同时在做」给傀儡选一份采集差事。',()=>[pupsX().some(p=>p.job)?1:0,1],'具']]},
{k:'avatar',n:'身外化身',nav:'kui',pg:['kui'],open:()=>S.bt>=4,snap:()=>[0],st:[
 ['kui','炼成身外化身','在「傀儡术」炼身外化身。化身只斩本体已斩够 '+(typeof AVMIN==='undefined'?20:AVMIN)+' 只的妖兽。',()=>[S.pups.some(p=>p.kind==='avatar')?1:0,1],'具'],
 ['cult','派化身去历练','在右栏「同时在做」给化身选一处斩妖或秘境。',()=>[S.pups.some(p=>p.kind==='avatar'&&p.job)?1:0,1],'具']]},
{k:'cc',n:'诸宗传承',nav:'sect',pg:['sect'],open:()=>S.bt>=2&&inSect(),snap:()=>[gc0('cc')],st:[
 ['sect','论道一场','在宗门页「诸宗传承」选一家论道，输赢都算；赢了能夺来他宗的专属玩法。',b=>[gc0('cc')-b[0],1],'场']]},
{k:'lsz',n:'聚灵阵',nav:'dong',pg:['dong'],open:()=>S.bt>=2&&(S.dong.b.jingshi||0)>0,snap:()=>[0],st:[
 ['dong','开一档聚灵阵','洞府里的聚灵阵选一档，按小时耗灵石，全部经验都加成。',()=>[(S.lsz||0)>0?1:0,1],'档']]},
{k:'yw',n:'妖王',nav:'yw',cond:1,open:()=>MAPS.some(mp=>(S.kills[mp.boss]||0)>=YWOPEN),snap:()=>[gc0('yw')],st:[
 ['yw','挑战一次妖王','妖王要用引子召出，引子从哪来，悬停妖王卡看。挑战一次，输赢都算。',b=>[gc0('yw')-b[0],1],'次']]},
{k:'life',n:'轮回',nav:'life',cond:1,open:()=>canAsc(),snap:()=>[0],st:[
 ['life','看看轮回结算','「轮回」页列着带走与清掉的东西：道心、功法、见闻录带走，境界物品清掉。不用立刻转世。',()=>[gc0('v_life')?1:0,1],'']]},
];
const SGM={};SG.forEach(g=>SGM[g.k]=g);
const SGS=()=>{const m=S.meta;return m.sg||(m.sg={d:{},p:{},cur:null,off:false})};
function sgOn(){const g=S.meta.sg;return !!g&&!g.off&&!TESTMODE&&!S.dead&&S.root.length&&!gOn()}
const sgDone=(g,p)=>{const f=g.st[p.i];if(!f)return true;const [c,n]=f[3](p.b||[]);return c>=n};
function sgFinish(k,quiet){const s=SGS();s.d[k]=1;delete s.p[k];if(s.cur===k)s.cur=null;if(!quiet)log(`已掌握${SGM[k].n}。`,'good');const nx=Object.keys(s.p)[0];if(nx&&!s.cur)s.cur=nx;dirty=force=true}
function sgStep(){if(!sgOn())return;const s=SGS(),v=S.view;(S.meta.gc=S.meta.gc||{})['v_'+v]||gflag('v_'+v);
 for(const k of Object.keys(s.p)){const g=SGM[k],p=s.p[k];if(!g){delete s.p[k];continue}if(k==='fu'&&!p.v2){p.v2=1;if(!p.i)p.b=g.snap()}/* v0.108.1 制符第一步改按画成的战斗符计，旧起点作废 */const was=p.i;while(p.i<g.st.length&&sgDone(g,p))p.i++;if(p.i>=g.st.length){sgFinish(k);}else if(p.i!==was)dirty=force=true}
 if(s.cur&&!s.p[s.cur])s.cur=Object.keys(s.p)[0]||null;
 for(const g of SG){if(s.d[g.k]||s.p[g.k]||!g.open())continue;if(!g.cond&&!g.pg.includes(v))continue;
  if(g.st.every(()=>false))continue;s.p[g.k]={i:0,b:g.snap()};s.cur=g.k;dirty=force=true;break}}
function sgBar(gh){if(gh||!sgOn())return '';const s=SGS(),k=s.cur,g=k&&SGM[k],p=g&&s.p[k];if(!p)return '';
 const [pg0,t,d,f,u,ct]=g.st[p.i],pg=typeof pg0==='function'?pg0():pg0,[c,n]=f(p.b||[]),open=GDOPEN===100+p.i;
 const chips=Object.keys(s.p).filter(x=>x!==k).map(x=>`<button class="chip sgp" data-sgp="${x}" data-tip="${SGM[x].n}的上手引导还没做完，点这里回去">${SGM[x].n} ›</button>`).join('');
 return `<div class="gdb sgb${open?' gdo':''}"><div class="gdt"><span class="gdn">上手 · ${g.n}${g.st.length>1?` ${p.i+1}/${g.st.length}`:''}</span><b>${t}</b>${u?`<span class="gdc">${Math.min(c,n)} / ${n} ${u}</span>`:''}${chips}<button class="gdsk" data-sgskip="${k}">不用教</button></div>${u?`<div class="gdbar"><span style="width:${Math.min(100,c/n*100)}%"></span></div>`:''}<p>${d}</p><div class="gda">${gGoBtn(pg,ct)}<button class="chip gdx" data-gdx="${100+p.i}">${open?'收起 ▴':'展开 ▾'}</button></div></div>`}
/* 左栏光点：开放了、还没教完的系统保持亮着 */
function sgLit(k){if(!sgOn())return false;const s=SGS();return SG.some(g=>g.nav===k&&!s.d[g.k]&&g.open())}
