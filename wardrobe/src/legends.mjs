// Long-term investing and a bull market. The props use the same grip
// anchors as the other sets, while accessories follow local pivots.
export function makeLegends(k,{P,S,E,R,G,pair,j,D,L,sway}){
 const mage=k===10,ink='#2d254a',plum='#4a345c',gold='#edb75c',amber='#b16b36',
   butter='#ffe29c',paper='#fff4dc',mist='#c5e9ea',scarlet='#c23939',wine='#742b36';
 const deep=D(j,.46),shade=D(j,.24),soft=L(j,.16),light=L(j,.4);
 function moon(q){
  P(q,'M8 -16C-4 -16 -6 9 16 6C8 26 -21 16 -17 -5Q-12 -22 8 -16Z',gold);
  P(q,'M8 -16C-3 -14 -7 6 16 6C0 20 -16 9 -14 -5Q-11 -18 8 -16Z',butter)
 }
 function hat(q){
  if(mage){
   // Curved underside and a generous tilted brim over the roots of both horns.
   const h=G(q,0,146,1,1,-4);
   P(h,'M-63 4Q0 -21 63 4L55 14Q0 6 -55 14Z','#93c6c4');
   P(h,'M-87 1C-69 -26 44 -43 89 4Q91 15 65 13Q-1 2 -66 14Q-95 16 -87 1Z',ink);
   P(h,'M-87 0C-66 -30 53 -40 89 3Q89 9 75 8Q-7 -3 -76 10Q-91 9 -87 0Z',shade);
   S(h,'M-82 6Q-4 -8 82 4',gold,2.3);
   P(h,'M-59 -9C-43 -29 -45 -58 -17 -68Q5 -76 29 -63Q48 -55 64 -54Q56 -36 29 -39L54 -10Q-2 -18 -59 -9Z',deep);
   P(h,'M-52 -14Q-44 -51 -22 -65Q-3 -76 21 -65Q40 -57 64 -54Q46 -46 21 -50L43 -21Z',j);
   P(h,'M-38 -42Q-24 -69 2 -63Q-14 -62 -20 -47Z',soft);
   P(h,'M-49 -30Q-3 -41 42 -30L54 -10Q-3 -18 -58 -9Z',ink);
   S(h,'M-51 -26Q-3 -36 44 -26',gold,2.4);
   moon(G(h,-1,-24,.88,.88,-8));
   const drop=sway(h,60,-52,15,2);
   S(drop,'M60 -52L60 -33',amber,2);
   E(drop,60,-30,13,13,amber);E(drop,60,-31,12,12,butter);R(drop,58,-33,4,4,1,amber)
  }else{
   // Soft fox ears frame the horns. Folded cream cheeks leave the face free.
   pair(q,t=>{
    P(t,'M19 119Q38 86 54 82Q67 86 59 139Z',deep);
    P(t,'M21 118Q41 87 54 82Q61 89 56 134Z',j);
    P(t,'M35 116L51 94Q56 106 51 127Z',paper);
    P(t,'M39 117L49 103L49 125Z','#ee9a81')
   });
   P(q,'M-63 168C-68 119 -40 101 0 101C40 101 68 119 63 168Q18 150 -18 156Z',shade);
   P(q,'M-64 163C-68 117 -42 100 0 100C42 100 68 117 64 163Q0 139 -64 163Z',j);
   pair(q,t=>{
    P(t,'M1 147Q26 137 42 135Q61 133 68 122L64 142L76 137Q73 151 63 157L70 158L57 169Q32 154 1 155Z',shade);
    P(t,'M1 144Q26 134 42 132Q61 130 68 122L63 139L76 137Q72 148 56 153L67 156L57 164Q31 151 1 152Z',paper);
    S(t,'M23 126Q30 133 38 124','#432337',3.1);
    S(t,'M42 143L53 139M47 148L54 145',j,2.1)
   });
   P(q,'M-20 141Q-9 132 0 132Q10 132 20 141Q18 154 0 155Q-18 154 -20 141Z',paper);
   P(q,'M-6 141Q-8 136 0 136Q8 136 6 141Q0 149 -6 141Z','#412b36');
   P(q,'M-6 116Q-9 110 0 101Q7 112 6 116Q0 124 -6 116Z',butter);
   const tie=sway(q,48,151,10,2);
   S(tie,'M48 151L48 172',wine,3);
   E(tie,48,154,13,13,amber);E(tie,48,153,11,11,gold);
   P(tie,'M48 161Q56 162 54 177L49 175L43 177Q40 164 48 161Z',scarlet);
   R(tie,43,161,10,4,2,gold)
  }
 }
 function eyes(q){
  // Short temples keep the frames inside the cheeks during a head tilt.
  pair(q,t=>{
   S(t,'M10 -1C10 -23 43 -23 43 -1C43 20 10 20 10 -1.1','#784c42',3.7);
   S(t,'M11 -5C14 -20 39 -20 42 -5',gold,2.2);
   S(t,'M44 -4L50 -6',amber,3)
  });
  S(q,'M10 -3Q0 -9 -10 -3',amber,3)
 }
 function jacket(b){
  if(mage){
   P(b,'M-39 -77L39 -77L25 15L-25 15Z',ink);
   pair(b,t=>{
    P(t,'M0 -56L54 -78L48 -46L26 16L16 16Z',shade);
    S(t,'M3 -48L20 14',gold,4);
    P(t,'M0 -67L62 -84Q72 -47 51 -24Q24 -29 0 -42Z',deep);
    P(t,'M0 -68L61 -85Q65 -55 49 -31Q21 -34 0 -46Z',soft);
    S(t,'M6 -45Q31 -33 48 -32',butter,2.4)
   });
   E(b,0,-48,28,28,amber);E(b,0,-50,26,26,butter);
   E(b,0,-50,19,19,plum);moon(G(b,0,-50,.41));
   for(const y of [-23,-7,9])E(b,0,y,6,6,gold)
  }else{
   P(b,'M-57 -86L53 -86L0 -30Z',paper);
   P(b,'M-56 -76L-38 -81L58 -14L40 -1Z',deep);
   P(b,'M-52 -79L-40 -81L58 -18L44 -9Z',light);
   P(b,'M43 -84L63 -68L-43 2L-65 -4Z',deep);
   P(b,'M40 -83L54 -72L-52 -3L-66 -7Z',paper);
   S(b,'M54 -69L-46 -3',gold,3.4);
   P(b,'M-72 -17Q0 -9 72 -17L72 4Q0 15 -72 4Z',wine);
   S(b,'M-68 -7Q0 1 68 -7',gold,3.5);
   const knot=G(sway(b,29,-32,7),29,-29,.84);
   P(knot,'M-3 0L2 0L-14 42L-20 34L-29 36Z',scarlet);
   P(knot,'M2 0L10 2L25 30L16 28L9 34Z',wine);
   pair(knot,t=>P(t,'M0 -2Q34 -32 28 -3Q26 10 0 6Z',wine));
   E(knot,0,0,18,18,gold);E(knot,0,-1,10,10,butter)
  }
 }
 function back(b){
  if(mage){
   // A travelling stack of leather-bound ledgers behind the free arm.
   const stack=G(sway(b,78,-44,5),94,-18,1,1,11);
   R(stack,-41,-55,76,98,11,ink);
   R(stack,-40,-52,72,91,8,'#90614d');
   R(stack,-36,-44,68,73,6,'#f9e5b7');
   for(const x of [21,26])S(stack,'M'+x+' -39L'+x+' 26','#e5b773',2);
   R(stack,-38,-47,55,80,5,deep);
   R(stack,-39,-18,77,17,3,'#65443f');
   R(stack,17,-20,18,21,4,gold);R(stack,21,-15,10,11,2,ink);
   P(stack,'M10 29L23 29L21 57L15 52L9 57Z','#b43f53')
  }else{
   // Four pairs fold out around the centre tail. The cream tips separate
   // the limbs from the train; each layer has its own delayed swing.
   const tail=(t,fill)=>{
    P(t,'M0 0C-49 -39 -9 -115 14 -150C6 -103 65 -54 0 0Z',D(fill,.29));
    P(t,'M0 -5C-46 -42 -11 -113 14 -150C7 -100 57 -62 0 -5Z',fill);
    P(t,'M-17 -93Q-7 -122 14 -150C10 -125 22 -106 25 -91Q15 -96 9 -103Q6 -96 -1 -89L-5 -102Z',paper)
   };
   tail(G(b,0,36,1,1.15),deep);
   pair(b,t=>{
    for(const [a,x,y,s,c] of [[20,48,36,1.09,D(j,.40)],[40,56,30,1.13,D(j,.17)],[64,53,27,1.07,L(j,.27)],[90,42,20,1,D(j,.22)]]){
     const pivot=sway(t,x,y,4+a/25,a>60?1:2);
     tail(G(pivot,x,y,.95,s,a),c)
    }
   })
  }
 }
 function shoe(t){
  R(t,-30,0,60,30,11,mage?ink:wine);
  R(t,-30,-7,60,30,12,shade);
  if(mage){
   S(t,'M-25 4Q0 10 25 4',ink,7);
   R(t,-9,0,18,12,3,gold);R(t,-5,3,10,6,2,ink)
  }else{
   P(t,'M-30 13Q0 -6 30 13Q31 23 15 23L-15 23Q-31 23 -30 13Z',paper);
   S(t,'M-14 -2L0 6L14 -2',gold,3.5)
  }
 }
 function prop(q,held){
  if(mage){
   const a=G(q,held?-22:0,held?-39:-42,1,1,held?-4:0);
   pair(a,t=>{
    R(t,23,-34,6,68,3,amber);
    R(t,23,-34,3,68,1.5,gold)
   });
   P(a,'M-21 -31L21 -31C21 -7 6 -6 4 0C6 7 21 8 21 31L-21 31C-21 7 -6 7 -4 0C-6 -7 -21 -8 -21 -31Z',mist);
   P(a,'M-16 -19L16 -19Q14 -10 0 -3Q-14 -10 -16 -19Z',gold);
   S(a,'M0 -6L0 17',amber,2.8);
   P(a,'M-19 30Q-16 19 0 14Q15 18 19 30Z',gold);
   for(const y of [-36,36]){
    R(a,-34,y-6,68,13,4,amber);
    R(a,-34,y-7,68,10,4,gold);
    S(a,'M-23 '+(y-4)+'L22 '+(y-4),butter,2.5)
   }
  }else{
   const a=G(q,held?-4:0,held?0:-17,1,1,held?-19:0);
   S(a,'M0 -60L0 16',wine,8);
   const rays=[];
   for(let i=-3;i<=3;i++)rays.push(G(a,0,0,1,1,i*17));
   rays.forEach((r,i)=>{
    P(r,'M-4 -28L-11 -78Q0 -83 11 -78L4 -28Z',i%2?paper:'#f4d8ab');
    P(r,'M-11 -78Q0 -83 11 -78L10 -70Q0 -74 -10 -70Z',j);
    S(r,'M0 -4L-4 -29',amber,3.6)
   });
   S(a,'M-36 -41L-20 -55L-10 -46L13 -63',scarlet,5.3);
   P(a,'M1 -66L21 -68L15 -50Z',scarlet);
   E(a,0,0,12,12,gold)
  }
 }
 return {jacket,hat,eyes,back,shoe,prop}
}
