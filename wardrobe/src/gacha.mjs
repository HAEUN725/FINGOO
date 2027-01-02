// Same local coordinates as the base rig. Broad planes stay legible at icon size.
export function makeGacha(k,{P,S,E,R,G,pair,j,D,L,sway}){
 const ink='#23334a',cream='#fff7e7',gold=['#e8bb4f','#c6a98b','#e48f9f','#ece8df'].includes(j)?'#685033':'#ebc478',brass='#c69249';
 const shade=D(j,.24),deep=D(j,.41),lapel=L(j,.14);
 function jacket(b){
  if(k===9){
   // Tailored uniform, with the cloth turning along the edge of the lapel.
   P(b,'M-37 -87L37 -87L0 -27Z',cream);
   P(b,'M-12 -77L12 -77L6 -66L11 -41L0 -28L-11 -41L-6 -66Z','#425775');
   pair(b,q=>{
    P(q,'M31 -85L48 -69L36 -63L47 -54L0 -22L0 -32Z',deep);
    P(q,'M31 -85L49 -71L33 -64L44 -56L0 -26Z',lapel);
    S(q,'M52 -72L68 -64',gold,7);
    for(const y of [-19,2])E(q,16,y,8.5,8.5,gold);
   });
   S(b,'M0 -23L0 16',deep,2.3);
   S(b,'M-55 -63Q-60 -22 -34 -27Q-24 -30 -26 -42',gold,3);
   E(b,-26,-43,7,7,gold);
   R(b,30,-39,27,10,2.5,deep);
   R(b,30,-40,27,7,2,gold);
   for(const x of [33,41,49])R(b,x,-43,4,5,1,cream)
  }else{
   // A fine stripe woven into the waistcoat and a single fabric bow.
   for(const x of [-50,-34,-18,18,34,50])S(b,'M'+x+' -47L'+x+' 8',L(j,.085),1.6);
   P(b,'M-46 -88L46 -88L0 -19Z',cream);
   pair(b,q=>{
    P(q,'M33 -83L52 -67Q38 -38 0 -17L0 -25Z',deep);
    P(q,'M32 -84L49 -67Q34 -38 0 -21L0 -24Z',shade);
    P(q,'M3 -64C27 -75 34 -77 33 -60C33 -44 27 -45 4 -55Z','#943b49');
    P(q,'M4 -66C28 -77 33 -76 33 -62C30 -56 23 -56 5 -59Z','#b75356');
   });
   R(b,-8,-69,16,17,6,'#a4434c');
   for(const y of [-11,5])E(b,0,y,7.5,7.5,gold);
   P(b,'M30 -28L42 -40L48 -34L54 -37L59 -31Z',cream);
   S(b,'M29 -28L59 -31',deep,5);
   S(b,'M3 -10C18 9 48 7 53 -11',gold,2.6);
   E(b,53,-11,7,7,gold)
  }
 }
 function hat(q,bridge){
  if(k===9){
   // The crown curves over the horn roots while the horn tips remain visible.
   P(q,'M-46 132C-62 120 -59 110 -43 103Q0 86 43 103C59 110 62 120 46 132L41 145L-41 145Z',shade);
   P(q,'M-54 123C-60 113 -49 106 -37 101Q0 88 37 101C49 106 60 113 54 123Q0 114 -54 123Z',j);
   P(q,'M-48 127Q0 119 48 127L42 145L-42 145Z',D(j,.44));
   S(q,'M-43 137Q0 130 43 137',gold,3.3);
   pair(q,u=>E(u,43,137,6,6,gold));
   P(q,'M-45 145Q0 137 45 145C39 159 28 160 20 159Q0 157 -20 159C-28 160 -39 159 -45 145Z','#98c9c5');
   P(q,'M-47 143Q0 135 47 143C42 155 30 157 20 156Q0 154 -20 156C-30 157 -42 155 -47 143Z','#202d43');
   // Bank emblem
   P(q,'M-13 111L0 104L13 111L13 113L-13 113Z',gold);
   for(const x of [-8,0,8])R(q,x-1.8,114.5,3.6,8,1,gold);
   R(q,-12,124,24,2.8,1,gold);
   pair(q,t=>{
    P(t,'M16 121Q23 118 24 109Q17 113 16 121Z',gold);P(t,'M21 122Q32 120 33 115Q24 115 21 122Z',gold);
    S(t,'M16 125Q29 124 35 116',gold,1.6)
   })
  }else{
   // Slightly tilted felt hat with a generous brim and a grosgrain band.
   const h=G(q,3,144,1,1,-6);
   P(h,'M-46 -3Q0 -11 46 -3L39 6Q0 16 -37 8Z','#98c9c5');
   E(h,0,-2,110,20,'#203045');
   E(h,0,-4,110,17,'#344358');
   P(h,'M-36 -51Q-37 -56 -30 -57Q0 -62 30 -57Q37 -56 36 -51Q32 -30 32 -5Q0 2 -32 -5Q-32 -30 -36 -51Z','#28364a');
   E(h,0,-54,71,10,'#3a495e');
   P(h,'M-33 -22Q0 -15 33 -22L32 -6Q0 1 -32 -6Z',j);
   P(h,'M-33 -12Q0 -5 33 -12L32 -6Q0 1 -32 -6Z',shade);
   const clasp=G(h,19,-14,1,1,-5);
   R(clasp,-9,-9,18,18,6,'#e6c37e');R(clasp,-5,-5,10,10,3,deep);
   const card=G(h,-17,-29,.91,.91,-14);
   R(card,-11,-17,22,29,3,cream);
   P(card,'M0 -13L7 -5L0 4L-7 -5Z','#aa4046');
   S(h,'M-30 -20Q-17 -17 -5 -17',j,5)
  }
 }
 function eyes(q){
  if(k!==11)return;
  S(q,'M45 4C58 10 57 30 41 36',brass,1.9);
  // An open Rive stroke ends just beyond the starting point.
  S(q,'M10 -2C10 -12 18 -20 28 -20C38 -20 46 -12 46 -2C46 8 38 16 28 16C18 16 10 8 10 -2.1','#ba8942',3.1);
  E(q,45,5,5.5,5.5,brass);E(q,41,36,3.6,3.6,brass)
 }
 function back(b){
  if(k===11){
   const cape=sway(b,0,-60,3.8);
   P(cape,'M-64 -69Q-94 -38 -120 31L-82 27L-69 51L0 30L69 51L82 27L120 31Q94 -38 64 -69Z','#223147');
   pair(cape,t=>P(t,'M62 -57Q96 -5 115 27L77 20L73 41L44 29Z',D(j,.36)));
   return
  }
 }
 function prop(q,held){
  if(k===9){
   const t=G(q,held?-30:0,held?-20:-21,1,1,held?-5:0);
   function bar(b){
    P(b,'M-44 5L-40 -7Q-39 -10 -36 -11L-25 -16Q-22 -17 -20 -17L35 -17Q38 -17 39 -14L44 -1Q45 2 42 4L30 10Q27 11 24 11L-40 11Q-46 11 -44 5Z','#ce8c33');
    P(b,'M-44 5L-40 -7Q-39 -10 -35 -10L22 -10Q25 -10 26 -7L30 6Q31 10 26 10L-40 10Q-46 10 -44 5Z','#eeb44b');
    P(b,'M-38 -10L-25 -16Q-22 -17 -20 -17L35 -17L38 -16L25 -9Z','#ffe199');
    R(b,-20,-4,22,8,2,'#cf8e33');S(b,'M-16 0L-2 0','#ffda83',2.4)
   }
   bar(G(t,0,10));bar(G(t,-1,-12,.88))
  }else{
   const t=G(q,held?-27:0,held?-36:-39,1,1,held?-7:0);
   P(t,'M-12 -22Q-29 -45 -18 -44Q-11 -42 -5 -46Q2 -51 9 -46Q12 -44 18 -44Q30 -47 12 -22Z','#e4ab4f');
   P(t,'M-11 -23C-28 -10 -42 0 -42 18C-42 35 -30 40 0 40C30 40 42 35 42 18C42 0 28 -10 11 -23Z','#da9c45');
   P(t,'M-11 -23C-28 -10 -39 2 -39 15C-39 30 -24 34 0 34C27 34 41 29 41 14Q40 -1 11 -23Z','#f3c66c');
   R(t,-17,-28,34,8,4,deep);S(t,'M12 -25Q23 -22 23 -13',deep,4);
   S(t,'M-15 -5L-9 18L0 -4L9 18L15 -5M-18 3L18 3M-18 9L18 9','#82512d',3.8)
  }
 }
 return {jacket,hat,eyes,back,prop};
}
