export function preset(db,k,i){
 const f=db.catalog[k];
 return Object.fromEntries(db.keys.map(key=>[key,f.slots.includes(key)?[k,i??f.hero]:null]))
}
export function resolve(db,selection){
 const values={...db.defaults};
 for(const slot of db.keys){
  const pair=selection[slot]; if(!pair)continue;
  const [k,i]=pair,f=db.catalog[k];
  if(!f?.slots.includes(slot)||!f.variants[i])throw Error(slot);
  const key=slot+'_'+f.id;
  if(key in values)values[key]=1;
  Object.assign(values,f.variants[i][slot]);
 }
 const L=!!selection.prop,R=selection.prop?.[0]===7;
 return Object.assign(values,{noHat:+(!selection.hat||selection.hat[0]>=8),freeL:+!L,busyL:+L,freeR:+!R,busyR:+R})
}
export function apply(instance,values){
 for(const [key,v] of Object.entries(values)){
  if(typeof v==='string'){
   const c=instance.color(key),n=parseInt(v.slice(1),16);
   c.rgb(n>>16,n>>8&255,n&255);
  }else instance.number(key).value=v;
 }
}
// Offsets are emitted for this exact build. Only fixed-width fields change.
export function customize(buffer,db,values){
 if(buffer.byteLength!==db.length)throw Error('RIV version mismatch');
 const copy=buffer.slice(0),view=new DataView(copy);
 for(const [key,locations] of Object.entries(db.offsets)){
  const v=values[key];
  for(const p of locations){
   if(typeof v==='string')view.setUint32(p,parseInt('ff'+v.slice(1),16),true);
   else view.setFloat32(p,v,true);
  }
 }
 return copy
}
