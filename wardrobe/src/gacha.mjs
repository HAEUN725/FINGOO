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
  // A shared curved hem and the short, inset shadow under the chin.
  P(b,'M-72 -21Q-62 11 -50 11Q-3 19 57 12Q74 10 76 -14L76 6Q75 16 61 17Q0 23 -60 17Q-74 15 -72 -21Z',shade);
  P(b,'M-63 -82L63 -82L69 -62Q0 -47 -69 -62Z',shade);
  if(k===9){
   // Double-breasted uniform. Soft highlights at the lapel folds.
   P(b,'M-42 -90L42 -90L0 -27Z',ivory);
   P(b,'M-12 -79L12 -79L6 -66L12 -43L0 -31L-12 -43L-6 -66Z',navy);
   P(b,'M-6 -67L-2 -67L-3 -39L-10 -46Z','#3b506b');
   pair(b,q=>{
    P(q,'M28 -84L50 -76L35 -64L48 -56L0 -23Z',rim);
    P(q,'M29 -84L50 -79L33 -65L45 -58L0 -27Z',L(j,.21));
    P(q,'M33 -65L45 -58L0 -27L21 -55Z',light);
    S(q,'M6 -33L42 -58',L(j,.33),2);
    S(q,'M50 -72L72 -61',rim,12);S(q,'M50 -74L72 -63',gold,7);
    S(q,'M50 -76L69 -67',glint,2);
    for(const y of [-20,1]){E(q,15,y+1,10,10,rim);E(q,15,y,8.5,8.5,brass);E(q,15,y-1,8,7,gold);E(q,14,y-2,3,3,glint)}
    S(q,'M35 -6L60 -10',shade,7);S(q,'M35 -8L60 -12',light,4)
   });
   R(b,30,-41,28,12,3,rim);R(b,30,-42,28,10,3,brass);R(b,30,-42,28,7,2,gold);R(b,34,-40,14,2,1,glint)
  }else if(k===10){
   // Cropped broadcast blazer, slim piping and a short press pass.
   P(b,'M-41 -89L41 -89L24 14Q0 17 -24 14Z',ivory);
   P(b,'M-32 -80Q0 -58 32 -80L20 -62Q0 -50 -20 -62Z',pale);
   pair(b,q=>{
    P(q,'M24 -88L56 -73L43 -55L54 -50L22 -16L20 13L12 15L12 -45Z',shade);
    P(q,'M21 -88L54 -75L39 -57L50 -51L14 -14L11 -9L12 -47Z',L(j,.29));
    P(q,'M39 -57L50 -51L11 -9L20 -40Z',light);
    S(q,'M16 -16L47 -50',L(j,.64),3.3);
    S(q,'M36 -4L59 -13',shade,6);S(q,'M36 -6L59 -15',L(j,.25),3);
   });
   // Enamel chart pin
   S(b,'M38 -34L46 -42L52 -38L62 -49',ivory,4);
   P(b,'M53 -50L63 -51L62 -41Z',ivory);
   S(b,'M-12 -70L0 -40L12 -70',navy,4);
   const badge=G(b,-1,-23,1,1,5);
   R(badge,-14,-16,28,34,4,navy);R(badge,-11,-10,22,24,2,'#f8fcff');
   R(badge,-5,-15,10,3,1.5,mint);E(badge,0,-3,8,8,shade);R(badge,-7,5,14,4,2,j)
  }else{
   // Satin-faced waistcoat with a soft, folded silk bow.
   for(let x=-52;x<=52;x+=13)S(b,'M'+x+' -56L'+x+' 9',L(j,.105),1.6);
   P(b,'M-45 -90L45 -90L0 -19Z',ivory);
   pair(b,q=>{
    P(q,'M33 -87L59 -71L42 -60L52 -55L0 -16Z',rim);
    P(q,'M34 -86L56 -73L38 -62L48 -56L0 -19Z',shade);
    S(q,'M3 -22L47 -56',L(j,.24),2.6);
    P(q,'M5 -63C35 -78 38 -69 34 -49Q32 -40 4 -53Z',rim);
    P(q,'M4 -63C36 -80 36 -71 32 -52Q30 -44 2 -56Z','#8a3441');
    P(q,'M3 -64C35 -80 35 -72 31 -56Q29 -49 3 -58Z','#cd5660');
    P(q,'M4 -60Q27 -68 20 -61L10 -57Z','#9d3344');
    S(q,'M17 -67L26 -70','#fc9590',2.6)
   });
   R(b,-8,-68,16,17,5,'#842d3c');R(b,-7,-68,14,13,5,'#b8404e');
   R(b,-4,-67,8,3,1.5,'#fa8385');
   for(const y of [-10,6]){E(b,0,y,8,8,brass);E(b,-.5,y-1,6,6,glint)}
   P(b,'M29 -32L42 -44L46 -38L54 -42L59 -33Z',ivory);
   S(b,'M30 -30L59 -34',rim,6);
   S(b,'M4 -10C19 9 50 10 55 -9',brass,3.6);
   S(b,'M4 -11C19 8 50 9 55 -10',glint,2);
   E(b,55,-12,12,12,brass);E(b,55,-13,10,10,gold);E(b,55,-13,6,6,shade)
  }
 }
 function hat(root,bridge){
  const q=k===9?G(root,0,16,.94,.9):root;
  if(k===9){
   // Padded crown, enamel insignia and a shallow visor with a brass lip.
   P(q,'M-46 142Q0 134 46 142Q39 162 20 159Q0 157 -20 159Q-40 162 -46 142Z','#8cc6c1');
   P(q,'M-51 129C-68 115 -55 103 -34 98Q0 88 34 98C55 103 68 115 51 129L42 140L-42 140Z',rim);
   P(q,'M-55 123C-62 109 -38 96 0 96C38 96 62 109 55 123Q0 108 -55 123Z',L(j,.19));
   P(q,'M-56 121C-46 95 46 95 56 121L47 130Q0 120 -47 130Z',j);
   S(q,'M-47 113Q-37 105 -20 103',L(j,.38),2.5);
   P(q,'M-48 125Q0 113 48 125L43 144L-43 144Z',black);
   S(q,'M-47 125Q0 113 47 125',shade,3);
   S(q,'M-42 136Q0 126 42 136',brass,4.5);
   S(q,'M-42 135Q0 125 42 135',gold,3);
   pair(q,a=>{
    E(a,42,135,7,7,brass);E(a,42,134,6,6,gold);E(a,41,133,2.6,2.6,glint);
    P(a,'M10 119L30 115Q28 124 12 126L10 128Z',gold);
    S(a,'M15 120L26 117',glint,1.6)
   });
   P(q,'M-48 143Q0 132 48 143Q42 160 21 157Q0 155 -21 157Q-42 160 -48 143Z',brass);
   P(q,'M-49 141Q0 131 49 141Q40 158 21 155Q0 152 -21 155Q-40 158 -49 141Z',black);
   P(q,'M-45 142Q-20 137 1 138L-18 151Q-37 155 -45 142Z','#2d415e');
   S(q,'M-41 144L-24 141',L(j,.29),1.8);
   E(q,0,121,32,32,navy);E(q,0,119,31,31,brass);E(q,0,118,30,30,gold);
   E(q,0,119,24,24,navy);S(q,'M-12 113Q-8 105 1 105',glint,2);
   bank(G(q,0,119,.8),glint)
  }else if(k===10){
   // Band runs behind the horns. The hinged pads hug the head.
   const band=bridge;
   S(band,'M-70 181C-77 138 -53 121 0 121C53 121 77 138 70 181',navy,14);
   S(band,'M-70 168C-69 132 -46 119 0 119C46 119 69 132 70 168',j,9);
   S(band,'M-45 127Q-30 118 4 118',L(j,.5),2.7);
   pair(q,u=>{
    const c=G(u,70,184,1,1,8);
    R(c,-7,-34,14,22,4,navy);R(c,-3,-30,7,15,3,pale);
    R(c,-15,-22,30,47,13,black);
    R(c,-14,-21,22,41,11,'#364866');
    R(c,-9,-22,27,44,12,shade);
    R(c,-8,-22,25,40,12,L(j,.3));
    R(c,-6,-19,23,37,11,j);
    E(c,5,0,17,25,shade);E(c,5,-1,16,23,navy);
    R(c,3,-8,4,14,2,mint);
    S(c,'M-3 -15Q0 -20 6 -19',ivory,2.2);
   });
   S(q,'M71 198Q71 222 46 222L38 222',navy,4.3);
   E(q,71,198,8,8,black);E(q,71,198,4,4,pale);
   const mic=G(q,39,222,1,1,-4);
   R(mic,-11,-6,23,12,6,black);R(mic,-10,-6,20,9,5,'#334461');
   R(mic,-6,-3,4,5,2,mint)
  }else{
   // Silk top hat with turned up brim and a pleated ribbon.
   const h=G(q,3,145,.94,.94,-6);
   P(h,'M-44 0Q0 -7 45 0L38 7Q0 16 -35 10Z','#87c5be');
   P(h,'M-54 -6Q0 -21 54 -6C65 -2 46 9 0 9C-46 9 -65 -2 -54 -6Z',black);
   E(h,0,-4,111,17,'#33425a');
   E(h,0,-2,99,13,navy);
   P(h,'M-38 -55L38 -55Q31 -28 31 -3Q0 6 -31 -3Q-31 -28 -38 -55Z','#142137');
   P(h,'M-33 -54L-10 -51L-11 -1L-27 -3Z','#2e4057');
   P(h,'M-30 -54L-25 -54L-21 -15L-26 -16Z','#41546a');
   E(h,0,-55,76,15,'#445872');E(h,0,-54,73,12,'#24324a');
   S(h,'M-32 -58Q-20 -62 -3 -62','#72849a',1.8);
   P(h,'M-33 -25Q0 -16 33 -25L31 -6Q0 2 -31 -6Z',shade);
   P(h,'M-33 -24Q0 -16 33 -24L32 -13Q0 -5 -32 -13Z',j);
   P(h,'M-27 -22L-12 -20L-12 -10L-26 -12Z',L(j,.19));
   S(h,'M-30 -7Q0 0 30 -7',gold,2);
   const pin=G(h,22,-15);
   E(pin,0,0,17,17,brass);E(pin,0,-1,16,16,gold);E(pin,0,-1,12,12,shade);
   P(pin,'M0 -7L2 -3L6 -1L2 1L0 5L-2 1L-6 -1L-2 -3Z',glint);
   S(h,'M-49 -3Q-39 3 -21 3','#586778',2.3)
  }
 }
 function eyes(q){
  if(k!==11)return;
  S(q,'M46 5C61 14 55 32 43 36',brass,2.5);
  S(q,'M50 9Q56 14 54 21',glint,1.2);
  E(q,43,36,4,4,gold);
  // End slightly past the start to keep the last quadrant of this open stroke.
  const circle='M11 -2C11 -12 19 -20 29 -20C39 -20 47 -12 47 -2C47 8 39 16 29 16C19 16 11 8 11 -2.1';
  S(q,circle,'#995c29',5);S(q,circle,gold,3.5);
  S(q,'M13 -10Q18 -20 30 -20',glint,2.6);
  S(q,'M16 -5Q17 -11 22 -13M39 6L36 9',ivory,2.3);
  E(q,46,5,6,6,brass);E(q,46,4,4.5,4.5,glint)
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
   const t=G(q,held?-29:0,held?-25:-21,1,1,held?-5:0);
   function bar(b){
    P(b,'M-46 5L-41 -8L-23 -17L38 -17L45 0Q46 3 41 5L30 11L-41 11Q-48 11 -46 5Z','#b96825');
    P(b,'M-45 5L-40 -8L24 -8L30 7L-42 7Z','#f3a332');
    P(b,'M-41 -8L-23 -17L38 -17L24 -8Z','#ffea90');
    P(b,'M24 -8L38 -17L44 1L30 8Z','#d18126');
    P(b,'M-26 -8L-14 -8L-24 7L-36 7Z','#ffcf57');
    P(b,'M-11 -8L-6 -8L-16 7L-21 7Z','#ffcf57');
    S(b,'M-40 -8L24 -8L36 -15',ivory,2);
    R(b,-4,-5,20,9,2,'#bf7024');R(b,-2,-4,16,6,1,'#ffcb53')
   }
   bar(G(t,0,10));bar(G(t,1,-11,.89));
   P(t,'M-34 -46Q-32 -32 -21 -32Q-32 -29 -34 -18Q-37 -30 -47 -32Q-36 -33 -34 -46Z','#ffcf63');
   E(t,-34,-32,7,7,ivory)
  }else if(k===10){
   const t=G(q,held?-30:0,held?-25:-32,1,1,held?-8:0);
   R(t,-45,-36,90,70,10,black);R(t,-44,-36,88,66,9,L(j,.22));
   R(t,-41,-34,82,62,7,navy);
   P(t,'M-38 -21L-38 -26Q-38 -31 -33 -31L5 -31L-38 13Z','#283d58');
   for(const y of [-10,4,18])S(t,'M-33 '+y+'L33 '+y,'#354963',1.4);
   for(const [x,y,l,a] of [[-29,9,12,1],[-17,4,10,0],[-5,0,17,1],[7,-6,11,0],[19,-10,15,1],[30,-16,11,1]]){
    const c=a?mint:'#ff8179';R(t,x-3.8,y-l/2,7.6,l,1.6,c);R(t,x-1,y-l/2-4,2,l+8,1,c)
   }
   E(t,-31,-23,5,5,mint);R(t,-25,-25,16,4,2,pale);
   R(t,-7,23,14,2.5,1.2,pale)
  }else{
   const t=G(q,held?-32:0,held?-30:-39,1,1,held?-6:0);
   P(t,'M-14 -22L-26 -39Q-29 -46 -16 -45Q-3 -56 8 -46Q26 -50 24 -40L13 -22Z','#ba702a');
   P(t,'M-11 -23L-23 -41L-10 -39Q-3 -53 6 -41L21 -44L11 -23Z','#ffdf79');
   P(t,'M-8 -24L-13 -38L-3 -26L9 -41L6 -24Z','#ee992d');
   P(t,'M-12 -24C-42 -7 -57 33 -22 39Q0 43 22 39C55 34 44 -8 12 -24Z','#bb6b27');
   P(t,'M-12 -24C-39 -10 -55 28 -22 35Q0 39 22 35C53 28 39 -9 12 -24Z','#ef9d31');
   P(t,'M-11 -23C-35 -8 -49 24 -20 29C16 35 38 22 33 6Q30 -10 10 -23Z','#ffca55');
   S(t,'M-32 5Q-29 -5 -20 -10',glint,5.5);E(t,-33,13,5,5,glint);
   R(t,-18,-28,36,9,4,shade);R(t,-18,-28,36,5,2,j);
   S(t,'M11 -25Q28 -21 26 -10M11 -25Q19 -21 17 -13',shade,4);
   won(G(t,-1,6,1.14), '#94461c')
  }
 }
 return {jacket,hat,eyes,back,prop};
}
