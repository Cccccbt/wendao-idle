/* 装进实验室之前，把游戏里写死的几个数和函数放开（只改实验室这一份，游戏文件不动）。worker.js 和 play.html 都用它。
   LABPS：文件 → [叫什么, [原来的写法, 换成什么], …]，后面几对是同一处在别的版本里的写法，有一对对上就行；只写一半的，是那个版本已经照新规矩写了，不用换。
   游戏改了写法、一处都对不上时，LABV.miss 记下名字，对应的数不出现在左边；tests/lab.test.js 会报出来。
   LABV 里的数全是「线上没有、或线上写死」的，开头的值就是线上现在的规矩；怎么用见 rules.js */
const L5=()=>[0,0,0,0,0];
var LABV={lay:.15,weak:25,cut:1,l9o:0,own:0,ax:0,tj:0,evo:[3,3,3,3,3],wq:.0063,jf:.004,cap:L5(),di:L5(),dz:{wx:L5(),ww:L5()},dzm:{wx:2,ww:2},dza:0,dzt:12,d9bs:0,tkn:0,tg:0,jin:0,d9:{金:L5(),水:L5(),木:L5(),火:L5(),土:L5(),拳:L5(),掌:L5(),腿:L5(),剑:L5()},d9b:{金:L5(),水:L5(),木:L5(),土:L5(),拳:L5(),掌:L5(),腿:L5(),剑:L5()},d9c:{金:L5(),水:L5(),木:L5(),火:L5(),土:L5(),拳:L5(),掌:L5(),腿:L5(),剑:L5()},d9p:{cd:1,火near:1,水t:8,木t:4,木feed:2,土t:6,土thick:1,土tight:1,金n:3,拳t:6,拳ext:1,掌n:2,腿t:6,腿kick:2,腿st:1,剑n:3},rg:-1,pz:-1,mq:.35,mq0:1,csl:0,za:0,zf:1,zw:1,zf2:1,zw2:1,k9:0,gj:0,bn:0,tx:.08,sui:L5(),hy:L5(),bz:L5(),tk:L5(),zs:.05,fh:1,sn:{},jy:{},lc:{},miss:[]};
const LABPS={'data.js':[['九层倍数',[/^const (L9B?)=/m,'let $1=']],['灵根同系',[/^const (RTB)=/m,'let $1=']],['法武齐鸣',[/^const RESG=/m,'let RESG=']],['根骨同门',[/^const (GUB)=/m,'let $1=']]],
'lian.js':[['辅助不算系',['if(!(x.k===\'fa\'?FA5:MENS).includes(p))return;const L=','if(LABV.ax&&sp.aux||!(x.k===\'fa\'?FA5:MENS).includes(p))return;const L='],["if(sp.aux||!(x.k==='fa'"]],['一次叠几层',['const deepOn=','let deepOn=']],
 /* 相克那一环：「相克必暴击加伤」填 0 就是整条去掉，规矩在 rules.js，这里收拾说明和五行环里面的线。打妖兽的五行克制不动 */
 ['相克',['const lianRel=','let lianRel=']],['五行环的说明',[" ×0.80`)}><circle"," ×${labBk().toFixed(2)}`)}><circle"],["：两系相接必定暴击；$","：${LIAN.keCr>0?'两系相接必定暴击；':''}$"],["'五行环：外圈箭头是相生，里面的是相克。","'五行环：外圈箭头是相生'+(LIAN.keCr>0?'，里面的是相克':'')+'。"]],['五行环里面的线',["${SHO.map(e=>seg(e,KE[e],'ke')).join('')}","${LIAN.keCr>0?SHO.map(e=>seg(e,KE[e],'ke')).join(''):''}"]]],
/* 画招式的零件放出来，lab/dzart.js 画万武归宗用 */'moves.js':[['画招的零件',['return {MVI,MVA,HMO,HM,playMove,heroPose','globalThis.MVK={P,N,shot,glow,ring,spray,cut,line,fall,pathD,dust,crack,shadow,later,star,cresB,blade,flyBlade,fist,palm,leg,mount,at,E3,IN,PAL};return {MVI,MVA,HMO,HM,playMove,heroPose']]],
'ui.js':[['被克的小签',["['seal','×0.80',`被","['seal','×'+labBk().toFixed(2),`被"]],['被克的说明',["属妖兽抵消 ×0.80`","属妖兽抵消 ×${labBk().toFixed(2)}`"]],
 /* 五只首领的新本事，规矩在 boss.js */['首领本事的小条',['c=C.bm&&C.bm.cast;cw.hidden=!c;','c=C.bm&&C.bm.cast;cw.hidden=!c&&!labCw(cw,w,e);']],['首领会召唤的说明',["enrage:'血少时狂暴'}[x.mech]","enrage:'血少时狂暴'}[labNB(x)&&x.mech==='summon'?'':x.mech]"]]],
'fxtip.js':[['首领本事的悬停',["if(b.cast)add({k:'cast'","labFxB(m,add);if(b.cast)add({k:'cast'"]]],
'mvinfo.js':[['招式详情的被克',["kt>0?'×1.30':'×0.80'","kt>0?'×1.30':'×'+labBk().toFixed(2)"]]],
'tsgear.js':[['特殊装备起没起效',["const s=TSM[id].sc,u=tsUp(s),t=TSUI[s];","const s=TSM[id].sc,no=labTsNo(id),u=tsUp(s)&&!no,t=TSUI[s];"],["'照现在的出招顺序，不起效'","no||'照现在的出招顺序，不起效'"]]],
'ui2.js':[['首领本事的小条（斩妖页）',['${BOSSM[x.id]&&BOSSM[x.id].cn?`<div id="mcw"','${BOSSM[x.id]&&(BOSSM[x.id].cn||labNB(x))?`<div id="mcw"']],['战法页的相克',["[ori('ke'),'链里相克',","LIAN.keCr>0&&[ori('ke'),'链里相克',"]]],
'guide.js':[['五行环的引导',["'亮着的是你排的几系。顺着外圈箭头接是相生，这一环加倍；沿里面的线接是相克，后一招必定暴击。拖动换先后就能改。'","()=>'亮着的是你排的几系。顺着外圈箭头接是相生，这一环加倍'+(LIAN.keCr>0?'；沿里面的线接是相克，后一招必定暴击':'')+'。拖动换先后就能改。'"]]],
'hpmap.js':[['斩妖回气血（气血图）',['maxHp()*TIAOXI','maxHp()*LABV.tx'],['，打死一只调息回一点`',"${LABV.tx>0?'，打死一只调息回一点':''}`"],["'没带疗伤丹，气血只靠招式、装备和调息回'","'没带疗伤丹，气血只靠招式'+(LABV.tx>0?'、装备和调息回':'和装备回')"]]],
'order.js':[['元素链的小签',["\\n相克相接的那一招必定暴击${A.ke?`，一轮 ${n2(A.ke)} 次`:''}","${LIAN.keCr>0?`\\n相克相接的那一招必定暴击${A.ke?`，一轮 ${n2(A.ke)} 次`:''}`:''}"]],['专精的小签',['else if(f.length===1)h+=','else if(f.length===1&&deepOn(f[0]))h+='],['else if(w.length===1)h+=','else if(w.length===1&&deepOn(w[0]))h+=']]],
'core.js':[['斩妖回气血',['maxHp()*TIAOXI','maxHp()*LABV.tx']],['弱招补底',['Math.max(0,25*','Math.max(0,LABV.weak*']],['持剑给法术加成',['wAtk()*.004*(1+jzB().sp)','wAtk()*LABV.jf*(1+jzB().sp)']],['每层熟练',['(1+lv*.15)','(1+lv*LABV.lay)']],
 ['加成上限',['d*=gearPen(m).out','d*=gearPen(m).out*LABV.cut']],['加成上限（持续伤害）',['function mDir(e){','function mDir(e){e*=LABV.cut;']],
 ['不分路的招九层',[/\(L9B\[(sp\.el|menOf\(sp\))\]\|\|0\)/g,'(L9B[$1]??LABV.l9o)'],['?L9:1.3:1','?L9:1.3*(1+LABV.l9o):1']],
 ['本境界的底',['const rmP=','let rmP=']],['武技加成',['const wuP=','let wuP=']],['持续伤害的底',['const meleeMax=','let meleeMax=']],
 ['武技只算写的威力',['(spBase(sp)+(sp.wq?wAtk()*2:fistAtk()*(armed()?1:2)+(armed()?0:wAtk()*2)))*(!sp.wq&&!armed()?1.25:1)','(spBase(sp)+(LABV.own?0:sp.wq?wAtk()*2:fistAtk()*(armed()?1:2)+(armed()?0:wAtk()*2)))*(!LABV.own&&!sp.wq&&!armed()?1.25:1)']],
 ['毒只算一遍底',["wk('poisK')*rmP(true,'木')","wk('poisK')*(LABV.own?1:rmP(true,'木'))"]],['武技附带气血',["if(wu&&L('ti')>=40)","if(!LABV.own&&wu&&L('ti')>=40)"]],['剑意斩的兵器攻击',['(180+wAtk()*3)',"(LABV.own?180*labL9(labLv('剑',true),'剑'):180+wAtk()*3)"]],
 ['每招几点剑意',["(C.jy||0)+5*(1+mkv('剑','rate'));jyCheck()}{","(C.jy||0)+(LABV.jy[sid]??5)*(1+mkv('剑','rate'));jyCheck()}{"]],
 ['每招的连击几率',['const kw={...(sp.kw||{})};if(ln','const kw={...(sp.kw||{})};if(LABV.lc[sid])kw.combo=(kw.combo||0)+LABV.lc[sid];if(ln']],
 ['九层才给的那两样',['if(!wu&&(lv>=9||faIdx()>=5))for(const x in ELKW[sp.el])kw[x]=(kw[x]||0)+ELKW[sp.el][x];','if(!wu)for(const x in ELKW[sp.el]){const g=labK9f(lv,x);if(g)kw[x]=(kw[x]||0)+ELKW[sp.el][x]*g}']],['九层才给的暴击',['if(wu&&lv>=9)kw.crit=(kw.crit||0)+.1;','if(wu&&labK9(lv))kw.crit=(kw.crit||0)+.1*labK9(lv);']],
 ['辅助不接环',["if(lianStep(C.ln,sp.el).fin)C.finQ=1;fxQ();auxDo(sp)","if(!LABV.ax&&lianStep(C.ln,sp.el).fin)C.finQ=1;fxQ();auxDo(sp)"],["if(sp.aux){sgDo('aux');fxQ();"]],
 ['冰封结束',['if(C.frozen<=0){C.ccImm=WUK.frzImm;','if(C.frozen<=0){LABTHAW(m);C.ccImm=WUK.frzImm;']],['闪开妖兽',["(C.zy||0)+12*tsZy());gwAwk('木')","(C.zy||0)+12*tsZy());LABKICK(m);gwAwk('木')"]],
 ['震山掌附带',["if(sid==='zhenshan')d+=maxHp()*.05","if(sid==='zhenshan')d+=maxHp()*LABV.zs"]],['符火燎原附带',["if(sid==='fuhuo')d*=1+(B.fu||0)+L('fu')*.02","if(sid==='fuhuo')d*=1+((B.fu||0)+L('fu')*.02)*LABV.fh"]],
 ['招牌效果',['const wk=k=>','let wk=k=>']],['灵耗起步几成',['(.35+.65*t)','(LABV.mq+(1-LABV.mq)*t)']],['炼气灵耗起步',['if(!b)return u[0];','if(!b)return u[0]*(LABV.mq0+(1-LABV.mq0)*Math.min(1,Math.max(0,(L(\'fa\')-1)/(LVCAP[0]-1))));']],['每层省几成',['(splLv(x.id)>=6?.75:1)','(LABV.csl>0?1-LABV.csl*Math.min(9,splLv(x.id)):splLv(x.id)>=6?.75:1)']],['大招的威力',['else d=spRaw(sp)*elMult(sp.el,m);','else d=spRaw(sp)*elMult(sp.el,m);if(sp.dz)d=labDzD(sp,lv);if(sp.d9)d*=LD9X;']],['法术被克',['function elMult(el,m){','function elMult(el,m,fa){']],['法术被克打几成',["x*=bm('bk',.8)","x*=bm('bk',fa?labBk():.8)"]],['招式被克',['d=spRaw(sp)*elMult(sp.el,m);','d=spRaw(sp)*elMult(sp.el,m,1);']],['战法被克',['*(fa?elMult(el,m):1)','*(fa?elMult(el,m,1):1)']],
 ['战意消耗',['const zyPay=','let zyPay=']],['妖兽准头',['const monCh=','let monCh=']],['出手用时',['const spT=','let spT=']],['护盾挡下多少',['const shTake=','let shTake=']],['妖兽出手快慢',['const monRate=','let monRate=']],
 ['武技自带的连击',["((kw.combo||0)*wk('comboP')+(!wu","((kw.combo||0)*(wu&&LABV.tg?1:wk('comboP'))+LABV.jin+(!wu"]],
 ['首领的召唤',["if(m.mech==='summon'){C.sumT+=dt","if(m.mech==='summon'&&!labNB(m)){C.sumT+=dt"]],['首领的新本事',['if(C.mt>=m.spd){C.mt-=m.spd;monHit(m,1)}}\n}','if(C.mt>=m.spd){C.mt-=m.spd;monHit(m,1)}}\nLABBS(m,dt)}']],
 ['一招打中',["HITSP=null;if(sid==='yuling'","HITSP=null;LABHIT(sp,wu);if(sid==='yuling'"]]]};
function labPatch(url,s){for(const f in LABPS)if(url.includes('/'+f))for(const [n,...P] of LABPS[f]){let hit=0;for(const [a,b] of P){const y=typeof a==='string';if(!(y?s.includes(a):s.search(a)>=0))continue;hit=1;if(b!=null)s=y?s.split(a).join(b):s.replace(a,b)}if(!hit)LABV.miss.push(n)}return s}
const labPatched=url=>Object.keys(LABPS).some(f=>url.includes('/'+f));
