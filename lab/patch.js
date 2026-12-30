/* 装进实验室之前，把游戏里写死的几个数和函数放开（只改实验室这一份，游戏文件不动）。worker.js 和 play.html 都用它。
   LABPS：文件 → [叫什么, [原来的写法, 换成什么], …]，后面几对是同一处在别的版本里的写法，有一对对上就行。
   游戏改了写法、一处都对不上时，LABV.miss 记下名字，对应的数不出现在左边；tests/lab.test.js 会报出来。
   招式层的数（招式、大招、招牌、每环每门）都在 js/bal.js 的表里，不用放开，knobs.js 直接改那张表 */
var LABV={cut:1,cap:[0,0,0,0,0],sn:{},jy:{},lc:{},miss:[]};
const LABPS={'data.js':[['灵根同系',[/^const (RTB)=/m,'let $1=']],['根骨同门',[/^const (GUB)=/m,'let $1=']]],
'lian.js':[['一次叠几层',['const deepOn=','let deepOn=']]],
'core.js':[['加成上限',['d*=gearPen(m).out;','d*=gearPen(m).out*LABV.cut;']],['加成上限（持续伤害）',['function mDir(e){','function mDir(e){e*=LABV.cut;']],
 ['每招几点剑意',["(C.jy||0)+5*(1+mkv('剑','rate'));jyCheck()}{","(C.jy||0)+(LABV.jy[sid]??5)*(1+mkv('剑','rate'));jyCheck()}{"]],
 ['每招的连击几率',['const kw={...(sp.kw||{})};if(!wu)','const kw={...(sp.kw||{})};if(LABV.lc[sid])kw.combo=(kw.combo||0)+LABV.lc[sid];if(!wu)']]]};
function labPatch(url,s){for(const f in LABPS)if(url.includes('/'+f))for(const [n,...P] of LABPS[f]){let hit=0;for(const [a,b] of P){const y=typeof a==='string';if(!(y?s.includes(a):s.search(a)>=0))continue;hit=1;if(b!=null)s=y?s.split(a).join(b):s.replace(a,b)}if(!hit)LABV.miss.push(n)}return s}
const labPatched=url=>Object.keys(LABPS).some(f=>url.includes('/'+f));
