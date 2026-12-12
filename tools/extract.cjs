// Pull the editable source back out of a built index.html
const fs=require('fs');const h=fs.readFileSync(process.argv[2],'utf8');const a='<script type="text/plain" id="cf-src">';const i=h.indexOf(a);
const j=h.indexOf('</script>',i);fs.writeFileSync(process.argv[3],h.slice(i+a.length,j).split('<\\/script').join('</script'));console.log('ok');
