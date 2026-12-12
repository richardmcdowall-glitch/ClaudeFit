const fs=require('fs');const Babel=require(require.resolve('@babel/standalone',{paths:[process.cwd(),__dirname+'/..','/home/claude/w']}));
const src=fs.readFileSync(process.argv[2],'utf8');
const open='<script type="text/babel" data-type="module">';const i=src.indexOf(open);const j=src.indexOf('</script>',i);
if(i<0||j<0)throw new Error('babel script not found');
const out=Babel.transform(src.slice(i+open.length,j),{presets:[['react',{runtime:'classic'}]],sourceType:'module',compact:false,comments:false}).code;
let html=src.slice(0,i)+'<script type="module">\n'+out+'\n'+src.slice(j);
html=html.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/babel-standalone\/[^"]+"><\/script>\n?/,'');
if(/babel-standalone/.test(html))throw new Error('babel tag still present');
// Embed the editable source as inert text so index.html alone is enough to restore it (Settings → 🧩 Save source).
const emb='<script type="text/plain" id="cf-src">'+src.split('</script').join('<\\/script')+'</script>';
const bi=html.lastIndexOf('</body>');html=bi>=0?html.slice(0,bi)+emb+'\n'+html.slice(bi):html+emb;
fs.writeFileSync(process.argv[3],html);console.log('source',(src.length/1024|0)+'KB','built',(html.length/1024|0)+'KB');
