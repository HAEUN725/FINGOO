// Work on the generated RIV stream. Add data bindings for stroke paints and
// arm visibility gates, retaining all original component ids and timelines.
import {readRiv,writeRawRiv,encodeVaruintList,propInfo} from 'rive-mcp-server/dist/rivBinary.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
export function finish(bytes,db,props,nodes,strokes){
 const d=readRiv(bytes);assert(!d.error,d.error);
 const sample=d.objects.find(o=>o.typeName==='DataBindContext');
 const lookup=new Map(props.map((v,i)=>[v.name,i]));
 const extra=(src,property)=>{assert(lookup.has(src));return {typeName:'DataBindContext',typeKey:sample.typeKey,raw:sample.raw.map(p=>({...p,value:p.fieldType===1?encodeVaruintList([0,lookup.get(src)]):p===sample.raw[0]?property:p.value}))}};
 let current='',isStroke=false,bindings=0;
 const out=[];
 for(const o of d.objects){
  out.push(o);
  if(o.typeName==='Shape'){current=o.properties.name;isStroke=false}
  if(o.typeName==='Node'&&nodes[o.properties.name])out.push(extra(nodes[o.properties.name],18));
  if(o.typeName==='Stroke')isStroke=true;
  if(o.typeName==='SolidColor'&&isStroke&&strokes[current]){
   out.push(extra(strokes[current],37));bindings++;isStroke=false
  }
 }
 assert.equal(bindings,Object.keys(strokes).length);
 d.objects=out;
 const file=Buffer.from(writeRawRiv(d));db.length=file.length;
 const size=n=>n<128?1:1+size(n>>>7);
 const keys=new Set();for(const o of out)for(const p of o.raw)keys.add(p.key);
 let pos=4+size(d.major)+size(d.minor)+size(d.fileId)+[...keys].reduce((v,k)=>v+size(k),1)+4*Math.ceil(keys.size/4);
 db.offsets={};
 const add=(key,at)=>{
  const v=db.initial[key];assert.notEqual(v,undefined,key);
  if(typeof v==='string')assert.equal(file.readUInt32LE(at),parseInt('ff'+v.slice(1),16),key);
  else assert.equal(file.readFloatLE(at),v,key);
  (db.offsets[key]??=[]).push(at);
 };
 const base=out.find(o=>o.typeName==='ViewModelInstance').index;
 db.initial={};
 for(let n=0;n<props.length;n++){
  const o=out[base+n+1];let val=o.raw[1].value;
  if(props[n].type==='color')val='#'+(val&0xffffff).toString(16).padStart(6,'0');
  db.initial[props[n].name]=val;
 }
 for(let i=0;i<out.length;i++){
  const o=out[i];if(o.typeName==='LinearAnimation')break;
  pos+=size(o.typeKey);
  const next=out[i+1],binding=next?.typeName==='DataBindContext'?next.raw:null;
  for(const p of o.raw){
   pos+=size(p.key);
   if(i>base&&i<=base+props.length&&p.fieldType>=2)add(props[i-base-1].name,pos);
   if(binding&&p.key===binding[0].value){
    const arr=binding[2].value;
    let idx=0;for(let j=arr.length-1;j>=1;j--)idx=(idx<<7)|(arr[j]&127);
    add(props[idx].name,pos);
   }
   if(p.fieldType===0)pos+=size(p.value);
   else if(p.fieldType===1){let len=Buffer.byteLength(p.value);pos+=size(len)+len}
   else pos+=4;
  }
  pos++;
 }
 assert.equal(Object.keys(db.offsets).length,props.length);
 delete db.initial;
 fs.writeFileSync('docs/FINGOO_Wardrobe.riv',file);
 fs.writeFileSync('docs/wardrobe.json',JSON.stringify(db));
 console.log(file.length,'bytes',bindings,'stroke bindings');
}
