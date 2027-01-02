// Three original outfits in local coordinates. Hat artwork uses the forehead
// anchor, held items share the same coordinate origin as the moving palm.
export function makeGacha(k,{P,S,E,R,G,pair,j,cap,D,L}){
 const gold='#ffcf60',cream='#fff5d9',white='#fffdf8',cocoa='#603a39',ruby='#ef5369',ink='#3e3049',mint='#66d5af';
 const plum=D(j,.38),shade=D(j,.18),tint=L(j,.28);
 function star(p,x,y,r,c){
  const pts=Array.from({length:10},(_,a)=>{const t=a*Math.PI/5,l=(a%2?.48:1)*r;return [(x+l*Math.sin(t)).toFixed(2),(y-l*Math.cos(t)).toFixed(2)]});
  P(p,'M'+pts.map(a=>a.join(' ')).join('L')+'Z',c)
 }
 function berry(t){
  P(t,'M-10 0Q-11 -9 0 -7Q11 -10 10 0C7 15 -6 15 -10 0Z',ruby);
  P(t,'M-8 -6L-2 -6L0 -12L3 -7L9 -9L4 -3L-2 -2Z','#37a774');
  for(const [x,y] of [[-5,0],[3,0],[0,5]])E(t,x,y,1.6,2.6,cream)
 }
 function flower(t){
  for(let a=0;a<6;a++)E(G(t,0,0,1,1,60*a),0,-6,8,10,white);
  E(t,0,0,10,10,'#f6a326')
 }
 function heart(p,x,y,c){
  P(G(p,x,y),'M0 8C-15 -2 -7 -11 0 -5C8 -11 15 -2 0 8Z',c)
 }
 function jacket(b){
  if(k===9){
   P(b,'M-46 -95L44 -95L61 12Q0 24 -63 11Z',plum);
   P(b,'M-44 -94L44 -94L0 -44Z',cream);
   pair(b,q=>{
    P(q,'M0 -42L33 -102L61 -87L79 0Q56 -7 0 -42Z',j);
    S(q,'M0 -42Q55 -13 76 -6',gold,3);
    star(q,46,-42,8,gold);star(q,37,-5,4,cream)
   });
   E(b,0,-45,26,26,gold);E(b,0,-45,18,18,mint);E(b,-3,-48,6,6,white);
   S(b,'M0 -30L0 14',gold,2);star(b,21,-16,5,gold);
  }else if(k===10){
   P(b,'M-45 -91L44 -91L62 5Q0 19 -62 5Z','#f1ddcd');
   P(b,'M-44 -93L42 -93L58 1Q0 12 -58 1Z',white);
   for(const x of [-22,22])for(const y of [-39,-22])E(b,x,y,7,7,cocoa);
   R(b,-71,-13,142,13,5,shade);R(b,-71,-14,142,10,4,j);
   pair(b,q=>P(q,'M0 -58Q40 -86 38 -55Q38 -27 0 -53Z',ruby));
   E(b,0,-56,18,18,'#ba384d');heart(b,0,-8,ruby);
  }else{
   P(b,'M-76 -64Q0 -35 76 -64L81 -39Q0 -12 -80 -39Z',cocoa);
   P(b,'M-79 -22Q0 0 79 -22L79 -2Q0 21 -79 -2Z',cocoa);
   pair(b,q=>P(q,'M0 -51L35 -90L69 -63Q34 -27 0 -51Z',cream));
   flower(G(b,0,-51,1.45));E(b,-30,-22,5,5,white)
  }
 }
 function hat(q){
  if(k===9){
   P(q,'M-54 153Q-36 89 0 78Q12 74 35 94L14 98Q35 117 50 151Z',plum);
   P(q,'M-42 147Q-31 89 1 79L31 91L7 94Q30 123 35 151Z',j);
   P(q,'M-37 134Q0 126 40 134L49 149L-48 151Z',gold);
   star(q,-10,112,10,cream);star(q,9,125,4,gold);star(q,31,95,9,gold);
   E(q,0,146,142,23,plum);E(q,0,143,141,19,j);
   S(q,'M-67 147Q0 163 67 147',gold,2.2);E(q,0,139,15,15,gold);E(q,0,139,10,10,mint)
  }else if(k===10){
   R(q,-47,111,94,42,12,'#e6cfba');
   for(const [x,y,w,h] of [[-37,108,50,44],[-9,99,52,47],[21,100,47,43],[42,112,38,34]]){
    E(q,x,y,w+4,h+4,'#ebd6c3');E(q,x,y-1,w,h,white)
   }
   R(q,-44,109,88,41,10,white);
   for(const x of [-28,-10,10,28])S(q,'M'+x+' 118L'+x+' 139','#eddfd1',3);
   R(q,-48,135,96,16,6,shade);R(q,-48,134,96,13,5,j);
   berry(G(q,0,140,1.24))
  }else{
   pair(q,u=>{
    S(u,'M17 138Q7 115 23 97',cocoa,5);
    E(u,24,97,20,20,cocoa);E(u,22,94,6,6,'#a67958')
   });
   P(q,'M-49 156Q0 119 49 156L48 168Q0 138 -48 168Z',cocoa);
   P(q,'M-46 154Q0 121 46 154L45 162Q0 134 -45 162Z',j);
   flower(G(q,28,147,1.2))
  }
 }
 function back(b){
  if(k===11)pair(b,t=>{
   const p=G(t,69,-36,1,1,-28);
   E(p,41,-21,104,59,'#74c6c3');E(p,41,-24,101,54,'#d5f5f1');
   E(p,56,-30,43,12,white);
   E(p,25,16,78,46,'#74c6c3');E(p,25,13,76,42,'#bfeae4');
   S(p,'M0 -2Q34 -15 60 -15M0 0L45 18','#8fcfcc',3)
  })
 }
 function prop(q,held){
  const t=G(q,held?-15:0,held?0:k===9?-20:-15,1,1,held?-12:0);
  if(k===9){
   R(t,-5,-52,10,70,5,plum);R(t,-2,-52,4,70,2,tint);
   E(t,0,16,13,13,gold);star(t,0,-60,32,'#ef9e39');star(t,0,-62,30,gold);star(t,0,-62,14,cream);
   star(t,-33,-77,7,mint);star(t,29,-41,5,gold)
  }else if(k===10){
   P(t,'M-30 -23L30 -23L21 12Q0 19 -21 12Z',shade);
   for(const x of [-21,-11,0,11,21])S(t,'M'+x+' -20L'+(.73*x)+' 11',tint,4);
   E(t,0,-26,68,23,'#e5be98');E(t,0,-30,66,24,cream);
   E(t,-2,-41,49,22,white);berry(G(t,-1,-55,1.28))
  }else{
   R(t,-29,-37,58,52,16,'#ce7526');R(t,-28,-37,56,47,15,'#f7a932');
   R(t,-27,-46,54,14,5,cocoa);R(t,-30,-40,60,10,5,gold);
   R(t,-23,-36,10,20,5,gold);R(t,10,-35,9,14,5,gold);
   R(t,-22,-20,44,19,5,cream);heart(t,0,-11,j)
  }
 }
 return {jacket,hat,back,prop};
}
