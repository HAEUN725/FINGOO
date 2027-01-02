// A loose accessory is drawn in its original coordinates but pivots at a
// physical attachment. Bake the delayed response into each native Rive clip.
export function follow(root,G){
 return (parent,x,y,amplitude,periods=1)=>{
  const pin=G(parent,x,y);
  for(const clip of root.animations){
   const n=clip.duration;
   const sample=(id,prop)=>{
    const keys=clip.tracks.find(t=>t.target===id&&t.property===prop)?.keyframes;
    if(!keys)throw Error('Missing motion channel '+id);
    return frame=>{
     const f=(frame+n)%n;
     const j=keys.findIndex(k=>k.frame>=f);
     if(j<0)return keys.at(-1).value;
     if(!j)return keys[0].value;
     const a=keys[j-1],b=keys[j];
     return a.value+(b.value-a.value)*(f-a.frame)/(b.frame-a.frame)
    }
   };
   const lean=sample('torso','rotation'),height=sample('pelvis','y');
   const keyframes=[];
   for(let frame=0;frame<=n;frame+=3){
    const lag=(lean(frame-7)-lean(frame))*.10+(height(frame-5)-height(frame))*.036;
    const drift=.46*Math.sin(Math.PI*2*periods*frame/n);
    const value=amplitude*(drift+.73*Math.tanh(lag));
    keyframes.push({frame,value:+value.toFixed(3)})
   }
   if(keyframes.at(-1).frame!==n)keyframes.push({...keyframes[0],frame:n});
   clip.tracks.push({target:pin,property:'rotation',keyframes})
  }
  return G(pin,-x,-y)
 }
}
