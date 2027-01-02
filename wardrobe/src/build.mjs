import {createRiv} from 'rive-mcp-server/dist/rivWriter.js';
import {groups,coreIds,all} from './catalog.mjs';
import {carry,two} from './parts.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {finish} from './finish.mjs';
const keys=['top','bottom','shoes','hat','eyes','back','prop'];
const catalog=all.map(f=>({id:f.id,category:f.k>8?'gacha':'subscription',label:f.label,hero:f.hero,variants:f.variants.map(({name,slug,swatch})=>({name,slug,swatch}))}));
const byId=new Map(catalog.map(item=>[item.id,item]));
const defaults={},vars=new Map(),nodes={},strokes={};

const root={artboard:{name:'FINGOO',width:612,height:630},groups:[],shapes:[],animations:[],viewModel:'Fingoo',viewModelInstance:'Current'};
const reg=(name,type='number',init=0)=>{if(!vars.has(name)){vars.set(name,type);defaults[name]=init}return name};
const unique=(f,id)=>coreIds.has(id)?id:f.id+'_'+id;
const bind=(s,src)=>{s.binds=[{property:'opacity',source:reg(src)}];s.opacity=0};
const paint=(s,a,key)=>{
 reg(key,'color','#ffffff');
 if(a==='fill')s.fill.bind={source:key};else strokes[s.id]=key;
};
function tone(f,slot,name,values){
 const key=reg(name,'color','#ffffff');
 for(let i=0;i<11;i++){
  const p=byId.get(f.id).variants[i];
  (p[slot]??={})[key]=values[i];
 }
 return key
}
const paths=new Map();
function mapColors(f,s,o,slot){
 for(const a of ['fill','stroke']){
  if(!s[a])continue;
  const values=f.variants.map(v=>v.map.get(o.id)[a].color);
  if(o.cuffTone){paint(s,a,'shirt_'+o.cuffTone);continue}
  if(slot==='prop'&&['holding','heldItem','support'].includes(o.parent)){
   let found=['fabric','dark','light','edge','trim','accent'].find(t=>f.variants.every((v,i)=>v.tones[t]===values[i]));
   if(f.k===6&&o.parent==='holding'&&values[10]==='#d6e0de')found='edge';
   if(f.k===2&&o.parent==='holding'&&values[0]==='#fffdf8')found='trim';
   if(found){paint(s,a,'shirt_'+found);continue}
  }
  if(new Set(values).size===1)continue;
  const tag=slot+f.id+values.join('');
  if(!paths.has(tag))paths.set(tag,tone(f,slot,slot+'_'+f.id+'_c'+paths.size,values));
  paint(s,a,paths.get(tag));
 }
}
const slotOrder=['shell','backArm','legs','pants','feet','jacket','pocket','arms','cuff','carry','head','band','horns','hat','tips','specialHat','face','eyes','fore','front','floor'];
const stacks=Object.fromEntries(slotOrder.map(k=>[k,[]]));
const armNames=new Set(),animated=new Set(),byFamily={};
for(const g of groups){
 if(/^armSide/.test(g.id)||armNames.has(g.parent))armNames.add(g.id);
}
const simple=(id,parent,vm)=>{root.groups.push({id,parent,x:0,y:0});if(vm)nodes[id]=reg(vm)};
for(const g of groups){
 if(g.id==='torso'){
  root.groups.push(g);
  for(const side of ['L','R']){
   simple('free'+side,'torso','free'+side);
   simple('busy'+side,'torso','busy'+side);
   simple('use'+side,'busy'+side);
  }
 }else if(armNames.has(g.id)){
  const side=g.id.at(-1);
  root.groups.push({...g,parent:g.parent==='torso'?'free'+side:g.parent});
  root.groups.push({...g,id:'alt_'+g.id,parent:g.parent==='torso'?'use'+side:'alt_'+g.parent});
  animated.add(g.id);
 }else root.groups.push(g)
}
const shared=all[0].shapes.filter(s=>coreIds.has(s.id));
function put(s,slot){
 stacks[slot].push(s);
 if(armNames.has(s.parent)){
  animated.add(s.id);
  const alt={...structuredClone(s),id:'alt_'+s.id,parent:'alt_'+s.parent};
  if(strokes[s.id])strokes[alt.id]=strokes[s.id];
  stacks[slot].push(alt);
 }
}
for(const orig of shared){
 const s=structuredClone(orig),id=s.id;
 let layer='head';
 if(/^(shadow|contact)/.test(id))layer='shell';
 if(/^armback/.test(id)){
  layer='backArm';Object.assign(s,structuredClone(all[5].variants[10].map.get(id)));
  paint(s,'fill','shirt_fabric');paint(s,'stroke','shirt_edge');bind(s,'top_cut');
 }
 if(/^(silhouette|sidePlane)/.test(id)){layer='legs';paint(s,'fill','leg_'+id)}
 // Only the inside of the sleeve casts a shadow. Reuse the two moving
 // vertices between the cuff and elbow, under the actual fabric.
 if(/^arm[LR]$/.test(id)){
  const hem={...s,id:'fold'+id.at(-1),closed:false,points:s.points.slice(3,5),
   stroke:{color:'#293449',thickness:5.5,cap:'round',join:'round'}};
  delete hem.fill;
  paint(hem,'stroke','shirt_dark');
  bind(hem,'sleeveFold');
  put(hem,'arms');
 }
 if(/^(arm[LR]|palm|fixedHoof)/.test(id))layer='arms';
 if(/^horn/.test(id)){if(id.startsWith('hornTip'))layer='tips';else {layer='horns';bind(s,'noHat')}}
 if(/^(Cheek|eye|cheerEye|smileEye|shut|nose|Muzzle)/.test(id))layer='face';
 if(/^(forearm|nearPalm|mark|dot)/.test(id))layer='fore';
 if(/^(arm[LR]|forearm)/.test(id))paint(s,'fill','shirt_fabric');
 put(s,layer);
}
for(const f of all){
 const local=new Set();byFamily[f.id]=local;
 for(const t of ['fabric','dark','light','accent','edge','trim','band','braid','palm','shadow','plane','table'])tone(f,'top','shirt_'+t,f.variants.map(v=>v.tones[t]));
 for(const id of ['silhouette','sidePlaneL','sidePlaneR'])tone(f,'bottom','leg_'+id,f.variants.map(v=>v.map.get(id).fill.color));
 if(f.k>8)for(const variant of byId.get(f.id).variants)variant.top.sleeveFold=1;
 const slots=new Set(['top','bottom','shoes']);
 const pocket=new Set(['parked']);
 if(f.k===20)for(const g of f.groups)if(pocket.has(g.parent))pocket.add(g.id);
 for(const g of f.groups.filter(g=>!coreIds.has(g.id))){
  local.add(g.id);
  root.groups.push({...g,id:unique(f,g.id),parent:unique(f,g.parent)});
 }
 for(const o of f.shapes.filter(s=>!coreIds.has(s.id))){
  local.add(o.id);
  const slot=o.id.split('_')[0],s=structuredClone(o);
  slots.add(slot);s.id=unique(f,s.id);s.parent=unique(f,s.parent);
  let layer={top:'jacket',shoes:'feet',bottom:'pants',back:o.parent.startsWith('top_')?'jacket':'shell',prop:'carry',eyes:'eyes',hat:f.k>8?'specialHat':'hat'}[slot];

  if(o.parent==='hat_band')layer='band';
  if(/^(wrist|cuff)/.test(o.parent))layer='cuff';
  if(o.parent.startsWith('nearHand'))layer='front';
  if(slot==='prop'&&!['holding','support'].includes(o.parent))layer='floor';
  if(f.k===20&&slot==='prop'&&pocket.has(o.parent))layer='pocket';
  // Keep the case handle behind the hand. The rest of the item follows the grip.
  if(f.k===2&&o.parent==='heldItem'&&o.stroke)layer='carry';
  mapColors(f,s,o,slot);
  bind(s,slot+'_'+f.id);
  put(s,layer);
 }
 byId.get(f.id).slots=[...slots];
}
root.shapes=Object.values(stacks).flat();
for(const [i,a] of all[0].animations.entries()){
 const tracks=a.tracks.filter(t=>!(t.target.startsWith('armSideback')&&t.property==='opacity'));
 const fixed=(target,on)=>tracks.push({target,property:'opacity',keyframes:[{frame:0,value:+on}]});
 fixed('useL',!carry.has(i));fixed('useR',!two.has(i));
 tracks.push(...tracks.filter(t=>/^arm[LR]#/.test(t.target)).map(t=>({...t,target:t.target.replace('arm','armback')})));
 // Include the tangent handles on the Bezier, including the mirrored
 // and occupied-arm branches. Ignore the two unused handles.
 for(const t of tracks.slice()){
  const m=/^arm([LR])#p0_([34])$/.exec(t.target);
  if(!m||(m[2]==='3'?/^in/:/^out/).test(t.property))continue;
  tracks.push({...t,target:'fold'+m[1]+'#p0_'+(m[2]-3)});
 }
 tracks.push(...tracks.filter(t=>animated.has(t.target.split('#')[0])).map(t=>({...t,target:'alt_'+t.target})));
 for(const f of all){
  for(const t of f.animations[i].tracks){
   if(byFamily[f.id].has(t.target.split('#')[0]))tracks.push({...t,target:f.id+'_'+t.target});
  }
 }
 root.animations.push({...a,tracks});
}
const states=root.animations.map(({name})=>({name,animation:name}));
root.stateMachine={name:'Motion',states,inputs:states.map(({name})=>({type:'trigger',name})),transitions:[{from:'entry',to:states[0].name},...states.map(({name})=>({from:'any',to:name,condition:{input:name}}))]};
const properties=[...vars].map(([name,type])=>({name,type}));
root.viewModels=[{name:'Fingoo',properties}];
const vm={catalog,keys,defaults,motions:states.map(s=>s.name)};
const {preset,resolve}=await import('../docs/adapter.mjs');
const instances=catalog.flatMap((f,k)=>f.variants.map((v,i)=>({name:f.label+' · '+v.name,values:resolve(vm,preset(vm,k,i)),viewModel:'Fingoo'})));
root.viewModelInstances=[{...instances[catalog[0].hero],name:'Current'},...instances];
const values=root.viewModelInstances[0].values;
for(const s of root.shapes){
 if(s.binds)s.opacity=values[s.binds[0].source];
 if(s.fill?.bind)s.fill.color=values[s.fill.bind.source];
 if(strokes[s.id])s.stroke.color=values[strokes[s.id]];
}
for(const g of root.groups)if(nodes[g.id])g.opacity=values[nodes[g.id]];
for(const i of instances)assert.deepEqual(Object.keys(i.values).sort(),Object.keys(defaults).sort());
console.log('shapes,properties,instances:',root.shapes.length,properties.length,instances.length);
const {bytes,warnings}=createRiv(root);
assert.equal(warnings.length,0,warnings.join(';'));
finish(bytes,vm,properties,nodes,strokes);
