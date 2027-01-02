// Gacha hands pivot with the sleeve. The item rotates around the same
// grip centre to stay balanced when the arm swings.
export const handPaint={palm:'#52816e',shadow:'#396756'};

export function gripArt(k,{root,P}){
 // Explicit top bindings keep gloves and cuffs with the shirt when swapping props.
 const patch=(q,d,tone)=>{
  P(q,d,root.tones[tone]);
  root.shapes.at(-1).cuffTone=tone
 };
 const pedestal=[6,9,10,11,12,13,20,21].includes(k);
 // The arm points along local -X. The shoulder tucks under the head;
 // the small curve at the hem wraps around the back of the wrist.
 function sleeve(q){
  patch(q,'M13 -17C-19 -29 -49 -13 -84 -21L-89 21C-56 33 -18 26 8 18Q19 9 13 -17Z','dark');
  patch(q,'M13 -17C-19 -29 -49 -13 -84 -21L-89 16C-56 28 -21 21 9 14Q19 6 13 -17Z','fabric')
 }
 function cuff(q){
  patch(q,'M-85 -21Q-76 -19 -70 -19Q-77 1 -76 24L-91 20Q-92 0 -85 -21Z','band');
  patch(q,'M-76 -20L-71 -19Q-78 1 -77 24L-82 23Q-83 1 -76 -20Z','braid')
 }
 function rear(q){
  if(k===2)return;
  if(k===8){
   patch(q,'M-24 0Q-25 -24 0 -20L16 -6L9 12Q-16 23 -24 0Z','shadow');
   return
  }
  if(k>=9){
   patch(q,'M-19 -8C-15 -23 3 -20 20 -15L15 16Q-19 22 -19 -8Z','shadow');
   patch(q,'M-19 -8C-15 -22 4 -19 20 -15L15 12Q-19 17 -19 -8Z','palm');
   return
  }
  // Ease the elbow into the wrist with a turned sleeve. The seam ends
  // behind the glove, never as an extra piece over the held object.
  patch(q,'M7 -18C28 -22 43 -14 43 6Q44 32 8 24Z','dark');
  patch(q,'M8 -18C27 -22 43 -13 42 4Q39 25 8 20Z','fabric');
  patch(q,'M10 -18Q18 -21 28 -19Q21 3 26 24L10 24Z','band');
  patch(q,'M22 -19L27 -19Q20 3 25 24L20 24Q15 3 22 -19Z','braid');
  if(pedestal)patch(q,'M-34 0Q-36 -11 -22 -11L1 -22Q15 -24 18 -12L14 15Q-28 27 -34 0Z','shadow');
  else patch(q,'M-24 -6C-18 -22 2 -29 13 -17Q22 -6 15 15L-13 14Z','shadow')
 }
 function front(q){
  if(k===2){
   patch(q,'M-21 -9Q0 -3 21 -9C24 16 11 19 0 19Q-23 19 -21 -9Z','shadow');
   patch(q,'M-21 -10Q0 -4 21 -10Q22 16 -1 14Q-21 14 -21 -10Z','palm');
   return
  }
  if(k===8){
   patch(q,'M-24 -6C-21 -17 -10 -20 -6 -11L-3 -6L17 -2C30 0 27 15 6 19Q-25 21 -24 -6Z','shadow');
   patch(q,'M-24 -6C-21 -17 -10 -20 -6 -11L-3 -6L17 -2C30 0 25 12 6 14Q-24 17 -24 -6Z','palm');
   return
  }
  if(k>=9){
   // The hand silhouette ends under the cuff for the full wrist rotation.
   // The inner edge cradles a wide base or closes around a narrow handle.
   if(pedestal){
    patch(q,'M-31 -13Q-31 -20 -25 -16Q-18 -11 -11 -10C-3 -9 0 -20 12 -15L19 -11L15 17C-7 23 -30 5 -31 -13Z','shadow');
    patch(q,'M-31 -14Q-31 -21 -25 -17Q-18 -12 -11 -11C-3 -10 0 -20 12 -15L19 -11L15 12C-7 18 -30 1 -31 -14Z','palm')
   }else{
    patch(q,'M-21 -6C-19 -25 0 -18 18 -11L14 17Q-22 23 -21 -6Z','shadow');
    patch(q,'M-21 -7C-19 -25 0 -18 18 -11L14 12Q-22 18 -21 -7Z','palm')
   }
   return
  }
  if(pedestal){
   // The load sits on the level of the palm. Only the raised inside edge
   // overlaps the base of the pot, coin, gold bars or paper plane.
   patch(q,'M-34 -1Q-30 5 -11 0C-3 -2 -6 -15 5 -17Q17 -20 18 -9L16 21Q-2 27 -23 16Q-35 9 -34 -1Z','shadow');
   patch(q,'M-34 -2Q-28 2 -14 -1C-3 -3 -8 -15 5 -17Q16 -20 18 -9L16 16Q1 23 -23 11Q-31 7 -34 -2Z','palm');
  }else{
   // A tucked thumb wraps over a narrow edge. Leave the display, seal
   // and chart visible while the underside meets the wrist.
   patch(q,'M-20 -5C-17 -18 -6 -20 8 -14L18 -8L16 21C-2 26 -25 16 -20 -5Z','shadow');
   patch(q,'M-20 -6C-17 -19 -5 -20 7 -15L18 -9L16 16C-1 21 -24 12 -20 -6Z','palm');
   patch(q,'M-6 -4L15 -4L-2 16Z','palm')
  }
 }
 function farHand(q){
  patch(q,'M70 4L90 1Q93 -16 105 -12C120 -5 117 20 97 20Q68 20 70 4Z','shadow');
  patch(q,'M70 3Q70 -2 89 -2Q93 -16 105 -12C117 -7 115 15 98 15Q70 16 70 3Z','palm');
 }
 return {sleeve,cuff,rear,front,farHand}
}
