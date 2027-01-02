// Each design is drawn in the rig's part spaces so hats tilt, sleeves bend,
// and carried items move with the grip or rest on the ground.
export function makeSpecials(k,{P,S,E,R,G,pair,j,D,L,sway}){
 const cream='#fff2d8',white='#fffaf0',ink='#25384c',red='#c74641',ruby='#94383d';
 const brass='#bd7836',gold='#efb646',butter='#ffdc81',sky='#8ed5e3';
 const dark=D(j,.26),edge=D(j,.48),pale=L(j,.34),soft=L(j,.14);
 const contrast=['#33353e','#304975'].includes(j)?cream:ink;
 const patch='#dc8b52',black='#45404a',blue='#335b91',ocean='#32619a';
 function won(t,c){
  S(t,'M-13 -10L-7 10L0 -10L7 10L13 -10M-16 -2L16 -2M-16 3L16 3',c,3)
 }
 function bell(t){
  E(t,0,1,36,36,brass);E(t,0,-1,35,34,gold);
  R(t,-19,-7,38,6,3,butter);E(t,0,5,8,8,'#854626');S(t,'M0 6L0 15','#854626',3.3)
 }
 function gem(t){
  P(t,'M-40 -7L-23 -26L23 -26L40 -7L0 31Z','#33649c');
  P(t,'M-40 -7L-23 -26L23 -26L40 -7Z','#abe9ef');
  P(t,'M-40 -7L-16 -7L0 31Z','#589bca');
  P(t,'M-16 -7L0 -26L16 -7L0 31Z','#7cd6ea');
  P(t,'M-23 -26L0 -26L-16 -7Z','#6ab2d6');
  P(t,'M0 -26L23 -26L16 -7Z','#e0f9f8');
  P(t,'M16 -7L40 -7L23 -26Z','#5cb7d7');
 }
 function wing(t){
  P(t,'M-2 0Q24 -6 44 -27Q53 -32 50 -19Q48 -9 39 -3Q51 -4 43 6Q37 13 27 14Q35 19 24 23Q12 27 -2 21Z','#a6b8cb');
  P(t,'M-2 -2Q19 -5 44 -29Q52 -35 50 -22Q48 -13 35 -4Q52 -10 43 2Q36 10 24 11Q35 16 25 20Q12 25 -2 18Z',white);
  P(t,'M-1 4Q13 9 34 -4Q19 9 9 10Q14 14 21 13Q12 20 -1 16Z','#dbe4ec');
  S(t,'M45 -29Q26 -12 1 -3','#d5dee7',1.6)
 }
 function jacket(b){
  if(k===17){
   // Lucky cat with a fabric bib, red collar and bell.
   P(b,'M-50 14Q-49 -39 0 -44Q49 -39 50 14Q0 21 -50 14Z',white);
   P(b,'M-66 -75Q0 -53 66 -75C61 -44 40 -24 0 -20C-40 -24 -61 -44 -66 -75Z',ruby);
   P(b,'M-66 -77Q0 -53 66 -77C62 -48 36 -29 0 -26C-36 -29 -62 -48 -66 -77Z',red);
   S(b,'M-58 -60Q0 -21 58 -60',butter,3.8);
   pair(b,t=>{
    P(t,'M3 -27Q28 -49 29 -30Q30 -18 6 -23L21 -8L11 -11L8 -5Z',ruby);
    S(t,'M4 -28Q19 -42 25 -33Q30 -20 7 -26','#e05a48',4)
   });
   bell(G(sway(b,0,-50,13,2),0,-32,.97));
   E(b,44,3,14,12,patch);E(b,54,-4,8,8,patch);E(b,44,-10,8,8,patch);E(b,34,-6,8,8,patch)
  }else if(k===18){
   P(b,'M-62 -82Q0 -49 62 -82L54 -58Q0 -38 -54 -58Z',ink);
   S(b,'M-53 -70Q0 -53 53 -70',white,7);
   R(b,-41,-49,82,51,10,edge);R(b,-41,-52,82,50,10,white);
   R(b,-33,-45,66,31,5,ink);
   S(b,'M-24 -23L-10 -32L-3 -26L12 -38',sky,4.8);
   P(b,'M5 -39L17 -40L14 -29Z',sky);
   E(b,26,-23,6,6,'#ed7354');S(b,'M-62 8Q0 17 62 8',cream,9)
  }else if(k===19){
   P(b,'M-38 -83L38 -83L0 -39Z',cream);
   S(b,'M0 -41L0 17',dark,3);
   pair(b,t=>{P(t,'M30 -81L45 -70L22 -43L0 -57Z',white);R(t,23,-30,31,17,4,dark);R(t,22,-33,33,8,2,cream)});
   S(b,'M-48 -75L60 10',ink,15);S(b,'M-47 -77L61 8',blue,12);
   R(G(b,-12,-48,1,1,39),-11,-9,22,18,4,gold);
   R(G(b,-12,-48,1,1,39),-6,-6,12,12,2,blue);
   S(b,'M-64 11Q0 20 64 11',blue,7);
   const bag=G(sway(b,52,-5,7),53,4,1,1,-7);
   R(bag,-23,-14,46,36,7,'#673e34');
   R(bag,-22,-13,44,30,6,'#b46b42');
   P(bag,'M-23 -12Q-23 -17 -18 -17L18 -17Q23 -17 23 -12L21 -3Q0 9 -21 -3Z','#dc9251');
   R(bag,-5,-6,10,13,3,'#85482c');E(bag,0,0,6,6,butter)
  }else if(k===20){
   P(b,'M-29 -62L29 -62L38 15Q0 19 -38 15Z',D(j,.49));
   pair(b,t=>{
    P(t,'M0 -46L62 -73Q45 -23 32 13L19 15Z',dark);
    S(t,'M2 -41L23 12',gold,5);
    P(t,'M0 -65L64 -80Q75 -77 71 -66Q81 -47 61 -47Q53 -32 39 -38Q24 -25 0 -36Z',cream)
   });
   pair(b,t=>{
    S(t,'M1 -43Q23 -18 46 -40',gold,2.8);
    E(t,40,-41,6,6,brass);E(t,52,-47,5,5,brass)
   });
   gem(G(b,0,-44,.52));S(b,'M-10 3L0 -6L10 3',gold,3.2)
  }else{
   P(b,'M-51 -79L42 -79L-12 -20Z',cream);
   P(b,'M-51 -80L30 -36L72 -9L72 15L31 18L-44 -56Z',dark);
   P(b,'M44 -82L62 -67L-58 13L-72 5Z',edge);
   S(b,'M45 -75L-61 5',gold,6);
   P(b,'M-76 -10Q0 1 76 -10L76 7Q0 17 -76 7Z',ruby);
   R(b,-17,-7,34,19,6,gold);R(b,-10,-3,20,11,4,red);
   for(const [x,y] of [[37,-43],[54,-43],[46,-32]])S(b,'M'+(x-7)+' '+y+'Q'+x+' '+(y+10)+' '+(x+7)+' '+y,butter,2.7)
  }
 }
 function hat(q){
  if(k===17){
   // Turn the front edge down at the temples. The lining sits on the
   // head without cutting into the eyes, even when the face moves.
   pair(q,(t,d)=>{
    P(t,'M41 135L58 141Q66 163 56 174Q49 177 46 163Z',dark);
    P(t,'M42 133L58 141Q64 164 55 171Q50 171 47 160Z',j);
    S(t,'M50 155L60 153M52 161L60 159',d<0?patch:black,3.5)
   });
   pair(q,(t,d)=>{
    P(t,'M18 115Q44 76 51 88Q61 110 57 143Z',d<0?patch:black);
    P(t,'M30 115L48 96Q52 103 52 122Z','#edaaa0')
   });
   P(q,'M-59 155C-59 91 59 91 59 155Q0 144 -59 155Z',dark);
   P(q,'M-59 151C-58 88 58 88 59 151Q0 140 -59 151Z',j);
   P(q,'M-56 134Q-49 107 -15 105Q-17 125 -56 134Z',patch);
   P(q,'M11 104Q46 106 55 131Q20 125 11 104Z',black);
   pair(q,t=>{
    E(t,22,130,5.7,7,contrast);
    S(t,'M0 135Q5 142 10 135M34 133L45 131M34 137L45 139',contrast,1.85)
   });
   E(q,0,133,7,5,'#c86765');
   const knot=G(q,42,115,.83,.83,16);
   pair(knot,t=>{
    P(t,'M0 0C11 -17 20 -12 16 -4Q13 3 0 4Z',ruby);
    S(t,'M0 0C11 -17 20 -12 16 -4Q13 3 0 4.1',red,4)
   });
   E(knot,0,1,10,10,butter)
  }else if(k===18){
   // Open helmet. The side pods frame the ears without masking the eyes.
   P(q,'M-71 182Q-73 95 0 95Q73 95 71 182L56 171Q50 142 0 142Q-50 142 -56 171Z',white);
   P(q,'M-64 170Q-57 121 0 121Q57 121 64 170L56 173Q46 143 0 143Q-46 143 -56 173Z',ink);
   P(q,'M-54 137Q-39 102 0 102Q39 102 54 137Q0 111 -54 137Z',j);
   R(q,-19,107,38,8,4,ink);
   R(q,-14,109,19,4,2,sky);
   const antenna=sway(q,39,114,7,2);
   S(antenna,'M39 112L49 87',ink,4.5);
   const planet=G(antenna,49,88,1,1,-18);
   E(planet,0,0,22,22,'#416895');E(planet,0,-2,21,17,sky);
   S(planet,'M-10 -3C-27 -3 -12 7 6 4Q25 2 10 -3',gold,3.5);
   pair(q,t=>{
    S(t,'M26 114L31 119M34 115L38 120',white,2.5);
    const pod=G(t,64,174,1,1,6);
    R(pod,-9,-22,21,44,9,edge);R(pod,-7,-22,20,40,9,white);
    R(pod,-2,-15,15,28,7,j);R(pod,2,-8,6,14,3,ink)
   })
  }else if(k===19){
   // Winged mail cap and envelope badge.
   P(q,'M-50 136C-72 96 72 96 50 136L43 145L-43 145Z',dark);
   P(q,'M-52 130C-68 95 68 95 52 130Q0 119 -52 130Z',j);
   pair(q,t=>wing(G(t,40,117,.65)));
   P(q,'M-48 130Q0 121 48 130L42 144L-42 144Z',blue);
   P(q,'M-52 144Q0 132 52 144Q50 157 34 157Q0 154 -34 157Q-50 157 -52 144Z',ink);
   P(q,'M-52 142Q0 130 52 142Q50 154 34 154Q0 151 -34 154Q-50 154 -52 142Z',blue);
   R(q,-16,112,32,22,4,ink);R(q,-14,114,28,18,3,white);
   S(q,'M-13 116L0 125L13 116',blue,2);
   E(q,0,125,6,6,red);
   pair(q,t=>{S(t,'M20 128L39 130',butter,2.4);E(t,41,130,5,5,gold)})
  }else if(k===20){
   const t=G(q,0,146,1.05,1,-3);
   P(t,'M-52 -3Q0 -9 52 -3Q50 11 37 10Q0 7 -37 10Q-52 11 -52 -3Z','#95c7ba');
   P(t,'M-43 -3C-49 -34 -39 -46 -18 -45Q0 -63 18 -45C39 -46 49 -34 43 -3Z',j);
   pair(t,u=>{
    P(u,'M0 -5Q20 -18 13 -47Q40 -44 39 -5Z',dark);
    S(u,'M5 -4Q21 -25 14 -45',gold,4.4);
    S(u,'M33 -2Q52 -39 16 -46',gold,5);
    E(u,37,-14,9,9,butter)
   });
   S(t,'M0 -55L0 -12',gold,5);
   gem(G(t,0,-56,.44));
   P(t,'M-46 -22Q0 -30 46 -22L44 -5L-44 -5Z',gold);
   pair(t,u=>E(u,26,-15,9,9,j));
   P(t,'M-46 -11Q0 -17 46 -11Q57 -10 52 3Q49 7 43 6Q0 1 -43 6Q-56 6 -53 -6Q-51 -11 -46 -11Z',cream);
   P(t,'M-53 -4Q0 2 53 -4Q53 9 39 7Q0 3 -39 7Q-52 8 -53 -4Z','#e4ca9a');
   pair(t,u=>{
    for(const x of [21,34,45])E(u,x,-6,3.8,5.4,'#b7976c')
   });
   gem(G(t,0,-16,.46))
  }else{
   // Dragon hood with four branches, a soft muzzle and cheek fins.
   pair(q,t=>{
    const antler=G(t,27,109,1,1,12);
    S(antler,'M0 1L4 -16L0 -27M4 -14L15 -23',brass,8.3);
    S(antler,'M0 0L4 -17L0 -28M4 -15L15 -24',gold,6.5);
    P(t,'M39 117Q59 109 66 120L59 130L76 134L66 145L76 156L44 155Z',dark)
   });
   pair(q,t=>{
    S(t,'M53 132L51 164',edge,3.3);
    P(t,'M51 157Q65 158 56 184L49 180L44 182Q40 159 51 157Z',ruby);
    P(t,'M51 157Q61 158 53 178L46 179Q43 162 51 157Z',red);
    R(t,45,153,12,9,3,gold)
   });
   P(q,'M-57 155C-57 88 57 88 57 155Q0 145 -57 155Z',j);
   pair(q,t=>{
    E(t,25,121,29,25,j);E(t,25,122,12,14,cream);E(t,24,122,6,9,ink);
    S(t,'M18 114Q27 104 36 109',gold,3.8);
    P(t,'M8 143Q30 127 48 146Q35 144 30 153L13 147Z',gold);
    S(t,'M17 143C39 126 46 160 64 147',butter,3)
   });
   P(q,'M-10 109L0 98L10 109L0 120Z',gold);
   P(q,'M-6 109L0 103L6 109L0 115Z',ruby);
   E(q,0,140,47,24,pale);
   pair(q,t=>E(t,9,139,5,6,edge))
  }
 }
 function back(b){
  if(k===17||k===21)b=sway(b,60,25,k===17?10:7);
  if(k===20)b=sway(b,0,-59,4);
  if(k===17){
   S(b,'M43 28C144 69 166 -16 145 -46',dark,27);
   S(b,'M43 25C144 66 166 -19 145 -49',j,26);
   S(b,'M148 -39L144 -49',patch,26);
   S(b,'M153 -5L154 -12',black,26)
  }else if(k===18){
   pair(b,t=>{
    const a=G(t,91,-35,.94,.78,13);
    P(a,'M-15 42L15 42L22 65L-22 65Z',ink);
    R(a,-22,-75,44,124,19,edge);R(a,-19,-73,38,115,18,white);
    R(a,-19,-52,38,71,4,'#647c8f');
    S(a,'M0 -31L0 17',sky,7);
    R(a,-19,-51,38,22,2,ink);
    R(a,-20,29,40,10,3,j);
    S(a,'M-9 56L9 56',sky,4)
   })
  }else if(k===19){
   pair(b,t=>wing(G(sway(t,79,-32,10,2),79,-32,1.9,1.9,-7)))
  }else if(k===20){
   P(b,'M-68 -83C-113 -60 -97 -17 -158 13Q-131 45 -91 42Q0 55 91 42Q131 45 158 13C97 -17 113 -60 68 -83Z',gold);
   P(b,'M-68 -83C-113 -60 -97 -17 -158 13Q-107 49 0 36Q107 49 158 13C97 -17 113 -60 68 -83Z',dark);
   pair(b,t=>{
    P(t,'M76 -44Q102 11 136 23L88 28Z',j);
    P(t,'M73 -37Q98 16 86 39L59 34Z',edge);
    S(t,'M87 32Q120 37 146 19',gold,3.5)
   })
  }else{
   P(b,'M44 23C125 33 131 7 133 -36Q161 -24 155 4Q158 47 66 53Z',dark);
   P(b,'M42 17Q134 29 132 -41C164 10 119 49 45 42Z',j);
   P(b,'M129 -26C105 -45 132 -74 142 -80L142 -52L166 -65Q170 -25 129 -26Z',gold);
   P(b,'M132 -28Q116 -46 135 -61L136 -41L154 -54Q156 -34 132 -28Z','#ed7a3b');
   for(const [x,y] of [[125,5],[112,17],[95,24]])P(G(b,x,y),'M-8 3L-2 -13L6 3Z',butter)
  }
 }
 function prop(q,held){
  if(k===17){
   const a=G(q,held?-28:0,held?-26:-43,1,1,held?-14:0);
   E(a,0,1,69,85,brass);E(a,0,-2,68,82,gold);
   E(a,0,-2,55,68,'#dc9137');E(a,0,-2,50,63,butter);
   won(G(a,0,-2,1.14),'#a76724');
   for(const y of [-23,19])S(a,'M-8 '+y+'L8 '+y,brass,3)
  }else if(k===18){
   const a=G(q,held?-30:0,held?-24:-40,1,1,held?-19:0);
   pair(a,t=>P(t,'M12 0Q38 6 34 39L10 24Z',j));
   P(a,'M-14 22L14 22L19 36L-19 36Z',ink);
   P(a,'M-19 22Q-32 -22 0 -47Q32 -22 19 22Z','#8ea6b9');
   P(a,'M-13 22Q-27 -22 0 -47Q28 -22 17 22Z',white);
   P(a,'M-17 -23Q-10 -40 0 -47Q10 -40 17 -23Z',j==='#f4efe6'?red:j);
   E(a,0,-4,25,25,ink);E(a,0,-4,17,17,sky);
   S(a,'M-18 18L18 18',j,7)
  }else if(k===19){
   const a=G(q,held?-30:0,held?-20:-28,1,1,held?-10:0);
   R(a,-46,-31,92,60,6,ink);R(a,-43,-29,86,55,4,white);
   P(a,'M-42 -27L42 -27L0 7Z','#d0dbe3');
   P(a,'M-42 -28L42 -28L0 1Z',cream);
   for(const x of [-32,-12,8,28]){
    P(G(a,x,-26),'M-5 -2L4 -2L1 3L-8 3Z',red);
    P(G(a,x,23),'M-5 -2L4 -2L1 3L-8 3Z',blue)
   }
   E(a,0,-3,29,29,j);won(G(a,0,-3,.65),contrast)
  }else if(k===20){
   const a=G(q,0,held?0:-33,1,1,held?-25:0);
   S(a,'M0 25L0 -48',brass,11);S(a,'M0 23L0 -48',gold,7);
   E(a,0,25,15,14,gold);
   P(a,'M-23 -48L0 -31L23 -48Q17 -23 0 -22Q-17 -23 -23 -48Z',gold);
   gem(G(a,0,-59,.98));R(a,-12,-28,24,9,4,j)
  }else{
   const a=G(q,held?-27:0,held?-27:-38,1,1,held?-6:0);
   E(a,0,-4,74,74,brass);E(a,0,-7,72,71,gold);
   P(a,'M-28 -27C-8 -47 26 -28 16 -9C9 4 -14 -4 -8 -14Q-6 -18 0 -17C-10 -28 -25 -11 -15 3Q-9 13 7 13C-16 26 -46 -6 -28 -27Z',butter);
   P(a,'M-35 4Q0 33 35 4Q39 25 16 29L13 38L-13 38L-16 29Q-39 25 -35 4Z',edge);
   S(a,'M-15 31L15 31',red,6)
  }
 }
 return {jacket,hat,back,prop}
}
