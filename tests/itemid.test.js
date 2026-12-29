/* 物品编号不许重。后写的同号物品会悄悄盖掉前一个（雷晶矿就是这么变成灵材的，v0.208.1）。
   两道查法：① 读源码，查 ITEMS 的字面量和 Object.assign(ITEMS,{…})、ITEMS.x= 里写死的编号；② 开页面盯着 ITEMS，循环里拼出来的编号也查。
   用法：仓库根目录 python3 -m http.server 8765 &  然后 node tests/itemid.test.js（要全局装的 typescript、playwright） */
const fs=require('fs'),path=require('path'),ts=require('typescript'),{chromium}=require('playwright');
const URL=process.env.URL||'http://localhost:8765/index.html',DIR=path.join(__dirname,'..','js');
let bad=0;const ck=(n,ok,x)=>{if(!ok)bad++;console.log((ok?'通过 ':'失败 ')+n+(ok?'':' '+JSON.stringify(x)))};

const at={};let head=null;
for(const f of fs.readdirSync(DIR).filter(f=>f.endsWith('.js'))){
 const src=ts.createSourceFile(f,fs.readFileSync(path.join(DIR,f),'utf8'),ts.ScriptTarget.Latest,true);
 const add=(k,node)=>(at[k]=at[k]||[]).push(f+':'+(src.getLineAndCharacterOfPosition(node.getStart()).line+1));
 const lit=o=>o.properties.forEach(p=>{let n=p.name;if(!n)return;if(ts.isComputedPropertyName(n))n=ts.isStringLiteral(n.expression)?n.expression:null;if(n)add(n.text,p)});
 const walk=n=>{
  if(ts.isVariableDeclaration(n)&&n.name.getText()==='ITEMS'&&n.initializer&&ts.isObjectLiteralExpression(n.initializer)){lit(n.initializer);if(f==='data.js')head=[n.initializer.getStart(),n.initializer.getEnd()]}
  if(ts.isCallExpression(n)&&n.expression.getText()==='Object.assign'&&n.arguments[0].getText()==='ITEMS')n.arguments.slice(1).filter(ts.isObjectLiteralExpression).forEach(lit);
  if(ts.isBinaryExpression(n)&&n.operatorToken.kind===ts.SyntaxKind.EqualsToken){const l=n.left;
   if(ts.isPropertyAccessExpression(l)&&l.expression.getText()==='ITEMS')add(l.name.text,n);
   if(ts.isElementAccessExpression(l)&&l.expression.getText()==='ITEMS'&&ts.isStringLiteral(l.argumentExpression))add(l.argumentExpression.text,n)}
  ts.forEachChild(n,walk)};
 walk(src)}
const dup=Object.entries(at).filter(([,v])=>v.length>1);
ck('源码里写死的物品编号不重（'+Object.keys(at).length+' 个）',!!head&&Object.keys(at).length>300&&!dup.length,dup.length?dup:{head,n:Object.keys(at).length});

(async()=>{const br=await chromium.launch(),pg=await br.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(()=>{window.__dup=[];window.__track=o=>new Proxy(o,{set(t,k,v){if(Object.prototype.hasOwnProperty.call(t,k)&&t[k]!==v)window.__dup.push(k);t[k]=v;return true}})});
 await pg.route('**/js/data.js*',r=>{const s=fs.readFileSync(path.join(DIR,'data.js'),'utf8');r.fulfill({contentType:'application/javascript; charset=utf-8',body:s.slice(0,head[0])+'__track('+s.slice(head[0],head[1])+')'+s.slice(head[1])})});
 await pg.goto(URL);await pg.waitForTimeout(1500);
 const r=await pg.evaluate(()=>({d:__dup,n:Object.keys(ITEMS).length}));
 ck('页面里拼出来的物品编号也不重（共 '+r.n+' 样）',!r.d.length,r.d);ck('无报错',!errs.length,errs);
 await br.close();console.log(bad?bad+' 项失败':'全部通过');process.exit(bad?1:0)})();
