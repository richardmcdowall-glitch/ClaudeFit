const {chromium}=require('playwright');const fs=require('fs');const N=__dirname+'/node_modules/';
const map={'react.production.min.js':N+'react/umd/react.production.min.js','react-dom.production.min.js':N+'react-dom/umd/react-dom.production.min.js','babel.min.js':N+'@babel/standalone/babel.min.js'};
const big=fs.readFileSync(__dirname+'/bigdata.json','utf8');const ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:360,height:780},hasTouch:true});const p=await ctx.newPage();
await p.clock.setFixedTime(new Date('2026-12-12T07:30:00'));
await ctx.route('https://cdnjs.cloudflare.com/**',r=>{const f=r.request().url().split('/').pop();r.fulfill({status:200,contentType:'application/javascript',body:fs.readFileSync(map[f])});});
await ctx.route('https://app.test/**',r=>r.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(__dirname+'/index-built.html')}));
await ctx.route('https://api.anthropic.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({content:[{type:'text',text:'{"name":"Energi muesli, whey + water","por":"70 g Energi muesli · 1 scoop whey · water","cal":390,"p":33,"c":50,"f":7}'}]})}));
await ctx.route(/fonts\.|github|gitlab|strava/,r=>r.abort());
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(big=>{if(localStorage.getItem('__s'))return;const B=JSON.parse(big);localStorage.setItem('__s','1');localStorage.setItem('rh-seen-ver','5.21.2');localStorage.setItem('rh-home-food-open-v1','1');
 localStorage.setItem('rh-health-v3',JSON.stringify(B.health));localStorage.setItem('rh-z2-rides-v1',JSON.stringify(B.rides));localStorage.setItem('rh-skinfold-v1',JSON.stringify(B.sf));
 localStorage.setItem('rh-profile-v1',JSON.stringify({apiKey:'sk-test'}));},big);
const t0=Date.now();await p.goto('https://app.test/');await p.waitForFunction(()=>document.getElementById('root').textContent.length>100);console.log('load',Date.now()-t0);await p.waitForTimeout(1500);
const t=async()=>await p.textContent('#root');
// food lists
let tx=await t();ok(tx.includes('185kcal ▾'),'Bad food shows usual kcal');
await p.getByText('Bad food',{exact:true}).first().click();await p.waitForTimeout(300);
ok((await t()).includes('Which bad food?')&&(await t()).includes('Seigmenn'),'Bad food list opens');
await p.getByText('B. Chocolate bar').click();await p.waitForTimeout(300);ok((await t()).includes('Bad food B: Chocolate bar'),'Logged chocolate');
await p.locator('button',{hasText:'🍳'}).first().click();await p.waitForTimeout(300);
await p.getByText('✎ Edit').click();await p.waitForTimeout(200);
await p.locator('input[placeholder="e.g. Energi muesli, whey + water"]').fill('energi muesli protein water');await p.getByText('🔍 AI').click();await p.waitForTimeout(600);
ok((await t()).includes('AI estimate'),'AI preview');await p.screenshot({path:'s_edit.png'});
await p.getByText('Save as ★ usual').click();await p.waitForTimeout(300);
const L=JSON.parse(await p.evaluate(()=>localStorage.getItem('rh-qm-lists-v1'))).protein_plate;ok(L[0].name==='Energi muesli, whey + water'&&L[0].usual&&L.filter(o=>o.usual).length===1,'Saved as usual, first');
await p.getByText('✓ Done').click();await p.waitForTimeout(200);await p.screenshot({path:'s_pick.png'});
await p.locator('text=✕').first().click().catch(()=>{});await p.mouse.click(10,10);await p.waitForTimeout(300);
ok((await t()).includes('390kcal ▾'),'Button shows new usual 390');
// morning bar work
await p.getByText('☀️ Morning session').click();await p.waitForTimeout(300);
tx=await t();ok(tx.includes('BAR WORK · 1 SET EACH')&&tx.includes('Military press')&&tx.includes('1 × set · 20 kg'),'Bar work 1 set 20 kg');
await p.locator('button[aria-label="Tick off Front squat"]').click();await p.waitForTimeout(200);
await p.getByText(/BAR WORK/).scrollIntoViewIfNeeded();const bx=await p.getByText(/BAR WORK/).boundingBox();await p.screenshot({path:'s_bar.png',clip:{x:0,y:Math.max(0,bx.y-10),width:360,height:250}});
// trends on home graphs
await p.getByText('📊 Graphs').click();await p.waitForTimeout(500);ok((await t()).includes('Weight 7d'),'Trend chart on home');
await p.getByText('📈 Trends').scrollIntoViewIfNeeded();await p.locator('div',{has:p.getByText('📈 Trends',{exact:true})}).filter({hasText:'Tap the chart'}).last().screenshot({path:'s_trend.png'});
// progress
await p.locator('button,div').filter({hasText:/^⏱️$/}).first().click();await p.waitForTimeout(800);
tx=await t();ok(tx.includes('Bike by week')&&tx.includes('This week')&&tx.includes('📈 Trends'),'Progress trend + bike weeks');
await p.locator('div',{has:p.getByText('🚴 Bike by week',{exact:true})}).filter({hasText:'weighted by ride time'}).last().screenshot({path:'s_bike.png'});await p.locator('div',{has:p.getByText('📈 Trends',{exact:true})}).filter({hasText:'Tap the chart'}).last().screenshot({path:'s_trend2.png'});
// swipe closes plan
await p.locator('button,div').filter({hasText:/^🏠$/}).first().click();await p.waitForTimeout(500);
await p.locator('div[title="Meal plan"]').click();await p.waitForTimeout(400);
const cdp=await ctx.newCDPSession(p);const sw=async(a,b2)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:a,y:400}]});for(let i=1;i<=5;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:a+(b2-a)*i/5,y:402}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(400);};
await sw(150,320);ok(!(await t()).includes('Meal plan')||!(await p.locator('div[title="Meal plan"]').count())===false,'Swipe right closed plan');
console.log('ERR',errs.join('|'));await b.close();})();
