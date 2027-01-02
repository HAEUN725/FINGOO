// Diamond hands: a falling market on the certificate, a closed lock and
// faceted mitts. The certificate stays on the character in two-hand poses.
export function makeDiamond(k,{P,S,R,E,G,pair,j,D,L,sway}){
 const ice='#d4faff',aqua='#73d6f2',blue='#489fdb',cobalt='#326bb4',
  ink='#182f50',white='#fffaf0',dark=D(j,.38),shade=D(j,.23),light=L(j,.16);
 function stone(q){
  P(q,'M-18 -3L-11 -12L11 -12L18 -3L0 15Z',cobalt);
  P(q,'M-18 -3L-11 -12L11 -12L18 -3Z',ice);
  P(q,'M-18 -3L-8 -3L0 15Z',blue);
  P(q,'M-8 -3L0 -12L8 -3L0 15Z',aqua);
  P(q,'M11 -12L18 -3L8 -3Z',blue)
 }
 function glove(t){
  // Same mount for resting, folded and face-covering hand layers.
  P(t,'M-23 -5L23 -5L25 10L16 27L0 32L-16 27L-25 10Z',cobalt);
  P(t,'M-23 -4L22 -4L22 9L0 28L-24 9Z',blue);
  P(t,'M-23 -3L22 -3L22 9L-24 9Z',ice);
  P(t,'M-10 9L0 -3L11 9L0 28Z',aqua);
  P(t,'M-23 -3L-10 9L-24 9Z',aqua);
  P(t,'M11 9L22 -3L22 9Z',blue);
  P(t,'M-10 9L11 9L0 21Z','#aaf0fc')
 }
 function hat(q){
  // A soft training beanie, with the folded brim seated between the horns.
  const b=G(q,-1,144,1,1,-3);
  P(b,'M-55 -8C-53 -42 -26 -58 2 -57C31 -57 52 -40 55 -8Z',shade);
  P(b,'M-50 -13Q-40 -58 3 -57Q43 -55 53 -11Z',j);
  pair(b,t=>S(t,'M11 -55Q27 -49 29 -18',shade,2.7));
  P(b,'M-56 -8Q0 -16 56 -8L49 10Q0 4 -49 10Z','#8fc4c3');
  P(b,'M-59 -16Q-58 -24 -47 -24Q0 -30 47 -24Q59 -23 59 -16L58 1Q58 10 47 6Q0 0 -47 6Q-59 9 -59 1Z',dark);
  P(b,'M-59 -16Q-58 -24 -47 -24Q0 -30 47 -24Q59 -23 59 -16L58 0Q0 -7 -58 0Z',light);
  pair(b,t=>{
   for(let x=24;x<53;x+=7)S(t,'M'+x+' -19L'+x+' -7',j,2.6)
  });
  R(b,-19,-26,38,26,6,ink);stone(G(b,0,-13,.78))
 }
 function eyes(q){
  // Determined brows remain independent of blinking and gaze.
  pair(q,t=>S(t,'M19 -16L33 -20','#244847',3.9))
 }
 function jacket(q){
  P(q,'M-75 1Q0 10 75 1L74 12Q0 23 -74 12Z',shade);
  S(q,'M-65 8Q0 16 65 8',aqua,3);
  P(q,'M-61 -87L61 -87Q54 -49 0 -48Q-54 -49 -61 -87Z',dark);
  P(q,'M-59 -87L59 -87Q49 -55 0 -54Q-49 -55 -59 -87Z',light);
  S(q,'M-46 -71Q0 -51 46 -71',aqua,6);
  // The short jersey wordmark is geometry, independent of font support.
  const t=G(q,0,-23,1.02);
  const c=['#f2bf55','#ceab81','#f4efe6','#ed939a'].includes(j)?ink:white;
  S(t,'M-38 -11L-38 11M-26 -11L-26 11M-37 0L-26 0',c,5);
  S(t,'M-17 -6Q-17 -12 -11 -12Q-5 -12 -5 -6L-5 6Q-5 12 -11 12Q-17 12 -17 6L-17 -5.9',c,5);
  S(t,'M4 -11L4 11L15 11M24 11L24 -11L29 -11Q38 -11 38 0Q38 11 29 11L24.1 11',c,5)
 }
 function shoe(t){
  R(t,-31,4,62,26,10,ink);
  R(t,-31,-7,62,31,12,light);
  P(t,'M-30 14Q0 8 30 14L30 21Q0 27 -30 21Z',ice);
  S(t,'M-11 -2L11 -2M-10 5L10 5',ink,3.3)
 }
 function back(b){
  const scarf=sway(b,50,-68,7,2);
  P(scarf,'M48 -64Q101 -47 145 -62Q144 -28 166 -20Q106 -10 48 -46Z',shade);
  P(scarf,'M46 -69C109 -56 117 -118 171 -100L153 -82L163 -63C117 -78 97 -8 46 -41Z',dark);
  P(scarf,'M49 -67C105 -59 116 -116 171 -100L153 -82L160 -69C123 -81 94 -19 48 -49Z',j);
  S(scarf,'M129 -98L136 -69M141 -100L147 -70',aqua,5)
 }
 function prop(q,held){
  if(!held){
   // The slim chest wallet covers only the lettering while the hands
   // are busy. It also works with non-diamond tops.
   R(q,-47,-24,94,48,9,ink);R(q,-44,-21,88,42,7,dark)
  }
  const a=held?G(q,-36,-24,1,1,-6):G(q,0,-1,.79,.57);
  R(a,-45,-36,90,72,9,ink);R(a,-42,-33,84,65,6,white);
  R(a,-36,-27,72,8,3,j);R(a,-34,-25,26,4,2,ink);
  // Two rallies interrupt the decline. The lock remains closed.
  S(a,'M-34 -8L-24 3L-15 -4L-6 10L2 4L9 13',cobalt,5);
  P(a,'M10 4L12 19L-2 16Z',cobalt);
  S(a,'M17 -7L17 -13C17 -25 33 -25 33 -13L33 -7',ink,4);
  R(a,13,-10,24,18,4,'#eda63d');E(a,25,-3,6,6,ink);R(a,23,-3,4,6,2,ink);
  if(!held){
   S(q,'M-39 14L39 14',aqua,4)
  }
 }
 return {hat,eyes,back,glove,prop,shoe,jacket}
}
