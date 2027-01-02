// Each grip is drawn in wrist space. The far side, the item, and the near
// side share one transform for the entire clip, including walking and dancing.
export const handPaint=crystal=>crystal?
 {palm:'#73d6f2',shadow:'#326bb4',plane:'#489fdb',table:'#d4faff'}:
 {palm:'#52816e',shadow:'#396756',plane:'#52816e',table:'#52816e'};

export function gripArt(k,{root,P}){
 // Explicit top bindings keep gloves and cuffs with the shirt when swapping props.
 const patch=(q,d,tone)=>{
  P(q,d,root.tones[tone]);
  root.shapes.at(-1).cuffTone=tone
 };
 const pedestal=[6,9,11,12,13,21].includes(k);
 const rod=k===14||k===16;
 function rear(q){
  if(k===2)return;
  if(k===8){
   patch(q,'M-24 0Q-25 -24 0 -20L16 -6L9 12Q-16 23 -24 0Z','shadow');
   return
  }
  // Ease the elbow into the wrist with a turned sleeve. The seam ends
  // behind the glove, never as an extra piece over the held object.
  patch(q,'M7 -18C28 -22 43 -14 43 6Q44 32 8 24Z','dark');
  patch(q,'M8 -18C27 -22 43 -13 42 4Q39 25 8 20Z','fabric');
  patch(q,'M10 -18Q18 -21 28 -19Q21 3 26 24L10 24Z','band');
  patch(q,'M22 -19L27 -19Q20 3 25 24L20 24Q15 3 22 -19Z','braid');
  if(rod)patch(q,'M-19 -9Q-14 -27 11 -20Q22 -15 17 15L-10 14Z','shadow');
  else if(pedestal)patch(q,'M-34 0Q-36 -11 -22 -11L1 -22Q15 -24 18 -12L14 15Q-28 27 -34 0Z','shadow');
  else patch(q,'M-24 -6C-18 -22 2 -29 13 -17Q22 -6 15 15L-13 14Z','shadow')
 }
 function front(q){
  if(k===2){
   patch(q,'M-21 -9Q0 -3 21 -9C24 16 11 19 0 19Q-23 19 -21 -9Z','shadow');
   patch(q,'M-21 -10Q0 -4 21 -10Q22 16 -1 14Q-21 14 -21 -10Z','palm');
   patch(q,'M-20 -8L-7 9L-16 10Z','plane');
   patch(q,'M-13 -7L10 -7L2 3Z','table');
   return
  }
  if(k===8){
   patch(q,'M-24 -6C-21 -17 -10 -20 -6 -11L-3 -6L17 -2C30 0 27 15 6 19Q-25 21 -24 -6Z','shadow');
   patch(q,'M-24 -6C-21 -17 -10 -20 -6 -11L-3 -6L17 -2C30 0 25 12 6 14Q-24 17 -24 -6Z','palm');
   patch(q,'M-21 -9L-11 11L-21 3Z','plane');
   patch(q,'M-19 -7L-4 0L-12 5Z','table');
   return
  }
  if(pedestal){
   // The load sits on the level of the palm. Only the raised inside edge
   // overlaps the base of the pot, coin, gold bars or paper plane.
   patch(q,'M-34 -1Q-30 5 -11 0C-3 -2 -6 -15 5 -17Q17 -20 18 -9L16 21Q-2 27 -23 16Q-35 9 -34 -1Z','shadow');
   patch(q,'M-34 -2Q-28 2 -14 -1C-3 -3 -8 -15 5 -17Q16 -20 18 -9L16 16Q1 23 -23 11Q-31 7 -34 -2Z','palm');
   patch(q,'M-31 0L-12 0L-6 17L-21 11Z','plane');
   patch(q,'M-11 0L6 -13L14 0Z','table');
   patch(q,'M-11 0L14 0L-5 17Z','palm')
  }else if(rod){
   patch(q,'M-20 -6Q-16 -21 2 -16L18 -11L16 21Q-24 25 -20 -6Z','shadow');
   patch(q,'M-20 -7Q-16 -22 2 -17L18 -11L16 16Q-23 19 -20 -7Z','palm');
   patch(q,'M-19 -5L-7 15L-16 10Z','plane');
   patch(q,'M-16 -9L2 -16L13 -5Z','table')
  }else{
   // A tucked thumb wraps over a narrow edge. Leave the display, seal
   // and chart visible while the underside meets the wrist.
   patch(q,'M-20 -5C-17 -18 -6 -20 8 -14L18 -8L16 21C-2 26 -25 16 -20 -5Z','shadow');
   patch(q,'M-20 -6C-17 -19 -5 -20 7 -15L18 -9L16 16C-1 21 -24 12 -20 -6Z','palm');
   patch(q,'M-19 -5L-5 -4L-2 16L-15 8Z','plane');
   patch(q,'M-18 -7L-6 -16L9 -12L15 -4Z','table');
   patch(q,'M-6 -4L15 -4L-2 16Z','palm')
  }
 }
 function farHand(q){
  patch(q,'M70 4L90 1Q93 -16 105 -12C120 -5 117 20 97 20Q68 20 70 4Z','shadow');
  patch(q,'M70 3Q70 -2 89 -2Q93 -16 105 -12C117 -7 115 15 98 15Q70 16 70 3Z','palm');
  patch(q,'M76 5L93 6L86 13Z','table')
 }
 return {rear,front,farHand}
}
