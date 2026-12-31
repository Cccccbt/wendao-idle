/* ===================== 战斗状态说明（v0.129.8） =====================
   fxList(边) 列出一边身上现在的全部状态，是唯一的数据来源：状态标签、单个状态的悬停、整边汇总的悬停都从这里取。
   每条：k 键、i 图标、n 名称、v 标签上的数、bar [现在, 最多]、left 还剩几秒（没有则写 keep 说明怎么消失）、
   rows [名, 值] 效果数字、d 一句规则、hint 只在汇总里列出的（不占标签位）、from 固定来源、good 对你有利。
   来源由 core.js 的 fxQ / fxBy 在出招前后比对层数记下，只留在内存里。 */
Object.assign(STI,{lian:['lian','#9fd8c8'],poz:['poz','#e0a890'],zhu:['fan','#ff7a3a'],fast:['haste','#ffe68a'],step:['step','#9fe0c8'],weak:['palm','#e2483a'],dust:['powder','#bfeaff'],rift:['rift','#5ad0e0'],thaw:['shard','#9cc8ff'],pill:['ball','#7fe0c0'],env:['circle','#c890ff'],cast:['circle','#ff8a8a'],heal:['vine','#7fd08a'],bolt:['bolt','#ffe07a']});
/* 首领的本事：每样一个，键是 bal.js 里的 k */
Object.assign(STI,{abhu:['abhu','#6fb8ff'],abgu:['abgu','#e8dcc0'],ablong:['ablong','#ff8a3a'],abzhao:['abzhao','#ff9a5a'],abhan:['abhan','#bfe8ff'],abmo:['abmo','#b05aff'],abying:['abying','#8a6ad0']});
/* 大招挂在身上的，用这一招自己的图标 */const fxIc=(k,g)=>{if(g)return gArtIc(g);if(/^d[9z]_/.test(k))return moveIcon(SPLM[k]);const s=STI[k]||STI.tx;return mvi(MVG[s[0]]?s[0]:'ball',s[1])};
const fxSec=t=>t>=60?`${Math.floor(t/60)} 分 ${Math.floor(t%60)} 秒`:`${Math.max(0,t).toFixed(2)} 秒`;
const fxSrc=(sd,k)=>{const s=(C.src||{})[sd+k];return s||{}};
const fxFight=()=>!!(S.act&&S.act.sk==='combat'&&C.mon);

function fxMon(){const m=C.mon,W=C.ws||{},o=[],M=BOSSM[m.id]||{},b=C.bm||{},wx='不会自己消退，打倒它为止';
const add=x=>o.push(x),n=v=>fmt(Math.round(v));
{const k=pozN();if(k)add({k:'poz',n:'破绽',v:'+'+pct(pozM(k)),dr:pozL().map(m=>[m,pozT()-(C.ft-C.wm[m])]),keep:'',rows:[['受武技伤害','+'+pct(pozM(k))]],d:`每门武技打中后记 ${n2(pozT())} 秒，再打中重新计时；正在打的这一门也算；被控住出不了手时不计时。记着两门起武技才加伤，门数越多越痛`})}
if(W.腿)add({k:'shiheng',n:'失衡',v:W.腿,bar:[W.腿,stCap('腿')],keep:wx,rows:[['出手变慢',pct(wk('shiheng')*W.腿)]],d:`满 ${stCap('腿')} 层踢倒 ${n2(wk('down')*(m.boss?WUK.ccBoss:1))} 秒`});
if(W.拳){const mx=stFull('拳',WUK.beng0,C.bjN);add({k:'zhen',n:'震伤',v:W.拳,bar:[W.拳,mx],keep:wx,rows:[['受武技伤害','+'+pct(wk('zhen')*W.拳)]],d:`满 ${mx} 层崩解，补一击当次伤害的 ${pct(wk('beng')+(B.bengUp||0))}`})}
if(W.掌)add({k:'pojia',n:'破甲',v:W.掌,bar:[W.掌,stCap('掌')],keep:wx,rows:[['受武技伤害','+'+pct(wk('pojia')*W.掌)]]});
if(W.剑)add({k:'jianhen',n:'剑痕',v:W.剑,bar:[W.剑,stCap('剑')],...(zxScar()?{keep:wx,rows:[],d:'戴着冰棱剑穗，剑痕往外渗血，剑意斩不吃它也不用掉'}:{keep:'斩出剑意斩时消耗',rows:[['下一次剑意斩','+'+pct(wk('jianhen')*W.剑)]]})});
if(C.down>0)add({k:'down',n:'倒地',left:C.down,rows:[['出手','停住']],d:'倒地时你照常攒战意'});
if(C.burn){const c=stCap('火'),q=1+mkv('火','cap');add({k:'burn',n:'灼烧',v:C.burn,bar:[C.burn,c],keep:wx,rows:[['每秒烧掉',n(stMix('burn')*.15*C.burn*wk('burnK'))]],d:`满 ${c} 层灼爆，一次烧掉约 ${n(stMix('burn')*.3*c*4*wk('burnK')*q)}`})}
if(C.poison)add({k:'poison',n:'中毒',v:C.poison,bar:[C.poison,stCap('木')],keep:wx,rows:[['每秒毒伤',n(stMix('poison')*.09*C.poison*wk('poisK'))],['受木法伤害','+'+pct(wk('dushi')*C.poison)]],d:M.shell?'5 层以上时，它缩进玄甲回血减半':''});
if(C.shock)add({k:'shock',n:'感电',v:C.shock,bar:[C.shock,5+(B.shockCap||0)],keep:wx,rows:[['你的暴击几率','+'+pct(.04*C.shock)]]});
if(C.chill){const x=stCap('水'),c=stFull('水',WUK.chill0,C.frN);add({k:'chill',n:'寒气',v:C.chill,bar:[Math.min(C.chill,x),x],keep:'冰封时耗尽',rows:[['出手变慢',pct(wk('chill')*C.chill)]],d:C.ccImm>0?`抗控过后，满 ${c} 层就冰封`:`满 ${c} 层冰封`})}
if(C.frozen>0)add({k:'frozen',n:'冰封',left:C.frozen,rows:[['出手','停住']],d:lianEls().includes('水')?`结束时炸开，打一下威力 ${n2(balV(BAL.bz))} 的水法`:''});
if(C.stun>0)add({k:'stun',n:'震魂',left:C.stun,rows:[['出手','停住']]});
if(C.thaw>0)add({k:'thaw',n:'解冻迟缓',left:C.thaw,from:'水系五件共鸣',rows:[['出手变慢',pct(WUK.thaw)]]});
if(C.dust)add({k:'dust',n:'迷粉',v:pct(C.dust),bar:[1,1],keep:'打中你就散',rows:[['它下一次打中你','伤害 -'+pct(C.dust)]]});
if(C.rift)add({k:'rift',n:'裂隙',v:pct(C.rift),bar:[1,1],keep:'你下一次出手就用掉',rows:[['你下一次出手','伤害 +'+pct(C.rift)]]});
if(C.weak)add({k:'weak',n:'噬元',v:pct(C.weak),bar:[C.weak,BSK.tianmo.max],keep:wx,rows:[['它的攻击','-'+pct(C.weak)]]});
if(C.ccImm>0&&C.frozen<=0&&C.stun<=0)add({k:'imm',n:'抗控',left:C.ccImm,bad:1,from:'上一次被控住',rows:[['冰封、震魂','无效']]});
if(C.downImm>0&&!(C.down>0))add({k:'dimm',i:'imm',n:'倒地抗性',left:C.downImm,bad:1,from:'上一次倒地',rows:[['倒地','无效']],d:'失衡照样叠，抗性过了再踢倒'});
if(C.msh>0)add({k:'msh',n:'护体',v:n(C.msh),bar:[C.msh,m.hp*.2],bad:1,keep:'打破为止',from:m.n+'自带',rows:[['还能挡',n(C.msh)]],d:'破防招式能穿透大半'});
if(b.ar)add({k:'armor',n:'白骨甲',v:b.ar,bar:[b.ar,5],bad:1,keep:`掌法打中多半碎一层，别的招每打中 ${BAL.gj} 次碎一层`,from:m.n,rows:[['受到伤害','-'+pct(.1*b.ar)],...(b.ar<5&&M.armor?[['下一层',fxSec(M.armor-b.t)+'后']]:[])]});
if(b.sh>0)add({k:'shell',n:'玄甲',left:b.sh,dur:4,bad:1,from:m.n,rows:[['受到伤害','-70%'],['每秒回血',n(m.hp*.01*(C.poison>=5?.5:1))]],d:'灼烧和中毒照常掉血'});
for(const {a,left,dur} of boNext(m))add({k:a.k,n:a.n,left,dur,when:1,bad:1,hint:1,from:m.n,rows:[['一下伤害',a.x===1?'和平常一样':`平常的 ×${n2(a.x)}`],['隔几秒',`${boS(a.e)} 秒`],...(a.r?[[`气血低于${boCn(a.r)}后`,`每 ${boS(a.e2)} 秒`]]:[]),...(a.burn?[['灼身',boS(a.burn)+' 秒']]:[])],d:'闪不开，护盾能挡；冰封、震魂时放不出来，解控马上放'});
const Y=C.yw,y=ywCur();if(Y&&y){const K=y.mech,t=C.ft||0;
if(Y.sh>0)add({k:'ysh',i:'sh',n:'水盾',v:n(Y.sh),bad:1,keep:'打破为止',from:y.n,rows:[['还能挡',n(Y.sh)],...(K.shAtk?[['有盾时它的攻击','+'+pct(K.shAtk)]]:[])],d:`攻击符打盾 ×${n2(K.fuK)}`});
if(Y.hun.length)add({k:'yhun',i:'stun',n:'分魂',v:Y.hun.length,bad:1,keep:'打散为止',from:y.n,rows:[['本体受伤','-'+pct(K.hunCut)]],d:'灵兽、战傀每打一下散掉一个'});
if(K.dual&&ywDualOn())add({k:'ydual',i:'chain',n:'法武交加',keep:'法术状态与武技状态同在时',from:'你的法术和武技',rows:[['受到伤害','+'+pct(K.dual)]]});
if(K.jsMax)add({k:'yjs',i:'chain',n:'剑势',v:Y.js||0,bar:[Y.js||0,K.jsMax],bad:1,keep:'下一剑斩出时清空',from:y.n+'打中你',rows:[['满层后下一剑','×'+K.jsMul]]});
if(Y.xh)add({k:'yxh',i:'rage',n:'血河',bad:1,keep:'下一击打中你为止',from:y.n,rows:[['下一击伤害','×'+K.xhMul],['吸血',pct(K.xhSteal)]]});
if(K.heal)add({k:'yheal',i:'heal',n:'青木回春',left:K.healEvery-(Y.hl||0),dur:K.healEvery,when:1,bad:1,hint:1,from:y.n,rows:[['到时回血',n(m.hp*K.heal*(C.poison>=K.healPoison?.5:1))]],d:`中毒 ${K.healPoison} 层以上只回一半`});
if(K.bolt)add({k:'ybolt',i:'bolt',n:'落雷',left:K.boltEvery-(Y.tl||0),dur:K.boltEvery,when:1,bad:1,hint:1,from:y.n,rows:[['到时你受到',n(maxHp()*K.bolt*(ywZhen()?1-K.zhenCut:1))]]});
if(K.pack)add({k:'ypack',i:'weak',n:'万兽合击',left:K.packEvery-(Y.pk||0),dur:K.packEvery,when:1,bad:1,hint:1,from:y.n,rows:[['到时一击伤害','×'+K.pack]]});
const st=K.rageStep||10;add(Y.rage?{k:'yrage',i:'rage',n:'狂暴',v:'×'+ywRageM(),bad:1,keep:'直到打倒',from:`开战满 ${y.rage} 秒`,rows:[['攻击','×'+ywRageM()],['再涨一倍',fxSec(st-((t-y.rage)%st))+'后']],d:'不再受单次六成气血的上限'}:{k:'ycnt',i:'rage',n:'狂暴倒数',v:Math.max(0,Math.ceil(y.rage-t))+'秒',left:y.rage-t,dur:y.rage,when:1,bad:1,from:y.n,rows:[['到时攻击','×3']],d:`之后每 ${st} 秒再涨一倍`})}
return o}

/* 大招：挂在自己身上还没完的，和两个合招现在凑了几种。k 就是招式 id，图标、颜色都跟着它 */
function d9Fx(){const o=[],z=C.d9||{},t=C.ft||0,n=v=>fmt(Math.round(v)),P=BAL.d9,A=(p,x)=>o.push({k:'d9_'+p,n:D9N[p],good:!x.bad,from:'你放的'+D9N[p],...x}),L=k=>(z[k]||0)-t;
if(d9A('shui'))A('水',{left:L('shui'),dur:P.水.t,rows:[['水法伤害','+'+pct(d9V('水')*(C.chill||0))],['每层寒气','+'+pct(d9V('水'))]],d:z.sw?'这段时间不冻眼前这只妖兽，寒气也不拖慢它；基础战法'+d9Wx()+'不算':'基础战法'+d9Wx()+'不算'});
if(d9A('teng'))A('木',{left:L('teng'),dur:Math.max(P.木.t,L('teng')),rows:[['每秒抽几份',`${C.poison||0} 份（几层毒几份）`],['每份威力',n2(d9V('木')*d9R('木'))]],d:`再放一招木法多活 ${n2(P.木.feed)} 秒`});
if(d9A('tu')||z.tuN>0)A('土',{...(d9A('tu')?{left:L('tu'),dur:P.土.t}:{v:'+'+pct(z.tuN),keep:'下一招土法用掉'}),rows:[['下一招土法','+'+pct(z.tuN||0)]],d:'护盾每挡一下再攒一份；别路的招一出手就散'+(d9Wx()?'；五行灭绝不吃这一份':'')});
if(z.jin>0)A('金',{v:z.jin+' 招',bar:[z.jin,P.金.n],bn:'还管几招',keep:'再出这么多招为止',rows:[['金法连击几率','+'+pct(d9V('金'))]],d:'别的招也占名额'});
if(d9A('quan'))A('拳',{left:L('quan'),dur:Math.max(P.拳.t,L('quan')),rows:[[ori('clk')+'拳法出手','快到 '+n2(d9V('拳'))+' 倍'],[asi('zy')+'战意消耗','-'+pct(1-1/Math.max(.1,d9V('拳')))]],d:`每打出一次崩解再续 ${n2(P.拳.ext)} 秒`});
if(z.zhang&&z.zhang.left>0)A('掌',{v:`再攒 ${z.zhang.left} 招`,bar:[P.掌.n-z.zhang.left,P.掌.n],bn:'攒了几招',keep:'攒够就一次拍出去',rows:[['已经攒下',n(z.zhang.acc)],['拍出去是','×'+n2(d9V('掌'))]],d:'攒着时只收掌法的伤害，破甲照叠'});
if(d9A('tui'))A('腿',{left:L('tui'),dur:P.腿.t,rows:[['妖兽打空','多 '+pct(d9V('腿')*wsOf('腿'))],['每层失衡','多 '+pct(d9V('腿'))]],d:`这样闪开的，反踢 ${P.腿.kick} 脚`});
if(z.jian&&z.jian.left>0)A('剑',{v:`${z.jian.n} 把`,bar:[z.jian.left,P.剑.n],bn:'还射几轮',keep:`再射 ${z.jian.left} 轮为止`,rows:[['每轮威力',n2(d9V('剑')*d9R('剑')*z.jian.n)],['每把',n2(d9V('剑')*d9R('剑'))]],d:'每斩出一次剑意斩齐射一轮'});
for(const q of ['wx','ww'])if(S.spells.includes('dz_'+q)){const s=dzS(q),all=q==='wx'?FA5:MENS,w=q==='wx'?'种':'门';if(s.size)o.push({k:'dz_'+q,n:SPLM['dz_'+q].n,good:1,v:`${s.size}/${all.length}`,bar:[s.size,all.length],bn:q==='wx'?'凑了几系':'凑了几门',keep:'放出它，或换一只妖兽，重新数',from:q==='wx'?'放过的法术':'打中的武技',rows:[['现在放','×'+n2(dzX(q))],[q==='wx'?'接上过':'打中过',[...s].join('、')],...(s.size<all.length?[['还差',all.filter(x=>!s.has(x)).join('、')]]:[])],d:`每多一${w}乘 ${n2(BAL.dz[q].m)}`})}
return o}
function fxMe(){const m=C.mon,o=[],add=x=>o.push({good:!x.bad,...x}),n=v=>fmt(Math.round(v)),mx=maxHp();
{const l=C.ln,M=lianMax();if(l&&M&&l.r.length)add({k:'lian',n:'元素链',v:l.r.length+' 环',bar:[l.r.length,M],keep:'被打倒、首领出场或改顺序才断',from:l.r.map(x=>x.el).join(' → '),rows:[['法术伤害','+'+pct(lianSum(l.r))]],d:lianEls().length===5?'五环都顺相生时补一击「五行圆转」，再从头接':'武技、战法、辅助法术夹在中间不断链'})}
if(C.zhu&&C.zhu.n)add({k:'zhu',n:'助燃',v:C.zhu.n+' 招',keep:'接下来几招用掉',from:'助燃诀',rows:[['每招伤害','+'+pct(C.zhu.v)]]});
if(C.fast&&C.fast.n)add({k:'fast',n:'锐金',v:C.fast.n+' 招',keep:'接下来几招用掉',from:'锐金诀',rows:[[ori('clk')+'出手用时','-'+pct(C.fast.v)],[asi('mp')+'法术灵耗','-'+pct(C.fast.v)]]});
if(S.zyStrat==='full'&&C.zyBurst)add({k:'burst',i:'zy',n:'连放',keep:'战意不够放下一招为止',from:'战意攒满',rows:[['武技','轮到武技就接着放，直到放不起']]});
if(C.zy>=zyMax())add({k:'zy',n:'战意满',keep:'放出一招武技为止',from:'打中与挨打攒出',rows:[['满战意放的武技','伤害 +'+pct(WUK.zyFull)],['附带状态','多叠两层']]});
if(armed())add({k:'jy',n:'剑意',v:Math.min(20,Math.floor(C.jy||0))+'/20',bar:[Math.min(20,C.jy||0),20],keep:'攒着不散，满了自动斩出',from:'持剑打中妖兽',d:'满 20 自动斩出剑意斩'});
if(C.sh>0){const s=fxSrc('p','sh'),rf=C.tuLast&&wk('tuRf');add({k:'sh',n:'护盾',v:n(C.sh),bar:[C.sh,Math.max(C.sh,s.d||0,mx*wk('shMax'))],keep:'挡完为止',rows:[['还能挡',n(C.sh)],['合气血上限',pct(C.sh/mx)],...(rf?[['挡下时反震',n(C.tuLast*wk('tuRf'))]]:[])]})}
if(C.fsh>0)add({k:'fsh',i:'sh',n:'护身符',v:n(C.fsh),bar:[C.fsh,Math.max(C.fsh,C.fshM||0)],keep:'挡完为止，还有就再用一张',from:C.fshN,rows:[['每下替你挡',pct(FUDK)],['还能挡',n(C.fsh)]]});
if(C.dodgeT>0)add({k:'step',n:'身法',left:C.dodgeT,rows:[['妖兽打中你的几率','只剩 35%']]});
if(C.pburn>0)add({k:'pburn',i:'burn',n:'灼身',v:C.pburn+'秒',left:C.pburn,dur:3,bad:1,from:m.n,rows:[['每秒烧掉你',n(m.atk*.4*(1-redT()))]]});
if(C.pfz>0){const k=m.kw||{};add({k:'pfz',i:k.freeze?'frozen':'stun',n:k.freeze?'被冰封':'被震魂',left:C.pfz,dur:1,bad:1,from:m.n,rows:[['战法和招式','停住']],d:'灵兽和战傀照常出手'})}
o.push(...d9Fx());
const Y=C.yw,y=ywCur();if(Y&&y){const K=y.mech;
if(Y.bl)add({k:'pbl',i:'blood',n:'流血',v:Y.bl,bar:[Y.bl,K.bleedMax],bad:1,keep:'服回复丹止血',from:y.n,rows:[['每秒掉血',n(mx*K.bleed*Y.bl)]],d:`服一颗回复丹清 ${K.pillClr} 层`});
if(Y.zs)add({k:'pzs',i:'burn',n:'灼身',v:Y.zs,bar:[Y.zs,K.burnMax],bad:1,keep:'引爆时清空',from:y.n,rows:[['每秒掉血',n(mx*K.burnP*Y.zs)],...(K.detEvery?[['引爆倒数',fxSec(K.detEvery-(Y.zd||0))],['引爆伤害',n(mx*K.detK*Y.zs)]]:[])]})}
for(const k in S.buffs)if(S.buffs[k]>0&&buffFit(k,'combat')){const it=bufIt(k);if(it.uses&&(BUFFB[k]&&Object.keys(BUFFB[k]).some(x=>!/^xp_/.test(x))))add({k:'b_'+k,i:'pill',n:it.n,v:fmt(S.buffs[k])+'只',bar:[S.buffs[k],Math.max(it.uses,S.buffs[k])],keep:'打完一只扣一次',hint:1,from:'服下的丹药',rows:[['药效：',fxText(BUFFB[k])]]})}
for(const k of ['sp','hp','wu']){const id=aidOn(k);if(id){const c=S.aidT[k];add({k:'aid_'+k,i:{sp:'mp',hp:'pill',wu:'zy'}[k],n:ITEMS[id].n,v:fmt(c.left)+'只',bar:[c.left,Math.max(c.left,ITEMS[id].aid.uses)],keep:'打完一只扣一次',hint:1,from:'加成格',rows:[['效果：',aidFxT(id)]]})}}
if(S.dgRun){const d=DGS.find(x=>x.id===S.dgRun.id);if(d)for(const a of d.afx)add({k:'a_'+a,i:'env',n:AFX[a].n,hint:1,good:false,keep:'离开秘境为止',from:d.n,rows:[['秘境地气',AFX[a].d]]})}
o.push(...tsFx(),...zxFxMe());
return o}
STI.blood=['blood','#e2483a'];
const fxList=sd=>fxFight()?(sd==='p'?fxMe():fxMon()).map(x=>{const s=fxSrc(sd,x.k);return {i:x.k,...x,dur:x.dur||Math.max(s.d||0,x.left||0),from:s.n?s.n.join('、'):x.from}}):[];
const fxVal=x=>x.v!=null?x.v:x.left!=null?(x.left>=60?Math.ceil(x.left/60)+'分':x.left.toFixed(2)+'秒'):'';
const fxCol=i=>/^d[9z]_/.test(i)?MVPAL(SPLM[i])[1]:(STI[i]||STI.tx)[1];
const fxBar=x=>{const b=x.left!=null?[x.left,x.dur]:x.bar;if(!b||!b[1])return '';const c=fxCol(x.i),p=clamp(b[0]/b[1]*100,0,100);
 return x.left==null&&b[1]<=12&&Number.isInteger(b[1])?`<span class="fxp">${Array.from({length:b[1]},(_,i)=>`<i style="${i<b[0]?`background:${c}`:''}"></i>`).join('')}</span>`:`<span class="fxb"><i style="width:${p.toFixed(1)}%;background:${c}"></i></span>`};

/* 破绽：记着的每一门一个图标，外圈是还剩的秒数，走完一圈就忘了 */
const pzRing=(m,l)=>`<i class="pzd" style="--c:${PCOL[m]};--p:${(clamp(l/pozT(),0,1)*100).toFixed(1)}%">${mvi(MENIC[m],PCOL[m])}</i>`;
const pzRows=x=>x.dr?`<div class="pzl">${x.dr.map(([m,l])=>`<span>${pzRing(m,l)}<b>${m}</b><em>${l.toFixed(1)} 秒</em></span>`).join('')}</div>`:'';
/* 标签：同一批状态只改数字，不换节点，悬停才不会断 */
const fxChip=(sd,x)=>`<span class="stc fxc${x.bad?(sd==='p'?' neg':' arm'):''}" data-tipk="fx:${sd}.${x.k}">${fxIc(x.i,x.g)}${x.n}${x.dr?x.dr.map(d=>pzRing(...d)).join(''):''}<b>${fxVal(x)}</b></span>`;
function fxTags(sd,el){const L=fxList(sd).filter(x=>!x.hint),ks=L.map(x=>x.k+x.n+(x.dr?x.dr.map(d=>d[0]).join(''):'')).join('|');
 if(el.dataset.ks!==ks||el.childElementCount!==L.length){el.dataset.ks=ks;setH(el,L.map(x=>fxChip(sd,x)).join(''),{force:true});return}
 L.forEach((x,i)=>{const b=el.children[i].querySelector('b'),v=String(fxVal(x));if(b.textContent!==v)b.textContent=v;if(x.dr)el.children[i].querySelectorAll('.pzd').forEach((r,j)=>r.style.setProperty('--p',(x.dr[j][1]/LIAN.pozT*100).toFixed(1)+'%'))})}

/* 单个状态 */
TIPS.fx=a=>{const i=a.indexOf('.'),x=fxList(a.slice(0,i)).find(q=>q.k===a.slice(i+1));if(!x)return '';
 return `<div class="tth"><b>${fxIc(x.i,x.g)}${x.n}</b><span>${a[0]==='p'?'你身上':'它身上'}</span></div>${fxBar(x)}${x.bar&&x.left==null?tpR(x.bn||(x.bar[1]<=20&&x.k!=='weak'&&x.k!=='lian'?(x.u||'层')+'数':'剩余'),x.k==='weak'?`${pct(x.bar[0])} / ${pct(x.bar[1])}`:`${fmt(Math.floor(x.bar[0]))} / ${fmt(Math.round(x.bar[1]))}`):''}${x.dr?pzRows(x):tpR(x.when?'还有':'剩余时间',x.left!=null?fxSec(x.left):x.keep||'')}${x.from?tpR('来源',x.from):''}<div class="fxl"></div>${(x.rows||[]).map(r=>tpR(r[0],r[1],'fxe')).join('')}${tpP(x.d||'','hint')}`};
/* 一整边 */
TIPS.fxs=sd=>{if(!fxFight())return sd==='p'?tipOf('st:hp'):'';const L=fxList(sd),nm=sd==='p'?'你':C.mon.n,cur=sd==='p'?S.hp:C.mhp,mx=sd==='p'?maxHp():C.mon.hp;
 return `<div class="tth"><b>${asi('hp')}${nm}</b><span>气血 ${pct(clamp(cur/mx,0,1))}</span></div>${L.length?`<div class="fxg${L.length>6?' two':''}">${L.map(x=>`<div class="fxr${x.hint?' hn':''}">${fxIc(x.i,x.g)}<div><div class="fxh"><b>${x.n}</b><em>${x.left!=null?fxSec(x.left)+(x.when?'后':''):x.bar&&x.bar[1]<=20&&x.k!=='jy'&&x.k!=='weak'&&x.k!=='lian'?`${Math.floor(x.bar[0])} / ${x.bar[1]} ${x.u||'层'}`:fxVal(x)}</em></div>${fxBar(x)}${pzRows(x)}<p>${(x.rows||[]).slice(0,2).map(r=>r[0]+(/^[^\x00-\xff×]/.test(r[1])?'':' ')+r[1]).join('，')||x.d||''}</p>${x.from?`<small>来自 ${x.from}</small>`:''}</div></div>`).join('')}</div>`:tpP('身上没有状态','dim')}`};
/* 顺序里的辅助招：每个效果一个图标 */
TIPS.oaux=a=>ordV(()=>oauxTip(a));
const oauxTip=a=>{const o=ordPlan(),e=o.find(x=>x.i===+a),x=e&&SPLM[e.id];if(!x||!x.aux)return '';return `<div class="tth"><b>${moveIcon(x)}${x.n}</b><span>${e.on?`第 ${o.filter(q=>q.on&&q.i<=e.i).length} 招 · `:''}辅助招</span></div>${tpR(ori('clk')+'出手用时',n2(spT(x.id))+' 秒')}${tpR(asi('mp')+'灵力',spPay(x)?n2(spPay(x)):'不耗')}<div class="fxl"></div>${auxRows(x).map(r=>tpR(r[0]+r[1],r[2],'fxe')).join('')}${tpP('不打伤害，不算系，不接环也不断链'+(e.x?'；'+ordX(e):'')+(e.on?'':'；'+ordOffWhy(e).replace(/\n/g,'；')),'hint')}`};
