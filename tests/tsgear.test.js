/* 回归：v0.172.0 特殊装备五十件、九部位随意铭、法武两侧共鸣、来路与补发、珍藏不误卖
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/tsgear.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1500,height:950}}),errs=[];let bad=0;const ok=(c,n,x)=>{if(!c)bad++;console.log(c?'ok  ':'FAIL',n,c?'':JSON.stringify(x))};pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const R=await pg.evaluate(()=>{for(let i=0,h=setInterval(()=>{},1e9);i<=h;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;checkAch=gainXp=resKill=()=>{};loseGear=learnSpell=()=>null;const o={},ID=Object.keys(TSM);
 const fa={火:'huoqiu',水:'bingzhui',木:'tengfu',土:'luoshi',金:'gengjin'},wu={拳:'bengquan',掌:'kaishan',腿:'saotang',剑:'liuyun'};
 /* mk：一件一个字，依次铭在九个部位上 */
 const set=(bt,paths,mk,on)=>{S.tested=3;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.bt=bt;for(const k in SK)S.xp[k]=xpT(k)[LVCAP[bt]-1];const P=[...paths];S.root=P.filter(p=>FA5.includes(p));S.gu=P.filter(p=>MENS.includes(p));S.beasts=[];S.pups=[];SPL.forEach(x=>x.gone||S.spl.includes(x.id)||S.spl.push(x.id));S.gear=[];S.eq={};
  SLOTS.forEach((sl,i)=>{const t=(on||[]).find(x=>GEAR[x].slot===sl),g={u:S.uid++,b:t||BLKID(sl,bt+2>6?6:bt+2),q:1,af:[]};if(mk&&mk[i]){g.mk=mk[i];g.mks=[mk[i]]}S.gear.push(g);S.eq[sl]=g.u});
  ordSet([...P.map(p=>fa[p]||wu[p])]);recalc();recalc();resetC();S.hp=maxHp();S.mp=maxMp()};
 /* 清单 */
 o.n=[ID.length,[0,1,2,3,4].map(b=>TSL.filter((_,i)=>Math.floor(i/10)===b).length).join(),ID.filter(k=>GEAR[k].slot==='weapon').length,ID.filter(k=>!isZC(k)).length];
 o.txt=ID.filter(k=>/undefined|NaN|null/.test(tsTxt(k))||tsTxt(k).length<8);o.art=new Set(ID.map(k=>gArtIc(k))).size;o.nm=new Set(ID.map(k=>GEAR[k].n)).size;
 o.forge=[0,1,2,3,4].map(b=>TSL.filter((r,i)=>Math.floor(i/10)===b&&ALLACT['fts_'+r[0]]).length).join();
 o.src=ID.filter(k=>!gearSrc_(k));
 function gearSrc_(k){return ALLACT['f'+k]||Object.values(TSBO).some(l=>l.includes(k))||Object.values(TSYW).includes(k)||Object.values(TSDGS).some(l=>l.includes(k))||Object.values(ZCQY).includes(k)||Object.values(SECTS).some(s=>JSON.stringify(s).includes(k))}
 /* 九个部位都能铭任意一路 */
 o.mk=SLOTS.filter(sl=>P9.some(p=>!MKSL[sl].includes(p)));
 /* 共鸣两侧 */
 const rs=()=>{const r=resoCalc();return [r.f.on,r.f.n,r.w.on,r.w.n]};
 set(4,'金水木火土','金水木火土');o.r5=[rs(),wlSt(true,'火',{pile:1}).k];
 set(4,'火','火火火火火');o.s5=rs();
 set(4,'火拳','火火火火火拳拳拳');o.both=rs();
 set(4,'拳掌腿剑','拳掌腿剑');o.r4=rs();
 set(4,'金水木火土拳掌腿剑','金水木火土拳掌腿剑');o.all=[rs(),/齐鸣/.test(resoBar()+resoMix()),(resoMix().match(/<svg/g)||[]).length];
 set(4,'金水木火土拳掌腿剑','金水木火土拳掌腿腿');
 set(4,'火','金水木火土');o.one=rs();
 /* 对上流派才起效 */
 set(4,'火','火火火火火火火火火',['ts_shouyi','ts_taiji']);const a=ts('ts_shouyi'),b=ts('ts_taiji');set(4,'火水','火火火火火火火火火',['ts_shouyi']);o.school=[a,b,ts('ts_shouyi')];
 /* 首领：第一次必得一件，另一件最迟第五次；不重复 */
 set(1,'火');S.tsg={};S.kills={};const m=MONM[MAPS[1].boss],R0=Math.random;Math.random=()=>.99;const got=[];for(let i=1;i<=7;i++){S.kills[m.id]=i;tsBoss(m);got.push(S.gear.filter(g=>TSBO[m.id].includes(g.b)).length)}Math.random=R0;o.boss=got.join();
 /* 老存档补发，只补一次 */
 set(4,'火');S.tsg=undefined;S.kills={};S.qy={};S.dgc.firsts={};S.kills[MAPS[0].boss]=5;S.kills[MAPS[1].boss]=1;S.kills.yw_lang=1;const c0=tsBackfill(),c1=tsBackfill();o.fill=[c0,c1,S.gear.filter(g=>TSM[g.b]).map(g=>GEAR[g.b].n)];
 /* 能炼的珍藏：有了还能再炼，升品要同件（v0.222） */
 const f=ID.find(k=>ALLACT['f'+k]);S.gear.push({u:S.uid++,b:f,q:1,af:[]});o.dup=canDo(ALLACT['f'+f],1);
 /* 买不到 */
 o.shop=ID.filter(k=>/ts_/.test(JSON.stringify(S.shop||{})));
 /* 单卖先问，一键卖不碰 */
 set(4,'火');S.gear=S.gear.concat([{u:9e6,b:'ts_dayan',q:0,af:[]},{u:9e6+1,b:'tongjie',q:0,af:[]},{u:9e6+2,b:'tongjie',q:0,af:[]}]);S.view='gear';force=dirty=true;render(true);$('#modal').hidden=true;return o});
ok(R.n.join('|')==='50|10,10,10,10,10|0|0','五十件，每境界十件，没有兵器，都算珍藏',R.n);ok(!R.txt.length,'每件都有说明',R.txt);ok(R.art===50&&R.nm===50,'图标、名字不重复',[R.art,R.nm]);
ok(R.forge==='5,5,5,5,5','每境界炼器五件',R.forge);ok(!R.src.length,'每件都有来路',R.src);ok(!R.mk.length,'九部位都能铭任意一路',R.mk);
ok(R.r5[0][0]==='mix'&&R.r5[0][1]===5&&R.r5[1]>0,'五行五种走五行共鸣',R.r5);ok(R.s5[0]==='same','同系五件走同系共鸣',R.s5);ok(R.both[0]==='same'&&R.both[2]==='same','两侧同时生效',R.both);ok(R.r4[2]==='mix'&&R.r4[3]===4,'四门共鸣',R.r4);
ok(!R.all[1]&&R.all[2]>=2,'九路齐全也没有法武齐鸣了，条上有图标',R.all);ok(R.one[0]!=='mix','只排一系时五行共鸣用不上',R.one);
ok(R.school[0]&&!R.school[1]&&!R.school[2],'对上流派才起效',R.school);ok(R.boss==='1,1,1,1,2,2,2','首领第一次一件，第五次必得另一件',R.boss);ok(R.fill[0]===4&&R.fill[1]===0&&new Set(R.fill[2]).size===4,'老存档补发一次',R.fill);
ok(R.dup!=='已有一件','能炼的有了还能再炼，好攒同件',R.dup);ok(!R.shop.length,'坊市不卖',R.shop);
await pg.locator('[data-gsell="9000000"]').click();const q=await pg.evaluate(()=>[!$('#modal').hidden,/卖掉珍藏/.test($('#modal').innerText),S.gear.some(g=>g.u===9e6)]);ok(q.every(Boolean),'单件卖珍藏先问',q);
await pg.evaluate(()=>{$('#modal').hidden=true});await pg.locator('[data-gsellall="2"]').click();const w=await pg.evaluate(()=>[S.gear.some(g=>g.u===9e6),S.gear.filter(g=>g.b==='tongjie').length]);ok(w[0]&&w[1]===1,'一键卖不碰珍藏，别的留一件',w);
/* 转世：重新挣，见闻录留着 */
const Z=await pg.evaluate(()=>{S.tsg={ts_dayan:1};S.meta.zcs={ts_dayan:{t:1,bt:4,why:'x'}};S.bt=4;S.jie={0:1,1:1,2:1,3:1,4:1};S.xp.cult=cultCap();S.lhSet=S.lhSet||{sum:0,chal:[]};rebirth({});return [JSON.stringify(S.tsg||{}),!!(S.meta.zcs||{}).ts_dayan,S.gear.some(g=>TSM[g.b])]});ok(Z[0]==='{}'&&Z[1]&&!Z[2],'转世后重新挣，见闻录保留',Z);
ok(!errs.length,'无报错',errs);await br.close();console.log(bad?bad+' 项不过':'全部通过');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e);process.exit(1)});
