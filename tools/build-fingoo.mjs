// Node 20+, run from the checkout root
// npm install --no-save --ignore-scripts rive-mcp-server@0.13.1
// node tools/build-fingoo.mjs
// The same native timelines drive both the player and its thumbnails.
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
// Anchor all shading to the actual vector part. Rive colors use AARRGGBB.
function ramp(type,x,y,u,v,colors){
 const stops=colors.map(c=>typeof c==='string'?{color:c}:{position:c[0],color:c[1]});
 return {gradient:{type,start:{x,y},end:{x:u,y:v},stops}};
}
const radial=(x,y,r,...colors)=>ramp('radial',x,y,x+r,y,colors);
const linear=(x,y,u,v,...colors)=>ramp('linear',x,y,u,v,colors);
function paint(id,fill){
 const shape=root.shapes.find(s=>s.id===id);
 if(!shape)throw new Error('Unknown part: '+id);
 shape.fill=fill;
}
function softSpot(id,parent,x,y,rx,ry,colors){
 const anchor=group(id+'Anchor',parent,x,y,{scaleY:ry/rx});
 oval(id,anchor,0,0,2*rx,2*rx,'#ffffff',{fill:radial(0,0,rx,...colors)});
}
// The front view uses one color for both arms. Only the receding layer is darker.
const body='#a5cebd',deep='#467b67',eye='#1a493d';
const sleeve=id=>id.startsWith('back')?'#8ebca9':'#abd6c2';
const world=group('stage',undefined,306,0);
softSpot('shadow',world,0,522,149,26,['#305544','#cf305544','#85305544','#00305544']);
softSpot('contact',world,0,519,94,12,['#4034594b','#3434594b','#0034594b']);
const base=group('pelvis',world,0,447),trunk=group('torso',base),head=group('head',trunk,0,-92),face=group('face',head,0,-68);
const parts={};
const skin=(id,parent,color)=>parts[id]=path(id,parent,null,color);
const hoofPath='M-22.5 -2.8Q0 1 22.5 -2.8C23.5 16 14 27 -1 27C-17 27 -24 21 -22.5 -1Z';
// In a front view, the receding hand passes behind the hip. Both layers
// share a single joint solution and change depth while clear of the body.
// Mirrored in local torso coordinates. The cuff is a child of the elbow.
const joint=[75.5,-80],upperLen=36,lowerLen=35,halfWidth=22.5;
function armLayer(id){
 const side=group('armSide'+id,trunk,0,0,{scaleX:id.endsWith('R')?1:-1});
 skin('arm'+id,side,sleeve(id));
 const hoof=group('wrist'+id,side);
 path('palm'+id,hoof,hoofPath,deep);
 const pivot=group('pivot'+id,side,...joint);
 const elbow=group('hinge'+id,pivot,0,upperLen);
 // One continuous silhouette carries light from the shoulder to the wrist.
 const fixed=group('cuff'+id,elbow,0,lowerLen);
 path('fixedHoof'+id,fixed,hoofPath,deep);
 const back=id.startsWith('back'),left=id.endsWith('L');
 paint('arm'+id,back?linear(0,-84,0,5,'#79aa98','#99c8b3','#88b6a3'):
  radial(99,-46,77,left?'#bfe4d2':'#b6dfcb',left?'#add8c3':'#a2d1bd','#8bbda9','#78ae99'));
 for(const part of ['palm','fixedHoof'])paint(part+id,radial(left?9:-9,6,33,'#598f78','#467b67','#32644f'));
}
both(s=>armLayer('back'+s));
skin('silhouette',base,body);
both(s=>skin('sidePlane'+s,base,'#93c3b1'));
skin('Belly',base,'#c1e5d4');
paint('silhouette',linear(-15,-90,1,46,'#7daF9c','#a8d4bf','#aad6c3','#93c3b1'));
paint('sidePlaneL',linear(0,-84,0,45,'#78ab9b','#a0ceb8','#9bcbba'));
paint('sidePlaneR',linear(0,-84,0,45,'#6ea694','#86bba6','#80b09e'));
paint('Belly',radial(-12,-36,88,'#cceedd',[.36,'#c3e9d6'],[.68,'#b0ddc8'],'#9bceba'));
both((s,d)=>{
 const foot=group('foot'+s,base,d*34.125,42,{scaleX:d});
 path('boot'+s,foot,'M-28.275 -1.5Q0 .45 28.275 -1.5L28.275 10.5Q28.275 30 8.775 30L-8.775 30Q-28.275 30 -28.275 10.5Z',deep);
 paint('boot'+s,radial(-d*10,4,39,'#59917a','#477f6b','#346754'));
});
both(s=>armLayer(s));

// A short falloff sits under the chin and tilts with the head.
softSpot('chinShade',head,0,6,82,24,['#63346f5e','#48346f5e','#22346f5e','#00346f5e']);

// Front elevation of the square illustrated base. The head, nose, belly
// and space between the two hooves share the same neutral axis.
const unit=1.95,midX=158,eyeY=193;
const art=group('headArt',head,-midX*unit,-236*unit,{scaleX:unit,scaleY:unit});
path('HeadShade',art,'M158 130C207 130 224 136 228 179C232 224 225 241 185 242Q158 243 131 242C91 241 84 224 88 179C92 136 109 130 158 130Z','#93c3b1');
path('Head',art,'M158 130C205 130 218 137 221 176L222 202C223 230 211 238 183 238L133 238C105 238 93 230 94 202L95 176C98 137 111 130 158 130Z','#b4d9c9');
paint('HeadShade',linear(106,139,174,246,'#bfe6d3','#a9d6c1','#91c4af','#7eae9c'));
paint('Head',radial(133,155,99,'#cfefdf',[.45,'#bce3d1'],[.75,'#b0dac9'],'#96c8b5'));
// A broad upper rim and separate cheek lighting keep the rounded square
// silhouette readable even when the expression changes.
path('forehead',art,'M104 145C113 133 131 131 158 131C186 131 204 135 211 145C196 137 179 136 158 136C134 136 117 138 104 145Z',null,
 {fill:linear(104,136,210,142,'#25fffff0','#5cfffff4','#05ffffff')});
both((s,d)=>{
 softSpot('apple'+s,art,158+d*42,208,20,21,['#4ffffced','#26fff8e4','#00fff8ea']);
});

// Reflect identical ears and horns through the centre. Keep both ear
// rotations in local space so they twitch around their own roots.
both((s,d)=>{
 const side=group('temple'+s,art,midX,0,{scaleX:-d});
 const pivot=group('earPivot'+s,side,-62,177);
 const ear=group('earArt'+s,pivot,-96,-177);
 path('ear'+s,ear,'M96 158Q85 164 62 181Q62 196 78 201Q92 205 97 197Q100 177 96 158Z','#a3cebb');
 path('earPink'+s,ear,'M62 181Q80 185 98 178Q99 196 94 199C83 206 63 199 62 181Z','#f8b6aa');
 const horn=group('hornBase'+s,side,-158,0);
 paint('ear'+s,linear(70,171,99,191,'#b8dfcf','#a5cebd','#81b4a1'));
 paint('earPink'+s,radial(75,193,25,'#ffc6b9','#f8b6aa','#de978d'));
 path('hornContact'+s,horn,'M96 162Q111 150 125 134Q128 135 128 138Q116 156 99 169Q96 168 96 162Z',null,
  {fill:linear(111,148,116,153,'#4836705f','#0036705f')});
 path('hornEdge'+s,horn,'M98 165C81 163 69 157 72 139C74 125 88 108 107 99Q114 95 119 99Q123 102 118 109L111 121L126 134Q113 152 98 165Z','#e5d3aa');
 path('horn'+s,horn,'M98 164C85 160 73 156 75 141C77 124 92 108 109 98Q118 95 119 101C115 110 108 120 110 124L124 135Q112 152 98 164Z','#fff2d9');
 path('hornTip'+s,horn,'M108 98C115 96 121 98 121 102Q121 105 112 116Q115 102 108 98Z','#f4d689');
 paint('hornEdge'+s,linear(88,116,108,162,'#f7e4ba','#e4c991','#d5b983'));
 paint('horn'+s,radial(d<0?91:104,122,43,'#fffdf2','#fff5de','#f7e3bc'));
 paint('hornTip'+s,linear(112,98,119,111,'#ffe8a8','#f4d689','#e6be70'));
});
const eyes={L:[132,eyeY,5.9,12.2],R:[184,eyeY,5.9,12.2]};
const cheeks={L:[116,212,7.8,5.6],R:[200,212,7.8,5.6]};
const fx=x=>(x-midX)*unit,fy=y=>(y-eyeY)*unit;
both((s,d)=>{
 const [cx,cy,rx,ry]=cheeks[s], [x,y,w,h]=eyes[s];
 const blush=group('Cheek'+s,face,fx(cx),fy(cy));
 softSpot('blush'+s,blush,0,0,rx*unit*1.26,ry*unit*1.26,['#ffbaac',[.51,'#fabdb1'],[.76,'#bdf2b6ac'],'#00f7b3a7']);
 const at=group('eyeAnchor'+s,face,fx(x),fy(y),{scaleX:d});
 // Group the small catchlight with the open lid so it cannot float during a blink.
 const open=group('eye'+s,at);
 oval('iris'+s,open,0,0,2*w*unit,2*h*unit,eye,
  {fill:linear(0,-24,0,24,'#153d34','#18473c','#306253')});
 oval('light'+s,open,-3.1*d,-11,5.8,6.4,'#effff7',{opacity:.91});
 path('cheerEye'+s,at,'M-16 4C-15 -6 -8 -13 0 -13C8 -13 15 -6 16 4C17 10 11 12 9 6C5 -7 -5 -7 -9 6C-11 12 -17 10 -16 4Z',eye,{opacity:0});
 path('smileEye'+s,at,'M-15 4C-13 -12 10 -13 15 3C16 8 12 10 9 6C2 -2 -4 -1 -10 6C-13 10 -16 8 -15 4Z',eye,{opacity:0});
 line('shut'+s,at,'M-11 0Q0 7 11 1',eye,6);
});
const nose=group('muzzle',face,0,-eyeY*unit,{scaleX:unit,scaleY:unit});
softSpot('snoutShade',nose,1,221,32,17.5,['#563e7d69','#563e7d69','#423e7d69','#003e7d69']);
path('Muzzle',nose,'M0 197C18 197 26.5 205 26.5 218Q26.5 232 13 232L-13 232Q-26.5 232 -26.5 218C-26.5 205 -18 197 0 197Z','#fff3dc');
paint('Muzzle',radial(-6,203,32,'#fffef1',[.52,'#fff4dd'],[.85,'#f7e4c7'],'#ead1aa'));
both((s,d)=>{
 oval('nose'+s,nose,d*9.25,213.7,6.9,7.4,'#fffaea');
 oval('nostril'+s,nose,d*9.25,213,6.3,6.8,'#996f3f',
  {fill:linear(0,-3.4,0,3.4,'#785232','#a87c49')});
});
// In the peek pose the same hooves pass in front of the cheeks.
both((s,d)=>{
 const side=group('peekSide'+s,trunk,0,0,{scaleX:d,opacity:0});
 skin('forearm'+s,side,sleeve(s));
 const wrist=group('nearHand'+s,side);
 path('nearPalm'+s,wrist,hoofPath,deep);
 paint('forearm'+s,radial(72,-103,68,'#c3e8d7','#addac5','#8dbda9'));
 paint('nearPalm'+s,radial(0,11,29,'#558c74','#467b67','#356650'));
});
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
// Solve the same shoulder and elbow transforms used by the Rive hierarchy.
// Only the short join under the chin is skinned. The forearm and its hoof
// rotate as one piece. Front-facing folds use the foreshortened drawing.
function arm(out,s,angle,bend,depth,gesture,lift,flank){
 const axis=tan((angle+bend)*rad),normal=norm((angle+bend)*rad);
 // A small upward shoulder roll shares one origin with the rigid chain.
 const shoulder=[joint[0]+.65*lift,joint[1]-2.1*lift];
 const elbow=add(shoulder,tan(angle*rad),upperLen);
 const wrist=add(elbow,axis,lowerLen);
 const edge=w=>add(elbow,normal,w);
 const r=halfWidth;
 const top=[48,-108],outer=edge(r),mid=edge(-r);
 const rise=sat((angle-23)/55),blend=rise*rise*(3-2*rise);
 const mix=(x,y)=>x+(y-x)*blend;
 const topOuter=[79+2*blend+1.5*lift,-90-12*blend-2*lift,...add(outer,axis,-15-2*lift),...outer];
 // Ease the inner sleeve onto the moving flank with a shared tangent.
 // For lowered arms keep the underarm hidden inside the torso.
 let x=mix(32,66.6),y=mix(-91,-18);
 let handle=[mix(x+17,66),mix(y+21,y-21)];
 if(flank&&angle>32){
  const t=.72+.08*blend,u=1-t;
  const [x0,y0]=flank[0],[x1,y1,x2,y2,x3,y3]=flank[1];
  const cubic=(a,b,c,d)=>u**3*a+3*t*u*u*b+3*t*t*u*c+t**3*d;
  const slope=(a,b,c,d)=>u*u*(b-a)+2*u*t*(c-b)+t*t*(d-c);
  const theta=out.torso.rotation*rad,co=Math.cos(theta),sn=Math.sin(theta);
  const local=(dx,dy)=>[(s==='R'?1:-1)*(co*dx+sn*dy),co*dy-sn*dx];
  const join=local(cubic(x0,x1,x2,x3)-out.torso.x,cubic(y0,y1,y2,y3));
  const dir=local(slope(x0,x1,x2,x3),slope(y0,y1,y2,y3));
  const incoming=add(join,dir,-(10+10*blend)/Math.hypot(...dir));
  const w=sat((angle-32)/18),weight=w*w*(3-2*w);
  const ease=(a,b)=>a+(b-a)*weight;
  x=ease(x,join[0]);y=ease(y,join[1]);
  handle=handle.map((v,k)=>ease(v,incoming[k]));
 }
 const grip=Math.min(17+2*lift,Math.hypot(mid[0]-x,mid[1]-y)*(.39+.05*lift));
 const inner=[...add(mid,axis,-grip),...handle,x,y];
 const cap=[mix(x-2,63),mix(y-14,-46),49,-99,...top];
 // Extend the outline to the rigid wrist. The hoof covers the join.
 const len=lowerLen;
 const at=(u,w)=>add(edge(w),axis,u*len);
 const contour=[top,topOuter,[...at(1/3,r),...at(2/3,r),...at(1,r)],
  [...at(1,r/3),...at(1,-r/3),...at(1,-r)],
  [...at(2/3,-r),...at(1/3,-r),...mid],inner,cap];
 const pose=gesture&&bentArm(contour,wrist,-(angle+bend)*rad,gesture);
 draw(out,'arm'+s,pose?.outline??contour);
 draw(out,'armback'+s,contour);
 // Switch depth only while the walking hand is clear of the flank.
 const behind=depth<-.53;
 out['armSide'+s]={opacity:behind?0:1};
 out['armSideback'+s]={opacity:behind?1:0};
 out['pivotback'+s]=out['pivot'+s]={x:shoulder[0],y:shoulder[1],rotation:-angle,opacity:gesture?0:1};
 out['hingeback'+s]=out['hinge'+s]={rotation:-bend};
 const hand=pose?.hand??{x:0,y:0,rotation:0,scaleX:1,scaleY:1};
 out['wristback'+s]=out['wrist'+s]={...hand,opacity:pose&&!pose.front?1:0};
 out['peekSide'+s]={opacity:pose?.front?1:0};
 if(gesture?.peekPose){
  draw(out,'forearm'+s,pose.forearm);
  out['nearHand'+s]=pose.hand;
 }
}

// In a front-facing fold the elbow travels in depth. Keep the hoof and
// the two edges of the cuff in the same wrist frame throughout.
function bentArm(rest,end,angle,{ready,contact=0,follow=0,peekPose,turn=0,peek=0,d}){
 const mix=(a,b,t)=>a.map((x,j)=>x+(b[j]-x)*t);
 const h=d===1?turn*(1-.61*peek):turn;
 const tilt=d===-1?peek:0;
 // One curved path all the way past the chin, including the partial
 // release for the sideways glance. This keeps the wrist velocity continuous.
 const u=.38*ready+.62*h;
 const wrist=peekPose
  ?mix(end,[49-4*d+(d*8+7)*u-7*tilt-15*(1-u)**2,-50-(86-4*d)*u-14*tilt],u)
  :mix(end,[63-36.7*contact,-34-2*contact],ready);
 const a=peekPose?angle+(155*rad-angle)*u*(1.485-.485*u)
                 :angle+((68+32*contact)*rad-angle)*ready;
 const hand={x:wrist[0],y:wrist[1],rotation:a*deg,scaleX:1,scaleY:1};
 const axis=tan(-a),normal=norm(-a);
 const plus=add(wrist,normal,22.5),minus=add(wrist,normal,-22.5);
 const seam=[...add(wrist,normal,7.5),...add(wrist,normal,-7.5),...minus];
 const elbow=peekPose?[102-4*h-6*tilt,-42-21*h-5*tilt]:[98-12*follow-2*contact,-43-9*follow];
 const [ex,ey]=elbow;
 const shoulder=[48,-108];
 const outer=[76,-91,ex,ey-20,...elbow];
 const cap=[44,-86,47,-98,...shoulder];
 const root=mix(rest[1],outer,ready);
 const radius=18+7*contact;
 const distance=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
 const side=[...mix(rest[2].slice(0,2),[ex,ey+radius],ready),
  ...add(plus,axis,-(distance(rest[2].slice(2),rest[2].slice(4))*(1-ready)+ready*(13+12*contact))),...plus];
 // Ease into the inside shoulder with a continuous tangent at the elbow.
 const innerRoot=[40-5*contact,-73];
 const middle=mix(rest[4].slice(4),innerRoot,ready);
 const dir=mix([.14,1],[.12-.4*contact,1],ready);
 const innerLead=distance(rest[4],rest[3].slice(4))*(1-ready)+ready*(peekPose?3:5-2*contact);
 const inside=[...add(minus,axis,-innerLead),
  ...add(middle,dir,distance(rest[4].slice(2),rest[4].slice(4))*(1-ready)+ready*8),...middle];
 const rise=mix(rest[5],[...add(innerRoot,dir,-3),42,-78,43,-80],ready);
 const outline=ready===0?rest:[shoulder,root,side,seam,inside,rise,mix(rest[6],cap,ready)];
 if(!peekPose)return {outline,hand};
 // The upper arm remains behind the cheek as the forearm folds towards
 // the eyes. Both contours share the outermost point of the elbow.
 const arc=(54+42*h+20*Math.sin(Math.PI*h))*rad,v=tan(-arc);
 const bendPoint=[ex-24*(1-Math.cos(arc)),ey+24*Math.sin(arc)];
 const k=24*4/3*Math.tan(arc/4);
 const back=add(minus,axis,-(7+12*h));
 const turnEdge=[ex,ey+k,...add(bendPoint,v,-k),...bendPoint];
 const reach=distance(bendPoint,plus)/3;
 const forearm=[elbow,turnEdge,
  [...add(bendPoint,v,reach),...add(plus,axis,-reach),...plus],seam,
  [...back,ex,ey-33,...elbow]];
 if(ready===1){
  // Roll the hidden contour into the elbow only after the wrist
  // has crossed in front, avoiding a pop between sampled poses.
  const fold=sat(h/.22);
  const blend=fold*fold*(3-2*fold);
  outline[2]=mix(side,turnEdge,blend);
  outline[3]=mix(seam,[...add(bendPoint,v,12),ex-42,ey+20,ex-52,ey+5],blend);
  outline[4]=mix(inside,[ex-57,ey-2,40,-65,40,-73],blend);
 }
 return {outline,hand,forearm,front:ready===1};
}

// One continuous silhouette from the shoulders to both hooves.
function bodyPose(out,lean,shift,lower,air,flight,walk,hop=0){
 const sides=[];
 for(const d of [1,-1]){
  const s=d===1?'R':'L';
  // Keep the soles still on the floor. Stagger the tuck, then reach
  // down before contact so both feet are level at touchdown.
  const phase=sat((flight-(d===1?.055:.11))/(d===1?.89:.85));
  const tuck=Math.sin(Math.PI*phase)**2;
  const flex=hop?(d===hop?.92:.54)*tuck:tuck;
  // Only the swing foot moves. The planted sole cancels the pelvis motion.
  const moving=walk&&d===walk.side;
  const swing=moving?walk.clearance:0;
  const size=1+(moving?walk.depth:0);
  const ang=flex*(hop?(d===hop?13:4):d===1?12:7)+(moving?walk.roll:0),a=ang*rad;
  const x=34.125+(hop?(d===hop?7:3):d===1?8:5)*flex-(moving?walk.inset:0);
  const y=42-lower-flex*(hop?(d===hop?11:-2):d===1?7:3)-swing-30*(size-1);
  // Use the same ankle transform for the leg outline and the attached hoof.
  const p=(u,v)=>[d*(x+size*(u*Math.cos(a)+v*Math.sin(a))),y+size*(-u*Math.sin(a)+v*Math.cos(a))];
  out['foot'+s]={x:d*x,y,rotation:-ang*d,scaleX:d*size,scaleY:size};
  const h=shift+Math.sin(lean*rad)*77;
  const neck=[h+48*d,-96],hip=[shift+(74+2*air)*d,-14-lower*.27],inner=[shift,22-.66*lower];
  // Maintain the same tangent above and below the hip. Shorten the
  // handles as the free foot comes up to avoid a crease at the ankle.
  const ankle=p(27.95,1),span=ankle[1]-hip[1];
  const reach=sat((38-span)/28);
  hip[0]+=(ankle[0]-hip[0])*.26*reach;
  const slope=(ankle[0]-hip[0])/(span+22)*reach;
  sides.push([neck,[h+67*d,-73,hip[0]-slope*17+2*d,-32,...hip],
    [hip[0]+slope*span*.37,hip[1]+span*.37,...p(31.8,1-span*.23),...ankle],
    [...p(15,5),...p(-15,5),...p(-27.95,1)],
    [...p(-28,-17),inner[0]+6*d,inner[1],...inner]]);
 }
 const [right,left]=sides,arr=[...right];
 for(let i=left.length-1;i>0;i--){
  const [a,b,c,d]=left[i];arr.push([c,d,a,b,...left[i-1].slice(-2)]);
 }
 arr.push([left[0][0]+30,-98,right[0][0]-30,-98,...right[0]]);
 draw(out,'silhouette',arr);
 // Follow the profile of each leg independently with a narrow side shade.
 const center=shift+Math.sin(lean*rad)*77;
 const z=lower*.58;
 both((s,d)=>{
  const edge=d===1?right:left,[x,y]=edge[2].slice(-2);
  draw(out,'sidePlane'+s,[...edge.slice(0,3),
   [x-4*d,y+1,x-8*d,y+1,x-12*d,y],
   [x-3*d,y-33,shift+66*d,-50,center+36*d,-95],
   [center+40*d,-96,center+44*d,-96,...edge[0]]]);
 });
 draw(out,'Belly',[[center-28,-95],
   [center-44,-69,shift-53,-39,shift-51,-12-z*.52],
   [shift-49,9-z,shift-29,17-z,shift,17-z],
   [shift+29,17-z,shift+49,9-z,shift+51,-12-z*.52],
   [shift+53,-39,center+44,-69,center+28,-95],
   [center+14,-96,center-14,-96,center-28,-95]]);
 // Share each side's actual neck-to-hip curve with its sleeve.
 return {R:right,L:left};
}
const clips=[['손 흔들기',180],['갸우뚱',216],['꾸벅 인사',180],['만세',156],['두 손 모으기',192],
             ['끄덕끄덕',138],['두리번두리번',216],['제자리 걷기',144],
             ['박수 치기',156],['얼굴 가리기',204],['기지개',240],['한 발 서기',210],
             ['발 까딱',168],
             ['골똘히 생각',204],
             ['꾸벅꾸벅',252],
             ['귀 쫑긋',138],
             ['윙크',126],
             ['연속 점프',132],
             ['신나는 춤',192],
             ['힘내자',156],
             ['고개 젓기',120],
             ['깜짝 놀람',120],
             ['시무룩',198],
             ['어깨 으쓱',150],
             ['옆으로 안내',186],
             ['아래로 콕',156],
             ['토닥토닥',180],
             ['숨 고르기',300]];
const sat=n=>Math.min(1,Math.max(0,n));
function pose(i,f,n){
 const arms={};
 const t=f/n;
 function S(a,b){const x=sat((t-a)/(b-a));return x*x*(3-2*x)}
 const hold=(a,b,c,d)=>S(a,b)-S(c,d);
 function points(keys){for(let j=1;j<keys.length;j++){const [a,x]=keys[j-1],[b,y]=keys[j];if(t<=b)return x+(y-x)*S(a,b)}return keys.at(-1)[1]}
 const out={question:{x:-185,y:140,scaleX:.001,scaleY:.001,rotation:-12,opacity:0}};
 let flight=i===3?sat((t-.235)/.32):0;
 let clap=0,cover=0,peek=0,stretch=0,balance=0,wobble=0;
 let hop=0;
 let ears=0,wide=0,gazeY=0,wink=0,step=null;
 let turn=0,look=0,walk=null;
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
 }else if(i===4){
  headAngle=-8*hold(.174,.383,.637,.879);
  smile=hold(.268,.352,.61,.7);
  lean=-2*hold(.17,.41,.57,.81);
  shift=lean*.9;
  lower=2.5*hold(.01,.15,.19,.34)-3*hold(.285,.46,.605,.77);
 }else if(i===5){
  // Two quick nods without folding the hands or bowing the torso.
  nod=points([[0,0],[.105,-.17],[.261,.85],[.423,-.13],[.564,.62],[.74,-.07],[.875,0]]);
  lower=3.1*hold(.139,.285,.312,.463)+2.1*hold(.466,.59,.611,.773);
  shut=hold(.16,.223,.29,.372)+hold(.49,.544,.596,.682);
 }else if(i===6){
  // Eyes lead each turn. Pause to look, then turn through centre.
  look=hold(.036,.11,.344,.45)-hold(.435,.505,.744,.853);
  turn=hold(.073,.215,.386,.532)-hold(.471,.612,.78,.954);
  shift=-4.2*turn;
  lean=-2.1*turn;
  headAngle=4.5*turn;
  nod=-.23*Math.abs(turn);
  blink=hold(.407,.429,.438,.463)+hold(.787,.805,.813,.842);
 }else if(i===7){
  // Use a continuous phase through the loop. At the edit point the
  // previous arm is still following through as the next step starts.
  const phase=4*t,theta=Math.PI*phase;
  const side=Math.floor(phase)%2===0?1:-1;
  const q=sat(((phase%1)-.04)/.905);
  const lift=Math.sin(Math.PI*q)**2;
  const reach=2*lift*Math.cos(Math.PI*q);
  const clearance=18*lift+1.65*reach;
  const depth=-.088*reach;
  const roll=2.1*lift-4.8*reach;
  const inset=2.2*lift+1.65*reach;
  // Offset the peaks of the foot, opposite shoulder and hand. None
  // of them eases back to the standing pose between cycles.
  walk={side,clearance,depth,roll,inset,
        arm:Math.sin(theta-.64),hand:Math.sin(theta-.86)};
  shift=-6.3*Math.sin(theta+.14);
  lean=-.87*Math.sin(theta+.09);
  headAngle=.62*Math.sin(theta-.28);
  lower=3.65*(Math.cos(2*theta-.46)-1);
  nod=.048*Math.sin(2*theta-.76);
  blink=hold(.45,.475,.49,.524);
 }else if(i===8){
  // Three distinct contacts, each with a short hold and a softer rebound.
  raise=hold(.016,.202,.754,.953);
  clap=hold(.19,.273,.301,.389)+hold(.389,.462,.487,.57)+hold(.57,.639,.671,.768);
  lower=3.2*clap-2*raise;
  nod=.12*clap-.09*raise;
  smile=hold(.162,.23,.683,.79);
 }else if(i===9){
  cover=hold(.074,.278,.73,.94);
  peek=hold(.417,.526,.614,.71);
  nod=.83*cover-.33*peek;
  lower=6*cover-3*peek;
  headAngle=4*cover+4*peek;
  shut=hold(.142,.23,.762,.84);
  look=-peek;
 }else if(i===10){
  // Compress, extend with feet planted, then reach to either side.
  stretch=hold(.13,.345,.702,.899);
  const bend=hold(.31,.431,.478,.592)-hold(.537,.648,.694,.792);
  lower=7*hold(.018,.113,.145,.262)-8*stretch+3*hold(.788,.896,.898,.99);
  lean=5*bend;shift=3*bend;headAngle=7*bend;
  nod=.23*hold(.019,.115,.145,.246)-.32*stretch;
  shut=hold(.061,.143,.75,.853);
 }else if(i===11){
  raise=hold(.069,.268,.774,.948);
  balance=hold(.166,.339,.705,.839);
  wobble=points([[0,0],[.237,0],[.365,-1],[.476,.94],[.588,-.59],[.687,.21],[.813,0]]);
  shift=-12*raise+2*wobble;
  lean=-5.5*raise+2.1*wobble;
  headAngle=3*balance-6*wobble;
  lower=3*hold(.014,.122,.13,.226)-3*balance+4*hold(.768,.865,.875,.964);
  blink=hold(.427,.452,.463,.498);
  look=balance;
 }else if(i===12){
  // Wait: transfer weight to the left before the free foot taps three times.
  raise=hold(.015,.21,.75,.968);
  beat=hold(.166,.264,.284,.36)+.82*hold(.407,.509,.519,.598)+.53*hold(.62,.688,.692,.753);
  step={side:1,clearance:13*beat,depth:0,roll:17*beat,inset:-5*beat};
  shift=-9*raise;lean=-3.1*raise;headAngle=8*raise-2*beat;
  nod=.43*raise-.14*beat;lower=1.8*raise-2.2*beat;
  look=-raise;blink=hold(.352,.377,.39,.423);
 }else if(i===13){
  // Thinking: follow the gaze with a small, delayed chin tap.
  raise=hold(.06,.285,.72,.936);
  beat=hold(.32,.383,.418,.48)+.8*hold(.534,.592,.608,.673);
  turn=.41*hold(.096,.31,.682,.857);
  look=hold(.042,.153,.662,.794);
  lean=2.5*raise;headAngle=9*raise-1.7*beat;
  nod=-.1*raise-.13*beat;shift=2*raise;
  gazeY=-5*look;blink=hold(.698,.716,.732,.766);
 }else if(i===14){
  // Two sleepy dips and a quick catch before waking up.
  raise=points([[0,0],[.22,.52],[.29,.22],[.52,1],[.62,1],[.704,-.27],[.807,.08],[.964,0]]);
  shut=points([[0,0],[.17,1],[.225,1],[.298,.49],[.408,1],[.634,1],[.684,0]]);
  blink=hold(.772,.793,.813,.846);
  headAngle=-10*raise;lean=-3.3*raise;shift=-3.4*raise;
  lower=9*raise;nod=.91*raise;ears=13*raise;gazeY=3*raise;
  wide=.12*hold(.668,.708,.737,.78);
 }else if(i===15){
  // Listen: ears react before the face turns towards the sound.
  raise=hold(.123,.314,.608,.879);
  beat=hold(.034,.126,.202,.317)+.63*hold(.337,.397,.468,.585);
  ears=-12*raise-10*beat;
  turn=-.83*raise;look=-hold(.067,.148,.664,.796);
  shift=5*raise;lean=4.5*raise;headAngle=-12.5*raise;
  nod=-.25*raise;gazeY=-3*raise;wide=.13*beat;
  blink=hold(.78,.813,.826,.859);
 }else if(i===16){
  raise=hold(.066,.307,.564,.861);
  wink=hold(.211,.286,.52,.626);
  lower=4*hold(.021,.117,.124,.208)-4*raise;
  lean=-3.1*raise;headAngle=-10.5*raise;shift=-6*raise;
  ears=-6*wink;nod=-.09*raise;
  const kick=hold(.146,.342,.543,.782);
  step={side:1,clearance:14*kick,depth:0,roll:16*kick,inset:-10*kick};
 }else if(i===17){
  // Two parabolas joined by a single, loaded stance. Match both
  // contact velocities so the first landing powers the second takeoff.
  const f=t*n,small=23,big=42.54;
  const v1=4*small/25,v2=4*big/34;
  const spring=(u,h0,h1,v0,v1)=>h0+(h1-h0)*u*u*(3-2*u)+u*(1-u)*((1-u)*v0-u*v1);
  const fly=(start,span,height,side)=>{
   hop=side;flight=(f-start)/span;
   air=4*height*flight*(1-flight)/57;
  };
  if(f<14)lower=9*S(0,14/n);
  else if(f<23)lower=spring((f-14)/9,9,0,0,-9*v1);
  else if(f<48)fly(23,25,small,-1);
  else if(f<62)lower=spring((f-48)/14,0,0,14*v1,-14*v2);
  else if(f<96)fly(62,34,big,1);
  else if(f<103)lower=spring((f-96)/7,0,12,7*v2,0);
  else lower=12*(1-S(103/n,117/n))-1.75*hold(110/n,119/n,119/n,1);
  beat=hold(.128,.265,.294,.433)-hold(.442,.579,.635,.806);
  lean=2.1*beat;headAngle=-4*beat;
  ears=7*beat*beat-5*hold(.31,.394,.404,.485)-6*hold(.695,.782,.802,.881);
  nod=points([[0,0],[.118,.18],[.267,-.12],[.423,.24],[.612,-.18],[.795,.23],[.904,-.045],[1,0]]);
  smile=hold(.144,.222,.751,.873);
 }else if(i===18){
  // Each half-cycle has a brief double-support interval. Weight leads
  // the free foot, and the head settles slightly after the hips.
  const theta=4*Math.PI*t;
  const sway=Math.sin(theta),accent=Math.sin(theta/2);
  const phase=sat(((theta/Math.PI)%1-.115)/.79);
  const lift=Math.sin(phase*Math.PI)**2;
  beat=Math.sin(theta-.18);
  shift=10.5*Math.sin(theta+.18);
  lean=3.4*Math.sin(theta+.04);headAngle=-8.7*Math.sin(theta-.32);
  lower=4.2*Math.cos(2*theta-.21)-.9;
  nod=.065*Math.cos(2*theta-.62);
  ears=3.5*Math.sin(2*theta-.78);
  step={side:sway>0?-1:1,clearance:(15+2*accent)*lift,depth:0,
        roll:(10-4*Math.cos(Math.PI*phase))*lift,inset:-4.8*lift};
  smile=hold(.036,.125,.79,.9);
 }else if(i===19){
  // Two compact fist pumps with the other hoof held against the chest.
  raise=hold(.024,.183,.725,.947);
  beat=hold(.153,.253,.297,.398)+hold(.405,.532,.626,.797);
  lean=-3*beat;shift=-4*beat;headAngle=7*beat;
  lower=5*raise-11*beat;nod=.27*raise-.52*beat;
  smile=hold(.419,.485,.641,.751);ears=-6*beat;
 }else if(i===20){
  // Short, diminishing shakes; the hands stay low.
  turn=points([[0,0],[.155,1],[.318,-1],[.473,.92],[.633,-.75],[.795,.22],[.943,0]]);
  look=turn;lean=-1.65*turn;headAngle=3.2*turn;shift=-2*turn;
  shut=hold(.066,.148,.663,.797);nod=.34*shut;ears=4.5*shut;
 }else if(i===21){
  raise=points([[0,0],[.069,-.08],[.188,1],[.286,.87],[.39,.95],[.563,.53],[.795,0]]);
  beat=hold(.102,.182,.475,.75);
  wide=.23*beat;nod=-.37*raise;lower=-9*raise+6*hold(.62,.764,.769,.901);
  headAngle=3.4*raise;ears=-17*beat+7*hold(.34,.45,.48,.57);
  blink=hold(.541,.572,.599,.64)+hold(.705,.733,.749,.79);
 }else if(i===22){
  raise=hold(.047,.336,.651,.939);
  const sigh=hold(.312,.449,.49,.685);
  ears=18*hold(.108,.39,.673,.94);
  nod=.68*raise+.24*sigh;lower=7*raise+3*sigh;
  lean=1.9*raise;headAngle=5*raise;shift=1.7*raise;
  gazeY=5*raise;shut=hold(.252,.334,.61,.765);
 }else if(i===23){
  raise=hold(.087,.277,.584,.828);
  beat=hold(.327,.415,.464,.58);
  lean=-1.7*raise;headAngle=-11*raise+5*beat;shift=-2*raise;
  lower=-4*raise+3*beat;nod=.21*raise;gazeY=-3*raise;
  ears=-5*raise;blink=hold(.62,.65,.672,.72);
 }else if(i===24){
  // Present the call to action on the right, then look back at the user.
  raise=hold(.077,.312,.704,.936);
  turn=-.95*hold(.066,.229,.483,.678);
  look=-hold(.022,.122,.458,.589);
  lean=4.35*raise;shift=6*raise;headAngle=-7*raise;
  beat=hold(.34,.436,.488,.588);
  nod=.18*beat;smile=hold(.568,.654,.754,.838);
 }else if(i===25){
  raise=hold(.023,.178,.767,.951);
  beat=hold(.208,.308,.34,.46)+hold(.498,.596,.638,.764);
  turn=-.46*raise;lean=4*raise+1.4*beat;shift=4*raise;
  nod=.36*raise+.36*beat;lower=8*beat;gazeY=1.7*raise;
  headAngle=4*raise;look=-raise;blink=hold(.81,.838,.85,.898);
 }else if(i===26){
  raise=hold(.04,.236,.781,.956);
  beat=hold(.197,.28,.306,.402)+hold(.411,.493,.524,.603)+.83*hold(.61,.687,.713,.804);
  shift=-6*raise;lean=-4*raise;headAngle=-6*raise+2*beat;
  nod=.24*beat;lower=3*beat;smile=hold(.173,.261,.686,.833);
 }else if(i===27){
  // One full breath. The shoulders follow the inhale; the exhale is longer.
  raise=hold(.045,.402,.474,.943);
  shut=hold(.024,.121,.836,.957);
  lower=-7*raise+4*hold(.65,.849,.883,.992);
  nod=-.31*raise+.18*hold(.694,.837,.862,.974);
  ears=-5*raise;
 }
 const breath=(1-Math.cos(2*Math.PI*t))*.65*(1-air);
 out.pelvis={y:447-57*air+lower};
 out.torso={x:shift,rotation:lean};
 out.head={rotation:headAngle,x:-6*turn,y:-92+nod*20+breath};
 out.face={x:-18*turn,scaleX:1-.055*Math.abs(turn),y:-43*unit+nod*6};
 // Let cheeks follow the eyes into a smile and settle just after it.
 const cheekLift=i===0?hold(.18,.266,.505,.61):i===3?hold(.187,.257,.69,.78):i===4?hold(.286,.383,.64,.75):i===8?smile:i===9?cover:i>=12?Math.max(wink,smile):0;
 const glance=i===1?hold(.042,.149,.338,.491)-hold(.49,.565,.73,.902):-1.45*look;
 out.shadow={scaleX:1-.18*air,scaleY:1-.17*air,opacity:.13-.057*air};
 out.contact={opacity:1-sat(air*2.5)};
 const leg=i===11?{side:1,clearance:24*balance,depth:0,roll:19*balance+4*wobble,inset:-11*balance}:step||walk;
 const flanks=bodyPose(out,lean,shift,lower,air,flight,leg,hop);
 both((s,d)=>{
  let a=21.7,b=-5,gesture;
  if(i===0&&d===1){
   // Wave at the elbow while keeping the shoulder steady.
   const wave=points([[0,0],[.14,0],[.252,1],[.365,-.82],[.456,.93],[.569,-.76],[.666,.67],[.794,0]]);
   a+=65*raise+4*wave;
   b+=17*raise+14*wave;
  }else if(i===0){
   a-=5*hold(.104,.291,.726,.925);
  }else if(i===1){
   a+=d*lean*.85;
  }else if(i===3){
   const lag=d===1?.012:0;
   const up=hold(.135+lag,.337+lag,.566+lag,.829+lag);
   a+=71*up-6*hold(.028,.129,.135,.241);
   b+=22*up;
  }else if(i===2){
   const bow=hold(.026,.21,.69,.888);
   a-=45*bow;b-=13*bow;
  }else if(i===4){
   const lag=d===1?.019:0;
   const ready=hold(.071+lag,.29+lag,.688+lag,.904+lag);
   gesture={ready,contact:ready,follow:ready};
  }else if(i===5){
   a-=2*nod;
  }else if(i===6){
   a-=d*turn*6;
  }else if(i===7){
   const swing=-d*walk.arm;
   a-=20*swing+10*swing*swing;
   b-=11*swing;
  }else if(i===8){
   const delay=d===1?.009:0;
   const ready=hold(.012+delay,.196+delay,.768+delay,.965+delay);
   gesture={ready,contact:clap,follow:clap};
  }else if(i===9){
   const lag=d===1?.014:0;
   const reach=hold(.074+lag,.294+lag,.719+lag,.94+lag);
   gesture={ready:Math.min(1,reach/.38),turn:sat((reach-.38)/.62),peekPose:true,peek,d};
  }else if(i===10){
   const lag=d===1?.026:0;
   const up=hold(.112+lag,.34+lag,.709+lag,.913+lag);
   a+=(70-1.2*d*lean)*up-5*hold(.009,.087,.12,.22);
   b+=20*up;
  }else if(i===11){
   a+=48*raise-11*d*wobble;
   b+=10*raise-5*d*wobble;
  }else if(i===12){
   if(d===-1)gesture={ready:raise,contact:.6*raise,follow:.5*raise};
   else a+=3*beat-3*raise;
  }else if(i===13&&d===1){
   const reach=(.626+.054*beat)*raise;
   gesture={ready:Math.min(1,reach/.38),turn:sat((reach-.38)/.62),peekPose:true,d};
  }else if(i===13){
   gesture={ready:raise,contact:.74*raise,follow:.67*raise};
  }else if(i===14){
   a-=15*raise;
  }else if(i===15){
   a-= (7+8*d)*raise;
  }else if(i===16&&d===-1){
   const reach=.66*raise;
   gesture={ready:Math.min(1,reach/.38),turn:sat((reach-.38)/.62),peekPose:true,d};
  }else if(i===16){
   a+=30*raise;b+=5*raise;
  }else if(i===17){
   const sweep=points([[0,0],[.085,-.10],[.25,.72],[.391,.31],[.573,1],[.815,-.024],[1,0]]);
   a+=48*sweep+9*d*beat;
   b+=17*sweep+5*d*beat;
  }else if(i===18){
   const accent=1+.075*Math.sin(2*Math.PI*t);
   a+=30+23*d*beat*accent;
   b+=7+13*d*beat;
  }else if(i===19&&d===1){
   a+=11*raise+53*beat;b+=19*beat;
  }else if(i===19){
   gesture={ready:raise,contact:raise*.75,follow:raise*.84};
  }else if(i===20){
   gesture={ready:hold(.066,.217,.696,.913),contact:.61,follow:.54};
  }else if(i===21){
   a+=47*raise;b+=13*raise;
  }else if(i===22){
   a-=21*raise;b-=5*raise;
  }else if(i===23){
   a+=(52-5*d)*raise-6*beat;b+=15*raise;
  }else if(i===24&&d===1){
   a+=61*raise+4*beat;b+=16*raise+2*beat;
  }else if(i===24){
   gesture={ready:hold(.125,.304,.635,.884),contact:.81,follow:.72};
  }else if(i===25&&d===1){
   a+=34*raise-25*beat;b-=7*raise+6*beat;
  }else if(i===25){
   a+=9*raise;
  }else if(i===26&&d===-1){
   a+=57*raise-20*beat;b+=12*raise-10*beat;
  }else if(i===26){
   gesture={ready:raise,contact:.79,follow:.61};
  }else if(i===27){
   a+=42*raise;b+=13*raise;
  }
  arms[s]={a,b,flank:flanks[s],depth:walk?-d*walk.hand:0,gesture};
  // Pivot the existing ear artwork at its root, just inside the head.
  const earAngle=ears+(i===15?d*(-4*raise-5*beat):0);
  out['earPivot'+s]={rotation:-earAngle};
  out['Cheek'+s]={y:fy(cheeks[s][1])-(i===3?8:5)*cheekLift,x:fx(cheeks[s][0])-d*1.6*cheekLift};
  // Use the existing lids and smile paths. Narrow before the change
  // of expression, then let the curved lid ease into its final height.
  const closure=Math.max(d===-1?wink:0,smile,i===9&&d===1?shut*(1-peek):shut,blink);
  const arc=closure>=.775?1:0;
  const happy=i===0||i===3||i===4||i===8||wink>0||smile>0;
  const curve=sat((closure-.765)/.235);
  const squeeze=sat(closure/.765);
  out['eyeAnchor'+s]={x:fx(eyes[s][0])+2.4*glance,y:fy(eyes[s][1])+gazeY-1.9*smile+1.5*shut-1.4*Math.abs(glance)};
  out['eye'+s]={scaleY:(1-.846*squeeze)*(1+wide*.52),scaleX:(1+.19*squeeze*squeeze)*(1+wide),opacity:1-arc};
  out['cheerEye'+s]={opacity:i===3?arc:0,scaleY:.48+.52*curve};
  out['smileEye'+s]={opacity:happy&&i!==3?arc:0,scaleY:.55+.45*curve};
  out['shut'+s]={opacity:happy?0:arc};
 });
 return {out,arms};
}
// Bake a short overlap between shoulder and elbow at 60 fps. Sample around
// the loop so walking and dancing have the same timing across the seam.
let cycle;
function frame(i,f,n){
 if(cycle?.i!==i||cycle.n!==n){
  cycle={i,n,poses:Array.from({length:n+1},(_,k)=>pose(i,k,n))};
 }
 const {out,arms}=cycle.poses[f];
 both(s=>{
  const at=k=>cycle.poses[(f+k+n)%n].arms[s];
  const {a,b,depth,gesture}=arms[s];
  if(gesture){
   // Keep hand contacts exact. Let the elbow start to fold just before
   // the hands meet, including the release between consecutive claps.
   const fold={...gesture};
   if(!fold.peekPose)fold.follow=.55*gesture.follow+.45*at(2).gesture.follow;
   arm(out,s,a,b,depth,fold,0);
   return;
  }
  const avg=(key,k)=>(at(k-2)[key]+4*at(k-1)[key]+6*at(k)[key]+4*at(k+1)[key]+at(k+2)[key])/16;
  const upper=avg('a',0),lead=.55*(avg('a',1)-upper);
  // Cap the angular follow-through during quick reversals. There is no
  // spring, scale change or independent wrist translation.
  const lag=7*Math.tanh((.8*(avg('a',-2)-upper)-lead)/7);
  const shoulder=upper+lead;
  const bend=avg('b',-2)+lag;
  const rise=sat((shoulder-23)/70);
  arm(out,s,shoulder,bend,depth,null,rise*rise*(3-2*rise),arms[s].flank);
 });
 return out;
}
for(const [id,props] of Object.entries(frame(0,0,180)))if(!id.includes('#p'))Object.assign([...root.groups,...root.shapes].find(s=>s.id===id),props);
for(const [i,[name,duration]] of clips.entries()){
 const tracks=[],frames=Array.from({length:duration+1},(_,f)=>frame(i,f,duration));
 for(const [target,fields] of Object.entries(frames[0])){
  // The rear arm layer is only used in the walking cycle.
  if(i!==7 && /^(armback|wristback|pivotback|hingeback)/.test(target))continue;
  // Forearm paths are emitted only for gestures that cross the face.
  for(const property of Object.keys(fields)){
   let keys=frames.map((k,frame)=>({frame,value:R(k[target][property])}));
   if(/^(armSide|wrist|peekSide|pivot)/.test(target)&&property==='opacity'){
    // A held key prevents semi-transparent hands on subframes.
    keys=keys.filter((k,j)=>!j||keys[j-1].value!==k.value);
    tracks.push({target,property,keyframes:keys.map(k=>({...k,easing:'hold'}))});
    continue;
   }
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
