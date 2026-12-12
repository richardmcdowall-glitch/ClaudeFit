const {chromium}=require('playwright');const fs=require('fs');const N=__dirname+'/node_modules/';
const map={'react.production.min.js':N+'react/umd/react.production.min.js','react-dom.production.min.js':N+'react-dom/umd/react-dom.production.min.js'};
const ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
(async()=>{const b=await chromium.launch();
for(const mode of ['share','cancel','noshare']){
const ctx=await b.newContext({viewport:{width:360,height:780},acceptDownloads:true});const p=await ctx.newPage();
await ctx.route('https://cdnjs.cloudflare.com/**',r=>{const f=r.request().url().split('/').pop();r.fulfill({status:200,contentType:'application/javascript',body:fs.readFileSync(map[f])});});
await ctx.route('https://app.test/**',r=>r.fulfill({status:200,contentType:'text/html',body:fs.readFileSync(__dirname+'/index-built.html')}));
await p.addInitScript(mode=>{localStorage.setItem('rh-seen-ver','5.21.2');window.__shared=null;
 if(mode!=='noshare'){navigator.canShare=()=>true;navigator.share=async d=>{if(mode==='cancel'){const e=new Error('x');e.name='AbortError';throw e;}window.__shared=d.files[0].name;};}},mode);
await p.goto('https://app.test/');await p.waitForTimeout(2000);
let dl=null;p.on('download',d=>dl=d);
await p.getByText('Save ⬇').click();await p.waitForTimeout(800);
const sh=await p.evaluate(()=>window.__shared),last=await p.evaluate(()=>localStorage.getItem('rh-last-backup')),bar=(await p.textContent('#root')).includes('Save ⬇');
if(mode==='share')ok(sh&&sh.startsWith('claudefit-')&&last&&!bar&&!dl,'Share sheet used, reminder cleared');
if(mode==='cancel')ok(!last&&bar&&!dl,'Cancelled share keeps reminder');
if(mode==='noshare')ok(dl&&last&&!bar,'No share support → normal download');
await ctx.close();}
await b.close();})();
