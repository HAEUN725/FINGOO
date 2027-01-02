import {follow} from './follow.mjs';
import {makeSpecials} from './specials.mjs';
import {makeCollection,cloth,legwear,footwear} from './collection.mjs';
import {makeGacha} from './gacha.mjs';
// Front-view adaptations of the eight approved outfits in 11 colors each, in native Rive units.
// Each output has its own 28 timelines and can run without the viewer.

// Color order, fabrics, accessories and original selections from the v9 SVG sheet.
const colors=['갈색 검정 남색 녹색 베이지 보라 와인 핑크 하늘색 회색 흰색','갈색 검정 남색 녹색 베이지 보라 와인 핑크 하늘색 회색 흰색','갈색 검정 남색 노랑 녹색 베이지 보라 빨강 핑크 하늘색 흰색','검정 남색 노랑 녹색 베이지 보라 빨강 핑크 하늘색 회색 흰색'].map(x=>x.split(' '))
const palette=[
['704535 303034 303f5d 2b5045 d0b59b b59add 873a44 f9a3ae 9fc4eb 6d6e76 f8f0e2','584135 48474d 424e69 355349 bfa78b ab94d0 833944 f2aab5 95b5dc 464952 e6dace','805037 353637 394f7e 526957 c59971 9767af 85303a ee899a 7aaada 696a6c e5d4bd','966956 282b32 233866 4b8776 613629 9372cb d94051 f07c9c 589be3 737788 d8cdb7'],
['76503c 3b3a3c 354562 648265 c9ab88 a080c6 773540 f996a3 83b9e6 616267 f5ecdc','674232 303034 303b54 617b63 c2a27c 9e7cc4 6b2f39 eb8791 76ace0 535359 eee2d2','774930 333235 273e5f 416049 ca9e6c 8e60af 8a2936 e87e91 65ace5 56575b e9d8bf','745042 383739 244879 507261 d6b790 b190e1 9a3242 fa849f 80bfee 888c97 f3e7d8'],
['ac5937 464548 2b437a ffdb55 97d979 ffd2ab c693ff ff575e ff9ca6 73c6ff fff0d9','d89971 37363a 334c8d ffd94c 9eda70 ffcea1 c584fa f43e48 ff91b5 93cfff f9e7d5','b96436 3f3d42 3459b1 ffd13c 8fd45d fec69c b569ee f95061 ff8d99 56adfb f8e8d8','b86745 49484b 32477b ffda53 8cce70 ffe0c1 b881ff ff4953 ff9ca6 73b6ff fff0df'],
['313135 22456a ffda58 236349 e4c8a3 d1a2f8 e93239 ff9fb3 97d1fc d0cfd0 fff0d8','2b2b30 253e64 ffca41 286a46 e1bf91 c38af4 e82f38 ff91aa 89c0f6 c8c6c5 f8e9d2','35333b 335279 ffd149 2b7556 ca9663 be82ff f24549 ff9ab0 73bdfd b7bbbd e8daca','323236 1c3b67 ffd455 1b6847 e3c297 bf94ec d92831 ff91a4 76b1f7 96959c f9efdd']
].map(k=>k.map(str=>str.split(' ').map(c=>'#'+c)))
const financeColors=['#292f3b','#304561','#e8bb4f','#216457','#c6a98b','#8774b0','#a73646','#e48f9f','#648dc1','#83909d','#ece8df'];
const chosen=[2,1,8,2,3,10,0,0,1,8,3,7,3,6,8,4,10,6,2,5,3];
const slugs={'갈색':'brown','검정':'black','남색':'navy','녹색':'green','베이지':'beige','보라':'purple','와인':'wine','핑크':'pink','하늘색':'sky','회색':'gray','흰색':'white','노랑':'yellow','빨강':'red'};
export const outfits=[['base','기본'],['bluechip','우량주 수집가 핀구'],['broker','증권맨 핀구'],['moon','달나라 핀구'],['hold','존버 핀구'],['turtle','거북이 핀구'],['cut','칼손절러 핀구'],['ant','개미 투자자 핀구'],['beast','야수 트레이더 핀구'],['vault','금고지기 핀구'],['market','시황 캐스터 핀구'],['dividend','배당 부자 핀구'],
 ['saver','저축왕 핀구'],['compound','복리 농부 핀구'],['racer','상한가 레이서 핀구'],
 ['whale','고래 투자자 핀구'],['detective','자산 탐정 핀구'],
 ['luckycat','복냥이 핀구'],['orbit','떡상 우주인 핀구'],['courier','배당 배달부 핀구'],
 ['diamond','다이아손 핀구'],['dragon','재물룡 핀구']];
const W='#fffdf8',jade='#62e3b1',night='#222b40',green='#52816e';
function mix(x,y,t){return '#'+[1,3,5].map(i=>Math.round(parseInt(x.slice(i,i+2),16)*(1-t)+parseInt(y.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')}
const D=(c,t=.16)=>mix(c,'#10182c',t),L=(c,t=.13)=>mix(c,'#fffcf7',t);
const carry=new Set([0,1,5,6,7,12,13,14,15,18,19,22,24,25]);
const two=new Set([1,5,6,7,12,14,15,18,22]);
export function dress(k,{root,group,path,oval,line},i=chosen[k-1],bottom=k,bi=chosen[bottom-1]){
 const [school,biz,pj,cas,turtle,cut,ant,wild]=Array.from({length:8},(_,i)=>k===i+1);
 const hoodie=k>=4,white=i===10,zip=cut||wild,original=i===chosen[k-1];
 const [fabric,t,sh,a]=palette[Math.min(k-1,3)].map(row=>row[i]);
 const j=k>=12?cloth(k,i):k>=9?financeColors[i]:cut&&white?'#f7f8f7':fabric,cap=cut?'#8ad8c4':a;
 const pants=k>=12?legwear(k,j):k>=9?D(j,k===10?.44:.2):turtle||wild?'#29364e':cut?'#93dfce':t;
 const shoe=k>=12?footwear(k,j):k>=9?D(j,.67):wild?'#272836':turtle?L(j,.18):cut?W:sh;
 const piping=white?D(j,.35):W,contrast=[2,4,8,9,10].includes(i)?night:W;
 const accent=contrast===night?'#16795f':jade;
 const monogram=white?night:W;
 const dark=D(j,white?.17:.26),light=L(j,.07),stitch=cut&&white?'#bacacb':D(j,.43);
 root.tones={fabric:j,dark,light,edge: white?'#cad8d6':D(j,.19),trim:k>=12?'#fff3db':k===9?'#edc875':k===10?W:k===11?'#e6d8bd':school||pj?piping:biz?W:wild?accent:D(j,.17),accent};
 root.tones.band=({9:'#22334a',11:'#fff2d3',13:'#f8dba7',14:night,16:'#694535',17:'#c8433b',18:night,19:'#30568d',20:'#fff1d4',21:'#163f47'})[k]||D(j,.23);
 root.tones.braid=({9:'#eec36b',11:'#c18a46',13:'#c6874a',16:'#dbb475',17:'#f8ca70',20:'#ecb54c',21:'#f2bd55'})[k]||root.tones.trim;
 const byId=id=>root.shapes.find(s=>s.id===id);
 const fill=(id,color)=>byId(id).fill={color};
 const slot=(id,fn)=>{
  const n=root.shapes.length;fn();
  const shapes=root.shapes.splice(n);
  const i=root.shapes.findIndex(s=>s.id===id);if(i<0)throw Error(id);
  root.shapes.splice(i,0,...shapes);
 };
 let serial=0, section='top';
 const uid=()=>section+'_'+(++serial);
 const P=(p,d,c)=>path(uid(),p,d,c);
 const E=(p,x,y,w,h,c)=>oval(uid(),p,x,y,w,h,c);
 const S=(p,d,c,w=2)=>{for(const part of d.split('M').slice(1))line(uid(),p,'M'+part,c,w)};
 const G=(p,x=0,y=0,sx=1,sy=sx,rotation=0)=>group(uid(),p,x,y,{scaleX:sx,scaleY:sy,rotation});
 const pair=(parent,fn)=>{for(const d of [-1,1])fn(G(parent,0,0,d,1),d)};
 function R(p,x,y,w,h,r,c){const u=x+w,v=y+h;r=Math.min(w/2,h/2,r);
  P(p,`M${x+r} ${y}L${u-r} ${y}Q${u} ${y} ${u} ${y+r}L${u} ${v-r}Q${u} ${v} ${u-r} ${v}L${x+r} ${v}Q${x} ${v} ${x} ${v-r}L${x} ${y+r}Q${x} ${y} ${x+r} ${y}Z`,c)
 }
 function letterF(p,c){P(p,'M0 0L30 0L30 11L23 11L23 7L12 7L12 15L24 15L24 22L12 22L12 28L17 28L17 35L0 35L0 28L4 28L4 7L0 7Z',c)}
 function arrow(p,c){S(p,'M0 9.5L5.7 4.1L10.3 7.1L16.6 1.2',c,2.15);P(p,'M12.3 .35L18.45 -.55L17.8 5.6Z',c)}
 function bull(p,c,bg){
  P(p,'M-.7 -.5Q.4 4 5.6 3Q10 1.8 14.4 3Q19.6 4 20.7 -.5Q22.1 5 16.4 6Q19 6.5 21.5 6Q20.8 9.5 16 9.3L14 15Q14 18 10 18Q6 18 6 15L4 9.3Q-.8 9.5 -1.5 6L3.6 6Q-2 5 -.7 -.5Z',c);
  pair(G(p,10,0),q=>{S(q,'M2.5 9L4.2 8',bg,1.35);E(q,1.65,14.4,1.2,1.55,bg)})
 }
 // The white fabric needs a quiet edge against the player's pale canvas.
 const fabricEdge={color:white?'#cad8d6':D(j,.19),thickness:2.15,cap:'round',join:'round'};
 const special=k>8?(k>=17?makeSpecials:k>=12?makeCollection:makeGacha)(k,{P,S,E,R,G,pair,j,cap,D,L,sway:follow(root,G)}):null;
 const sides=['L','R'];
 section='back'; if(special)slot('armbackL',()=>special.back('torso')); if(turtle)slot('armbackL',()=>{
  const q=G('torso',-57,-34);
  E(q,0,0,167,148,'#315947');E(q,0,0,157,140,'#648f51');
  P(q,'M-76 -12L-60 -34L-38 -34L-24 -9L-40 18L-68 17Z','#94c067');
  P(q,'M-67 24L-39 24L-28 51L-40 58Q-58 48 -67 24Z','#86b65b');
  P(q,'M-55 -39L-36 -57L-8 -42L-28 -20Z','#acd37b');
  E(q,22,0,146,142,'#335949');E(q,23,0,137,138,'#add182')
 });
 for(const s of sides) {   for(const pref of ['arm','forearm','armback'])fill(pref+s,pref==='armback'?dark:j); }
  root.shapes=root.shapes.filter(s=>!['Belly','bootL','bootR','soleL','soleR'].includes(s.id));
 slot('armL',()=>{
 ((k,i)=>{
  const [school,biz,pj,cas,turtle,cut,ant,wild]=Array.from({length:8},(_,i)=>k===i+1);
 const hoodie=k>=4,white=i===10,zip=cut||wild,original=i===chosen[k-1];
 const [fabric,t,sh,a]=palette[Math.min(k-1,3)].map(row=>row[i]);
 const j=k>=12?cloth(k,i):k>=9?financeColors[i]:cut&&white?'#f7f8f7':fabric,cap=cut?'#8ad8c4':a;
 const pants=k>=12?legwear(k,j):k>=9?D(j,k===10?.44:.2):turtle||wild?'#29364e':cut?'#93dfce':t;
 const shoe=k>=12?footwear(k,j):k>=9?D(j,.67):wild?'#272836':turtle?L(j,.18):cut?W:sh;
 const piping=white?D(j,.35):W,contrast=[2,4,8,9,10].includes(i)?night:W;
 const accent=contrast===night?'#16795f':jade;
 const monogram=white?night:W;
 const dark=D(j,white?.17:.26),light=L(j,.07),stitch=cut&&white?'#bacacb':D(j,.43);
  fill('silhouette',pants);
 for(const s of sides){
  fill('sidePlane'+s,D(pants,s==='L'?.19:.09));
 }
   for(const s of sides){
   const q='foot'+s; section='bottom';
   if(k>=9)S(q,'M2 -22L2 -4',D(pants,.25),1.7);
   if(school){
    for(const x of [-18,-4,10,23])R(q,x,-22,4,24,1,L(pants,.10));
    for(const y of [-15,-6])R(q,-28,y,56,3,1,D(pants,.28));
   }
   if(pj)R(q,-28,-15,56,4,1,original?'#ffcad7':L(pants,.48));
   if(biz||wild)S(q,'M1 -22L1 2',D(pants,.25),1.5);
   section='shoes'; const sneaker=cas||turtle||cut||ant;
   if(k>=17){
    const base=k===20||k===21?'#d4a058':k===18?'#324355':'#e3d4b9';
    R(q,-31,3,62,27,10,base);
    R(q,-31,-7,62,31,12,shoe);
    P(q,'M-30 6Q0 11 30 6L30 12Q0 17 -30 12Z',k===20||k===21?'#f5cf7a':'#fff5de');
    if(k===17){
     R(q,-24,-3,48,8,4,'#b64642');
     for(const x of [-11,0,11])E(q,x,13,7,8,'#dc9665')
    }else if(k===18){
     R(q,-18,-5,36,8,3,'#324355');
     for(const x of [-10,0,10])R(q,x-2,11,4,10,2,D(shoe,.29))
    }else if(k===19){
     P(q,'M-28 3L-21 -6L16 -6L28 3Q0 8 -28 3Z','#355482');
     S(q,'M-9 -2L0 2L9 -2','#fff4da',3.5)
    }else if(k===21){
     P(q,'M-29 5Q-19 -6 -10 4Q0 13 10 4Q19 -6 29 5Q29 15 0 15Q-29 15 -29 5Z','#174854');
     S(q,'M-24 5Q-20 1 -11 8Q0 16 11 8Q20 1 24 5','#eab756',3.5)
    }else if(k===20){
     R(q,-24,-3,48,7,3,'#4a396e');
     P(q,'M0 -9L10 1L0 11L-10 1Z','#94e0ee');
     P(q,'M0 -9L10 1L0 1Z','#469ec7')
    }
   }else if(k>=12){
    const sole=k===13||k===16?D(shoe,.48):'#f7efda';
    R(q,-30,-3,60,33,11,k===13||k===16?sole:'#c7c2b5');
    R(q,-30,8,60,19,9,sole);
    P(q,'M-30 17L-29 4Q-28 -9 -15 -9L14 -9Q29 -8 30 12L30 17Q0 20 -30 17Z',shoe);
    if(k===13||k===16){
     S(q,'M-23 6Q0 -1 23 6',D(shoe,.26),4);
     S(q,'M-10 -4L10 -4',k===13?'#dda564':'#b68861',3.5)
    }else{
     S(q,'M-9 -2L9 -2M-9 4L9 4',sole,3.5)
    }
   }else if(sneaker){
    R(q,-30,-5,62,35,10,'#c3c6c7');R(q,-29,6,60,21,8,W);
    P(q,'M-29 16L-28 -1Q-28 -9 -19 -9L16 -9Q22 -9 23 0Q32 6 31 16Z',cas||cut?'#fdfbf7':shoe);
    P(q,'M-29 16L-28 -3Q-28 -9 -21 -9L-10 -9L-21 16Z',cut?cap:cas?shoe:D(shoe,.21));
    P(q,'M-3 16Q2 3 14 3Q29 3 31 16Z',W);
    S(q,'M-6 -3L13 -3M-5 2L15 2',cut?'#8ad8c4':cas?(original?'#eeb939':D(shoe,.08)):white?D(shoe,.24):W,3);
    S(q,'M-29 17L30 17','#d8d8d3',1.7);
    if(ant)S(q,'M-19 7L-14 11L-8 3',accent,3)
   }else{
    R(q,-29,-4,59,34,10,D(shoe,pj?.18:.39));
    R(q,-29,-7,59,31,12,shoe);
    P(q,'M-29 15C-29 0 29 0 30 15Q30 23 15 23L-15 23Q-29 23 -29 15Z',L(shoe,.08));
    if(k>=9){
     if(k===10){
      S(q,'M-26 20Q0 23 27 20','#e1e6eb',4);
      S(q,'M-16 1Q0 -2 16 1',L(j,.3),5)
     }else{
      R(q,-23,-2,46,9,4,D(shoe,.33));
      R(q,-9,-4,18,12,3,'#e2ad59');R(q,-5,-1,10,6,1,shoe)
     }
    }
    else if(pj)P(q,'M-22 17Q0 6 24 17Q15 23 -1 23Q-16 23 -22 17Z',D(shoe,.12));
    else{E(q,13,14,14,6,L(shoe,.22));S(q,'M-9 -2L9 -2M-11 3L11 3',school?(white?D(shoe,.42):L(shoe,.55)):D(shoe,.34),2.8)}
   }
  }
 })(bottom,bi);
   section='top'; const b='torso';
  // Shoulder cover and front hem follow the same trunk pivot as both arms.
  P(b,'M-41 -110L41 -110Q84 -75 81 3Q81 16 65 18Q0 24 -65 18Q-81 17 -81 3Q-84 -75 -41 -110Z',dark);
  if(cut)root.shapes.at(-1).stroke=fabricEdge;
  // Start the side shade below the moving sleeve seam.
  P(b,'M-39 -108L40 -108Q80 -76 79 1Q79 15 64 15Q2 21 -53 14Q-68 12 -66 -12C-66 -46 -78 -74 -39 -108Z',j);
  if(special){
   pair(b,t=>{
    P(t,'M47 -87Q77 -66 78 -9L69 9Q58 6 59 -17Q60 -49 47 -87Z',D(j,.13));
    P(t,'M56 -10Q68 -12 77 -22Q73 -10 56 -10Z',D(j,.22))
   });
   special.jacket(b)
  }else if(!hoodie&&!pj){
   P(b,'M-40 -91L40 -91L0 -37Z',W);
   const tie=school?['#ad4037','#b32b3f','#c83b36','#28604d','#9a6d41','#714f96','#722236','#df7383','#578ece','#323643','#aa8960'][i]:original?'#222328':D(j,white?.44:.37);
   P(b,'M-5 -71L5 -71L10 -50L0 -37L-10 -50Z',tie);P(b,'M-12 -79L12 -79L5 -65L-5 -65Z',D(tie,.09));
   pair(b,q=>{
    P(q,'M0 -77L33 -87L23 -57Z','#dbdfe1');P(q,'M0 -77L33 -87L23 -61Z',W);
    P(q,'M35 -88L0 -36L50 -65L40 -71L54 -76L49 -86Z',L(j,.08));
    S(q,'M49 -86L54 -76L40 -71L50 -65L0 -36',school?piping:stitch,school?2.75:2.1);
    if(school){R(q,21,-21,26,13,3,D(j,.21));R(q,21,-21,26,4,1,L(j,.12))}
   });
   S(b,'M0 -36Q-5 -19 0 13',stitch,2);
   E(b,6,-21,9,9,school?piping:stitch);
   if(school)E(b,6,-2,9,9,piping);
   else{R(b,23,-40,27,12,2,'#bb7a21');R(b,23,-40,27,10,2,'#ffcc54');P(b,'M26 -39L41 -39L34 -33L26 -33Z','#ffe3a0')}
  }else if(pj){
   P(b,'M-34 -86L34 -86L0 -56Z',D(j,.15));
   pair(b,q=>{P(q,'M0 -56L28 -89L49 -88Q60 -68 34 -68Q31 -57 0 -56Z',L(j,.14));
    S(q,'M49 -88Q60 -68 34 -68Q31 -57 0 -56',piping,3.6)});
   S(b,'M0 -56Q-7 -47 -5 18M-74 3Q0 14 74 3',piping,3.3);
   for(const y of [-42,-22,-3]){E(b,8,y+2,10,10,D(j,.17));E(b,8,y,9,9,piping)}
   P(b,'M26 -45L53 -45L53 -26Q40 -15 26 -26Z',D(j,.08));S(b,'M26 -45L53 -45',piping,3)
  }else{
   P(b,'M-80 0Q0 11 80 0L79 9Q78 19 60 19Q0 24 -60 19Q-79 18 -80 8Z',D(j,.1));
   S(b,'M-78 2Q0 12 78 2',D(j,.21),2);
   P(b,'M-51 -91L51 -91L0 -55Z','#aededb');
   pair(b,q=>{
    P(q,'M0 -55Q23 -69 47 -67Q58 -66 54 -89L30 -87Z',dark);
    P(q,'M0 -58Q18 -73 46 -73Q56 -73 54 -88L31 -87Z',L(j,.12));
    section='back'; if(special)slot('armbackL',()=>special.back('torso')); if(turtle)S(q,'M39 -83Q54 -68 51 -29',original?'#153d33':D(j,.46),10);
    section='top'; if(cas||turtle){S(q,'M18 -67L18 -41',D(j,.19),6);S(q,'M18 -67L18 -43',piping,3.5);E(q,18,-42,8,8,piping)}
   });
   if(zip){S(b,'M0 -56L0 19',stitch,3);R(b,-3,-55,6,13,2,'#abafae');R(b,-1.5,-51,3,4,1,D(j,.2))}
   if(cas){
    P(b,'M-28 -34L28 -34Q31 -20 44 -15L44 2Q0 7 -44 2L-44 -15Q-31 -20 -28 -34Z',D(j,.17));
    P(b,'M-26 -32L26 -32Q29 -19 41 -14L41 0Q0 4 -41 0L-41 -14Q-29 -19 -26 -32Z',L(j,.14));letterF(G(b,29,-62,.58),monogram)
   }
   if(turtle){
    const q=G(b,0,-17,1.78,1.78,-5);
    pair(q,t=>{P(t,'M5 -3C7 -6 12 -4 12 .1Q12 2.5 6 0ZM5 3Q10 3.7 9 7.1Q7 8.3 4 5.3Z',piping)});
    E(q,0,-6.65,5,5.5,piping);P(q,'M-5.5 1C-5.5 -6.5 5.5 -6.5 5.5 1Q5.5 5.1 0 7.3Q-5.5 5.1 -5.5 1Z',piping);
    S(q,'M0 -4.7L0 -1.5L-2.6 .2L-2.3 3L0 4.5L2.3 3L2.6 .2L0 -1.5M-2.6 .2L-5.5 -.4M2.6 .2L5.5 -.4M-2.3 3L-4 5M2.3 3L4 5',j,.84)
   }
   if(cut){
    S(b,'M12 -26Q30 -25 49 -29L49 -12Q34 -7 13 -7Z',stitch,1.8);
    const q=G(b,13,-48,1.55,1.55,-4);
    P(q,'M14.9 .4L22 -2.4L20.2 4.1L17.9 2.1L20.5 -.9L17.1 1.4Z',accent)
   }
   if(ant){
    const q=G(b,-39,-36,1.78,1.78,-3);
    arrow(G(q,28,1,.94),accent)
   }
   if(wild){bull(G(b,15,-48,1.35),accent,j);S(b,'M-5 14L5 14',accent,2.8)}
  }
 });
 {
  // Leave room for each neckline at the inside of the shoulder.
  // The outer silhouette, wrist and hand keep their original timing.
  const inset=58;
  function seam(vertex,property,value){
   if(vertex===5){
    if(property==='x')return inset;
    if(property==='inDistance')return Math.min(11,value);
    if(property==='outRotation')return -94;
    if(property==='outDistance')return 9;
   }
   if(vertex===0&&property==='inRotation')return 52;
   if(vertex===0&&property==='inDistance')return 12;
   if(vertex===4&&property==='x')return Math.max(inset,value);
   return value
  }
  root.animations=root.animations.map(c=>({...c,tracks:c.tracks.map(t=>{
   const match=/^arm[LR]#p0_([045])$/.exec(t.target);
   if(!match)return t;
   const keys=t.keyframes.map(k=>({...k,value:seam(+match[1],t.property,k.value)}));
   return {...t,keyframes:keys.every(k=>k.value===keys[0].value)?[keys[0]]:keys}
  })}));
  for(const side of sides){
   const arm=byId('arm'+side);
   arm.points=structuredClone(arm.points);
   arm.points.forEach((p,i)=>{
    p.x=seam(i,'x',p.x);p.y=seam(i,'y',p.y);
    for(const key of ['inRotation','inDistance','outDistance'])p.cubic[key]=seam(i,key,p.cubic[key]);
    p.cubic.rotation=seam(i,'outRotation',p.cubic.rotation);
   });
  }
 }
 // Outline only the part of a pale sleeve visible outside the jacket.
 // Reuse the rear path under the torso, with no palm or cuff attached.
 if(cut){
  for(const s of sides){
   const rear=byId('armback'+s);
   rear.stroke=fabricEdge;
   rear.fill={color:j};
   rear.points=structuredClone(byId('arm'+s).points);
  }
  root.animations=root.animations.map(c=>({...c,tracks:[
   ...c.tracks.map(t=>t.target.startsWith('armSideback')&&t.property==='opacity'?{...t,keyframes:[{frame:0,value:1}]}:t),
   ...c.tracks.filter(t=>/^arm[LR]#p/.test(t.target)).map(t=>({...t,target:t.target.replace('arm','armback')}))
  ]}));
 }
 // Cuffs and hands use the same wrist transform, including the front layer.
 for(const s of sides){
  for(const wrist of ['wrist','cuff','nearHand']){
   const q=wrist+s,trim=k>=12?'#fff3db':k===9?'#edc875':k===10?W:k===11?'#e6d8bd':school||pj?piping:biz?W:wild?accent:D(j,.17);
   const cuff=()=>{
    if(special){
     // Keep the facing and turned edge in the same coordinate space as the hoof.
     const {band,braid}=root.tones;
     P(q,'M-22.5 -16Q0 -10 22.5 -16L22.5 -1Q0 4 -22.5 -1Z',D(j,.35));
     P(q,'M-22.5 -14Q0 -8 22.5 -14L22.5 -3Q0 2 -22.5 -3Z',band);
     P(q,'M-22.5 -13Q0 -7 22.5 -13L22.5 -9Q0 -3 -22.5 -9Z',braid);
     if(k===9||k===14||k===21)P(q,'M-22.5 -6Q0 -1 22.5 -6L22.5 -4Q0 1 -22.5 -4Z',braid);
     return
    }
    P(q,'M-22.5 -8Q0 -3 22.5 -8L22.5 -1Q0 4 -22.5 -1Z',D(j,.18));
    P(q,'M-22.5 -8Q0 -3 22.5 -8L22.5 -4Q0 1 -22.5 -4Z',trim)
   };
   // Match the trim to its hand, including when the head occludes it.
   if(wrist!=='nearHand')slot('chinContact',cuff);
   else cuff();
  }
 }
 section='hat'; if(special){slot('eyeL',()=>special.hat(G('headArt',158,0),k===10?group('hat_band','headArt',158,4):null))}else if(pj||cas||ant){
  // Keep the tips and outer silhouette of the original horns. At the base,
  // thread them through a curved opening between crown and trim.
  const q=G('headArt',158,0);
  const tips=root.shapes.filter(p=>/^hornTip[LR]$/.test(p.id));
  root.shapes=root.shapes.filter(p=>!/^horn(Edge|Tip)?[LR]$/.test(p.id));
  slot('eyeL',()=>{
   if(!pj)E(q,0,106,11,6.5,D(cap,.15));
   P(q,'M-67 161C-59 148 -54 131 -43 121C-32 111 -16 106 0 106C16 106 32 111 43 121C54 131 59 148 67 161Q0 149 -67 161Z',cap);
   P(q,'M-67 161C-59 148 -54 131 -43 121C-32 111 -16 106 0 106C-23 110 -36 134 -39 158Z',D(cap,pj?.085:.115));
   if(!pj){
    pair(q,u=>S(u,'M2 107C23 111 35 131 37 154',D(cap,.16),.95));
    if(cas)letterF(G(q,-8.7,123,.58),monogram);
    else arrow(G(q,-10,120,1.12),accent);
   }
   if(pj){
    // The hanging fold terminates beneath the pompom.
    P(q,'M5 110C22 112 42 128 57 160L49 164Q42 149 25 145Q22 119 5 110Z',D(cap,.14));
    P(q,'M5 110C36 107 57 131 65 158L51 164Q45 151 30 143Q24 119 5 110Z',cap);
   }
   pair(q,(u,d)=>{
    // A narrow fabric lip follows the contact edge on both sides.
    const cloth=d<0?D(cap,pj?.085:.115):cap;
    P(u,'M45 124C34 126 35 138 43 147Q50 155 62 157L55 141Z',D(cloth,.19));
    P(u,'M61 161C78 159 89 155 86 139C84 125 70 108 51 99Q44 95 39 99Q35 102 40 109L47 121Q45 125 39 130C36 138 46 154 61 161Z','#ecd5ab');
    P(u,'M61 159C74 156 85 153 83 141C81 124 66 108 49 98Q40 95 39 101C43 110 50 120 48 124Q46 128 40 131C39 138 48 152 61 159Z','#fcf0d9');
   });
   root.shapes.push(...tips);
   // One shallow contact plane follows the curve across the forehead.
   P(q,'M-67 162Q0 143 67 162L67 169Q67 173 61 172Q0 156 -61 172Q-67 173 -67 169Z','#98cac6');
   if(pj){
    P(q,'M-68 158C-50 139 46 137 66 157Q69 161 67 168Q66 171 58 169C29 162 -29 162 -58 169Q-70 172 -68 158Z','#eedbc0');
    P(q,'M-68 157C-50 136 44 134 65 155Q70 160 66 165Q64 168 56 166C26 159 -26 159 -56 166Q-70 170 -68 157Z','#fff6e3');
    P(q,'M29 137Q48 143 57 157L50 162Q44 150 29 143Z',cap);
    P(q,'M29 142Q47 146 56 161L51 164Q45 151 29 144Z',D(cap,.09));
    E(q,56,164,24,23,'#eedac5');
    E(q,56,162,23,21,'#fff6e5');
   }else{
    P(q,'M-68 157C-44 147 44 147 68 157Q70 161 68 168Q67 171 59 169Q0 153 -59 169Q-70 172 -68 157Z',D(cap,.17));
    P(q,'M-68 156C-48 144 48 144 68 156Q70 160 68 165Q67 168 59 166Q0 150 -59 166Q-70 169 -68 156Z',cap);
    if(cas){
     P(q,'M-50 156C-25 147 25 147 50 156C65 163 65 178 51 175C20 166 -20 166 -51 175C-65 178 -65 163 -50 156Z',D(cap,.20));
     P(q,'M-50 155C-26 146 26 146 50 155C63 160 66 175 52 172C20 163 -20 163 -52 172C-66 175 -63 160 -50 155Z',L(cap,.15));
    }else{
     // Rear opening and strap follow the same arc; the bill is behind the head.
     P(q,'M-18 159C-18 134 18 134 18 159Z',D(cap,.32));
     P(q,'M-15.5 159C-15 138 15 138 15.5 159Z','#adddd8');
     P(q,'M-20 155Q0 153 20 155L20 162Q0 160 -20 162Z',D(cap,.28));
     R(q,-18,154.5,29,6,1.5,L(cap,.15));R(q,9,154,4,7,1,D(cap,.4));
     for(const x of [-13,-8,-3,2])E(q,x,157.5,2.15,2.15,D(cap,.44));
    }
   }
  });
 }
 section='eyes'; if(k===10||k===11)slot('forearmL',()=>special.eyes(G('face',0,-1,1.95))); if(school||wild)slot('forearmL',()=>{
  const q=G('face',0,-1,1.95);
  pair(q,u=>{
   if(school){
    R(u,42,-2.3,10,5,1.5,cap);
    S(u,'M8 0C8 -10 16 -18 26 -18C36 -18 44 -10 44 0C44 10 36 18 26 18C16 18 8 10 8 0',cap,3.35);
    S(u,'M14 -7Q16 -11 20 -12',W,1.6)
   }else{
    P(u,'M5 -8Q24 -19 47 -11L46 -5Q43 13 28 15Q10 17 5 0Z','#192632');
    P(u,'M8 -7Q20 -12 42 -10L21 11Q13 9 9 2Z','#293741');
    P(u,'M25 -9L32 -9L24 0L29 0L17 10L21 2L16 2Z','#fffdf1');R(u,44,-10,7,6,1.6,night)
   }
  });
  S(q,school?'M-8 -1Q0 -6 8 -1':'M-6 -5Q0 -8 6 -5',school?cap:night,school?3.3:4.5)
 });
 section='prop'; if(biz||k>=5){
  // Use a bent, foreshortened sleeve for carrying. On two-hand gestures
  // place the item on the ground so the original contact poses stay intact.
  const hold=group('holding','torso',-54,-84);
  const floor=group('parked','stage',-171,518);
  const dx=wild?9:biz?-62:special?-46:-36;
  const dy=biz?77:wild?58:special?55:56;
  const hand=group('heldItem',hold,dx,dy);
  const anchored=group('support','torso',54,-84);
  slot('chinContact',()=>{
   if(biz){
    // The briefcase handle passes behind both the sleeve and the palm.
    S(hand,'M-18 13L-18 -2Q-18 -10 -10 -10L10 -10Q18 -10 18 -2L18 13',D(cap,.47),7);
    P(hold,'M5 -16Q-58 -4 -83 66L-41 74Q-23 32 -5 9Z',j);
    P(hold,'M-78 53Q-61 64 -35 62L-38 68Q-63 70 -81 59Z',W)
   }else if(special){
    // Close the elbow on the body side of the grip, under the rolled cuff.
    P(hold,'M9 -17C-23 -10 -49 11 -51 52Q-41 78 -16 75Q-4 73 -6 56L-4 5Z',dark);
    P(hold,'M9 -17C-23 -10 -49 10 -51 49Q-40 73 -18 70Q-4 65 -6 52L-7 6Z',j);
   }else if(!wild){
    // The single outside curve wraps from shoulder to elbow to grip.
    if(cut)P(hold,'M5 -18C-34 -12 -77 13 -74 51Q-73 79 -42 73L-26 40L-6 5Z',white?'#d6e0de':D(j,.19));
    P(hold,'M5 -18C-34 -11 -75 14 -72 51Q-71 78 -42 72L-26 40L-4 5Z',j);
    P(hold,'M-72 48Q-66 70 -44 65L-42 72Q-71 78 -72 48Z',dark);
   }else{
    P(hold,'M5 -16C-34 -8 -68 38 -55 64Q-45 84 -11 70L-9 37L-4 16Z',j);
    P(hold,'M-56 51Q-44 71 -15 60L-11 70Q-58 86 -56 51Z',dark);
    if(wild){
     P(hold,'M-31 39Q-2 27 14 47L14 72Q-17 81 -43 70Z',light);
     P(anchored,'M-5 -16C34 -8 68 38 55 64Q45 84 11 70L9 37L4 16Z',j);
     S(anchored,'M42 40Q49 60 31 68',accent,3);
    }
   }
  });
  function item(parent,held){
   const s=held?1:.93;
   const q=held?parent:G(parent,0,k>=9?0:biz?-64:turtle?-17:cut?-9:ant?-24:-8,s);
   if(special){special.prop(q,held)}else if(biz){
    if(!held)S(q,'M-18 13L-18 -2Q-18 -10 -10 -10L10 -10Q18 -10 18 -2L18 13',D(cap,.47),7);
    if(held)P(q,'M-20 -11Q-1 -6 20 -3Q18 10 2 10Q-18 11 -20 -11Z',green);
    R(q,-43,9,86,60,8,D(cap,.45));R(q,-41,10,82,55,7,cap);
    R(q,-43,9,86,32,7,D(cap,.45));P(q,'M-43 20Q-43 9 -34 9L34 9Q43 9 43 20L43 32Q0 41 -43 32Z',L(cap,.05));
    R(q,-7,29,14,20,3,'#f6bb49');R(q,-7,29,14,9,3,'#ffcf67');
   }else if(turtle){
    const t=G(q,held?-229:-247,-480,1.8,1.8,0);
    P(t,'M123.5 250Q137 253 151.5 250L148.5 274.1C148.2 278.5 127.6 278.5 126.7 274Z','#d8e5d9');
    P(t,'M129.3 252L151.5 250L148.5 273.6C148.2 276.2 138 277.5 131.6 275.6Z',W);
    P(t,'M124.1 248L125 245Q125.3 243.6 127 243.4Q137 241.8 148 243.5Q150 243.9 150.5 248Z','#25483d');
    E(t,137.7,244.4,24,3.4,'#395e4d');P(t,'M122 248Q122 246 124 246.7Q137 248 151 246.8Q153 247 153 248L153 251Q137 255 122 251Z','#315343');
    for(let a=0;a<3;a++)R(t,135+a*4.2,267-a*2,2.6,4.8+2*a,.55,'#31845e');
    S(t,'M135 264L138 261L142 262L146 258','#31845e',1.6);P(t,'M143 258L148 257L147 262Z','#31845e')
   }else if(cut){
    const t=G(q,held?-213:-193,-447,1.7);
    P(t,'M80 227L147 249L131 255L126 269L111 255Z','#bbcfda');
    P(t,'M80 227L147 249L131 255Z','#fbfdfd');P(t,'M80 227L125 259L109 261Z','#f5f9fc');
    P(t,'M109 261L125 259L126 269Z','#91acbe');
    S(t,'M80 227L147 249L131 255M80 227L109 261L125 259','#96afbf',1.15)
   }else if(ant){
    const t=G(q,held?-19:-28,held?-56:-56,1.78,1.78,held?-9:0);
    R(t,-1,0,31,46,4.6,'#68737e');R(t,0,.3,29.7,45.1,4.6,'#303a41');R(t,1.3,1.4,27,42.5,3.45,'#19282c');R(t,10,2.6,9,1.7,.8,'#0f171f');
    P(t,'M4 28L11 18L15 21L24 10L24 33L4 33Z','#203f3a');
    S(t,'M5 26L11 18.2L15.6 21.6L23 10.8','#60eda7',2.15);P(t,'M17.8 10.8L24.2 8.4L24.1 15.2Z','#60eda7');
    [4,8,6,9,12].forEach((h,i)=>R(t,6+i*4,37-h,2,h,.6,'#346356'));R(t,10.5,41,9,1,.5,'#94a5a6')
   }else{
    const t=G(q,held?-5:-61,0,1.04);
    P(t,'M-4 0L23 -2L34 -49Q35 -55 42 -55L124 -55Q130 -55 128 -49L116 4Q115 9 108 9L20 9Q0 8 -4 4Z','#646d79');
    P(t,'M27 1L37 -49Q38 -52 42 -52L122 -52Q126 -52 124 -48L113 1Z','#9da7b2');
    P(t,'M-3 0L116 0L114 5L12 5Q0 5 -3 0Z','#d1d5dd');
    bull(G(t,65,-36,1.03),W,'#9da7b2');
    if(held){P(t,'M-13 -11C-4 -17 13 -8 14 3C15 15 -3 19 -14 9Q-22 0 -13 -11Z',green)}
   }
  }
  if(!biz&&!special)P(hand,'M-18 -11C-13 -26 9 -25 16 -9L17 12Q4 24 -13 13Q-21 2 -18 -11Z','#426e5b');
  if(special){
   P(hand,'M-14 -5Q-11 -22 6 -18Q24 -9 12 12L-7 12Z','#416958')
  }
  item(hand,true);
  if(special){
   // A short return hides the inner seam of the elbow when seen head on.
   P(hand,'M10 -16Q39 -20 40 1Q41 25 10 20Z',dark);
   P(hand,'M10 -16Q38 -20 39 -1Q38 16 10 15Z',light);
   P(hand,'M11 -16Q19 -17 25 -16Q20 2 26 18L13 20Z',root.tones.band);
   S(hand,'M21 -15Q16 1 22 17',root.tones.braid,4);
   // These two colors belong to the selected top even if several
   // outfits share the same trim in the source palette.
   root.shapes.at(-2).cuffTone='band';
   root.shapes.at(-1).cuffTone='braid';
   // Only the curled end of the hoof crosses the face of the object.
   P(hand,'M-14 -5C-13 -16 5 -18 13 -8C22 5 13 18 -2 18Q-17 17 -14 -5Z','#396355');
   P(hand,'M-14 -5C-12 -16 5 -17 12 -8C20 4 10 13 -2 13Q-16 13 -14 -5Z',green);
  }else if(k>=5&&!wild){
   P(hand,'M-34 -8Q-31 -19 -12 -16L-7 14Q-36 20 -34 -8Z',light);
   S(hand,'M-13 -16Q-21 -3 -13 14',dark,4);
   P(hand,'M-15 -13C-9 -18 7 -16 11 -7Q18 10 1 16Q-14 19 -16 4Z',green)
  }
  if(wild){const supportPalm=group('supportPalm','torso');P(supportPalm,'M54 -27Q68 -39 81 -33Q86 -18 70 -13Q52 -11 54 -27Z',green)}
  E(floor,0,1,wild?152:biz?114:90,13,'#e4eae7');item(floor,false);
  // Solve in torso space. The existing cuff, grip and prop keep their own
  // local artwork. The jacket's shoulder stays planted under the chin.
  const sleeves=root.shapes.filter(s=>s.parent===hold||s.parent===anchored);
  function carryPose(dance,u){
   const a=4*Math.PI*u,s=Math.sin(a-(dance?.18:.64));
   const h=Math.sin(a-(dance?.43:.86));
   const rebound=Math.cos(2*a-(dance?.81:1.06));
   const pitch=Math.sin(a-(dance?.65:1.17));
   const pulse=.5*(1-Math.cos(2*a-(dance?.38:.55)));
   const accent=1+.075*Math.sin(a/2);
   const lean=dance?3.4*Math.sin(a+.04):-.87*Math.sin(a+.09);
   // In the walk the opposite foot leads the hand. In the dance the free
   // arm rises as the occupied elbow folds down and in, then opens out.
   let x,y,rot;
   if(wild){
    // Both grips share one rigid plane. Shift its centre only a little
    // relative to the chest so the far hand stays under the keyboard.
    x=dance?-9.4*h:4.8*h;
    y=dance?2.7*rebound-1.6*h:1.9*rebound;
    rot=(dance?-5.2:2.1)*pitch-.68*lean;
   }else if(biz){
    x=dance?-8+18*h*accent:15*h+2*h*h;
    y=dance?-5+10*h*accent-3*h*h+2*rebound:-1-4.8*h-5.2*h*h+1.75*rebound;
    rot=(dance?-10:-7.4)*pitch-.6*lean;
   }else{
    const reach=turtle?.76:cut?.96:1;
    x=reach*(dance?-6+15*h*accent:9.8*h+1.2*h*h);
    y=(cut?5:ant?2:0)+reach*(dance?2+12*h*accent+2.9*rebound:1-6*h+2*rebound);
    // Keep the cup upright, let the paper plane bank and phone tilt.
    rot=(dance?(turtle?2.8:cut?13:9):(turtle?1.4:cut?6:4))*pitch-(turtle?.92:.48)*lean;
   }
   const r=rot*Math.PI/180,cs=Math.cos(r),sn=Math.sin(r);
   const cx=wild?10:dx-54,cy=wild?-26:dy-84;
   const tx=cx+x-cs*cx+sn*cy,ty=cy+y-sn*cx-cs*cy;
   const move=(px,py)=>[cs*px-sn*py+tx, sn*px+cs*py+ty];
   const [hx,hy]=move(dx-54,dy-84);
   const out={[hand]:{x:hx+54,y:hy+84,rotation:rot}};
   if(wild)out.supportPalm={x:tx,y:ty,rotation:rot};
   for(const shape of sleeves){
    const side=shape.parent===anchored?1:-1;
    const origin=54*side;
    if(biz){
     // Terminate the cuff directly on the grip. Reconstruct its two
     // curves from the sleeve edges to keep the white stripe tucked in.
     const outer=sleeves[0]===shape;
     const local=(a,b)=>{const [x,y]=move(a-54,b-84);return [x+54,y+84]};
     const l=local(-83,66),r=local(-41,74);
     const upper=[5,-16],lower=[-5,9];
     const a=[-58+x*.41,-4+y*.13],b=[-23+x*.3,32+y*.44];
     const on=(p,q,d,v)=>p.map((z,i)=>z*(1-v)**2+2*q[i]*v*(1-v)+d[i]*v*v);
     const left=v=>on(l,a,upper,v),right=v=>on(r,b,lower,v);
     const pts=outer?[upper,l,r,lower]:[left(.10),right(.146),right(.075),left(.052)];
     const controls=outer?[[a,'out'],[a,'in'],[b,'out'],[b,'in']]:[
      [local(-61,64),'out'],[local(-61,64),'in'],[local(-63,70),'out'],[local(-63,70),'in']
     ];
     pts.forEach(([x,y],n)=>{
      const [[cx,cy],tag]=controls[n];
      const angle=Math.atan2(cy-y,cx-x)*180/Math.PI;
      const base=shape.points[n].cubic[tag==='in'?'inRotation':'rotation'];
      out[shape.id+'#p0_'+n]={x,y,[tag+'Distance']:Math.hypot(cx-x,cy-y)*2/3,
       [tag+'Rotation']:angle-360*Math.round((angle-base)/360)};
     });
     continue;
    }
    shape.points.forEach(({x:px,y:py},n)=>{
     if(py<=6)return;
     const [mx,my]=move(px+origin,py-84);
     const t=Math.min(1,(py-6)/39);
     const w=t*t*(3-2*t);
     // The elbow follows a shorter arc than the wrist. The wrist end of
     // the sleeve is fully bound to the same transform as the grip.
     const elbow=Math.max(0,Math.min(1,(side*px-(wild?23:41))/(wild?28:30)));
     const follow=elbow*(wild?.48:.34);
     const roll=(dance?3.4:1.7)*s+side*1.7*pulse;
     out[shape.id+'#p0_'+n]={
      x:px+w*((mx-origin-px)*(1-follow)+elbow*roll),
      y:py+w*((my+84-py)*(1-follow)+elbow*1.7*rebound)
     };
    });
   }
   return out
  }
  const neutral=carryPose(false,0);
  function animateCarry(tracks,clip,idx){
   const moving=idx===7||idx===18;
   const duration=clip.duration;
   const samples=moving?Array.from({length:duration/3+1},(_,f)=>carryPose(idx===18,f*3/duration)):null;
   for(const [target,props] of Object.entries(neutral)){
    for(const property of Object.keys(props)){
     if(!moving&&target===hand&&property==='rotation')continue;
     const [id,vertex]=target.split('#p0_');
     const pt=vertex!==undefined?byId(id).points[+vertex]:null;
     const rest=pt?(pt[property]??pt.cubic[property==='outRotation'?'rotation':property]):target===hand?(property==='x'?dx:dy):0;
     if(!Number.isFinite(rest))throw Error(target+' '+property);
     const keyframes=moving?samples.map((p,f)=>({frame:3*f,value:+p[target][property].toFixed(4)})):[{frame:0,value:rest}];
     tracks.push({target,property,keyframes})
    }
   }
  }
  root.animations=root.animations.map((clip,i)=>{
   const active=carry.has(i),both=wild&&two.has(i);
   const muted=['armSideL','armSidebackL',...(both?['armSideR','armSidebackR']:[])];
   const tracks=clip.tracks.filter(t=>!(active&&muted.includes(t.target)&&t.property==='opacity'));
   const fixed=(target,v)=>tracks.push({target,property:'opacity',keyframes:[{frame:0,value:+v}]});
   if(active)for(const id of muted)fixed(id,0);
   fixed(hold,active);fixed(floor,!active);fixed(anchored,both);
   if(wild)fixed('supportPalm',both);
   animateCarry(tracks,clip,i);
   if(active&&i!==7&&i!==18){
    const n=clip.duration;
    const swing=wild?0:biz?3:1.6;
    const keys=Array.from({length:25},(_,a)=>({frame:Math.round(a*n/24),value:swing*Math.sin(a*Math.PI/12)}));
    tracks.push({target:hold,property:'rotation',keyframes:keys});
    tracks.push({target:hand,property:'rotation',keyframes:keys.map(o=>({...o,value:-o.value*.85}))})
   }
   return {...clip,tracks}
  })
 }
}

export {colors,palette,chosen,slugs,carry,two};
