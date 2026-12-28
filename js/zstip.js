/* ===================== 专属妖宝：一句话说明、悬停、状态标签（规格 53） =====================
   数都从 data.js 的 ZXV 现取。悬停里写多少，战斗里就是多少；上限、间隔、怎么折算、和别处加成怎么算都要写出来。
   ZXTX 一句话（法宝说明里那行），ZXRW 悬停里一行一个图标，ZXHT 悬停末尾的提醒，ZXTG 战斗里的状态标签。 */
/* 按「上一招去掉本路加成」报数，这样写出来的数戴什么都不变 */
const zxP=(k,x=1)=>pct(ZXV[k].v*x);
const ZXTX={fox:v=>`灼烧每炸一次（灼爆或引爆）多一团狐火绕身，最多 ${v.max} 团，每团每 ${v.t} 秒咬妖兽一口，每口打上一招火法的 ${zxP('fox')}，咬满 ${v.n} 口散去`,
crow:()=>`妖兽头一次被点着时、它每次出手时，身上每层灼烧都化作火鸦啄它一口，每口打上一招火法的 ${zxP('crow')}`,
blood:v=>`灵力不够放火法时，扣 ${pct(v.hp)} 气血照样放出，这一招的火系伤害加成多 ${zxP('blood')}，每 ${v.cd} 秒最多一次，气血不高于 ${pct(v.lo)} 时不扣`,
ghost:v=>`灼烧上限多 ${v.cap} 层，不再灼爆、引爆，攒到 ${v.n} 层后放一招别的（别系法术、武技、辅助招），幽火全炸，${v.n} 层打上一招火法的 ${zxP('ghost',v.n*v.n)}，层数越多炸得越狠`,
sun:v=>`每打中一招火法日头升一格，最多 ${v.n} 格，出招后妖兽身上的灼烧不少于日头格数，打中一招别的落 ${v.dn} 格，满格时金乌每 ${v.t} 秒扑下来一次，打上一招火法的 ${zxP('sun')}`,
/* 水 */
ice:v=>`每冰封一次留下 ${v.n} 枚冰棱，最多存 ${v.max} 枚，之后每打中一招水法射出一枚，打这一招的 ${zxP('ice')}`,
wave:()=>`妖兽冻不住的那几秒，每打中一招水法，把它身上的寒气全化成一道浪，每层寒气打这一招的 ${zxP('wave')}`,
dew:v=>`每冰封一次凝一滴露，最多 ${v.max} 滴，灵力不够放水法时用掉一滴，不耗灵力照样放出，这一招的水系伤害加成多 ${zxP('dew')}，每 ${v.cd} 秒最多一次`,
frost:v=>`不再冰封妖兽，寒气一直留在它身上，每层寒气让水法出手快 ${pct(v.v)}`,
tide:v=>`每放 ${v.n} 招水法（辅助招也算）涨潮 ${v.t} 秒，潮水里水系伤害加成多 ${zxP('tide')}，退潮后重新攒`,
/* 木 */
bamboo:v=>`毒每跳一次，妖兽身上长一节竹子并刺它一下，每节打上一招木法的 ${zxP('bamboo')}，最多 ${v.max} 节，换了妖兽重新长`,
snake:v=>`毒跳伤也能暴击，暴击率比你自己的多 ${pct(v.crit)}，一暴击就再添一层毒，蛇影咬一口，打上一招木法的 ${zxP('snake')}`,
scorp:v=>`木法打中时不当场掉血，分 ${v.t} 秒毒完，这一招的木系伤害加成多 ${zxP('scorp')}，妖兽先倒就浪费了`,
moth:v=>`毒每跳一次，每层毒给你回 ${pct(v.hp)} 气血，气血满时改成攒冰蝶，攒够 ${v.n} 层扑出去一次，打上一招木法的 ${zxP('moth')}`,
seed:v=>`种子记下你每招木法打出伤害的 ${zxP('seed')}，每第 ${v.n} 招木法开花，一次全放出来，换了妖兽不丢`,
/* 土 */
stone:v=>`护盾有 ${pct(v.lo)} 厚以上时，下一招土法把整面盾砸出去，满盾打这一招的 ${zxP('stone')}，不满按厚薄折算`,
debt:v=>`护盾每替你挡下气血上限的 ${pct(v.per)}，下一招土法打中时多打这一招的 ${zxP('debt')}，最多 ${zxP('debt',v.max)}`,
lava:v=>`护盾每秒化掉气血上限的 ${pct(v.hp)}，变成岩浆烫妖兽一下，打上一招土法的 ${zxP('lava')}`,
soul:()=>`护盾被打破时爬出一个石魂，完全替你挨下一次出手，再还一拳，打上一招土法的 ${zxP('soul')}`,
core:()=>`护盾越厚土法越痛，满盾时土系伤害加成多 ${zxP('core')}，不满按厚薄折算`,
/* 金 */
fang:v=>`金法连击每多打一下攒一颗狼牙，一招最多攒 ${v.max} 颗，满 ${v.n} 颗一齐咬过去，打这一招的 ${zxP('fang')}`,
bone:()=>`一招金法没打出连击，下一招金法必定多打一下，这一下的金系伤害加成多 ${zxP('bone')}`,
eagle:v=>`金法连击一下比一下重：第一下金系伤害加成多 ${zxP('eagle')}，第二下起多 ${zxP('eagle',v.max)}`,
ao:v=>`金法连击的暴击率多 ${pct(v.v)}，连击打出暴击就多追一下，一招最多追 ${v.max} 下`,
mo:v=>`一招金法打出连击，下一招金法出手用时、灵耗都少 ${pct(v.v)}`,
/* 拳 */
iron:()=>`妖兽每打中你一次，立刻还上一拳，打上一招拳法的 ${zxP('iron')}，不耗战意、不占出手`,
mane:v=>`连着放拳法，每连一拳下一拳出手快 ${pct(v.v)}、战意省 ${pct(v.v)}，最多 ${v.max} 层，放别的招清零，垫基础战法减半`,
quake:v=>`崩解之后每秒再震一次，共 ${v.n} 次，依次打崩解伤害的 ${Array.from({length:v.n},(_,i)=>zxP('quake',i+1)).join('、')}，没震完又崩解就从头震`,
armor:v=>`攒够 ${v.n} 拳的战意并成一拳打出，只占一次出手，拳门伤害加成多 ${zxP('armor')}，每只妖兽打中头一拳之前不用攒，有多少战意花多少`,
shade:v=>`每崩解一次多一个影子，陪你打接下来 ${v.n} 拳，每拳打这一招的 ${zxP('shade')}，最多 ${v.max} 个`,
/* 掌 */
tear:v=>`破甲叠满后，下一掌撕下甲来，多打这一招的 ${zxP('tear')}，破甲剩 ${pct(v.keep)}`,
palm:v=>`每一掌打进一道暗劲，${v.t} 秒后再发作一次，打那一掌的 ${zxP('palm')}，可以同时埋好几道`,
gecko:v=>`战意不够垫基础战法时，每垫一秒，下一掌的掌门伤害加成多 ${zxP('gecko')}，最多攒 ${v.max} 秒`,
taiji:v=>`每打中 ${v.n} 掌画成一圆，完全化掉妖兽下一次出手，推回去打上一掌的 ${zxP('taiji')}`,
deep:v=>`破甲叠满后每打中一掌再深一层，每层掌门伤害加成多 ${zxP('deep')}，最多 ${v.max} 层，${v.t} 秒没打中就每秒掉 ${v.dn} 层`,
/* 腿 */
sweep:v=>`每打中 ${v.n} 招腿法，白送一记扫尾，打这一招的 ${zxP('sweep')}`,
dodge:()=>`每闪开妖兽一次，立刻反踢一脚，打上一招腿法的 ${zxP('dodge')}`,
stomp:v=>`踢倒妖兽的那一下从天上踏下来，倒地之前每踢中一招算这一招的 ${zxP('stomp')}，最多算 ${v.max} 招`,
swift:v=>`你的出手比妖兽每快一倍，腿门伤害加成多 ${zxP('swift')}，最多多 ${zxP('swift',v.max)}`,
ghosts:v=>`每打中一招腿法留下一道残影，最多 ${v.max} 道，垫基础战法时踢出一道，打上一招腿法的 ${zxP('ghosts')}`,
/* 剑 */
shadow:v=>`每放一道剑意斩在背后留一道剑影，第 ${v.n} 道时剑影一起斩下，这一道剑意斩伤害 +${pct(v.v)}`,
fly:v=>`剑意化成飞剑，每 ${v.t} 秒刺一下，打上一招剑法的 ${zxP('fly')}，剑意每 ${v.per} 点再快一倍`,
draw:v=>`每只妖兽的第一剑、之后每 ${v.t} 秒一剑是拔剑斩，多打这一招的 ${zxP('draw')}`,
bleed:()=>`剑痕每层每秒往外渗血，打上一招剑法的 ${zxP('bleed')}，剑意斩不再吃剑痕加伤，也不用掉剑痕`,
star:v=>`放出剑意斩后 ${v.t} 秒里，剑法不耗战意${v.v?`，剑门伤害加成多 ${zxP('star')}`:''}，再放一道就续上`};
const zxTxt=k=>ZXTX[k](ZXV[k]).replace(/，/g,'，\u2060');

/* ===================== 悬停 ===================== */
const zxRow=(ic,c,k,v)=>tpR(mvi(ic,c)+k,v,'fxe');
/* 现在这一下大约打多少；加在一招上的报现在实际多几成 */
const zxNow=(k,x=1)=>{const d=zx(k)?zxD(k):0;return d>0?`（现在约 ${fmt(Math.round(d*zxV(k)*x))}）`:''},zxNowP=(k,x=1)=>zx(k)&&zxAdd(zxP9(k))>0?`（算上别处的，现在实多 ${pct(zxV(k)*x)}）`:'';
const ICE='#8fd3ff',WD='#7fd46a',ERT='#d9b07a',GLD='#f2d36b',FST='#e8b06a',PLM='#e89a7a',LEG='#e8c56a',SWD='#cfe8ff',CLK='#cdeefc';
const ZXRW={fox:v=>[['ball','#ff8a3a','多一团','灼爆或引爆一次'],['circle','#8fdcff','最多',v.max+' 团，再多顶掉最早的'],['claw','#8fdcff','每口',zxP('fox')+zxNow('fox')],['step','#cdeefc','多久一口',`${v.t} 秒，咬 ${v.n} 口散去`]],
crow:()=>[['ball','#ff8a3a','什么时候啄','头一次点着、妖兽每次出手'],['claw','#ffb05a','每层灼烧啄',zxP('crow')+zxNow('crow')]],
blood:v=>[['blood','#ff5a4a','每次扣',pct(v.hp)+' 气血'],['ball','#ff5a3a','这一招火系加成','多 '+zxP('blood')],['step','#cdeefc','间隔',v.cd+' 秒'],['ring','#ffb0a0','气血要高于',pct(v.lo)]],
ghost:v=>[['ball','#5a9aff','灼烧上限',`+${v.cap} 层，不会自己炸`],['circle','#8fc8ff','攒到',v.n+' 层才能引爆'],['fan','#5a9aff',v.n+' 层炸开',zxP('ghost',v.n*v.n)+zxNow('ghost',v.n*v.n)],['fan','#8fc8ff',v.n+2+' 层炸开',zxP('ghost',(v.n+2)**2)]],
sun:v=>[['ball','#ffc23a','打中一招火法','升一格，最多 '+v.n+' 格'],['step','#cdeefc','打中一招别的',`落 ${v.dn} 格`],['ball','#ff8a3a','灼烧','不少于日头格数'],['claw','#ffd76a',`满格每 ${v.t} 秒扑一次`,zxP('sun')+zxNow('sun')]],
ice:v=>[['shard',ICE,'冰封一次',`留 ${v.n} 枚冰棱`],['circle',ICE,'最多存',v.max+' 枚'],['shard','#dff4ff','打中一招水法','射出一枚'],['claw',ICE,'每枚',zxP('ice')+zxNow('ice')]],
wave:()=>[['guard',ICE,'什么时候','解冻后冻不住的那几秒'],['shard',ICE,'用掉','身上全部寒气'],['rain',ICE,'每层寒气',zxP('wave')+zxNow('wave')]],
dew:v=>[['shard',ICE,'冰封一次','凝一滴露'],['circle',ICE,'最多',v.max+' 滴'],['ball',ICE,'这一招水系加成','多 '+zxP('dew')+zxNowP('dew')],['step',CLK,'间隔',v.cd+' 秒']],
frost:v=>[['guard',ICE,'冰封','不再冰封'],['step',CLK,'每层寒气',`水法出手快 ${pct(v.v)}`],['shard',ICE,`满 ${stCap('水')} 层`,`快 ${pct(v.v*stCap('水'))}，用时是原来的 ${pct(1/(1+v.v*stCap('水')))}`]],
tide:v=>[['rain',ICE,'放一招水法','水位涨一格，辅助招也算'],['circle',ICE,'涨潮',`满 ${v.n} 格，持续 ${v.t} 秒`],['ball',ICE,'潮水里水系加成','多 '+zxP('tide')+zxNowP('tide')]],
bamboo:v=>[['vine',WD,'毒跳一次','长一节'],['circle',WD,'最多',v.max+' 节'],['sting',WD,'每节刺',zxP('bamboo')+zxNow('bamboo')],['sting','#c8f0b0',`满 ${v.max} 节每秒`,zxP('bamboo',v.max)]],
snake:v=>[['claw',WD,'毒跳暴击率',`你的暴击率 +${pct(v.crit)}`],['ball',WD,'一暴击','多添一层毒'],['gnaw',WD,'蛇影咬一口',zxP('snake')+zxNow('snake')]],
scorp:v=>[['step',CLK,'分几秒毒完',v.t+' 秒，每秒一次'],['sting',WD,'这一招木系加成','多 '+zxP('scorp')+zxNowP('scorp')],['ball',WD,'中毒层数','毒发时照样加伤']],
moth:v=>[['vine','#7fe0c0','每层毒每跳回',pct(v.hp)+' 气血'],['circle',ICE,'气血满时',`改攒冰蝶，${v.n} 层扑一次`],['claw',ICE,'扑一次',zxP('moth')+zxNow('moth')]],
seed:v=>[['ball',WD,'每招木法记下',zxP('seed')],['vine',WD,'开花',`每第 ${v.n} 招木法`],...(zx('seed')&&zxC().seed>0?[['fan','#c8f0b0','现在存了',fmt(Math.round(zxC().seed))]]:[])],
stone:v=>[['guard',ERT,'盾要有',pct(v.lo)+' 厚以上'],['rock',ERT,'满盾砸出',zxP('stone')+zxNow('stone')],['rock','#f0d8a8',pct(v.lo)+' 厚砸出',zxP('stone',v.lo)],['guard','#f0d8a8','砸完','盾没了，这一招再凝新的']],
debt:v=>[['guard',ERT,'盾每挡下','气血上限的 '+pct(v.per)],['rock',ERT,'下一招土法多打',zxP('debt')+zxNow('debt')],['circle',ERT,'最多',`${v.max} 份，${zxP('debt',v.max)}`]],
lava:v=>[['guard',ERT,'每秒化掉',`气血上限的 ${pct(v.hp)}`],['ember','#ff8a3a','烫一下',zxP('lava')+zxNow('lava')]],
soul:()=>[['guard',ERT,'什么时候','护盾被打破'],['soul',ERT,'替你挨','妖兽下一次出手，不掉气血'],['fist',ERT,'还一拳',zxP('soul')+zxNow('soul')]],
core:v=>[['guard',ERT,'满盾时土系加成','多 '+zxP('core')+zxNowP('core')],['guard','#f0d8a8','半盾时土系加成','多 '+zxP('core',.5)]],
fang:v=>[['claw',GLD,'连击多打一下',`攒一颗，一招最多 ${v.max} 颗`],['circle',GLD,'满',v.n+' 颗咬一口'],['gnaw',GLD,'咬一口',zxP('fang')+zxNow('fang')]],
bone:()=>[['sting',GLD,'一招没连上','下一招必定多打一下'],['claw',GLD,'这一下金系加成','多 '+zxP('bone')+zxNowP('bone')]],
eagle:v=>Array.from({length:v.max},(_,i)=>['slash',i?'#ffe9a0':GLD,`第 ${i+1} 下${i+1===v.max?'起':''}金系加成`,'多 '+zxP('eagle',i+1)+zxNowP('eagle',i+1)]),
ao:v=>[['claw',GLD,'连击的暴击率','+'+pct(v.v)],['claw','#ffe9a0','连击打出暴击','多追一下，不占连击次数'],['circle',GLD,'一招最多追',v.max+' 下']],
mo:v=>[['step',CLK,'下一招出手用时','-'+pct(v.v)],['ring','#8fb8ff','下一招灵耗','-'+pct(v.v)]],
iron:()=>[['guard',FST,'什么时候','妖兽打中你，盾挡下也算'],['fist',FST,'还一拳',zxP('iron')+zxNow('iron')]],
mane:v=>[['step',CLK,'每连一拳',`出手快 ${pct(v.v)}`],['ring',FST,'每连一拳',`战意省 ${pct(v.v)}`],['circle',FST,`最多 ${v.max} 层`,`快 ${pct(v.v*v.max)}，省 ${pct(v.v*v.max)}`],['haste',CLK,'出手快多少','用时按 1 ÷（1 + 快多少）算']],
quake:v=>Array.from({length:v.n},(_,i)=>['rock',i?'#ff8a3a':FST,`第 ${i+1} 秒震`,`崩解伤害的 ${zxP('quake',i+1)}`]),
armor:v=>[['ring',FST,'攒够',v.n+' 拳的战意才出拳'],['fist',ICE,'这一拳拳门加成','多 '+zxP('armor')+zxNowP('armor')],['step',CLK,'占','一次出手'],['fist',FST,'每只妖兽头一拳','不用攒，有多少花多少']],
shade:v=>[['soul',FST,'崩解一次','多一个影子'],['circle',FST,'最多',v.max+' 个'],['step',CLK,'每个陪你打',v.n+' 拳'],['fist',FST,'每个每拳',zxP('shade')+zxNow('shade')]],
tear:v=>[['palm',PLM,'什么时候','破甲叠满后的下一掌'],['claw',PLM,'多打',zxP('tear')+zxNow('tear')],['shell',PLM,'破甲剩',pct(v.keep)]],
palm:v=>[['step',CLK,'多久发作',v.t+' 秒'],['palm',PLM,'每道',zxP('palm')+zxNow('palm')]],
gecko:v=>[['palm',PLM,'每垫一秒掌门加成','多 '+zxP('gecko')+zxNowP('gecko')],['step',CLK,'最多攒',`${v.max} 秒，多 ${zxP('gecko',v.max)}`]],
taiji:v=>[['circle',PLM,'打中',v.n+' 掌成一圆'],['guard','#9fe0c8','化掉','妖兽下一次出手，不掉气血'],['palm',PLM,'推回去',zxP('taiji')+zxNow('taiji')]],
deep:v=>[['palm',PLM,'每层掌门加成','多 '+zxP('deep')+zxNowP('deep')],['circle',PLM,'最多',`${v.max} 层，多 ${zxP('deep',v.max)}`],['step',CLK,`${v.t} 秒没打中`,`每秒掉 ${v.dn} 层`]],
sweep:v=>[['kick',LEG,'每打中',v.n+' 招腿法'],['kick','#ffe0a0','扫尾一腿',zxP('sweep')+zxNow('sweep')]],
dodge:()=>[['step',CLK,'什么时候','闪开妖兽一次'],['bolt',LEG,'反踢一脚',zxP('dodge')+zxNow('dodge')]],
stomp:v=>[['kick',LEG,'什么时候','踢倒妖兽的那一下'],['kick','#ff9a5a','之前每踢中一招',zxP('stomp')+zxNow('stomp')],['circle',LEG,'最多算',`${v.max} 招，${zxP('stomp',v.max)}`]],
swift:v=>[['step',CLK,'比妖兽每快一倍',`腿门加成多 ${zxP('swift')}`],['circle',LEG,`最多算快 ${v.max} 倍`,`多 ${zxP('swift',v.max)}${zxNowP('swift',v.max)}`]],
ghosts:v=>[['soul',LEG,'打中一招腿法','留一道残影'],['circle',LEG,'最多',v.max+' 道'],['kick',LEG,'垫基础战法时','踢出一道'],['kick','#ffe0a0','每道',zxP('ghosts')+zxNow('ghosts')]],
shadow:v=>[['sword',SWD,'一道剑意斩','留一道剑影'],['slash',SWD,`第 ${v.n} 道剑意斩`,'伤害 +'+pct(v.v)]],
fly:v=>[['sword',SWD,'每刺一下',zxP('fly')+zxNow('fly')],['step',CLK,'剑意 0 时',v.t+' 秒一刺'],['step',CLK,'剑意 '+v.per+' 时',n2(v.t/2)+' 秒一刺'],['step',CLK,'剑意 '+v.per*2+' 时',n2(v.t/3)+' 秒一刺']],
draw:v=>[['bolt',SWD,'什么时候',`每只妖兽第一剑，之后每 ${v.t} 秒`],['slash',SWD,'多打',zxP('draw')+zxNow('draw')]],
bleed:()=>[['slash',SWD,'每层剑痕每秒',zxP('bleed')+zxNow('bleed')],['sword',SWD,'剑意斩','不吃剑痕加伤，剑痕留着']],
star:v=>[['ring',SWD,'剑法战意','不耗'],['step',CLK,'持续',v.t+' 秒，再放剑意斩重新计'],...(v.v?[['slash',SWD,'剑门加成','多 '+zxP('star')+zxNowP('star')]]:[])]};
const ZXHT={fox:'换了妖兽，狐火不散',crow:'灼烧层数越多，一轮啄得越狠',blood:'没打中气血也照扣。拿气血换伤害，比别的妖宝更费丹。只放火法、灵力常常见底的人用着最顺',ghost:`炸开的伤害是 层数 × 层数 × ${zxP('ghost')}。层数不够时放别的招，不炸也不掉。基础战法不算`,sun:'没打中不升也不落，辅助招和基础战法不算。换了妖兽日头不落，但要对它放出头一招才点着，扑击重新数',
ice:'换了妖兽冰棱还在。刚冰封的那一招不射',wave:'抗控还没过、寒气又冻不住它的时候正好用上',dew:'没打中露珠也用掉了。辅助招不用露珠',frost:'妖兽不会再被冻住，出手只会变慢，自己要扛得住',tide:'没打中也算一招。潮水里放的不算下一轮',
bamboo:'打得越久越赚',snake:'暴击越高越赚',scorp:'妖兽气血越厚越合算。毒发时会暴击，但招式自己的暴击不算了',moth:'毒层越多回得越多',seed:'记的是打出的实数，放出来不会再暴击',
stone:'盾砸出去以后，这一招又会凝一层新的',debt:'不足一份的按比例算。土法没打中，先记着',lava:'盾剩得不够时，按剩多少折算。土法不断补盾才转得起来',soul:'护身符的盾被打破不算',core:'盾被打薄了，伤害也跟着降',
fang:'没咬出去的狼牙换了妖兽还在',bone:'没打中的那一招不算',eagle:'五件金铭刻连击次数更多，越往后越值',ao:'追的这一下照样吃这份暴击率',mo:'辅助金法也能吃到',
iron:'灵兽替你挨打时不还手',mane:'法术、辅助招、别门武技都算别的招',quake:'余震不会暴击。妖兽倒了就不震了',armor:'头一拳没打中就还算头一拳。一拳顶两拳，战意攒得慢的人省出手',shade:'崩解的那一拳不算，从下一拳开始陪',
tear:'撕掉一半甲后接着叠，叠满再撕',palm:'妖兽先倒，没发作的就没了',gecko:'没打中不会用掉',taiji:'圆成了先留着，等妖兽出手。换了妖兽还在',deep:'换了妖兽裂纹重新来',
sweep:'换了妖兽接着数',dodge:'身法越高越赚',stomp:'换了妖兽，踢过的招数还在。首领倒地后有抗性，攒满再踏最划算',swift:'妖兽被失衡、寒气拖慢，你也算更快。按这一招的出手用时比',ghosts:'残影换了妖兽还在',
shadow:'换了妖兽接着数',fly:'剑意斩把剑意用光，飞剑也跟着慢回来。要持剑才有',draw:'没打中的那一剑不算，留给下一剑',bleed:'剑痕换了妖兽就没了',star:'换了妖兽，星光照样亮着'};
/* 这一件的百分数怎么算：hit 自己打一下，raw 不再暴击，add 加在一招上，其余写多少就是多少 */
const ZXKD={blood:'add',dew:'add',tide:'add',scorp:'add',core:'add',bone:'add',eagle:'add',armor:'add',gecko:'add',deep:'add',swift:'add',star:'add',seed:'raw',quake:'raw',frost:'flat',ao:'flat',mo:'flat',mane:'flat',shadow:'flat'};
const zxHow=k=>{const p=zxP9(k),w=zxWu(k),t=ZXKD[k]||'hit',nm=w?p+'门':p+'系',mv=`${p}法`;
 return t==='add'?`这份加成和铭刻、宗门、功法给的${nm}加成相加，不相乘`:t==='raw'?`百分数按打出的伤害算，不算里面的${nm}伤害加成`:t==='flat'?'写多少就是多少，别处的加成不影响它':`百分数按打中的那招${mv}算，不算里面的${nm}伤害加成；会暴击`};
TIPS.zx=k=>{const id=ZXG[k];if(!id)return '';return tpH(`${gArtIc(id)} ${GEAR[id].n}`,'独门效果')+ZXRW[k](ZXV[k]).map(r=>zxRow(...r)).join('')+tpP(zxHow(k),'dim')+tpP(ZXHT[k],'hint')};

/* ===================== 战斗里的状态标签 ===================== */
/* 每种打法给一条（没有要说的就不给）：hit(份数) 是现在这一下约多少 */
const ZXTG={
fox:(z,v,hit)=>{if(!z.fox.length)return;const f=z.fox.reduce((a,b)=>b.t<a.t?b:a);return {n:'狐火',v:z.fox.length+' 团',bar:[z.fox.length,v.max],u:'团',keep:`每团咬满 ${v.n} 口`,rows:[['每口',hit()],['下一口',fxSec(f.t)+'后'],['各还剩',z.fox.map(f=>f.n+' 口').join('、')]],d:'换了妖兽不散'}},
crow:(z,v,hit)=>C.burn&&z.d?{n:'火鸦',v:C.burn+' 只',bar:[C.burn,stCap('火')],u:'只',keep:'跟着灼烧层数',rows:[['妖兽出手时一齐啄',hit(C.burn)]],d:'灼烧几层就有几只'}:null,
blood:(z,v)=>{const lo=S.hp<=maxHp()*v.lo;return z.cd>0?{n:'火灵心',left:z.cd,dur:v.cd,when:1,rows:[['再能扣气血放火法',fxSec(z.cd)+'后']]}:{n:'火灵心',v:lo?'气血不够':'备着',good:!lo,keep:'灵力不够放火法时用掉',rows:[['扣气血',fmt(Math.round(maxHp()*v.hp))],['这一招伤害','+'+pct(zxV('blood'))]],d:lo?`气血要高于 ${pct(v.lo)}`:''}},
ghost:(z,v,hit)=>{if(!C.burn)return;const ok=C.burn>=v.n;return {n:'幽火',v:C.burn+' / '+v.n,bar:[Math.min(C.burn,v.n),v.n],keep:'放一招别的才炸',rows:ok&&z.d?[['现在放别的招',hit(C.burn*C.burn)]]:[['还差',v.n-C.burn+' 层']],d:'别系法术、武技、辅助招都能引爆，基础战法不算'}},
sun:(z,v,hit)=>{if(!z.sun)return;const full=z.sun>=v.n;return {n:'日头',v:z.sun+' / '+v.n+' 格',bar:[z.sun,v.n],u:'格',keep:`打中一招别的落 ${v.dn} 格`,rows:[['妖兽灼烧',C.burn>=z.sun?'不少于 '+z.sun+' 层':'放出头一招就点着'],...(full?[['金乌扑下',fxSec(v.t-z.st)+'后'],['扑一次',hit()]]:[])],d:full?'':`满 ${v.n} 格金乌才出来`}},
ice:(z,v,hit)=>z.ice?{n:'冰棱',v:z.ice+' 枚',bar:[z.ice,v.max],u:'枚',keep:'打中一招水法射一枚',rows:[['每枚',hit()]],d:'换了妖兽还在'}:null,
wave:(z,v,hit)=>C.ccImm>0&&C.frozen<=0&&z.d?{n:'寒浪',left:C.ccImm,when:1,rows:[['现在放水法',C.chill?hit(C.chill):'等身上有寒气']],d:'妖兽冻不住的这几秒，水法把寒气化成浪'}:null,
dew:(z,v)=>z.dew||z.dcd>0?{n:'露珠',v:z.dew+' 滴',bar:[z.dew,v.max],u:'滴',keep:'灵力不够放水法时用掉',rows:[['这一招伤害','+'+pct(zxV('dew'))],...(z.dcd>0?[['再能用',fxSec(z.dcd)+'后']]:[])]}:null,
frost:(z,v)=>C.chill?{n:'寒霜',v:'快 '+pct(v.v*C.chill),bar:[C.chill,stCap('水')],keep:'跟着寒气层数',rows:[['水法出手用时','-'+pct(1-1/(1+v.v*C.chill))]],d:'寒气不会冰封，一直留着'}:null,
tide:(z,v)=>z.tide>0?{n:'涨潮',left:z.tide,dur:v.t,rows:[['水法伤害','+'+pct(zxV('tide'))]]}:z.tl?{n:'水位',v:z.tl+' / '+v.n+' 格',bar:[z.tl,v.n],u:'格',keep:'攒满就涨潮',rows:[['再放',v.n-z.tl+' 招水法涨潮']]}:null,
bamboo:(z,v,hit)=>z.bam?{n:'竹节',v:z.bam+' 节',bar:[z.bam,v.max],u:'节',keep:'换了妖兽重长',rows:[['毒每跳刺',hit(z.bam)]]}:null,
snake:(z,v,hit)=>C.poison?{n:'蛇影',v:pct(Math.min(1,(B.crit||0)+aff('crit')+gSum('crit')+v.crit)),keep:'妖兽中着毒',rows:[['毒跳暴击率',pct(Math.min(1,(B.crit||0)+aff('crit')+gSum('crit')+v.crit))],['暴击时咬一口',hit()]]}:null,
scorp:z=>z.sc.length?{n:'蝎毒',v:z.sc.length+' 道',keep:'毒完为止',rows:[['下一秒毒伤',fmt(Math.round(z.sc.reduce((a,x)=>a+x.d,0)))],['还没毒完的',fmt(Math.round(z.sc.reduce((a,x)=>a+x.d*x.n,0)))]],d:'妖兽先倒，剩下的就浪费了'}:null,
moth:(z,v,hit)=>z.bf||C.poison?{n:'冰蝶',v:z.bf+' / '+v.n,bar:[Math.min(z.bf,v.n),v.n],keep:'攒够扑一次',rows:[['气血没满时每秒回',fmt(Math.round(maxHp()*v.hp*(C.poison||0)))],['扑一次',hit()]],d:'气血满时才攒'}:null,
seed:(z,v)=>z.sn?{n:'种子',v:Math.min(z.sn,v.n)+' / '+v.n+' 招',bar:[Math.min(z.sn,v.n),v.n],u:'招',keep:'开花时放出',rows:[['存着',fmt(Math.round(z.seed))]],d:`每第 ${v.n} 招木法开花`}:null,
stone:(z,v,hit)=>{if(!(C.sh>0)||!z.d)return;const f=zxShX(),ok=f>=v.lo;return {n:'石盾',v:pct(f),bar:[f,1],good:ok,keep:'下一招土法砸出去',rows:ok?[['砸出去',hit(f)]]:[['盾要有',pct(v.lo)+' 厚']]}},
debt:(z,v,hit)=>{if(!z.ab)return;const n=Math.min(v.max,z.ab/(maxHp()*v.per));return {n:'还力',v:n2(n)+' 份',bar:[n,v.max],keep:'下一招土法还回去',rows:[['多打',hit(n)]]}},
lava:(z,v,hit)=>C.sh>0&&z.d?{n:'岩浆',keep:'盾化完为止',rows:[['每秒烫',hit(Math.min(1,C.sh/(maxHp()*v.hp)))],['每秒化掉盾',fmt(Math.round(Math.min(C.sh,maxHp()*v.hp)))]]}:null,
soul:(z,v,hit)=>z.soul?{n:'石魂',v:'备着',keep:'妖兽出手时用掉',rows:[['替你挨','下一次出手'],['还一拳',hit()]]}:null,
core:()=>C.sh>0?{n:'星石',v:'+'+pct(zxV('core')*zxShX()),bar:[zxShX(),1],keep:'跟着盾的厚薄',rows:[['土法伤害','+'+pct(zxV('core')*zxShX())]]}:null,
fang:(z,v,hit)=>z.fang?{n:'狼牙',v:z.fang+' 颗',bar:[Math.min(z.fang,v.n),v.n],u:'颗',keep:'攒满咬一口',rows:[['咬一口',hit()]]}:null,
bone:z=>z.bone?{n:'骨针',v:'备着',keep:'下一招金法用掉',rows:[['必定多打','一下'],['这一下伤害','+'+pct(zxV('bone'))]]}:null,
mo:(z,v)=>z.mo?{n:'天魔抢步',v:'备着',keep:'下一招金法用掉',rows:[['出手用时、灵耗','-'+pct(v.v)]]}:null,
iron:(z,v,hit)=>z.w?{n:'铁臂',v:'备着',keep:'妖兽打中你就还手',rows:[['还一拳',hit()]]}:null,
mane:(z,v)=>z.mane?{n:'狼鬃',v:z.mane+' 层',bar:[z.mane,v.max],keep:'放别的招清零，垫战法减半',rows:[['下一拳出手','快 '+pct(v.v*z.mane)],['下一拳战意','省 '+pct(v.v*z.mane)]]}:null,
quake:z=>z.qk.length?{n:'余震',v:z.qk.length+' 次',keep:'震完为止',rows:[['下一震',fmt(Math.round(z.qk[0].d))],['多久',fxSec(z.qk[0].t)+'后']],d:'又崩解就从头震'}:null,
armor:(z,v)=>{const e=ordOn().find(e=>zxMine('armor',SPLM[e.id]));if(!e)return;const sp=SPLM[e.id],c=zxArm(v,zyPay(sp)*tsCost('wu',sp)),q=C.zy||0;return z.first?{n:'冰甲',v:'头一拳',keep:'这一拳不用攒',rows:[['这一拳伤害','+'+pct(zxV('armor'))]]}:{n:'冰甲',v:pct(Math.min(1,q/c)),bar:[Math.min(q,c),c],keep:`攒够 ${v.n} 拳战意才出拳`,rows:[['战意',Math.floor(q)+' / '+Math.ceil(c)],['这一拳伤害','+'+pct(zxV('armor'))]]}},
shade:(z,v,hit)=>z.shade.length?{n:'影子',v:z.shade.length+' 个',bar:[z.shade.length,v.max],u:'个',keep:`每个陪 ${v.n} 拳`,rows:[['每拳一共',hit(z.shade.length)],['各还陪',z.shade.map(x=>x+' 拳').join('、')]]}:null,
tear:(z,v,hit)=>wsOf('掌')>=stCap('掌')&&z.w?{n:'撕甲',v:'备着',keep:'下一掌用掉',rows:[['多打',hit()],['破甲剩',Math.floor(stCap('掌')*v.keep)+' 层']]}:null,
palm:z=>z.palm.length?{n:'暗劲',v:z.palm.length+' 道',keep:'到时发作',rows:[['下一道',fmt(Math.round(z.palm[0].d))],['多久',fxSec(z.palm[0].t)+'后']]}:null,
gecko:(z,v)=>z.wt?{n:'石纹',v:n2(z.wt)+' 秒',bar:[z.wt,v.max],keep:'下一掌用掉',rows:[['下一掌伤害','+'+pct(zxV('gecko')*z.wt)]]}:null,
taiji:(z,v,hit)=>z.cir?{n:'太极圆',v:'圆成',keep:'妖兽出手时用掉',rows:[['化掉','下一次出手'],['推回去',hit()]]}:z.tj?{n:'太极圆',v:z.tj+' / '+v.n+' 掌',bar:[z.tj,v.n],u:'掌',keep:'画满成圆',rows:[['还差',v.n-z.tj+' 掌']]}:null,
deep:(z,v)=>z.deep?{n:'裂纹',v:z.deep+' 层',bar:[z.deep,v.max],keep:`${v.t} 秒没打中就往下掉`,rows:[['掌法伤害','+'+pct(zxV('deep')*z.deep)]]}:null,
sweep:(z,v,hit)=>z.lc?{n:'豹尾',v:Math.min(z.lc,v.n)+' / '+v.n+' 招',bar:[Math.min(z.lc,v.n),v.n],u:'招',keep:'满了扫一腿',rows:[['扫尾',hit()]]}:null,
dodge:(z,v,hit)=>z.w?{n:'雷影',v:'备着',keep:'闪开就反踢',rows:[['反踢',hit()]]}:null,
stomp:(z,v,hit)=>z.kc?{n:'踏雀',v:z.kc+' 招',bar:[z.kc,v.max],u:'招',keep:'踢倒时踏下去',rows:[['现在踏下',hit(z.kc)]]}:null,
swift:(z,v)=>{const l=ordOn().filter(e=>zxMine('swift',SPLM[e.id]));if(!l.length)return;const n=Math.max(...l.map(e=>zxSwift(v,SPLM[e.id])));return {n:'寒蛟',v:'+'+pct(zxV('swift')*n),bar:[n,v.max],keep:'跟着两边的出手快慢',rows:[['最快的一招腿法',`快 ${n2(n)} 倍`],['腿法伤害','+'+pct(zxV('swift')*n)]]}},
ghosts:(z,v,hit)=>z.im?{n:'残影',v:z.im+' 道',bar:[z.im,v.max],u:'道',keep:'垫基础战法时踢出',rows:[['每道',hit()]]}:null,
shadow:(z,v)=>z.sh?{n:'剑影',v:z.sh+' 道',bar:[z.sh,v.n-1],u:'道',keep:`第 ${v.n} 道剑意斩时一起斩下`,rows:z.sh>=v.n-1?[['下一道剑意斩','+'+pct(v.v)]]:[['还差',v.n-1-z.sh+' 道剑影']]}:null,
fly:(z,v,hit)=>z.w&&armed()?{n:'飞剑',left:Math.max(0,(v.t-z.ft)/(1+(C.jy||0)/v.per)),dur:v.t,when:1,rows:[['刺一下',hit()],['现在多久一刺',fxSec(v.t/(1+(C.jy||0)/v.per))]]}:null,
draw:(z,v,hit)=>z.w?z.dr>0?{n:'拔剑',left:z.dr,dur:v.t,when:1,rows:[['再能拔剑',fxSec(z.dr)+'后']]}:{n:'拔剑',v:'归鞘',keep:'下一剑用掉',rows:[['多打',hit()]]}:null,
bleed:(z,v,hit)=>wsOf('剑')&&z.w?{n:'渗血',v:wsOf('剑')+' 道',keep:'跟着剑痕层数',rows:[['每秒',hit(wsOf('剑'))]]}:null,
star:(z,v)=>z.star>0?{n:'星光',left:z.star,dur:v.t,rows:[['剑法','不耗战意'],...(v.v?[['剑法伤害','+'+pct(zxV('star'))]]:[])]}:null};
function zxFxMe(){const z=zxC();return zxWorn().flatMap(k=>{const f=ZXTG[k],x=f&&f(z,ZXV[k],(n=1)=>fmt(Math.round(zxD(k)*zxV(k)*n)));return x?[{k:'zx_'+k,g:ZXG[k],good:true,from:GEAR[ZXG[k]].n,...x}]:[]})}
