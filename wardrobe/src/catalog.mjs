import {root,group,path,oval,line} from './rig.mjs';
import {dress,outfits,colors,palette,chosen,slugs} from './parts.mjs';
const {groups,shapes,animations}=root;
const rig={root,group,path,oval,line};
const coreIds=new Set([...groups,...shapes].map(o=>o.id));
// Rig numbers are stable. Only these gacha families are emitted in this release.
const selected=new Set(['saver','racer','whale']);
const all=[];
for(let k=1;k<outfits.length;k++){
 const row=Math.min(3,k-1),[id,label]=outfits[k];
 if(k>8&&!selected.has(id))continue;
 const family={id,label,k,hero:chosen[k-1],variants:[]};
 for(let c=0;c<11;c++){
  root.groups=structuredClone(groups);root.shapes=structuredClone(shapes);
  root.animations=c===family.hero?animations.map(a=>({...a,tracks:a.tracks.filter(t=>!t.target.startsWith('Belly#'))})):[];
  dress(k,rig,c,k,c);
  const name=colors[row][c];
  family.variants.push({name,slug:slugs[name],swatch:root.tones.fabric,tones:root.tones,map:new Map(root.shapes.map(s=>[s.id,s]))});
  if(c===family.hero)Object.assign(family,{groups:root.groups,shapes:root.shapes,animations:root.animations});
 }
 all.push(family);
}
export {groups,coreIds,all};
