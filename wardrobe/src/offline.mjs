import fs from 'node:fs';
const read=name=>fs.readFileSync('docs/'+name,'utf8'),binary=name=>fs.readFileSync('docs/'+name).toString('base64');
const data=`const decode=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)).buffer;
window.bundle={db:${read('wardrobe.json')},thumbs:${read('thumbs.json')},bytes:decode('${binary('FINGOO_Wardrobe.riv')}'),wasm:decode('${binary('runtime/rive.wasm')}')};`;
const script=read('adapter.mjs').replaceAll('export function','function')+read('app.mjs').replace(/^import .*?;\n/,'');
const html=read('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>').replace(/<script src=.*<\/script>/,()=>'<script>\n'+read('runtime/LICENSE.txt')+'\n'+read('runtime/rive.js')+'\n</script><script>\n(()=>{'+data+script+'})();</script>');
fs.writeFileSync(process.argv[2]||'../FINGOO_Wardrobe.html',html);
