/* 专属妖宝：水木土金、拳掌腿剑四十件的打法，一件一件按规格 53 第六、七节核（火修五件在 zhuanshu.test.js）
   办法：站到打不死的妖兽面前，用战斗里真的函数出招、挨打、过时间，记下妖宝每一下打了多少，和「上一招 × 悬停里的数 ÷（1+本路加成）」比
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/zs40.test.js */
const {chromium}=require('playwright');const URL=process.env.URL||'http://localhost:8765/index.html';
(async()=>{const br=await chromium.launch(),pg=await br.newPage(),errs=[];let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log(ok?'ok  ':'FAIL',n,ok?'':JSON.stringify(x).slice(0,600))};
pg.on('pageerror',e=>errs.push(e.message));await pg.goto(URL);await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{for(let i=0;i<9999;i++)clearInterval(i);NOSAVE=true;$('#modal').hidden=true;S.meta.hg={i:99,off:true,done:true};SGS().off=true;S.tested=3;
 S.bt=3;for(const k in SK)S.xp[k]=XPT[78];S.beasts=[];S.pups=[];S.food=null;S.root=[...FA5];S.gu=[...MENS];S.retreat=0;
 const R=Math.random,out=[],near=(a,b,e=1e-6)=>Math.abs(a-b)<=Math.max(e,Math.abs(b)*1e-6),M=MONM.yanmo;
 const MAIN={水:'shuijian',木:'tengman',土:'luoshi',金:'jinguang',拳:'lieshan',掌:'cuiyue',腿:'xuanfeng',剑:'jinghong'};
 for(const p of ['水','木','土','金'])if(!SPLM[MAIN[p]])MAIN[p]=Object.values(SPLM).find(s=>s.k==='fa'&&s.el===p&&s.dmg&&!s.aux&&!s.cc).id;
 /* 妖宝打出的每一下都记下来 */let L=[];const b0=zxBlowD,r0=zxRaw;zxBlowD=(k,d)=>{if(d>0)L.push([k,d]);return b0(k,d)};zxRaw=(k,d)=>{if(d>0)L.push([k,d]);return r0(k,d)};
 let z,V,k,p,sid;const rnd=(v,f)=>{Math.random=typeof v==='function'?v:()=>v;try{return f()}finally{Math.random=R}};
 const on=(kind,...more)=>{k=kind;p=zxP9(k);V=ZXV[k];sid=MAIN[p];S.gear=[];S.eq={};for(const b of [ZXG[k],...more]){const u=S.uid++;S.gear.push({u,b,q:1,af:[]});S.eq[GEAR[b].slot]=u}S.spells=[sid];S.spn=null;S.spl=[...new Set([...S.spl,...Object.values(MAIN)])];recalc();S.hp=maxHp();S.mp=maxMp();S.act={sk:'combat',id:M.id};resetC();C.mon=M;C.mhp=1e13;C.bm={t:0,ar:0,sh:0,cast:null,ph:1,nc:0,ns:0};C.wm={};C.zy=50;C.sh=C.jy=0;C.ft=99;z=zxC();zxMon();L=[];return z};
 /* 放一招（真的 spCast），打中或没打中 */const cast=(id=sid,hit=1)=>rnd(hit?.3:.9999,()=>{const s=SPLM[id];spCast(id,s,s.k==='wu',0,M);zxEnd(s)});
 const last=()=>zxWu(k)?z.w:z.d,exp=(x=1)=>last()*V.v*x,mine=()=>L.filter(e=>e[0]===k).map(e=>e[1]),T=(n,ok,x)=>out.push([k+' '+GEAR[ZXG[k]].n+'：'+n,!!ok,x===undefined?[mine(),V]:x]);
 const pre=(zz,f)=>{/* 这一招实际打出的，去掉记下的那一份，看多了几成 */let d1=0;const h=hitMon;hitMon=(d,s,kw)=>{if(!d1&&HITSP)d1=d;return h(d,s,kw)};try{f()}finally{hitMon=h}return d1/last()-1};
 const run=(t,f=zxTick)=>{for(let i=0;i<Math.round(t/.05);i++)f(.05)};const other=q=>MAIN[q];

 /* ---- 水 ---- */
 on('ice');C.chill=99;C.frN=0;const fr=()=>{C.frozen=0;C.ccImm=0;C.chill=stCap('水')-1};fr();cast();T('冰封留三枚，刚冰封那一招不射',C.frozen>0&&z.ice===3&&!mine().length,[C.frozen,z.ice]);C.frozen=9;cast();T('下一招射一枚，数对',z.ice===2&&near(mine()[0],exp()));fr();cast();fr();cast();T('最多存六枚',z.ice<=6&&z.ice>=5,z.ice);cast(sid,0);const i0=z.ice;cast(sid,0);T('没打中不射',z.ice===i0);
 on('wave');C.ccImm=3;C.chill=3;cast();const c1=Math.round(mine()[0]/exp());T('冻不住时寒气全化成浪，按层数',C.chill===0&&c1>=3&&near(mine()[0],exp(c1)),[C.chill,mine(),exp()]);L=[];C.ccImm=0;C.chill=1;cast();T('平时不化',!mine().length);
 on('dew');for(let i=0;i<5;i++){fr();cast()}T('冰封一次一滴，最多三滴',z.dew===3,z.dew);S.mp=0;T('灵力不够才用',zxCost(SPLM[sid],10)===0&&z.dew===2&&z.dcd===8);let q=pre(z,()=>cast());T('这一招加成对，用完就没',near(q,V.v)&&!z.dw,q);T('八秒一次',zxCost(SPLM[sid],10)===10);zxGap(8);S.mp=99;T('灵力够不用',zxCost(SPLM[sid],10)===10&&z.dew===2);S.mp=0;T('别系不用',zxCost(SPLM[other('金')],10)===10);
 on('frost');fr();cast();T('不再冰封，寒气留着',!(C.frozen>0)&&C.chill===stCap('水'),[C.frozen,C.chill]);T('每层快 14%',near(zxTime(SPLM[sid],2),2/(1+.14*C.chill))&&zxTime(SPLM[other('金')],2)===2);
 on('tide');cast();cast('aux_shui');T('两招还没涨潮，辅助招也算',z.tl===2&&!z.tide,[z.tl,z.tide]);q=pre(z,()=>cast());T('第三招放完才涨潮',near(q,0,1e-9)&&z.tide===5&&z.tl===0,[q,z.tide]);q=pre(z,()=>cast());T('潮水里加成对，不攒下一轮',near(q,V.v)&&z.tl===0,q);zxGap(5.01);T('五秒退潮',z.tide===0);
 /* ---- 木 ---- */
 const dot=()=>rnd(.9999,()=>{C.dotT=1;C.mt=-99;C.ow=99;C.pfz=0;combat(.0001)});
 on('bamboo');cast();C.poison=3;L=[];for(let i=0;i<12;i++)dot();T('毒跳一次长一节，最多十节',near(mine()[0],exp(1))&&near(mine()[1],exp(2))&&near(mine()[11],exp(10))&&mine().length===12);zxMon();T('换妖兽重长',z.bam===0);
 on('snake');cast();C.poison=3;L=[];const cr=(B.crit||0)+aff('crit')+gSum('crit');T('比自己的暴击多两成',rnd(cr+.19,zxPois)>1&&rnd(cr+.21,zxPois)===1,cr);T('暴击添一层毒、咬一口',C.poison===4&&mine().length===1&&near(mine()[0],exp()),[C.poison,mine(),exp()]);
 on('scorp');let h0=C.mhp;cast();const d3=last()*(1+V.v);T('不当场掉血',h0-C.mhp<last()*.05,[h0-C.mhp,last()]);C.poison=0;for(let i=0;i<4;i++)dot();T('三秒毒完，总数对',mine().length===3&&near(mine().reduce((a,b)=>a+b,0),d3),[mine(),d3]);cast();L=[];zxMon();for(let i=0;i<3;i++)dot();T('换了妖兽就没了',!mine().length);
 on('moth');cast();C.poison=5;S.hp=maxHp()*.5;L=[];rnd(.9999,zxPois);T('没满血时每层回 0.8%',near(S.hp,maxHp()*(.5+.04),1e-3)&&!z.bf,S.hp/maxHp());S.hp=maxHp();rnd(.9999,zxPois);T('满血攒蝶',z.bf===5&&!mine().length);rnd(.9999,zxPois);T('够十层扑一次',z.bf===0&&near(mine()[0],exp()));
 on('seed');h0=C.mhp;cast();cast();const s2=z.seed;T('记下一半，两招不放',near(s2,(h0-C.mhp)*V.v,2)&&!mine().length,[s2,(h0-C.mhp)*V.v]);zxMon();T('换妖兽不丢',z.seed===s2);h0=C.mhp;cast();T('第三招全放',mine().length===1&&mine()[0]>s2&&z.seed===0&&z.sn===0);
 /* ---- 土 ---- */
 on('stone');C.sh=tuCap()*.49;cast();T('不到一半不砸',!mine().length);C.sh=tuCap()*.8;cast();T('按厚薄折算，砸完再凝新的',near(mine()[0],exp(.8))&&C.sh<tuCap()*.5&&C.sh>0,[mine(),exp(.8),C.sh/tuCap()]);
 on('debt');C.sh=maxHp();shTake(maxHp()*.15);cast(sid,0);T('没打中先记着',near(z.ab,maxHp()*.15,1e-3));cast();T('挡一成半还一份半',near(mine()[0],exp(1.5))&&z.ab===0,[mine(),exp(1.5)]);L=[];C.sh=maxHp();shTake(maxHp()*.9);cast();T('最多三份',near(mine()[0],exp(3)));
 on('lava');cast();C.sh=maxHp()*.05;L=[];C.mt=-99;dot();const s1=C.sh;dot();dot();T('每秒化 2%，不够按剩的折算',near(s1,maxHp()*.03,1)&&C.sh===0&&near(mine()[0],exp())&&near(mine()[2],exp(.5),1),[s1/maxHp(),mine(),exp()]);L=[];dot();T('没盾不烫',!mine().length);
 on('soul');cast();C.sh=1;L=[];h0=S.hp;rnd(.0001,()=>monHit(M,1));T('盾破了石魂出来',z.soul===1&&S.hp<h0);h0=S.hp;C.sh=0;rnd(.0001,()=>monHit(M,1));T('替挨一次，不掉血，还一拳',S.hp===h0&&!z.soul&&near(mine()[0],exp()),[h0-S.hp,mine()]);rnd(.0001,()=>monHit(M,1));T('只挡一次',S.hp<h0);z.soul=0;C.sh=0;C.fsh=1;C.fshN='x';rnd(.0001,()=>monHit(M,1));T('护身符的盾破了不算',!z.soul);
 on('core');C.sh=tuCap()*.5;q=pre(z,()=>cast());T('半盾一半',near(q,V.v*.5),q);C.sh=tuCap()*9;q=pre(z,()=>cast());T('最多满盾',near(q,V.v),q);
 /* ---- 金：连击掷骰定死 ---- */
 const jin=(l,crit)=>{/* l：连击每次掷中没有；crit 每一下暴击没有 */const hs=[];const J0=zxJin;let i=0;zxJin=sp=>{const j=J0(sp);return {...j,go:(n,mx,hit)=>j.go(n,mx,()=>!!l[i++]),kw:x=>{hs.push(j.kw(x));return j.kw(x)},x:n=>{const v=j.x(n);hs.x=[...(hs.x||[]),v];return v},on:(n,c)=>j.on(n,!!(crit||[])[n-1])}};try{cast()}finally{zxJin=J0}return hs};
 on('fang');jin([1,1,1]);T('一招最多攒两颗',z.fang===2,z.fang);jin([1,1]);T('四颗不咬',z.fang===4&&!mine().length);jin([1]);T('五颗咬一口',z.fang===0&&near(mine()[0],exp()));
 on('bone');let hs=jin([0]);T('没连上，骨针亮',z.bone===1&&!hs.length);hs=jin([0]);T('下一招必多一下，更重',hs.length===1&&near(hs.x[0],1+V.v)&&!z.bone,hs.x);cast(sid,0);T('没打中的不算',!z.bone);
 on('eagle');hs=jin([1,1,1,1]);T('一下比一下重，第二下封顶',near(hs.x[0],1+V.v)&&hs.x.slice(1).every(v=>near(v,1+V.v2)),hs.x);
 on('ao');hs=jin([1,0],[1]);T('暴击多追一下，不用再掷',hs.length===2&&near(hs[0].crit-(SPLM[sid].kw.crit||0),V.v),hs);hs=jin([1,0],[1,1,1]);T('一招最多追一下',hs.length===2);hs=jin([1,0],[0]);T('没暴击不追',hs.length===1);
 on('mo');jin([0]);T('没连击不亮',!z.mo);jin([1]);T('打出连击，下一招用时灵耗都少，用完就没',z.mo===1&&near(zxCost(SPLM[sid],10),10*(1-V.v))&&zxTime(SPLM[other('水')],2)===2&&near(zxTime(SPLM[sid],2),2*(1-V.v))&&zxTime(SPLM[sid],2)===2);
 /* ---- 拳 ---- */
 on('iron');cast();L=[];rnd(.0001,()=>monHit(M,1));T('挨一下还一拳',near(mine()[0],exp())&&mine().length===1);L=[];rnd(.9999,()=>monHit(M,1));T('闪开不还',!mine().length);
 on('mane');for(let i=0;i<7;i++)cast();T('最多五层，又快又省',z.mane===5&&near(zxCost(SPLM[sid],100),100*(1-5*V.v))&&near(zxTime(SPLM[sid],1),1/(1+5*V.v)));zxPad(curBs(),1);T('垫战法减半',z.mane===2);cast(other('掌'));T('放别的招清零',z.mane===0);cast();cast('aux_shui');T('辅助招也算别的招',z.mane===0);
 on('quake');zxBeng(1000);run(1.02);T('一秒震一次，第一下最轻',mine().length===1&&near(mine()[0],1000*V.v));zxBeng(500);run(3.05);T('再崩解从头震，三下越来越重',mine().length===4&&near(mine()[1],500*V.v)&&near(mine()[3],1500*V.v),mine());zxBeng(500);zxMon();run(2);T('换妖兽就不震',mine().length===4);S.spells=[sid];C.ws.拳=0;C.bjN=0;for(let i=0;i<9;i++)cast();T('真出拳会崩解带出余震',z.qk.length>0);
 on('armor');const cs=zyPay(SPLM[sid]);C.zy=cs*.5;T('头一拳不用攒，有多少花多少',!zxWait(SPLM[sid],cs)&&near(zxCost(SPLM[sid],cs),cs*.5));cast(sid,0);T('头一拳没打中，还是不用攒',z.first===1&&!zxWait(SPLM[sid],cs));q=pre(z,()=>cast());T('加成对',near(q,V.v),q);C.zy=cs*1.9;T('之后要攒够两拳',zxWait(SPLM[sid],cs)&&!zxWait(SPLM[other('腿')],cs));C.zy=cs*2.5;T('花两拳的',!zxWait(SPLM[sid],cs)&&near(zxCost(SPLM[sid],cs),cs*2));C.zy=cs*1.5;C.oi=0;ordGo(M);T('真出招时不够就垫战法',C.pad==='zy',C.pad);
 on('shade');C.bjN=1;C.ws.拳=0;cast();zxBeng(1);C.ws.拳=0;cast();T('崩解那一拳不算',!mine().length&&z.shade.join()==='5',z.shade);C.ws.拳=0;L=[];cast();T('下一拳起陪打',near(mine()[0],exp())&&z.shade[0]===4,[mine(),z.shade]);z.shade=[1,3,5];C.ws.拳=0;L=[];cast();T('几个影子打几份，打满五拳散',near(mine()[0],exp(3))&&z.shade.join()==='2,4',z.shade);z.shade=[1,2,3];z.shn=1;C.ws.拳=0;cast();T('最多三个',z.shade.length<=3);
 /* ---- 掌 ---- */
 on('tear');C.ws.掌=0;cast();T('没叠满不撕',!mine().length);C.ws.掌=stCap('掌');cast();T('叠满撕一半甲',near(mine()[0],exp())&&C.ws.掌===Math.floor(stCap('掌')*.5),[C.ws.掌,stCap('掌')]);
 on('palm');cast();const w1=z.w;run(1);cast();run(2.05);T('三秒后发作，各算各的',mine().length===1&&near(mine()[0],w1*V.v));run(1.1);T('第二道跟着发作',mine().length===2);cast();zxMon();L=[];run(4);T('妖兽倒了就没了',!mine().length);
 on('gecko');zxPad(curBs(),1.5);q=pre(z,()=>cast());T('垫一秒半多一份半',near(q,1.5*V.v),q);q=pre(z,()=>cast());T('用完就没',near(q,0,1e-9));zxPad(curBs(),9);cast(sid,0);T('最多五秒，没打中不用掉',z.wt===5);
 on('taiji');for(let i=0;i<3;i++)cast();T('三掌没成圆',!z.cir);cast();T('四掌成圆',z.cir===1&&z.tj===0);h0=S.hp;L=[];rnd(.0001,()=>monHit(M,1));T('化掉一次，推回去',S.hp===h0&&near(mine()[0],exp())&&!z.cir);rnd(.0001,()=>monHit(M,1));T('只化一次',S.hp<h0);
 on('deep');C.ws.掌=0;cast();T('没叠满不加深',z.deep===0);C.ws.掌=stCap('掌');for(let i=0;i<8;i++)cast();T('最多五层',z.deep===5,z.deep);q=pre(z,()=>cast());T('加成对',near(q,5*V.v),q);run(2);T('两秒内不掉',z.deep===5);run(1.03);T('之后每秒掉两层',z.deep===3,z.deep);zxMon();T('换妖兽重来',z.deep===0);
 /* ---- 腿 ---- */
 on('sweep');cast();cast();T('两招不扫',!mine().length);cast();T('第三招扫一腿',near(mine()[0],exp())&&z.lc===0);cast();cast();L=[];C.mhp=1;cast();T('正好打死就留到下一只',!mine().length&&z.lc===3);C.mhp=1e13;zxMon();cast();T('下一只头一招就扫',mine().length===1&&z.lc===0);
 on('dodge');const hurt=()=>{const h=S.hp=maxHp();C.sh=C.fsh=0;rnd(.0001,()=>monHit(M,1));return S.hp<h};for(let i=0;i<4;i++)cast();cast(sid,0);cast(other('拳'));T('五次腿法还不必闪，没打中也算，别门的不算',z.dg===5&&hurt()&&z.dg===5,z.dg);cast();const z0=C.zy=0;T('第六次后妖兽下一次出手必定闪开，战意照闪开的给',!hurt()&&near(C.zy,12*tsZy())&&z.dg===0,[z.dg,C.zy]);T('只闪一次',hurt());for(let i=0;i<9;i++)cast();T('最多存一次',z.dg===6);zxMon();T('留到下一只',z.dg===6&&!hurt()&&hurt());T('自己不打伤害',!mine().length);
 on('stomp');C.downImm=99;for(let i=0;i<4;i++)cast();T('没踢倒不踏',!mine().length&&z.kc===4);C.downImm=0;C.ws.腿=stCap('腿');cast();T('踢倒时按招数踏',C.down>0&&near(mine()[0],exp(5))&&z.kc===0,[C.down,mine(),exp(5)]);C.downImm=99;for(let i=0;i<12;i++)cast();T('最多算八招',z.kc===8);
 on('swift');C.ws.腿=0;const x0=zxSwift(V,SPLM[sid]),sp=M.spd;q=pre(z,()=>{C.ws.腿=0;cast()});T('按快多少加',near(q,V.v*x0),[q,x0]);C.mon={...M,spd:99};T('最多三倍',zxSwift(V,SPLM[sid])===3);C.mon={...M,spd:.1};T('比它慢不减',zxSwift(V,SPLM[sid])===0);
 on('ghosts');for(let i=0;i<6;i++)cast();T('最多四道',z.im===4&&!mine().length);zxPad(curBs(),1);T('垫战法踢出一道',z.im===3&&near(mine()[0],exp()));
 /* ---- 剑 ---- */
 const wp='xingyun';
 const jyz=()=>rnd(.9999,()=>{C.jy=20;const h=C.mhp;jyCheck();return h-C.mhp});
 on('shadow',wp);T('拿的是剑',armed(),wp);C.ws.剑=0;const a1=jyz();C.ws.剑=0;const a2=jyz();C.ws.剑=0;const a3=jyz();C.ws.剑=0;const a4=jyz();T('第三道更重，再从头数',near(a1,a2,2)&&near(a3,a1*(1+V.v),3)&&near(a4,a1,2),[a1,a2,a3,a4]);
 on('fly',wp);cast();C.jy=0;L=[];z.ft=0;run(3.05);T('剑意空时三秒一刺',mine().length===1&&near(mine()[0],exp()));C.jy=10;z.ft=0;L=[];run(3.1);T('十点快一倍',mine().length===2);C.jy=19.999;z.ft=0;L=[];run(3.1);T('二十点快两倍',mine().length===3,mine().length);
 on('draw',wp);cast(sid,0);T('没打中不算',!mine().length);cast();T('第一剑拔剑',near(mine()[0],exp())&&mine().length===1);cast();T('五秒里不再拔',mine().length===1);run(5.05);cast();T('五秒后再拔',mine().length===2);zxMon();cast();T('换妖兽头一剑再拔',mine().length===3);
 on('bleed',wp);cast();C.ws.剑=4;L=[];dot();T('每秒按剑痕层数渗血',near(mine()[0],exp(4)),[mine(),exp(4)]);const e1=jyz();T('剑意斩不用掉剑痕',C.ws.剑===4);C.ws.剑=0;T('剑意斩不吃剑痕',near(jyz(),e1,2));
 on('star',wp);T('平时照付战意',zxCost(SPLM[sid],20)===20);jyz();T('剑意斩后不耗战意',zxCost(SPLM[sid],20)===0&&zxCost(SPLM[other('拳')],20)===20);q=pre(z,()=>cast());T('只省战意，不多打',near(q,0,1e-9),q);zxGap(1.9);T('两秒里都算',zxCost(SPLM[sid],20)===0);zxGap(.2);T('两秒过了就没',zxCost(SPLM[sid],20)===20);
 /* ---- 不折算：别处有多少本路加成，写的百分数都不变 ---- */
 on('ice');B.el_水=(B.el_水||0)+.5;fr();cast();cast();T('水系加成再多，每枚还是打这一招的那么多',mine().length===1&&near(mine()[0],last()*V.v),[mine(),last()]);recalc();
 on('sweep');B.men_腿=(B.men_腿||0)+.5;B.wuElDmg=.2;for(let i=0;i<3;i++)cast();T('武修也一样',mine().length===1&&near(mine()[0],last()*V.v),[mine(),last()]);recalc();
 /* ---- 法器、护手各戴一件，两件都起作用 ---- */
 on('sweep',ZXG.ice);T('两件一起',zxWorn().join()==='ice,sweep',zxWorn());z.ice=2;for(let i=0;i<3;i++)cast();C.frozen=9;cast(MAIN.水);T('各记各的上一招',L.some(e=>e[0]==='sweep')&&near(L.find(e=>e[0]==='ice')[1],z.d*ZXV.ice.v),L);
 /* ---- 不戴：节点都空转 ---- */
 S.gear=[];S.eq={};recalc();resetC();C.mon=M;C.mhp=1e13;C.zy=50;z=zxC();const j0=JSON.stringify(z);L=[];FX.length=0;C.poison=5;C.ws.剑=5;zxMon();zxFrz();zxBeng(9);zxDown();zxHurt();zxSh(9);zxSec();zxTick(1);zxEnd(SPLM[MAIN.拳]);zxPad(curBs(),1);
 out.push(['不戴时什么都不变',JSON.stringify(z)===j0&&!L.length&&!FX.length&&zxPois()===1&&zxJyz()===1&&!zxGuard()&&!zxSure()&&zxHold(SPLM[MAIN.水],7)===7&&zxCost(SPLM[MAIN.水],7)===7&&zxTime(SPLM[MAIN.拳],7)===7&&!zxWait(SPLM[MAIN.拳],7)&&!zxNoFrz()&&!zxScar()&&zxJin(SPLM[MAIN.金])===ZXJ,JSON.stringify(z)]);
 zxBlowD=b0;zxRaw=r0;
 /* ---- 每件真打两分钟：不报错，打出来的记成单独一样，说明、悬停、标签没有空数 ---- */
 const KD=Object.values(ZXID),atk0=M.atk,tag={},fd={};for(const kd of KD){k=kd;p=zxP9(k);if(p==='火')MAIN.火='huoqiu';on(k,...(p==='剑'?[wp]:[]));const top=p==='金'?Object.values(SPLM).find(s=>s.k==='fa'&&s.el==='金'&&s.dmg&&!s.evo&&!s.cc&&!s.gone).id:MAIN[p];S.shm[top]=p==='金'?1e9:0;S.spells=p==='火'?[top,top,top,'aux_huo']:[top];S.spl.push(top,'aux_huo');recalc();C.mon=null;C.resp=0;M.hp=1e13;M.atk=k==='soul'?atk0:atk0*.05;let n=0,sum=0;tag[k]=0;const nm=ZXN[k];for(let t=0;t<120;t+=.1){S.hp=Math.max(S.hp,maxHp()*(k==='moth'?1:.7));S.act={sk:'combat',id:M.id};if(C.mon)C.mhp=C.mon.hp*.99;combat(.1);if(nm)sum=Math.max(sum,C.fd[nm]||0);const x=C.mon?zxFxMe():[];if(x.length){tag[k]++;if(!n&&/undefined|NaN|\[object|Infinity/.test(JSON.stringify(x)))n=JSON.stringify(x)}}fd[k]=[nm?sum:-1,n]}
 out.push(['真打两分钟：会自己打的都打出了伤害',KD.every(x=>fd[x][0]===-1||fd[x][0]>0),KD.filter(x=>fd[x][0]===0)]);out.push(['状态标签：该出的都出过，没有空数',KD.every(x=>!fd[x][1]&&(tag[x]>0||['eagle','ao'].includes(x))),KD.filter(x=>fd[x][1]||!tag[x]).map(x=>[x,fd[x][1],tag[x]])]);
 const bt=KD.map(x=>[x,fxText({['zx_'+x]:1}),TIPS.zx(x)]).filter(([x,a,b])=>[a,b].some(s=>!s||s.length<20||/undefined|NaN|\[object|Infinity/.test(s))||!b.includes('<svg'));out.push(['说明和悬停都有字、有图标，没有空数',!bt.length,bt.map(x=>x[0])]);
 /* 悬停里要看得到这件在 ZXV 里的每一个数（C：不要用暗系数平衡） */
 const miss=[];for(const x of KD){const s=(TIPS.zx(x)+fxText({['zx_'+x]:1})).replace(/<[^>]+>/g,' ');for(const [f,v] of Object.entries(ZXV[x])){if(!v)continue;if(![pct(v),n2(v),String(v)].some(t=>s.includes(t)))miss.push(x+'.'+f)}}out.push(['每个数悬停里都看得到',!miss.length,miss]);
 return out});
r.forEach(x=>ck(...x));ck('无报错',!errs.length,errs);await br.close();console.log(bad?'有失败':'全部通过');process.exit(bad?1:0)})();
