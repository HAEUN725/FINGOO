// Node 20+, run from the checkout root
// npm install --no-save --ignore-scripts rive-mcp-server@0.13.1
// node tools/build-fingoo.mjs
// The same five native timelines drive both the player and its thumbnails.
import {createRiv} from 'rive-mcp-server/dist/rivWriter.js';
import fs from 'node:fs';
const root={artboard:{name:'FINGOO',width:612,height:630},groups:[],shapes:[],animations:[]};
const rad=Math.PI/180,deg=1/rad,R=x=>+x.toFixed(4);
const group=(id,parent,x=0,y=0,props={})=>{root.groups.push({id,parent,x,y,...props});return id};
const both=cb=>{cb('L',-1);cb('R',1)};
function curves(str){
 const list=str.match(/[MLQCZ]|-?(?:\d+\.?\d*|\.\d+)/g),pts=[];
 let i=0;const pt=()=>({x:+list[i++],y:+list[i++]});
 const q=(a,b)=>({x:(a.x+2*b.x)/3,y:(a.y+2*b.y)/3});
 function handle(p,k,v){
  p.cubic??={inRotation:0,rotation:0,inDistance:0,outDistance:0};
  const x=v.x-p.x,y=v.y-p.y;
  p.cubic[k==='in'?'inRotation':'rotation']=R(Math.atan2(y,x)*deg);
  p.cubic[k+'Distance']=R(Math.hypot(x,y));
 }
 while(i<list.length){
  const c=list[i++],prev=pts.at(-1);
  if(c==='Z')break;
  if(c==='M'||c==='L'){pts.push(pt());continue}
  if(c!=='C'&&c!=='Q')throw Error(c+str);
  const a=pt(),b=c==='C'?pt():a,end=pt();
  handle(prev,'out',c==='Q'?q(prev,a):a);
  if(end.x===pts[0].x&&end.y===pts[0].y&&i>=list.length-1)handle(pts[0],'in',c==='Q'?q(end,b):b);
  else{handle(end,'in',c==='Q'?q(end,b):b);pts.push(end)}
 }
 return pts
}
function path(id,parent,data,color,props={}){
 const shape={id,parent,type:'polygon',x:0,y:0,points:data?curves(data):[],...(color?{fill:{color}}:{}),...props};
 root.shapes.push(shape);return shape
}
const oval=(id,parent,x,y,w,h,color,props={})=>root.shapes.push({id,parent,x,y,width:w,height:h,type:'ellipse',fill:{color},...props});
const line=(id,parent,str,color,thickness)=>path(id,parent,str,null,{closed:false,stroke:{color,thickness,cap:'round',join:'round'}});
const body='#90c7ac',mint='#a6d6be',deep='#2f6954',eye='#194536',peach='#ffb0a4';
const world=group('stage',undefined,306,0);
oval('shadow',world,0,525,274,48,'#305544',{opacity:.13});
const base=group('pelvis',world,0,447),trunk=group('torso',base),head=group('head',trunk,0,-92),face=group('face',head,0,-68);
const parts={};
const skin=(id,parent,color)=>parts[id]=path(id,parent,null,color);
skin('silhouette',base,body);
parts.silhouette.fill={gradient:{type:'linear',start:{x:0,y:-16},end:{x:0,y:37},stops:[{position:0,color:body},{position:.51,color:'#98cdb3'},{position:1,color:'#a5d6bd'}]}};

both((s,d)=>{
 const foot=group('foot'+s,base,d*35,42,{scaleX:d});
 path('boot'+s,foot,'M-28 -2Q0 1 28 -2L27 17C27 29 23 30 0 30C-23 30 -27 29 -27 17Z',deep);
});
path('Belly',trunk,'M-50 -81Q0 -85 50 -81C60 -44 72 -6 45 14C24 30 -24 30 -45 14C-72 -6 -60 -44 -50 -81Z','#bde4cf');
both((s,d)=>{
 const side=group('armSide'+s,trunk,0,0,{scaleX:d});
 skin('arm'+s,side,body);
 const hoof=group('wrist'+s,side);
 path('palm'+s,hoof,'M-22.5 -2.8Q0 1 22.5 -2.8C23.5 16 14 27 -1 27C-17 27 -24 21 -22.5 -1Z',deep)
});
// Layer shallow crescents in head space so the contact shadow stays on the
// underside of the chin through tilts and bows. Fade before the shoulders.
for (const [depth,opacity] of [[8,.028],[6.5,.041],[5,.052],[3.5,.063],[2,.079]]) {
 const y = 22 + depth;
 const outline = `M-72 10C-50 ${y-3} -24 ${y} 0 ${y}C24 ${y} 50 ${y-3} 72 10L72 -5L-72 -5Z`;
 path('chinShadow'+Math.round(depth*10),head,outline,null,{
  opacity,
  fill:{gradient:{type:'linear',start:{x:-70,y:0},end:{x:70,y:0},
   stops:['#00245e4a','#b0245e4a','#ff245e4a','#b0245e4a','#00245e4a'].map(color=>({color}))}}
 });
}
both((s,d)=>{
 const side=group('earSide'+s,head,0,0,{scaleX:d});
 path('hornEdge'+s,side,'M52 -179L84 -213C81 -226 53 -253 65 -259C81 -266 138 -228 149 -195C162 -158 134 -130 93 -136Z','#ffd49c');
 path('horn'+s,side,'M71 -258C89 -261 140 -220 144 -194C151 -158 113 -146 93 -154L69 -175L86 -210C90 -220 62 -251 71 -258Z','#fcebd2');
 path('ear'+s,side,'M85 -146Q126 -136 187 -98C190 -65 130 -28 104 -74Z','#86bea6');
 path('earPink'+s,side,'M110 -108Q144 -87 187 -98C193 -70 132 -31 110 -74Z',peach)
});
path('HeadShade',head,'M-131 -54C-131 -146 -91 -196 0 -196C91 -196 131 -146 131 -54C137 -2 87 22 0 22C-87 22 -137 -2 -131 -54Z','#90c7af');
path('Head',head,'M-113 -121C-96 -171 -54 -196 0 -196C83 -196 117 -150 120 -98L121 -53C124 -1 70 20 0 20C-69 20 -108 2 -108 -48Q-108 -110 -113 -121Z',mint);
both((s,d)=>{
 oval('Cheek'+s,face,d*81,35,29.4,23,peach);
 const at=group('eyeAnchor'+s,face,d*50,0,{scaleX:d});
 path('eye'+s,at,'M-10.4 -13C-10.4 -26.8 10.4 -26.8 10.4 -13L10.4 13C10.4 26.8 -10.4 26.8 -10.4 13Z',eye);
 path('cheerEye'+s,at,'M-16 4C-15 -6 -8 -13 0 -13C8 -13 15 -6 16 4C17 10 11 12 9 6C5 -7 -5 -7 -9 6C-11 12 -17 10 -16 4Z',eye,{opacity:0});
 path('smileEye'+s,at,'M-15 4C-13 -12 10 -13 15 3C16 8 12 10 9 6C2 -2 -4 -1 -10 6C-13 10 -16 8 -15 4Z',eye,{opacity:0});
 line('shut'+s,at,'M-11 0Q0 7 11 1',eye,6);
});
const nose=group('muzzle',face,0,40);
path('Muzzle',nose,'M-52 4C-52 -16 -32 -34 0 -34C29 -34 52 -17 52 4Q52 34 23 34L-23 34Q-52 34 -52 4Z','#fcefd9');
both((s,d)=>oval('nose'+s,nose,d*16,-7,12.4,13,'#a06826'));
const q=group('question',world,180,133,{opacity:0});
line('mark',q,'M-16 -7C-17 -33 20 -32 18 -10C17 4 2 1 2 16','#ecac35',10);oval('dot',q,2,32,11,11,'#ecac35');
function draw(out,id,segments){
 const shape=parts[id],str='M'+segments[0].map(R).join(' ')+segments.slice(1).map(s=>'C'+s.map(R).join(' ')).join('')+'Z';
 const points=curves(str);
 if(!shape.points.length)shape.points=points;
 if(points.length!==shape.points.length)throw Error(id);
 points.forEach(({x,y,cubic},j)=>{
  out[id+'#p0_'+j]={x,y,inRotation:cubic.inRotation,outRotation:cubic.rotation,inDistance:cubic.inDistance,outDistance:cubic.outDistance}
 })
}
const add=(a,b,n=1)=>[a[0]+n*b[0],a[1]+n*b[1]];
const tan=a=>[Math.sin(a),Math.cos(a)],norm=a=>[Math.cos(a),-Math.sin(a)];
// Equal-length centreline, two tangent arcs sharing a 45px cross-section.
function arm(out,s,angle,bend,lift,retract){
 const start=angle*rad,sweep=bend*rad,L=63,r=22.5;
 const origin=[62+retract,-70-lift];
 const at=(t,w)=>{
  const mid=start+sweep*t/2;
  const v=t*sweep/2;
  const point=add(origin,tan(mid),L*t*(v?Math.sin(v)/v:1));
  return add(point,norm(start+sweep*t),w);
 };
 const edge=(a,b,w)=>{
  const diff=b-a;
  const k=(L-w*sweep)*diff/3*(sweep?Math.tan(diff*sweep/4)/(diff*sweep/4):1);
  if(k*diff<=0)throw Error('bend radius');
  return [...add(at(a,w),tan(start+a*sweep),k),...add(at(b,w),tan(start+b*sweep),-k),...at(b,w)];
 };
 const end=at(1,0),endAngle=start+sweep;
 const raised=sat((angle-27)/49);
 const blend=raised*raised*(3-2*raised);
 const top=[52,-96];
 const root=at(0,-r);
 const back=edge(.5,0,-r);
 const target=at(.5,r);
 const rootGuide=add(target,tan(start+sweep*.5),-19);
 const topOuter=[75+7*blend,-86-6*blend,...rootGuide,...target];
 const inside=[root[0]+(66-root[0])*blend,root[1]+(-36-root[1])*blend];
 const handle=at(.18,-r);
 const inner=[...back.slice(0,2),handle[0]*(1-blend)+68*blend,handle[1]*(1-blend)-45*blend,...inside];
 const cap=[root[0]*(1-blend)+63*blend,-84+34*blend,49+11*blend,-95,...top];
 draw(out,'arm'+s,[top,topOuter,edge(.5,1,r),
  [...at(1,r/3),...at(1,-r/3),...at(1,-r)],edge(1,.5,-r),inner,cap]);
 out['wrist'+s]={x:end[0],y:end[1],rotation:-endAngle*deg};
}
// One continuous silhouette from the shoulders to both hooves.
function bodyPose(out,lean,shift,lower,air){
 const sides=[];
 for(const d of [1,-1]){
  const s=d===1?'R':'L';
  const ang=air*(d===1?13:6),a=ang*rad;
  const x=35+(d===1?9:5)*air, y=42-lower-air*(d===1?8:1);
  const p=(u,v)=>[d*(x+u*Math.cos(a)+v*Math.sin(a)),y-u*Math.sin(a)+v*Math.cos(a)];
  out['foot'+s]={x:d*x,y,rotation:-ang*d};
  const h=shift+Math.sin(lean*rad)*77;
  const neck=[h+57*d,-87],hip=[shift+(68+2*air)*d,-5-lower*.27],inner=[shift,19-.66*lower];
  sides.push([neck,[h+67*d,-73,shift+70*d,-32,...hip],
    [hip[0],hip[1]+14,...p(29, -9),...p(28,1)],
    [...p(15,5),...p(-15,5),...p(-28,1)],
    [...p(-29,-14),inner[0]+7*d,inner[1],...inner]]);
 }
 const [right,left]=sides,arr=[...right];
 for(let i=left.length-1;i>0;i--){
  const [a,b,c,d]=left[i];arr.push([c,d,a,b,...left[i-1].slice(-2)]);
 }
 arr.push([left[0][0]+30,-98,right[0][0]-30,-98,...right[0]]);
 draw(out,'silhouette',arr);
}
const clips=[['손 흔들기',180],['갸우뚱',216],['꾸벅 인사',180],['만세',156],['두 손 모으기',192]];
const sat=n=>Math.min(1,Math.max(0,n));
function frame(i,f,n){
 const t=f/n;
 function S(a,b){const x=sat((t-a)/(b-a));return x*x*(3-2*x)}
 const hold=(a,b,c,d)=>S(a,b)-S(c,d);
 function points(keys){for(let j=1;j<keys.length;j++){const [a,x]=keys[j-1],[b,y]=keys[j];if(t<=b)return x+(y-x)*S(a,b)}return keys.at(-1)[1]}
 const out={};
 let lean=0,nod=0,headAngle=0,raise=0,air=0,lower=0,smile=0,shut=0,blink=0,beat=0,shift=0;
 if(i===0){
  raise=hold(.06,.247,.766,.949);
  lean=-2.6*hold(.079,.267,.742,.947);
  shift=-3*hold(.055,.218,.776,.93);
  headAngle=-7.3*hold(.105,.28,.747,.939);
  smile=hold(.159,.211,.477,.528);
  beat=points([[0,0],[.12,0],[.25,1],[.363,0],[.478,1],[.597,0],[.704,.89],[.822,0]]);
  lower=2*hold(.008,.09,.11,.2);
 }else if(i===1){
  lean=points([[0,0],[.065,0],[.24,-3.8],[.36,-3.8],[.59,3.8],[.75,3.8],[.94,0]]);
  shift=lean*.9;
  headAngle=points([[0,0],[.074,0],[.245,-12.3],[.374,-12.3],[.613,12.3],[.757,12.3],[.955,0]]);
  blink=hold(.46,.479,.49,.51);
  const left=hold(.16,.24,.36,.449),right=hold(.548,.63,.75,.842),size=left+right;
  out.question={x:left>right?185:-185,y:140-7*size,scaleX:Math.max(.001,size),scaleY:Math.max(.001,size),rotation:left>right?12:-12,opacity:sat(size*5)};
 }else if(i===2){
  nod=hold(.147,.377,.58,.83);
  shut=hold(.154,.218,.676,.743);lower=10*nod;
 }else if(i===3){
  const u=sat((t-.235)/.32);air=4*u*(1-u);
  lower=points([[0,0],[.046,0],[.161,14],[.235,0],[.555,0],[.608,10],[.725,0],[1,0]]);
  lean=1.85*air;headAngle=-3.3*air;
  nod=.17*hold(.08,.16,.17,.256)-.17*hold(.265,.356,.445,.531)+.20*hold(.535,.61,.632,.723);
  smile=hold(.169,.225,.65,.716);
 }else{
  headAngle=-8*hold(.174,.383,.637,.879);
  smile=hold(.235,.295,.649,.71);
  lean=-2*hold(.17,.41,.57,.81);
  shift=lean*.9;
  lower=2.5*hold(.01,.15,.19,.34)-3*hold(.285,.46,.605,.77);
 }
 const breath=(1-Math.cos(2*Math.PI*t))*.65*(1-air);
 out.pelvis={y:447-57*air+lower};
 out.torso={x:shift,rotation:lean};
 out.head={rotation:headAngle,y:-92+nod*20+breath};
 out.face={y:-68+nod*9};
 const closure=Math.max(smile,shut,blink);
 out.shadow={scaleX:1-.18*air,scaleY:1-.17*air,opacity:.13-.057*air};
 bodyPose(out,lean,shift,lower,air);
 both((s,d)=>{
  let a=29,b=-9,lift=0,slide=0;
  if(i===0&&d===1){
   const follow=hold(.089,.257,.787,.966);
   a+=(48+3*beat)*raise;
   b+=-12*raise+follow*(28+41*beat);
   slide=7*raise;lift=(1.8-1.2*beat)*raise;
  }else if(i===0){
   const counter=hold(.095,.271,.73,.91);
   a-=5*counter;b-=5*counter;
  }else if(i===1){
   a+=d*lean*1.2;
  }else if(i===3){
   const lag=d===1?.012:0;
   const up=hold(.15+lag,.346+lag,.609+lag,.859+lag);
   const follow=hold(.175+lag,.367+lag,.588+lag,.827+lag);
   a+=65*up-7*hold(.023,.14,.155,.246);
   b+=-12*up+follow*58;
   lift=7*up;slide=8*up;
  }else if(i===2){
   const bow=hold(.036,.244,.674,.902);
   a-=37*bow;b-=43*hold(.052,.26,.652,.883);lift=-2*bow;
  }else{
   const gather=hold(.068,.304,.69,.911);
   a-=23.5*gather;
   b-=79*hold(.083,.32,.672,.891);
   lift=6*gather+2.5*hold(.316,.446,.555,.674);slide=.65*gather;
  }
  if(i===1)lift+=Math.max(0,lean*d)*1.6;
  arm(out,s,a,b,lift,slide);
  out['Cheek'+s]={y:35-(i===3?9:6)*smile,x:d*(81-2*smile)};
  const closing=closure>.79?1:0;
  out['eye'+s]={scaleY:Math.max(.16,1-closure),opacity:1-closing};
  out['cheerEye'+s]={opacity:i===3?closing:0};
  out['smileEye'+s]={opacity:closing*(smile>.5&&i!==3?1:0)};
  out['shut'+s]={opacity:closing*(smile>.5?0:1)};
 });
 return out;
}
for(const [id,props] of Object.entries(frame(0,0,180)))if(!id.includes('#p'))Object.assign([...root.groups,...root.shapes].find(s=>s.id===id),props);
for(const [i,[name,duration]] of clips.entries()){
 const tracks=[],frames=Array.from({length:duration+1},(_,f)=>frame(i,f,duration));
 for(const [target,fields] of Object.entries(frames[0])){
  for(const property of Object.keys(fields)){
   let keys=frames.map((k,frame)=>({frame,value:R(k[target][property])}));
   const vertex=target.includes('#p');
   if(vertex&&property.endsWith('Rotation'))for(let j=1;j<keys.length;j++)keys[j].value-=360*Math.round((keys[j].value-keys[j-1].value)/360);
   if(keys.every(k=>Math.abs(k.value-keys[0].value)<.0001))continue;
   const tolerance=vertex?(property.endsWith('Rotation')?.047:.018):.0001;
   const linear=[keys[0]];
   function fit(a,b){
    let max=tolerance,split;
    for(let j=a+1;j<b;j++){
     const err=Math.abs(keys[j].value-(keys[a].value+(keys[b].value-keys[a].value)*(j-a)/(b-a)));
     if(err>max){max=err;split=j}
    }
    if(split){fit(a,split);fit(split,b)}else linear.push(keys[b])
   }
   fit(0,duration);
   tracks.push({target,property,keyframes:linear})
  }
 }
 root.animations.push({name,duration,fps:60,loop:'loop',tracks});
}
const {bytes,warnings}=createRiv(root);
if (warnings.length) throw new Error(warnings.join('\n'));
const html = fs.readFileSync('index.html','utf8');
const marker = 'id="fingoo">';
const offset = html.indexOf(marker) + marker.length;
const end = html.indexOf('</script>', offset);
if (offset < marker.length || end < offset) throw new Error('Missing embedded FINGOO asset');
const updated = html.slice(0,offset) + Buffer.from(bytes).toString('base64') + html.slice(end);
fs.writeFileSync('FINGOO.riv', bytes);
fs.writeFileSync('index.html', updated);
