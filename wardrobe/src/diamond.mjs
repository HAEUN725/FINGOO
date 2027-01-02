export function makeDiamond(k,kit){
 const {P,S,E,R,G,pair,j,D,L,sway}=kit;
 const milk='#fff7e8',ink='#242842',sky='#8bd1e8',ice='#d8f6f7';
 const edge=D(j,.44),shade=D(j,.24),soft=L(j,.18),pale=L(j,.48);
 // A narrow rolled sole with a single vamp. Keep the strap clear of the toes.
 function shoe(t){
  const upper=D(j,.54);
  R(t,-30,1,60,29,11,'#1d2033');
  R(t,-30,-6,60,30,12,upper);
  P(t,'M-29 10Q0 1 29 10L28 16Q0 8 -28 16Z',shade);
  S(t,'M-11 1L11 1',sky,3)
 }
 function jacket(b){
  // Flat satin lapels with a soft silk cravat gathered under the chin.
  P(b,'M-38 -87L38 -87L15 15L-15 15Z',ink);
  pair(b,t=>{
   P(t,'M19 -83L59 -77L39 -53L52 -48L7 16Z',edge);
   P(t,'M20 -82L55 -78L35 -54L47 -49L9 9Z',soft);
   S(t,'M50 -73L35 -54L45 -49L14 -1',pale,2);
   for(const y of [-13,4])E(t,36,y,6.6,6.6,sky)
  });
  P(b,'M-27 -79Q0 -69 27 -79L12 -57L22 -26L0 -13L-22 -26L-12 -57Z','#b0c7dc');
  P(b,'M-27 -79Q0 -69 27 -79L10 -57L17 -30L-2 -19L-15 -29L-10 -57Z',milk);
  P(b,'M-2 -52L7 -35L-4 -27Z','#d2e2eb');
  E(b,0,-58,22,21,ink);E(b,0,-59,13,14,sky)
 }
 function hat(q){
  const h=G(q,-2,145,1,1,-9);
  // The lower plane of the felt brim sits across the two horn roots.
  P(h,'M-59 -3Q0 -21 56 2L55 11Q0 3 -52 13Z','#8bbebd');
  P(h,'M-77 -1Q-68 -20 -12 -22Q51 -20 76 1Q80 8 64 9Q-7 1 -62 10Q-82 10 -77 -1Z',ink);
  P(h,'M-76 -2Q-62 -21 -6 -23Q55 -20 76 1Q45 -9 -6 -7Q-49 -6 -76 4Z',shade);
  P(h,'M-52 -9L-41 -50Q-39 -62 -24 -60C-9 -58 -8 -53 6 -56Q40 -64 42 -45L50 -8Q0 -19 -52 -9Z',edge);
  P(h,'M-44 -20L-38 -50Q-36 -58 -25 -56Q-3 -46 12 -52Q31 -57 35 -47L43 -17Z',j);
  P(h,'M-49 -30Q-10 -43 47 -27L49 -13Q1 -23 -52 -10Z',sky);
  P(h,'M-49 -19Q-12 -32 49 -18L50 -10Q-5 -21 -52 -8Z','#5589ae');
  P(h,'M-76 1Q-6 -26 76 3C77 18 44 5 6 6C-30 5 -83 19 -76 1Z',ink);
  const plume=sway(h,31,-15,6);
  P(plume,'M31 -15Q32 -47 68 -52Q66 -38 54 -34L60 -34Q53 -22 31 -15Z',ice);
  P(plume,'M31 -15Q43 -36 59 -44Q44 -30 39 -17Z',sky);
  E(h,33,-17,13,13,ink);E(h,33,-17,7,7,ice)
 }
 function eyes(q){
  // Leave the expression layer, pupils and blinks visible inside the mask.
  pair(q,t=>{
   P(t,'M0 -5C14 -26 37 -13 55 -23Q56 13 32 18Q18 20 7 8L0 7Z',ink);
   P(t,'M10 -2C12 -13 24 -13 40 -13Q44 10 28 14Q10 14 10 -2Z','#adddd8');
   S(t,'M35 -15Q45 -15 50 -17',sky,2.2)
  })
 }
 function back(b){
  const cape=sway(b,0,-59,4.7);
  P(cape,'M-67 -88C-128 -27 -101 2 -167 20Q-131 58 -72 43Q-21 36 0 47Q75 69 166 19Q131 18 114 -17L69 -88Z',ink);
  P(cape,'M-65 -74Q-129 54 -38 31Q66 27 154 24Q77 62 5 43Q-33 33 -72 40Q-125 52 -157 24Q-123 30 -65 -74Z','#578cb9');
  pair(cape,t=>{
   P(t,'M45 -81Q79 -73 114 -110Q97 -64 89 -54Q107 -1 153 22Q113 29 64 10Z',edge);
   P(t,'M75 -55Q101 1 133 22Q111 28 96 22Z',j);
   P(t,'M76 -70L107 -99L90 -61Z',sky)
  })
 }
 function prop(q,held){
  // A single large brilliant cut with a low, broad table.
  const a=G(q,held?-17:0,held?-36:-44,1,1,held?-14:0);
  P(a,'M-49 -12L-29 -36L29 -36L49 -12L0 44Z','#3664a4');
  P(a,'M-49 -12L-29 -36L29 -36L49 -12Z','#bbf4fb');
  P(a,'M-49 -12L-19 -12L0 44Z','#60b4da');
  P(a,'M-19 -12L0 44L19 -12Z','#83ddf1');
  P(a,'M-29 -36L0 -36L-19 -12Z','#77cde5');
  P(a,'M0 -36L29 -36L19 -12Z',ice);
  P(a,'M19 -12L29 -36L49 -12Z','#64b3db');
  P(a,'M-19 -12L-6 -29L9 -12Z','#e5ffff')
 }
 return {hat,eyes,shoe,jacket,prop,back}
}
