// Three outfits in the same part spaces as the subscription rig. All curves
// are authored in local coordinates, including loose accessories and grips.
export function makeTrio(k,kit){
 const {P,S,E,R,G,pair,j,D,L,sway}=kit;
 const milk='#fff7e8',ivory='#ffedca',gold='#ecb65e',honey='#c48240',
       pink='#f6afb0',blush='#df797d',rose='#ac4b5a',cocoa='#633f43',
       ink='#242842',navy='#303650',sky='#8bd1e8',ice='#d8f6f7';
 const edge=D(j,.44),shade=D(j,.24),soft=L(j,.18),pale=L(j,.48);
 const dark=['#33353e','#304975','#302f50','#2d355a'].includes(j);
 // A narrow rolled sole with a single vamp. Keep the strap clear of the toes.
 function shoe(t){
  const upper=k===12?'#754740':k===20?D(j,.54):D(j,.35);
  R(t,-30,1,60,29,11,k===12?'#523638':k===20?'#1d2033':edge);
  R(t,-30,-6,60,30,12,upper);
  if(k===12){
   P(t,'M-23 -5Q0 -11 23 -5L19 5Q0 9 -19 5Z',milk);
   S(t,'M-21 2Q0 7 21 2',upper,6);
   E(t,20,2,7,7,gold);
   P(t,'M-26 18Q-17 5 6 12Q-12 11 -26 18Z','#a16956')
  }else if(k===20){
   P(t,'M-29 10Q0 1 29 10L28 16Q0 8 -28 16Z',shade);
   S(t,'M-11 1L11 1',sky,3)
  }else{
   R(t,-30,-6,60,13,6,j);
   P(t,'M-28 15Q0 8 28 15Q30 24 17 24L-17 24Q-30 24 -28 15Z',soft);
   for(const x of [-10,10])S(t,'M'+x+' 15L'+x+' 20',shade,2.2)
  }
 }
 function jacket(b){
  if(k===12){
   // Peter Pan collar, a slightly asymmetric bow, and a merino cardigan.
   P(b,'M-77 0Q0 8 77 0L76 10Q0 21 -76 10Z',shade);
   S(b,'M0 -48L0 14',shade,3);
   for(const y of [-17,3]){E(b,0,y+2,10,10,shade);E(b,0,y,9,9,milk)}
   pair(b,t=>{
    P(t,'M0 -75L59 -85C58 -40 25 -28 0 -55Z',shade);
    P(t,'M0 -77L59 -85C55 -43 25 -34 0 -58Z',milk);
    S(t,'M27 -17L47 -21',shade,7);S(t,'M27 -19L47 -23',soft,4)
   });
   const bow=G(sway(b,0,-57,6),0,-52,.89,.89,-5);
   pair(bow,t=>{
    P(t,'M1 0L12 -2L21 24L12 21L6 27Z',rose);
    P(t,'M1 -4Q35 -29 31 -1Q31 16 4 5Z',cocoa);
    P(t,'M2 -4Q35 -29 31 -1Q29 8 5 2Z',rose)
   });
   R(bow,-7,-8,14,16,5,'#c05a63')
  }else if(k===20){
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
  }else{
   // A soft ribbed belly inside a roomy onesie. The old coin has a
   // square opening, with a simple doubled cord to hold it.
   P(b,'M-43 13Q-40 -61 0 -61Q40 -61 43 13Q0 20 -43 13Z',ivory);
   for(const y of [-16,0])S(b,'M-32 '+y+'Q0 '+(y+7)+' 32 '+y,'#e4c897',3);
   pair(b,t=>{
    P(t,'M0 -50Q28 -75 66 -82Q65 -42 12 -35Z',edge);
    P(t,'M0 -54Q25 -79 66 -85Q63 -54 11 -41Z',soft)
   });
   S(b,'M-28 -67Q0 -26 28 -67',edge,5);
   const coin=sway(b,0,-57,9,2);
   E(coin,0,-41,38,38,honey);E(coin,0,-44,37,36,gold);
   E(coin,0,-44,28,28,'#ffda86');
   R(coin,-6.5,-50.5,13,13,2,honey);R(coin,-5,-47.5,10,10,1,edge)
  }
 }
 function hat(q){
  if(k===12){
   // Beret with an off-centre crown, rolled leather band and a small
   // enamel cherry brooch. The lower edge follows the head's brow.
   const t=G(q,-2,145,1,1,-8);
   S(t,'M-9 -41Q-13 -54 -8 -57',shade,7);
   P(t,'M-54 -3Q-23 -15 53 -3L47 9Q3 3 -49 10Z','#91c2be');
   P(t,'M-58 -14Q-69 -40 -29 -49C8 -57 59 -44 62 -24Q67 -14 50 -5Q-4 -13 -53 1Z',shade);
   P(t,'M-60 -12C-74 -32 -42 -49 -18 -51C12 -55 58 -45 62 -26C63 -10 42 -16 22 -16Q-15 -17 -47 -6Q-57 -4 -60 -12Z',j);
   P(t,'M-51 -30Q-37 -45 -8 -45Q-31 -41 -51 -30Z',soft);
   P(t,'M-54 -7Q-1 -21 53 -11L49 -1Q-3 -7 -51 5Z',shade);
   S(t,'M-48 3Q0 -8 48 -2',edge,3.5);
   const pin=G(t,32,-24,1,1,12);
   S(pin,'M-7 7Q1 0 0 -8Q9 -2 7 5','#476958',2.5);
   P(pin,'M0 -8Q-6 -17 -15 -12Q-12 -4 0 -8Z','#486f52');
   E(pin,-8,5,13,14,'#a73644');E(pin,7,6,15,15,'#c1454d')
  }else if(k===20){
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
  }else{
   // Two little rounded fins, one crest, and a broad plush muzzle. The
   // two original cream horns double as the dragon's horns.
   const fins=sway(q,0,109,5);
   P(fins,'M-17 108Q-16 91 -3 83Q5 77 9 86L17 111Z',honey);
   P(fins,'M-16 103Q-7 79 3 82Q9 83 12 104Z',gold);
   pair(q,t=>{
    P(t,'M45 141C60 135 86 140 90 126C94 139 86 149 78 150Q89 154 87 160Q70 170 55 159Z',shade);
    P(t,'M58 142Q80 142 90 129Q87 143 71 150Q80 151 85 158Q68 159 58 154Z',soft)
   });
   P(q,'M-69 174C-80 118 -41 97 0 97C41 97 80 118 69 174Q67 184 59 180Q46 151 0 153Q-46 151 -59 180Q-67 184 -69 174Z',edge);
   P(q,'M-69 169C-78 117 -43 96 0 96C43 96 78 117 69 169Q66 181 60 174Q46 147 0 148Q-46 147 -60 174Q-66 181 -69 169Z',j);
   pair(q,t=>{
    P(t,'M28 150L40 152Q34 170 30 159Z',milk);
    E(t,34,124,7,9,dark?milk:'#193946');
    E(t,45,133,11,5,soft);
    E(t,14,109,8,6,soft)
   });
   E(q,0,113,10,7,soft);
   P(q,'M-31 144C-32 121 32 121 31 144C31 161 -31 161 -31 144Z',shade);
   P(q,'M-31 141C-32 118 32 118 31 141C31 155 -31 155 -31 141Z',pale);
   pair(q,t=>{
    E(t,11,137,4.5,5,edge);
    S(t,'M28 142C42 146 50 136 58 144Q64 150 57 152',ivory,2.5)
   })
  }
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
  if(k===12){
   const bag=G(sway(b,63,-44,7),86,-17,.98,.98,10);
   S(bag,'M-15 -32L-15 -50Q-14 -61 0 -61Q15 -61 15 -43L15 -30',cocoa,7);
   R(bag,-39,-44,78,84,18,cocoa);R(bag,-37,-43,74,76,17,'#ab6550');
   R(bag,0,-9,40,37,9,'#834435');
   R(bag,-9,-17,49,19,8,'#ce875c');R(bag,17,-6,10,14,4,gold)
  }else if(k===20){
   const cape=sway(b,0,-59,4.7);
   P(cape,'M-67 -88C-128 -27 -101 2 -167 20Q-131 58 -72 43Q-21 36 0 47Q75 69 166 19Q131 18 114 -17L69 -88Z',ink);
   P(cape,'M-65 -74Q-129 54 -38 31Q66 27 154 24Q77 62 5 43Q-33 33 -72 40Q-125 52 -157 24Q-123 30 -65 -74Z','#578cb9');
   pair(cape,t=>{
    P(t,'M45 -81Q79 -73 114 -110Q97 -64 89 -54Q107 -1 153 22Q113 29 64 10Z',edge);
    P(t,'M75 -55Q101 1 133 22Q111 28 96 22Z',j);
    P(t,'M76 -70L107 -99L90 -61Z',sky)
   })
  }else{
   const tail=sway(b,61,24,10);
   for(const [x,y,r] of [[107,4,-10],[119,-13,-34],[134,-34,-52]]){
    P(G(tail,x,y,1,1,r),'M-13 8Q-2 -30 5 -13L16 9Z',gold)
   }
   P(tail,'M42 4C123 31 115 -41 160 -62C174 -10 151 54 62 55Z',shade);
   P(tail,'M44 3C126 28 115 -48 160 -62Q154 36 67 43Z',j);
   P(tail,'M78 43Q154 33 160 -62Q183 41 78 51Z',ivory);
   E(tail,133,3,10,10,soft);E(tail,120,14,7,7,soft)
  }
 }
 function prop(q,held){
  if(k===12){
   // Ceramic piggy bank. The coin pivots in the slot with the bank.
   const a=G(q,held?-30:0,held?-22:-37,.95,.95,held?-6:0);
   const c=held?sway(a,0,-28,10,2):a;
   E(c,0,-36,33,33,honey);E(c,0,-38,32,32,gold);
   E(c,0,-38,24,24,'#ffdb84');S(c,'M0 -45L0 -37',honey,3);
   S(a,'M35 -5Q52 -18 49 -4Q45 2 43 -4Q45 -14 54 -13',blush,4);
   pair(a,t=>R(t,16,21,15,18,6,blush));
   E(a,0,0,86,65,blush);E(a,1,-3,84,61,pink);
   R(a,-8,-32,26,5,2,rose);
   P(a,'M-35 -20Q-31 -45 -24 -40L-12 -27Z',blush);
   E(a,-23,-6,7,8,cocoa);E(a,-15,5,11,7,'#ec898d');
   R(a,-48,-5,17,20,6,'#ed8b8c');R(a,-47,0,4,9,2,rose)
  }else if(k===20){
   // A single large brilliant cut with a low, broad table.
   const a=G(q,held?-27:0,held?-23:-44,1,1,held?-14:0);
   P(a,'M-49 -12L-29 -36L29 -36L49 -12L0 44Z','#3664a4');
   P(a,'M-49 -12L-29 -36L29 -36L49 -12Z','#bbf4fb');
   P(a,'M-49 -12L-19 -12L0 44Z','#60b4da');
   P(a,'M-19 -12L0 44L19 -12Z','#83ddf1');
   P(a,'M-29 -36L0 -36L-19 -12Z','#77cde5');
   P(a,'M0 -36L29 -36L19 -12Z',ice);
   P(a,'M19 -12L29 -36L49 -12Z','#64b3db');
   P(a,'M-19 -12L-6 -29L9 -12Z','#e5ffff')
  }else{
   const a=G(q,held?-28:0,held?-24:-39,1,1,held?-8:0);
   E(a,0,0,78,78,'#be783d');E(a,1,-3,75,71,'#edac4c');
   E(a,5,-7,64,60,'#ffda86');
   P(a,'M-29 -9C-11 -36 26 -21 19 0Q15 12 2 9Q12 6 9 -3Q6 -10 -5 -8C-18 -4 -16 17 8 22Q-30 26 -29 -9Z','#eea749');
   P(a,'M-27 -16Q-14 -40 13 -29Q-7 -31 -18 -14Z','#fff0bc')
  }
 }
 return {jacket,hat,eyes,back,prop,shoe}
}
