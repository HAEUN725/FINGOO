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
 skin('eye'+s,at,eye);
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
function arm(out,s,angle,bend,lift,retract,flank){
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
 let topOuter=[75+7*blend,-86-6*blend,...rootGuide,...target];
 const inside=[root[0]+(66-root[0])*blend,root[1]+(-36-root[1])*blend];
 const handle=at(.18,-r);
 let inner=[...back.slice(0,2),handle[0]*(1-blend)+68*blend,handle[1]*(1-blend)-45*blend,...inside];
 let cap=[root[0]*(1-blend)+63*blend,-84+34*blend,49+11*blend,-95,...top];
 if(flank){
  // Continue the inner arm into the moving torso side along its own tangent.
  const p=sat((angle-34)/26),w=p*p*(3-2*p);
  const mix=(from,to)=>from.map((x,j)=>x+(to[j]-x)*w);
  const pit=at(.5,-r),dir=tan(start+sweep*.5);
  const reach=Math.max(1,pit[0]-flank.point[0]);
  const k=Math.min(reach*.64,23);
  const contact=flank.point;
  inner=mix(inner,[...add(pit,dir,-k),...add(contact,flank.dir,-Math.max(5,(contact[1]-pit[1])*.84)),...contact]);
  cap=mix(cap,[contact[0]-4,contact[1]-8,60,-75,...top]);
  topOuter=mix(topOuter,[69,-74,...add(target,dir,-15),...target]);
 }
 draw(out,'arm'+s,[top,topOuter,edge(.5,1,r),
  [...at(1,r/3),...at(1,-r/3),...at(1,-r)],edge(1,.5,-r),inner,cap]);
 out['wrist'+s]={x:end[0],y:end[1],rotation:-endAngle*deg};
}
// One continuous silhouette from the shoulders to both hooves.
function bodyPose(out,lean,shift,lower,air,flight){
 const sides=[],flanks={};
 for(const d of [1,-1]){
  const s=d===1?'R':'L';
  // Keep the soles still on the floor. Stagger the tuck, then reach
  // down before contact so both feet are level at touchdown.
  const phase=sat((flight-(d===1?.055:.11))/(d===1?.89:.85));
  const tuck=Math.sin(Math.PI*phase)**2;
  const ang=tuck*(d===1?12:7),a=ang*rad;
  const x=35+(d===1?8:5)*tuck, y=42-lower-tuck*(d===1?7:3);
  const p=(u,v)=>[d*(x+u*Math.cos(a)+v*Math.sin(a)),y-u*Math.sin(a)+v*Math.cos(a)];
  out['foot'+s]={x:d*x,y,rotation:-ang*d};
  const h=shift+Math.sin(lean*rad)*77;
  const neck=[h+57*d,-87],hip=[shift+(68+2*air)*d,-5-lower*.27],inner=[shift,19-.66*lower];
  const local=([x,y])=>[d*((x-shift)*Math.cos(lean*rad)+y*Math.sin(lean*rad)),y*Math.cos(lean*rad)-(x-shift)*Math.sin(lean*rad)];
  const guide=[shift+70*d,-32];
  const side=[neck,[h+67*d,-73],guide,hip].map(local);
  // de Casteljau at 90% of the side curve gives a shared point and tangent.
  const lerp=(a,b)=>add(a,add(b,a,-1),.9);
  const [p0,p1,p2]=side.slice(1).map((v,j)=>lerp(side[j],v));
  const q0=lerp(p0,p1),q1=lerp(p1,p2),v=add(q1,q0,-1);
  flanks[s]={point:lerp(q0,q1),dir:v.map(x=>x/Math.hypot(...v))};
  sides.push([neck,[h+67*d,-73,...guide,...hip],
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
 return flanks;
}
// The original open eye and the lifted lower lid share a single outline.
function smilingEye(out,s,amount,joy){
 const open=[[-10.4,-13],[-10.4,-26.8,10.4,-26.8,10.4,-13],
   [10.4,-13,10.4,13,10.4,13],[10.4,26.8,-10.4,26.8,-10.4,13],
   [-10.4,13,-10.4,-13,-10.4,-13]];
 const lid=[[-13,-1],[-11,-7-joy*2,5,-10-joy*2,12,-3],
  [16,1,14,5,10,4],[4,1,-3,1,-9,4],[-13,6,-15,3,-13,-1]];
 const curve=open.map((seg,j)=>seg.map((x,k)=>{
  const lift=k%2===1 && (j===3||(j===2&&k>=2)||(j===4&&k<2));
  const t=amount+(lift ? .16 : -.16)*amount*(1-amount);
  return x+(lid[j][k]-x)*t;
 }));
 draw(out,'eye'+s,curve);
}
const clips=[['손 흔들기',180],['갸우뚱',216],['꾸벅 인사',180],['만세',156],['두 손 모으기',192]];
const sat=n=>Math.min(1,Math.max(0,n));
function frame(i,f,n){
 const t=f/n;
 function S(a,b){const x=sat((t-a)/(b-a));return x*x*(3-2*x)}
 const hold=(a,b,c,d)=>S(a,b)-S(c,d);
 function points(keys){for(let j=1;j<keys.length;j++){const [a,x]=keys[j-1],[b,y]=keys[j];if(t<=b)return x+(y-x)*S(a,b)}return keys.at(-1)[1]}
 const out={question:{x:-185,y:140,scaleX:.001,scaleY:.001,rotation:-12,opacity:0}};
 const flight=i===3?sat((t-.235)/.32):0;
 let lean=0,nod=0,headAngle=0,raise=0,air=0,lower=0,smile=0,shut=0,blink=0,beat=0,shift=0;
 if(i===0){
  raise=hold(.071,.242,.754,.928);
  lean=-2.6*hold(.079,.267,.742,.947);
  shift=-3*hold(.055,.218,.776,.93);
  headAngle=-7.3*hold(.105,.28,.747,.939);
  smile=hold(.166,.226,.49,.568);
  beat=points([[0,0],[.146,0],[.254,1],[.366,.03],[.474,.95],[.588,.09],[.692,.77],[.808,0]]);
  lower=2*hold(.008,.09,.11,.2);
 }else if(i===1){
  lean=points([[0,0],[.065,0],[.24,-3.8],[.36,-3.8],[.59,3.8],[.75,3.8],[.94,0]]);
  shift=lean*.9;
  headAngle=points([[0,0],[.074,0],[.245,-12.3],[.374,-12.3],[.613,12.3],[.757,12.3],[.955,0]]);
  blink=hold(.431,.45,.46,.488);
  const left=hold(.16,.24,.36,.449),right=hold(.548,.63,.75,.842),size=left+right;
  out.question={x:left>right?185:-185,y:140-7*size,scaleX:Math.max(.001,size),scaleY:Math.max(.001,size),rotation:left>right?12:-12,opacity:sat(size*5)};
 }else if(i===2){
  nod=hold(.147,.377,.58,.83);
  shut=hold(.135,.21,.661,.75);lower=10*nod;
 }else if(i===3){
  air=4*flight*(1-flight);
  // Match the velocity of the airborne arc at push-off and contact.
  const speed=4*57/.32;
  const push=sat((t-.161)/.074),land=sat((t-.555)/.056);
  lower=14*(S(.046,.161)-push**(speed*.074/14))
       +11*(1-(1-land)**(speed*.056/11)-S(.611,.739));
  lean=1.85*air;headAngle=-3.3*air;
  nod=.17*hold(.08,.16,.17,.256)-.17*hold(.265,.356,.445,.531)+.20*hold(.535,.61,.632,.723);
  smile=hold(.175,.232,.663,.749);
 }else{
  headAngle=-8*hold(.174,.383,.637,.879);
  smile=hold(.268,.352,.61,.7);
  lean=-2*hold(.17,.41,.57,.81);
  shift=lean*.9;
  lower=2.5*hold(.01,.15,.19,.34)-3*hold(.285,.46,.605,.77);
 }
 const breath=(1-Math.cos(2*Math.PI*t))*.65*(1-air);
 out.pelvis={y:447-57*air+lower};
 out.torso={x:shift,rotation:lean};
 out.head={rotation:headAngle,y:-92+nod*20+breath};
 out.face={y:-68+nod*9};
 // Let cheeks follow the eyes into a smile and settle just after it.
 const cheekLift=i===0?hold(.18,.266,.505,.61):i===3?hold(.187,.257,.69,.78):i===4?hold(.286,.383,.64,.75):0;
 const glance=i===1?hold(.042,.149,.338,.491)-hold(.49,.565,.73,.902):0;
 out.shadow={scaleX:1-.18*air,scaleY:1-.17*air,opacity:.13-.057*air};
 const flanks=bodyPose(out,lean,shift,lower,air,flight);
 both((s,d)=>{
  let a=29,b=-9,lift=0,slide=0;
  if(i===0&&d===1){
   // Swing from the shoulder; let the outer half follow by a few frames.
   const lead=points([[0,0],[.12,0],[.225,1],[.337,0],[.448,.92],[.56,.1],[.67,.72],[.778,0]]);
   const follow=hold(.106,.264,.748,.957);
   a+=(38+5*lead)*raise-3*hold(.01,.062,.065,.139)+2*hold(.887,.933,.944,.985);
   b+=-8*raise+follow*(48+46*beat);
   slide=16*raise;lift=(-8+4*lead)*raise;
  }else if(i===0){
   const counter=hold(.104,.291,.726,.925);
   a-=(4+1.5*beat)*counter;b-=3.5*counter;
  }else if(i===1){
   const trail=hold(.111,.275,.39,.574)-hold(.478,.661,.779,.969);
   a+=d*lean*.91;
   b-=d*trail*3.6;
   lift=Math.max(0,lean*d)*1.18;
  }else if(i===3){
   const lag=d===1?.012:0;
   const up=hold(.135+lag,.329+lag,.57+lag,.818+lag);
   const follow=hold(.168+lag,.366+lag,.582+lag,.856+lag);
   const settle=hold(.802,.856,.87,.966);
   a+=54*up-8*hold(.028,.129,.135,.241)-3*settle;
   b+=-8*up+follow*78+2*settle;
   lift=(-7+3*d)*up-7*hold(.498,.569,.65,.73);slide=24*up;
  }else if(i===2){
   const bow=hold(.026,.21,.69,.888);
   a-=37*bow;b-=43*hold(.067,.237,.707,.914);
   lift=-2*bow-2*hold(.205,.389,.561,.781);
  }else{
   const lag=d===1?.019:0;
   const gather=hold(.071+lag,.271+lag,.698+lag,.884+lag);
   a-=23.5*gather;
   b-=79*hold(.104+lag,.308+lag,.674+lag,.917+lag);
   lift=6*gather+3*hold(.319,.448,.544,.666);
   slide=.65*gather;
  }
  arm(out,s,a,b,lift,slide,(i===0&&d===1)||i===3?flanks[s]:null);
  out['Cheek'+s]={y:35-(i===3?11:8)*cheekLift,x:d*(81-3.4*cheekLift)};
  const resting=Math.max(shut,blink);
  const squeeze=sat(resting/.765);
  const arc=resting>=.775?1:0;
  const joy=i===3?1:0;
  const amount=smile*(1+.18*d*(1-smile))*(1-.075*(1-joy)*(1-.7*beat));
  smilingEye(out,s,amount,joy);
  out['eyeAnchor'+s]={x:d*50+2.4*glance,y:1.5*shut-1.4*Math.abs(glance)+1.4*amount-3.6*cheekLift};
  out['eye'+s]={scaleY:1-.846*squeeze,scaleX:1+.19*squeeze*squeeze,opacity:1-arc};
  out['shut'+s]={opacity:arc};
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
   // Reset the pose when a different clip is started mid-gesture.
   if(keys.every(k=>Math.abs(k.value-keys[0].value)<.0001)){
    tracks.push({target,property,keyframes:[keys[0]]});
    continue;
   }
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
