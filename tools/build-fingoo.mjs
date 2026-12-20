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
const body='#6ecbad',mint='#7fd9b6',deep='#196455',eye='#103833',peach='#ff998e';
const world=group('stage',undefined,306,0);
oval('shadow',world,0,525,274,48,'#305544',{opacity:.13});
const base=group('pelvis',world,0,447),trunk=group('torso',base),head=group('head',trunk,0,-92),face=group('face',head,0,-68);
const parts={};
const skin=(id,parent,color)=>parts[id]=path(id,parent,null,color);
skin('silhouette',base,body);
parts.silhouette.fill={gradient:{type:'linear',start:{x:0,y:-16},end:{x:0,y:37},stops:[{position:0,color:body},{position:.51,color:'#76d0b0'},{position:1,color:'#85d9b6'}]}};

both((s,d)=>{
 const foot=group('foot'+s,base,d*35,42,{scaleX:d});
 path('boot'+s,foot,'M-28 -2Q0 1 28 -2L27 17C27 29 23 30 0 30C-23 30 -27 29 -27 17Z',deep);
});
path('Belly',trunk,'M-50 -81Q0 -85 50 -81C60 -44 72 -6 45 14C24 30 -24 30 -45 14C-72 -6 -60 -44 -50 -81Z','#c3f1d8');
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
const honey='#ffb74e',cream='#ffedbb',turf='#27aa83';
both((s,d)=>{
 const side=group('earSide'+s,head,0,0,{scaleX:d});
 // Short butter-coloured horns curve up and in, with a warm underside.
 path('hornEdge'+s,side,'M65 -166C89 -181 108 -197 101 -233C99 -247 108 -251 120 -242C154 -217 160 -161 127 -143C108 -132 91 -136 65 -166Z',honey);
 path('horn'+s,side,'M72 -169C96 -189 107 -202 101 -233C99 -247 108 -251 120 -242C136 -228 142 -202 132 -182C122 -164 102 -155 81 -151Z',cream);
 const ear=group('ear'+s,side,108,-123);
 path('pinna'+s,ear,'M-9 0C24 -20 48 4 81 8C92 9 88 24 77 36C54 61 22 60 -9 30Z','#49b997');
 path('earPink'+s,ear,'M7 21C29 10 54 27 79 18C70 39 39 58 9 35Z',peach);
});
const wash=(a,b,y1,y2)=>({fill:{gradient:{type:'linear',start:{x:0,y:y1},end:{x:0,y:y2},stops:[{color:a},{color:b}]}}});
path('HeadShade',head,'M-139 -61C-139 -155 -107 -202 0 -202C107 -202 139 -155 139 -61C139 -1 102 22 0 22C-102 22 -139 -1 -139 -61Z','#5cc4a1');
path('Head',head,'M-136 -64C-136 -155 -106 -202 0 -202C102 -202 133 -154 133 -64C133 -7 95 16 0 16C-100 16 -136 -7 -136 -64Z',null,wash('#93e7c5',mint,-200,-45));
// A curled cowlick with a single folded tip. The root stays embedded in the crown.
const tuft=group('tuft',head,0,-191);
path('lock',tuft,'M-52 14C-64 -7 -37 -39 -10 -44C1 -46 6 -40 0 -34Q-8 -25 -10 -18C19 -34 55 -18 55 12C55 39 30 56 5 51C-18 47 -25 20 -8 8C1 1 14 5 13 11C13 15 4 18 8 25C12 33 29 26 27 12C24 -7 2 -7 -19 11Q-43 31 -52 14Z',turf);
path('fold',tuft,'M-42 1C-40 -14 -23 -29 -13 -31C-26 -20 -23 -7 -36 2Q-42 6 -42 1Z','#76e1ae');
oval('spot',head,-94,-129,22,14,'#c8f9d7',{rotation:-45});
oval('speck',head,-74,-118,10,10,'#c8f9d7');
both((s,d)=>{
 const cheek=group('Cheek'+s,face,d*93,22,{scaleX:d});
 oval('flush'+s,cheek,0,0,36,22,peach);
 const at=group('eyeAnchor'+s,face,d*62,-6);
 const pupil=group('eye'+s,at);
 path('iris'+s,pupil,'M-14 -3C-14 -23 14 -23 14 -3L14 3C14 23 -14 23 -14 3Z',eye);
 oval('glint'+s,pupil,-4,-7,7.5,7.5,'#ffffff');
 line('cheerEye'+s,at,'M-14 3C-9 -13 9 -13 14 3',eye,9);
 line('smileEye'+s,at,'M-13 2C-8 -9 7 -9 13 2',eye,8.5);
 line('shut'+s,at,'M-11 -1Q0 7 11 -1',eye,7);
});
const nose=group('muzzle',face,0,38);
path('Muzzle',nose,'M-53 1C-53 -22 -36 -34 -15 -32Q0 -30 15 -32C36 -34 53 -22 53 1C53 25 37 33 0 33C-37 33 -53 25 -53 1Z','#fff3d7');
both((s,d)=>oval('nose'+s,nose,d*17,-9,11.5,14,'#885129',{rotation:d*-24}));
line('grin',nose,'M-10 10Q0 19 10 10','#774932',4.8);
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
// The foreshortened arm comes into view as the shoulder opens.
// The two tangent arcs share a 45px cross-section throughout the lift.
function arm(out,s,angle,bend,lift,retract){
 const start=angle*rad,sweep=bend*rad,L=63+11*sat(retract/19),r=22.5;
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
 const out={question:{x:-185,y:140,scaleX:.001,scaleY:.001,rotation:-12,opacity:0}};
 let lean=0,nod=0,headAngle=0,raise=0,air=0,lower=0,smile=0,shut=0,blink=0,beat=0,shift=0;
 if(i===0){
  raise=hold(.06,.247,.766,.949);
  lean=-2.6*hold(.079,.267,.742,.947);
  shift=-3*hold(.055,.218,.776,.93);
  headAngle=-7.3*hold(.105,.28,.747,.939);
  smile=hold(.166,.222,.371,.434);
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
 // Ears perk just after the gaze changes, then come to rest.
 const look=i===1?points([[0,0],[.04,0],[.14,1],[.34,1],[.52,-1],[.74,-1],[.9,0]]):0;
 const perk=i===0?hold(.09,.20,.62,.86):i===4?hold(.20,.37,.6,.78):0;
 const bob=i===3?points([[0,0],[.16,5],[.29,-9],[.42,4],[.59,-7],[.69,3],[.8,0]]):i===0?beat*4:0;
 out.face={x:3.6*look,y:-78+nod*11-2*perk};
 out.tuft={rotation:-.35*headAngle+1.5*bob+5*nod};
 out.muzzle={y:38-2*smile,scaleX:1+.035*smile};
 out.grin={scaleX:1+.28*smile,scaleY:1+.08*smile};
 out.shadow={scaleX:1-.18*air,scaleY:1-.17*air,opacity:.13-.057*air};
 bodyPose(out,lean,shift,lower,air);
 both((s,d)=>{
  let a=29,b=-9,lift=0,slide=0;
  if(i===0&&d===1){
   const follow=hold(.089,.257,.787,.966);
   a+=(49+6*beat)*raise;
   b+=-12*raise+follow*(30+47*beat);
   slide=21*raise;lift=(2+2*beat)*raise;
  }else if(i===0){
   const counter=hold(.095,.271,.73,.91);
   a-=5*counter;b-=5*counter;
  }else if(i===1){
   a+=d*lean*1.2;
  }else if(i===3){
   const lag=d===1?.012:0;
   const up=hold(.15+lag,.346+lag,.609+lag,.859+lag);
   const follow=hold(.175+lag,.367+lag,.588+lag,.827+lag);
   a+=66*up-7*hold(.023,.14,.155,.246);
   b+=-12*up+follow*60;
   lift=7*up;slide=25*up;
  }else if(i===2){
   const bow=hold(.036,.244,.674,.902);
   a-=37*bow;b-=43*hold(.052,.26,.652,.883);lift=-2*bow;
  }else{
   const gather=hold(.068,.304,.69,.911);
   a-=23.5*gather;
   b-=78*hold(.083,.32,.672,.891);
   lift=6*gather+2.5*hold(.316,.446,.555,.674);slide=.65*gather;
  }
  if(i===1)lift+=Math.max(0,lean*d)*1.6;
  arm(out,s,a,b,lift,slide);
  out['ear'+s]={rotation:9*nod-9*perk-7*air+bob-10*look*d};
  out['Cheek'+s]={y:22-5*smile,x:d*(93-2*smile),scaleY:1+.09*smile};
  out['eyeAnchor'+s]={x:d*62+2*look,y:-6-2.5*Math.abs(look)};
  // A short wink on the waving side, while the other eye stays on the viewer.
  const closure=i===0&&d===-1?.1*smile:Math.max(smile,shut,blink);
  const closing=sat((closure-.57)/.23);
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
   // Reset even constant tracks when an app switches clips on a shared artboard.
   if(keys.every(k=>Math.abs(k.value-keys[0].value)<.0001)){
    tracks.push({target,property,keyframes:[keys[0]]});
    continue;
   }
   const tolerance=vertex?(property.endsWith('Rotation')?.07:.028):.0001;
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
