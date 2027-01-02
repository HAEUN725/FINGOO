// Coordinates are local to the chest, forehead, eye line or moving grip.
export function makeGacha(k,{P,S,E,R,G,pair,j,D,L}){
 const navy='#1a293d',black='#112133',ivory='#fff8e8',brass='#c18c43',gold='#edc875',glint='#ffedb4';
 const pale='#d6e1ee',mint='#52e1b5',shade=D(j,.3),rim=D(j,.48),light=L(j,.16);
 function bank(t,c){
  P(t,'M-11 -4L0 -10L11 -4L11 -2L-11 -2Z',c);
  for(const x of [-7,0,7])R(t,x-1.35,-1,2.7,7,0.5,c);
  R(t,-11,7,22,2.5,.8,c)
 }
 function won(t,c){
  S(t,'M-14 -11L-8 11L0 -10L8 11L14 -11M-17 -2L17 -2M-17 3L17 3',c,3.2)
 }
 function jacket(b){
  if(k===9){
   // Double-breasted bank uniform and brass epaulettes.
   P(b,'M-43 -92L43 -92L0 -38Z',ivory);
   P(b,'M-10 -79L10 -79L6 -69L11 -48L0 -36L-11 -48L-6 -69Z',navy);
   pair(b,q=>{
    P(q,'M29 -85L51 -80L37 -67L48 -60L0 -30Z',rim);
    P(q,'M29 -87L49 -80L34 -68L44 -61L0 -33Z',light);
    S(q,'M46 -72L70 -61',rim,11);S(q,'M47 -75L71 -64',gold,6);
    for(const y of [-27,-5]){E(q,14,y+1,8,8,rim);E(q,14,y,7,7,gold);E(q,13,y-1,3,3,glint)}
    S(q,'M31 -11L62 -14',shade,5)
   });
   R(b,30,-46,26,10,2,brass);R(b,30,-47,26,8,2,gold);R(b,34,-44,15,2,1,glint);
   S(b,'M-60 9Q0 17 60 9',shade,2.4)
  }else if(k===10){
   // Short broadcast jacket over an ivory knit.
   P(b,'M-45 -95L45 -95L22 -52L22 13L-22 13L-22 -52Z',ivory);
   P(b,'M-38 -81Q0 -59 38 -81L20 -66Q0 -52 -20 -66Z',pale);
   pair(b,q=>{
    P(q,'M21 -86L53 -75L41 -55L53 -51L20 -13L16 15L10 16L14 -48Z',shade);
    P(q,'M18 -87L52 -77L37 -57L48 -52L17 -19L11 -11L10 -46Z',light);
    S(q,'M14 9L14 -17L45 -51',L(j,.46),2.2);
    S(q,'M42 -7L60 -19',rim,4);
   });
   S(b,'M35 -35L43 -43L49 -39L60 -50',ivory,3.2);
   P(b,'M53 -51L61 -52L60 -44Z',ivory);
   S(b,'M-6 -68L0 -38L7 -68',navy,3);
   R(b,-11,-39,22,26,3,navy);R(b,-9,-34,18,18,2,ivory);
   E(b,0,-29,7,7,j);R(b,-5,-23,10,3,1,j)
  }else{
   // Pinstriped waistcoat, pocket square and fob chain.
   for(let x=-54;x<=54;x+=12)S(b,'M'+x+' -59L'+x+' 10',L(j,.1),1.3);
   P(b,'M-46 -92L46 -92L0 -24Z',ivory);
   pair(b,q=>{
    P(q,'M35 -85L56 -73L39 -62L50 -57L0 -21Z',rim);
    P(q,'M33 -85L53 -74L35 -63L46 -57L0 -24Z',shade);
    S(q,'M2 -24L43 -57',L(j,.16),2);
    P(q,'M0 -63Q36 -82 32 -62L30 -50Q27 -45 0 -56Z','#682739');
    P(q,'M3 -61Q31 -77 30 -66L29 -54Q26 -51 2 -57Z','#a8464c');
   });
   R(b,-7,-66,14,14,4,'#87323f');
   for(const y of [-14,4])E(b,0,y,6.5,6.5,gold);
   P(b,'M29 -33L41 -44L44 -38L54 -42L58 -34Z',ivory);S(b,'M29 -32L59 -35',rim,4);
   S(b,'M3 -12C21 12 54 7 59 -16',gold,2.5);E(b,59,-15,7,7,brass)
  }
 }
 function hat(q){
  if(k===9){
   // A low peaked cap sits firmly between the horns.
   P(q,'M-47 128Q-59 115 -41 108L-10 97Q0 93 10 97L41 108Q59 115 47 128L37 145L-37 145Z',shade);
   P(q,'M-46 126Q-57 115 -39 109L-9 99Q0 96 9 99L39 109Q57 115 46 126L38 137Q0 130 -38 137Z',j);
   S(q,'M-46 116Q0 99 46 116',light,1.8);
   P(q,'M-40 130Q0 122 40 130L38 145Q0 139 -38 145Z',navy);
   S(q,'M-38 136Q0 129 38 136',gold,2.5);
   P(q,'M-44 142Q0 134 44 142Q39 158 22 156Q0 153 -22 156Q-39 158 -44 142Z',brass);
   P(q,'M-45 141Q0 133 45 141Q38 156 22 154Q0 151 -22 154Q-38 156 -45 141Z',black);
   P(q,'M-43 142Q-20 137 5 139L-12 151L-29 152Z','#2d3e51');
   E(q,0,121,28,28,brass);E(q,0,120,27,27,gold);E(q,0,120,22,22,navy);
   bank(G(q,0,120,.72),glint);
   pair(q,u=>E(u,36,135,4.5,4.5,glint))
  }else if(k===10){
   // Low-profile headset with a double shell and a boom microphone.
   S(q,'M-74 179C-77 135 -53 115 0 115C53 115 77 135 74 179',black,9);
   S(q,'M-74 170C-73 130 -46 113 0 113C46 113 73 130 74 170',L(j,.2),4);
   pair(q,u=>{
    const c=G(u,70,184,1,1,8);
    R(c,-11,-20,24,41,9,black);R(c,-7,-18,21,35,8,shade);R(c,-5,-17,18,32,7,j);
    R(c,0,-10,9,18,4,navy);R(c,3,-6,3,10,1.5,mint);
    S(c,'M-4 -15L-2 -16',pale,2);
   });
   S(q,'M71 192Q71 214 50 216L39 217',black,3.3);
   R(G(q,38,217,1,1,-8),-10,-4.5,19,9,4,navy);E(q,34,216,3,3,mint)
  }else{
   const h=G(q,-3,139,1,1,-6);
   E(h,0,5,103,14,'#89bdb8');
   E(h,0,2,106,15,black);E(h,0,0,104,13,shade);
   P(h,'M-32 -49L32 -49L28 -1Q0 5 -28 -1Z',black);
   P(h,'M-29 -47L-15 -47L-13 -2L-25 -3Z','#273649');
   P(h,'M-29 -17Q0 -12 29 -17L28 -5Q0 0 -28 -5Z',j);
   S(h,'M-28 -6Q0 -1 28 -6',gold,1.4);
   E(h,0,-48,64,11,shade);E(h,0,-49,61,8,navy);
   R(h,12,-16,11,11,3,gold);R(h,14,-14,7,7,2,shade)
  }
 }
 function eyes(q){
  if(k!==11)return;
  S(q,'M43 7Q58 12 51 26Q47 35 39 37',brass,1.7);
  const circle='M8 0C8 -10 16 -18 26 -18C36 -18 44 -10 44 0C44 10 36 18 26 18C16 18 8 10 8 0';
  S(q,circle,'#865934',3.6);S(q,circle,gold,2.3);
  S(q,'M14 -7Q16 -11 20 -12',ivory,1.7);E(q,44,6,5,5,brass)
 }
 function back(b){
  if(k!==10)return;
  const u=G(b,-67,-28,1,1,-8);
  R(u,-38,-62,67,112,18,black);R(u,-36,-60,64,105,17,shade);
  R(u,-40,-14,41,48,10,rim);S(u,'M-38 -2L-13 -2',pale,3);
  R(u,-35,-3,5,12,2,brass)
 }
 function prop(q,held){
  if(k===9){
   const t=G(q,held?-32:0,held?-22:-20,1,1,held?-8:0);
   function bar(b){
    P(b,'M-46 8L-39 -9L-21 -16L40 -16L47 0L33 10L-44 10Z','#a66727');
    P(b,'M-45 7L-39 -9L27 -9L33 8Z','#efaa3e');
    P(b,'M-39 -9L-21 -16L40 -16L27 -9Z','#ffeb9b');
    P(b,'M27 -9L40 -16L46 0L33 8Z','#cc8232');
    P(b,'M-26 -8L-13 -8L-23 7L-37 7Z','#ffd76f');
    S(b,'M-38 -9L26 -9',ivory,1.8);
    R(b,-9,-4,21,7,2,'#c88829');R(b,-7,-3,17,4,1,'#ffca58')
   }
   bar(G(t,0,10));bar(G(t,1,-16,.91));
   P(t,'M-34 -46L-31 -37L-22 -34L-31 -31L-34 -22L-37 -31L-46 -34L-37 -37Z',glint)
  }else if(k===10){
   const t=G(q,held?-31:0,held?-26:-22,1,1,held?-9:0);
   R(t,-44,-36,88,68,8,black);R(t,-43,-36,86,65,7,shade);
   R(t,-39,-31,78,55,4,'#13283d');
   for(const y of [-11,2,15])S(t,'M-33 '+y+'L33 '+y,'#274255',1.3);
   for(const [x,y,l,a] of [[-28,7,11,1],[-17,5,9,0],[-6,0,16,1],[5,-5,10,0],[16,-11,15,1],[27,-18,10,1]]){
    const c=a?mint:'#ff8179';R(t,x-3.3,y-l/2,6.6,l,1.2,c);R(t,x-.75,y-l/2-4,1.5,l+8,.65,c)
   }
   E(t,-31,-23,4,4,mint);R(t,-26,-24.5,13,3,1.5,pale);
   R(t,-6,25,12,2,1,pale)
  }else{
   const t=G(q,held?-29:0,held?-32:-33,1,1,held?-10:0);
   P(t,'M-15 -24L-25 -41Q-20 -51 -8 -45Q-1 -54 6 -46Q17 -50 23 -43L12 -24Z',brass);
   P(t,'M-10 -25L-20 -43L-6 -39L0 -48L7 -40L18 -44L10 -24Z',glint);
   P(t,'M-12 -23C-39 -9 -55 34 -19 38Q0 43 22 38C52 33 39 -10 12 -23Z',brass);
   P(t,'M-11 -23C-33 -4 -48 29 -18 34Q0 39 18 34C48 26 32 -6 11 -23Z','#efbd65');
   P(t,'M-10 -20Q-40 8 -26 22Q-32 4 -4 -19Z',glint);
   R(t,-17,-28,34,8,4,shade);S(t,'M12 -25Q26 -18 24 -10',j,4);
   won(G(t,0,6,1.18),navy)
  }
 }
 return {jacket,hat,eyes,back,prop};
}
