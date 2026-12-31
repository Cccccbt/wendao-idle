/* ===================== 悬浮窗里的用途简介（v0.133.0） =====================
   一句话说清「这是什么、有什么用」。用在哪、涨多少都从配方和效果数据现取；ITEMS 的 d 只写数据里算不出来的。
   没见过的成品不报名字（和脉络同一套见过判定），只说用在哪门技艺。返回纯文字，不带标签。 */
const USEW={cult:'修为够了就升级、突破',ti:'练高了涨气血与减伤',fa:'练高了涨灵力与法术威力',shen:()=>S.bt<2?'练高了神识更强':S.bt<3?'练高了能多带战阵':'练高了能多带战傀和战阵',yushou:'每 25 级多带一只灵兽出战，收服也更容易'};
const usew=k=>typeof USEW[k]==='function'?USEW[k]():USEW[k];
const USEV={alch:'炼丹',forge:'炼器',fu:'画符',zhen:'炼阵盘',kui:'造傀儡',yushou:'御兽',farm:'灵田',herb:'寻灵草',wood:'取灵木',mine:'掘灵矿'};
const USET={cult:'修炼',ti:'炼体',fa:'炼法',shen:'练神识',yushou:'养灵兽'};
const USEP=['cult','ti','fa','shen','yushou'];
const useEnd=s=>s&&!/[。…！？]$/.test(s)?s+'。':s||'';
/* 这件东西是什么：看它从哪门技艺来 */
let USEK=null;
function useKind(id){if(!USEK){USEK={};const N={herb:'灵草',wood:'灵木',mine:'灵矿',alch:'丹药',forge:'器物',fu:'符箓',zhen:'阵盘'};
  for(const a of Object.values(ALLACT))if(!a.sp)for(const o in a.out||{})if(!USEK[o]&&N[a.sk])USEK[o]=N[a.sk];
  for(const s in CROPS){USEK[s]='灵种';USEK[CROPS[s].out]=USEK[CROPS[s].out]||'灵草'}}
 const I=ITEMS[id];if(/^yd\d/.test(id))return '妖丹';if(I.ic==='incense')return '香';if(/锭$/.test(I.n))return '炼好的锭';if(/纸$/.test(I.n))return '画符的纸';if(/墨$/.test(I.n))return '画符的墨';if(I.ic==='fu')return '符箓';return USEK[id]||'材料'}
const USEU={丹药:'颗',妖丹:'颗',香:'支',符箓:'张'};
/* 修行类动作拿它做什么：每份涨多少，或破哪道关。破关写在后面；第二门起不再解释那门有什么好处 */
function useTrain(id){const k=useKind(id),u=USEU[k]||'份',l=consR(id).filter(a=>USEP.includes(a.sk)&&!a.gear).slice(0,2);
 return l.map((a,i)=>{if(a.stg){const g=STG[a.stg.sk][a.stg.i];return `破${SK[a.sk].n}关隘「${g.n}」时用，过关后 ${fxText(g.b)}${a.stg.sk==='fa'&&AUXG.includes(a.stg.i+1)?`，悟出${auxGate(a.stg.i+1)}`:''}。`}
  return `${USET[a.sk]}时用，「${actName(a)}」每${u} +${n2(xpGain(a)/a.in[id])} ${a.sk==='cult'?'修为':SK[a.sk].n+'经验'}${i?'':'，'+usew(a.sk)}。`}).join('')}
/* 做别的东西用：按技艺归类，报两样见过的成品 */
function useMake(id){const g={};for(const a of consR(id))if(!USEP.includes(a.sk)||a.gear)(g[a.sk]=g[a.sk]||[]).push(a);
 const l=Object.entries(g).sort((a,b)=>b[1].length-a[1].length).map(([k,as])=>{const s=as.filter(maiActSeen).slice(0,2).map(actName);return USEV[k]+(s.length?`（${s.join('、')}${as.length>s.length?` 等 ${as.length} 种`:''}）`:'')});
 const nd=maiOut('i:'+id).map(e=>e.t),sys=[];if(nd.includes('s:jx'))sys.push('祭炼法宝');if(nd.includes('s:dong'))sys.push('建洞府');if(nd.includes('s:town'))sys.push('建宗门');
 const all=[...l,...sys];return (all.length?`用来${all.join('、')}。`:'')+(nd.includes('s:kl')?'用不上时可作帮手的口粮。':'')}
function itemUse(id){const I=ITEMS[id];if(!I)return '';const k=useKind(id),tr=useTrain(id),d=useOnly(I.d)?'':I.d||'';
 if(CROPS[id]){const o=CROPS[id].out;return `灵种，种在「灵田」，长成收${ITEMS[o].n}。`}
 if(I.heal)return `疗伤丹药，斩妖时气血低了自动服用，回复气血 ${fmt(I.heal)}。${useEnd(d)}`+useMake(id);
 if(I.fk)return `${I.fk==='atk'?'攻击符':'护身符'}，放进「招式配置」的丹符栏，斩妖时自动用出，${I.fk==='atk'?'伤害':'护盾'} ${fmt(I.pw)}${I.fk==='atk'?'':'，每下挡一半伤害'}。${useEnd(d)}`+tr+useMake(id);
 if(I.aid)return `${useKind(id)==='符箓'?'符箓':I.aid.k==='shen'?'养神的灯':I.aid.k==='ti'?'练功器具':AIDK[I.aid.k].n}，${d?useEnd(d):''}${aidUse(id)}`+tr+useMake(id);
 if(I.zl&&I.zb)return `${d?useEnd(d):`${I.zl==='war'?'战斗阵':'生活阵'}：${fxText(I.zb)}。`}${id==='z_kunshou'?`现在准头各 +${balV(BAL.wl.zt.zk)}。`:''}在「布阵」页布下生效。`;
 /* 修行用品：d 里有意思的留下（可直接服用的药效、器具长什么样），只说「修炼时服用」的不重复 */
 if(tr)return (d&&(I.use||!/时用|消耗|服用|点燃|用品|也用|温养/.test(d))?useEnd(d):`${k}，`)+tr+(d?'':useMake(id));
 {const z=I.zb||(I.zbao&&I.zbao.b);if(z)return useEnd(d)+`效果：${fxText(z)}。`}
 if(d)return useEnd(d);
 const m=useMake(id);return m?`${k}，${m}`:`${k}，眼下还用不上，先留着。`}
/* 动作卡：做出东西的说那样东西，修行的说涨什么 */
/* 碎片互换：通用合成专用，专用换通用 */
const spUse=a=>{const i=Object.keys(a.in)[0];return isZspM(i)?`用不上的${ITEMS[i].n}，${a.in[i]} 片换 1 片通用碎片。`:'1 片通用碎片合成 1 片专用碎片。'};
function actUse(a){if(a.sp)return spUse(a);const o=a.out&&Object.keys(a.out)[0];if(o)return itemUse(o);
 if(a.gear)return `${GSLOTN[GEAR[a.gear].slot]}，炼成后在「法宝囊」穿上生效。`;
 if(a.tool)return `${SK[a.tool.sk].n}的工具，造好就一直生效。`;
 if(a.pup)return a.pup.kind==='war'?'战傀，占神识，随你一起斩妖。':a.pup.kind==='hufa'?`护法傀，${pupDuty(a.pup)}。`:a.pup.kind==='avatar'?'身外化身，替你去斩妖、重复打秘境。':`干活的傀儡，${pupDuty(a.pup)}。`;
 if(a.stg)return `${useEnd(a.d)}过关后 ${fxText(STG[a.stg.sk][a.stg.i].b)}，永久生效${a.stg.sk==='fa'&&AUXG.includes(a.stg.i+1)?`；悟出${auxGate(a.stg.i+1)}`:''}。`;
 if(!USEP.includes(a.sk))return useEnd(a.d);
 const i=Object.keys(a.in||{});return `${i.length?`用${i.map(x=>ITEMS[x].n).join('、')}${a.sk==='yushou'?'养灵兽':'修行'}`:'不耗材料的修行'}，涨${a.sk==='cult'?'修为':SK[a.sk].n+'经验'}；${usew(a.sk)}。`}
