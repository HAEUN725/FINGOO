import fs from 'node:fs';
import {preset,resolve,customize} from '../docs/adapter.mjs';
const db=JSON.parse(fs.readFileSync('docs/wardrobe.json','utf8'));
const source=new Uint8Array(fs.readFileSync('docs/FINGOO_Wardrobe.riv')).buffer;
const dest=process.argv[2]||'export';
for(const [k,f] of db.catalog.entries()){
 const folder=dest+'/'+f.label.replaceAll(' ','_');
 fs.mkdirSync(folder,{recursive:true});
 for(const [i,v] of f.variants.entries()){
  const bytes=customize(source,db,resolve(db,preset(db,k,i)));
  fs.writeFileSync(folder+'/FINGOO_'+f.label.replaceAll(' ','_')+'_'+v.name+'.riv',new Uint8Array(bytes));
 }
}
