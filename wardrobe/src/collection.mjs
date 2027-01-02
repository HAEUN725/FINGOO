// One palette per 11-color family, in the shared order used by the viewer.
const palette=['#33353e','#304975','#f2bf55','#508565','#ceab81','#9275b9','#bd4351','#ed939a','#5b88be','#8b97a1','#f4efe6'];
const mix=(a,b,t)=>'#'+[1,3,5].map(n=>Math.round(parseInt(a.slice(n,n+2),16)*(1-t)+parseInt(b.slice(n,n+2),16)*t).toString(16).padStart(2,'0')).join('');
export function cloth(k,i){
 if(k===17&&i===10)return '#f7ead3';
 if(k===18&&i===6)return '#e26041';
 if(k===19&&i===2)return '#f5c252';
 if(k===20&&i===1)return '#274575';
 if(k===21&&i===3)return '#398f80';
 if(k===15&&i===8)return '#617fc2';
 if(k===12&&i===7)return '#e58991';
 return palette[i]
}
export const legwear=(k,j)=>k===21?mix(j,'#0d4149',.36):k===12?mix(j,'#643e3e',.65):mix(j,k===16?'#392d30':k===13?'#263d57':'#22293b',k===14?.80:k===16?.65:.77);
export const footwear=(k,j)=>mix(j,k===16||k===13?'#482f28':'#263347',k===13||k===16?.79:.18);

export function makeCollection(k,{P,S,E,R,G,pair,j,D,L,sway}){
 const ink='#263446',cream='#fff2da',w='#fffaf0',denim='#37526a',gold='#f5c360',ochre='#bd7939';
 const dark=D(j,.24),deep=D(j,.52),pale=L(j,.35),light=L(j,.16);
 const tint=['#f2bf55','#ceab81','#f4efe6'].includes(j)?deep:cream;
 const faceMark=palette.slice(0,2).includes(j)?cream:ink;
 const leather='#81503a',felt='#604033';
 function won(t,c){
  S(t,'M-13 -10L-7 10L0 -10L7 10L13 -10M-16 -2L16 -2M-16 3L16 3',c,3)
 }
 function coin(t,x,y,r){
  const a=G(t,x,y,r/19);
  E(a,0,1,40,40,ochre);E(a,0,-1,40,39,gold);E(a,0,-1,30,30,'#e6a444');
  won(G(a,0,-1,.71),'#fff1b6')
 }
 function check(t,x,y,cols,rows,n){
  for(let a=0;a<cols;a++)for(let b=0;b<rows;b++)if((a+b)%2===0)
   R(t,x+a*n,y+b*n,n+.35,n+.35,.3,ink)
 }
 function jacket(b){
  if(k===13){
   // Work overalls and a stitched chest pocket.
   P(b,'M-25 -86L25 -86L0 -55Z',cream);
   pair(b,t=>{
    P(t,'M30 -85L49 -78L39 -37L25 -40Z',denim);
    P(t,'M34 -85L47 -79L38 -40L29 -43Z','#53778c')
   });
   P(b,'M-43 -50L43 -50Q44 -19 77 -11L77 11Q76 18 57 18Q0 23 -61 18Q-76 17 -77 10L-77 -11Q-44 -19 -43 -50Z',denim);
   pair(b,t=>E(t,34,-43,9,9,gold));
   P(b,'M-25 -28L25 -28L23 -2Q0 13 -23 -2Z','#4d6a80');
   S(b,'M-23 -23L23 -23','#88a1aa',2.3);
   P(b,'M0 -6Q-13 -5 -14 -16Q0 -16 0 -6Q0 -18 13 -18Q13 -6 0 -6Z','#b4d8a4')
  }else if(k===14){
   // The rising price line is part of the suit, independent of the flag.
   P(b,'M-65 -76Q0 -52 65 -76L56 -61Q0 -40 -56 -61Z',ink);
   R(b,-14,-71,28,14,5,cream);
   P(b,'M-72 -13L-15 -56L19 -56L-64 13L-73 10Z',dark);
   S(b,'M-46 -4L-18 -28L-4 -14L31 -42',tint,10);
   P(b,'M16 -47L46 -51L37 -22Z',tint);
   S(b,'M-66 10Q0 19 66 10',ink,9);
   R(b,-12,7,24,13,3,'#b1bac0');R(b,-7,10,14,7,2,ink)
  }else if(k===15){
   P(b,'M-69 -77Q-65 -47 -10 -41L0 -34L10 -41Q65 -47 69 -77L30 -88L-30 -88Z',dark);
   P(b,'M-68 -79Q-57 -51 -8 -48L0 -42L8 -48Q57 -51 68 -79L26 -88L-26 -88Z',light);
   P(b,'M-48 13Q-39 -33 0 -33Q39 -33 48 13Q0 21 -48 13Z',cream);
   pair(b,t=>{S(t,'M35 -50L38 -22',w,4);E(t,38,-21,8,8,cream)});
   P(b,'M-26 1Q-13 -7 0 1Q13 8 26 1Q14 15 0 7Q-14 0 -26 1Z','#8cbacf');
   coin(b,0,-46,11)
  }else{
   // Belted coat, dark scarf and broad folded lapels.
   P(b,'M-40 -84L40 -84L0 -29Z',felt);
   P(b,'M-25 -80L29 -80L18 -58L-14 -50Z','#8f4045');
   pair(b,t=>{
    P(t,'M31 -86L54 -67L38 -57L49 -49L0 -16Z',dark);
    P(t,'M30 -86L54 -70L34 -58L46 -51L0 -20Z',pale);
    E(t,23,-21,8,8,felt)
   });
   P(b,'M-74 -9Q0 -2 74 -9L74 3Q0 11 -74 3Z',deep);
   R(b,-15,-8,30,17,4,'#d5a65e');R(b,-10,-4,20,9,2,deep);
   S(b,'M0 8L0 18',dark,2);
   pair(b,t=>{
    R(t,38,-12,8,19,2,dark);
    S(t,'M38 -71L26 -59L35 -52L12 -36',deep,1.6)
   })
  }
 }
 function hat(q){
  if(k===13){
   // Soft sun hat with a curved brim.
   P(q,'M-46 138L-39 110Q-37 100 -25 99Q0 95 25 99Q37 100 39 110L46 138Z','#e5b86b');
   P(q,'M-40 119Q0 113 40 119L44 135L-44 135Z',j);
   P(q,'M-74 150C-59 121 59 121 74 150Q75 159 61 157Q0 148 -61 157Q-75 159 -74 150Z','#ba813f');
   P(q,'M-74 148C-58 120 58 120 74 148Q76 156 62 153Q0 143 -62 153Q-76 156 -74 148Z','#f5d28b');
   S(q,'M-59 144Q0 129 59 144','#dca85a',2);
   for(let i=-4;i<=4;i++){
    const a=G(q,i*12,142+i*i*.36,1,1,i*1.9);
    S(a,'M-3 1L3 -3','#d69e50',2.6)
   }
   S(q,'M-32 109Q0 102 32 109','#f5d490',3);
   const leaf=G(sway(q,29,129,9,2),29,124,1,1,8);
   P(leaf,'M0 5Q-14 1 -14 -11Q-1 -11 0 5Z','#518453');
   P(leaf,'M0 5Q-1 -12 14 -15Q16 1 0 5Z','#79a958')
  }else if(k===14){
   P(q,'M-70 183L-67 146Q-62 102 0 99Q62 102 67 146L70 183Q69 194 60 193L54 159Q0 147 -54 159L-60 193Q-69 194 -70 183Z',dark);
   P(q,'M-67 181L-63 145Q-58 101 0 99Q58 101 63 145L67 181L61 188L53 155Q0 146 -53 155L-61 188Z',j);
   P(q,'M4 99L15 101L23 127L11 127Z',tint);
   P(q,'M20 102L25 103L33 127L28 127Z',tint);
   pair(q,t=>{
    E(t,59,147,14,14,ink);E(t,59,147,8,8,cream);
    S(t,'M58 159L65 164M59 167L65 172',ink,2.7)
   });
   P(q,'M-57 137C-51 109 51 109 57 137Q55 160 34 159Q16 158 8 150Q0 144 -8 150Q-16 158 -34 159Q-55 160 -57 137Z',ink);
   P(q,'M-51 136C-44 114 44 114 51 136Q48 155 32 153Q21 153 10 145Q0 138 -10 145Q-21 153 -32 153Q-48 155 -51 136Z','#496277');
   P(q,'M-51 136Q-42 116 -4 120L-27 153Q-48 156 -51 136Z','#557186');
   P(q,'M-20 151L1 120L10 121L-9 145Z','#557186');
   S(q,'M-47 134Q0 111 47 134','#8199ab',2.5)
  }else if(k===15){
   const spout=G(sway(q,0,101,11,2),0,103,.87);
   P(spout,'M-3 3Q-4 -12 -17 -12C-32 -14 -23 -31 -10 -24Q-2 -20 0 -10Q2 -25 14 -30C29 -35 32 -15 17 -15Q4 -14 3 3Z','#81b6db');
   pair(q,t=>P(t,'M41 127Q65 126 82 155Q71 168 50 153Z',dark));
   P(q,'M-61 151C-54 114 -35 99 0 99C35 99 54 114 61 151L53 159Q0 140 -53 159Z',j);
   pair(q,t=>{
    P(t,'M46 120Q63 138 58 152L48 147Q52 131 46 120Z',dark);
    E(t,31,129,7,9,faceMark);E(t,39,138,12,6,'#e9a9a5')
   });
   P(q,'M-58 153Q0 120 58 153L54 160Q0 143 -54 160Z',cream);
   for(const x of [-28,-14,0,14,28]){
    const y=137+x*x*.0048;S(q,'M'+x+' '+y+'L'+x+' '+(y+12),'#e4d5b9',1.55)
   }
  }else{
   // Deerstalker with a tied crown and woven check.
   pair(q,t=>{
    P(t,'M0 105Q-3 88 16 89Q29 97 0 105Z',deep);
    P(t,'M38 116Q68 118 62 167Q54 170 46 155L36 124Z',dark)
   });
   P(q,'M-55 141Q-46 100 0 100Q46 100 55 141Z',j);
   for(const x of [-36,-18,0,18,36]){
    const y=101+x*x*.009;
    S(q,'M'+(x*.84)+' '+y+'L'+x+' 138',dark,4)
   }
   S(q,'M-46 125Q0 114 46 125',dark,4);
   S(q,'M-39 115Q0 105 39 115',light,2);
   const knot=G(q,0,103);
   R(knot,-6,-7,12,10,4,felt);
   P(q,'M-57 142Q0 119 57 142Q55 156 37 155Q0 149 -37 155Q-55 156 -57 142Z',deep);
   P(q,'M-57 141Q0 119 57 141Q49 154 34 151Q0 145 -34 151Q-49 154 -57 141Z',dark)
  }
 }
 function back(b){
  if(k===16){
   const cape=sway(b,0,-51,4.5);
   P(cape,'M-58 -75Q-112 -55 -132 -2Q-109 18 -72 16L0 -42L72 16Q109 18 132 -2Q112 -55 58 -75Z',deep);
   pair(cape,t=>{
    P(t,'M58 -75Q96 -67 129 -5Q109 7 73 10Z',dark);
    S(t,'M85 2L123 -11M104 -4L91 -42',deep,3)
   })
  }
  if(k===14)b=sway(b,49,-62,8,2);
  if(k===15)b=sway(b,56,39,8);
  if(k===13){
   const a=G(b,-84,-21,1,1,-9);
   const wheat=sway(a,-27,-43,7);
   S(wheat,'M-26 -42L-47 -82','#c99845',4);
   for(const y of [-75,-63]){
    const t=G(wheat,(y+42)*.54-26,y);
    P(t,'M0 4Q-12 5 -17 -6Q-4 -8 0 4Z','#dfac44');
    P(t,'M0 4Q-3 -9 6 -15Q12 -2 0 4Z','#f6cc64')
   }
   P(a,'M-40 -47L29 -47L26 29Q26 42 16 42L-24 42Q-34 42 -34 31Z','#c28c4e');
   R(a,-44,-53,75,14,6,'#efbf76');
   for(const y of [-29,-8,13])S(a,'M-35 '+y+'L17 '+y,'#e1aa65',5);
   S(a,'M-25 -39L-22 35',leather,5)
  }else if(k===14){
   P(b,'M22 -80C102 -63 106 -106 169 -81L152 -66L164 -45C115 -60 97 -14 29 -45Z',dark);
   P(b,'M22 -80C102 -63 106 -106 169 -81L152 -66L162 -50C113 -65 97 -22 29 -49Z',j);
   S(b,'M140 -86L135 -54M125 -85L120 -51',tint,7)
  }else if(k===15){
   P(b,'M14 39Q99 43 133 -32Q154 41 64 54L19 55Z',dark);
   P(b,'M17 32Q101 34 132 -42Q140 33 60 47L19 49Z',j);
   P(b,'M125 -16Q84 -42 109 -87Q138 -82 136 -50Q156 -80 190 -60Q180 -20 133 -16Z',dark);
   P(b,'M125 -24Q87 -48 109 -87Q138 -82 136 -50Q156 -80 190 -60Q180 -26 133 -24Z',j);
   S(b,'M89 32Q109 26 121 9',light,5)
  }
 }
 function prop(q,held){
  if(k===13){
   const a=G(q,held?-15:0,held?-13:-16,1,1,held?-6:0);
   S(a,'M0 -21L0 -53','#46794f',5);
   P(a,'M-1 -36Q-32 -33 -34 -58Q-5 -61 -1 -36Z','#548951');
   P(a,'M1 -42Q9 -67 32 -59Q29 -36 1 -42Z','#87b255');
   coin(a,0,-65,18);
   P(a,'M-30 -25L30 -25L23 8Q22 16 15 16L-15 16Q-22 16 -23 8Z','#bc6b45');
   P(a,'M-22 -21L30 -21L22 10Q19 16 8 16L-9 16Z','#d58558');
   R(a,-35,-32,70,15,4,'#e59868')
  }else if(k===14){
   const a=G(q,held?-3:33,held?0:-32,1,1,held?-13:0);
   S(a,'M0 -84L0 32',ink,7);
   R(a,-75,-80,75,50,1,cream);check(a,-75,-80,6,4,12.5);
   E(a,0,-85,11,11,gold)
  }else if(k===15){
   const a=G(q,held?-36:0,held?-19:-29,1,1,held?-10:0);
   R(a,-44,-20,88,49,4,'#41795e');
   R(a,-44,-24,88,47,4,'#c7dec0');
   R(a,-44,-29,88,46,4,'#589a7a');
   R(a,-39,-24,78,36,3,'#9fcda4');
   E(a,-15,-6,31,31,'#599570');won(G(a,-15,-6,.63),cream);
   R(a,8,-29,18,58,1,'#f3d28d')
  }else{
   const a=G(q,held?-3:26,held?0:-29,1,1,held?-35:-27);
   S(a,'M0 -37L0 32',felt,13);
   R(a,-7,-32,14,9,2,ochre);
   E(a,0,-61,63,63,felt);E(a,0,-61,52,52,'#b3d7d9');
   won(G(a,0,-61,1.04,1.04,held?35:27),ink)
  }
 }
 return {jacket,hat,back,prop};
}
