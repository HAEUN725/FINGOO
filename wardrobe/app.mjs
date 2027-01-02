import {preset,resolve,apply,customize} from './adapter.mjs';
const $=s=>document.querySelector(s),elm=(tag,content)=>{let e=document.createElement(tag);if(content!==undefined)e.textContent=content;return e};
const labels={top:'상의',bottom:'하의',shoes:'신발',hat:'모자',eyes:'안경',back:'등',prop:'소품'};
// Look up part names by family, independently of the order in the viewer.
const names={
 bluechip:{top:'수집가 재킷',bottom:'체크 바지',shoes:'수집가 구두',eyes:'둥근 안경'},
 broker:{top:'정장 재킷',bottom:'정장 바지',shoes:'정장 구두',prop:'서류 가방'},
 moon:{top:'달나라 상의',bottom:'달나라 바지',shoes:'슬리퍼',hat:'수면 모자'},
 hold:{top:'존버 후디',bottom:'존버 바지',shoes:'운동화',hat:'야구 모자'},
 turtle:{top:'거북이 후디',bottom:'거북이 바지',shoes:'거북이 운동화',back:'거북이 등딱지',prop:'커피'},
 cut:{top:'집업',bottom:'민트 바지',shoes:'민트 운동화',prop:'종이비행기'},
 ant:{top:'개미 후디',bottom:'개미 바지',shoes:'개미 운동화',hat:'뒤집은 모자',prop:'스마트폰'},
 beast:{top:'야수 집업',bottom:'야수 바지',shoes:'야수 구두',eyes:'선글라스',prop:'노트북'},
 saver:{top:'저축 후디',bottom:'코튼 팬츠',shoes:'캔버스화',hat:'돼지 저금통 모자',prop:'저축 통장'},
 racer:{top:'레이싱 재킷',bottom:'레이싱 팬츠',shoes:'레이싱화',hat:'레이싱 헬멧',back:'레이싱 스카프',prop:'체크 깃발'},
 whale:{top:'고래 후디',bottom:'조거 팬츠',shoes:'러닝화',hat:'고래 모자',back:'고래 꼬리',prop:'지폐 다발'}
};
const popup=$('#popup'),play=$('#play');
let timer;
function notice(msg){clearTimeout(timer);$('#toast').textContent=msg;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,2600)}
function save(data,name){
 const a=elm('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/octet-stream'}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function pressed(e,b){e.setAttribute('aria-pressed',b)}
function dots(target,f,i,click){
 target.replaceChildren();
 f.variants.forEach((v,n)=>{const btn=elm('button');btn.className='dot';btn.setAttribute('aria-label',v.name);btn.title=v.name;btn.style.setProperty('--swatch',v.swatch);btn.onclick=()=>click(n);pressed(btn,i===n);target.append(btn)})
}
async function start(){
 const embedded=window.bundle;
 const [db,original,thumbs]=embedded?[embedded.db,embedded.bytes,embedded.thumbs]:await Promise.all([fetch('wardrobe.json?v=trio1').then(r=>r.json()),fetch('FINGOO_Wardrobe.riv?v=trio1').then(r=>r.arrayBuffer()),fetch('thumbs.json?v=trio1').then(r=>r.json())]);
 if(db.length!==original.byteLength)throw Error('RIV version mismatch');
 if(embedded)rive.RuntimeLoader.setWasmBinary(embedded.wasm);
 else rive.RuntimeLoader.setWasmUrl(new URL('runtime/rive.wasm',location.href).href);
 let player;
 await new Promise((ok,fail)=>{player=new rive.Rive({canvas:$('canvas'),buffer:original.slice(0),stateMachine:'Motion',autoBind:true,autoplay:true,onLoad:ok,onLoadError:fail})});
 const vm=player.viewModelInstance,inputs=player.stateMachineInputs('Motion');
 const {catalog,keys,motions}=db;
 const initial=new URLSearchParams(location.search).get('skin');
 let k=Math.max(0,catalog.findIndex(f=>f.id===initial)),i=catalog[k].hero,look=preset(db,k,i),motion=0,paused=false;
 const rows={};
 function update(){
  popup.hidden=true;
  const values=resolve(db,look);
  apply(vm,values);
  if(paused)toggle();
  const f=catalog[k],v=f.variants[i];
  const custom=JSON.stringify(look)!==JSON.stringify(preset(db,k,i));
  $('#label').textContent=custom?'나만의 핀구':f.label;
  $('#mix').textContent=custom?'자유 조합':v.name;
  $('#restore').disabled=!custom;
  $('#restore').textContent=custom?'이 세트로 복원':'';
  const gacha=f.category==='gacha';
  pressed($('#sub'),!gacha);pressed($('#gacha'),gacha);
  const total=catalog.filter(item=>item.category===f.category).length;
  $('#sets').classList.toggle('special',total===3);
  $('#count').textContent=total+'종 × '+f.variants.length+'색';
  [...$('#sets').children].forEach((e,n)=>{pressed(e,n===k);e.hidden=catalog[n].category!==f.category});
  dots($('#mainpalette'),f,i,n=>choose(k,n));
  for(const key of keys){
   const {select,button}=rows[key],pair=look[key];
   select.value=pair?pair[0]:'';
   button.disabled=!pair;
   const f=pair&&catalog[pair[0]],col=pair&&f.variants[pair[1]];
   const locked=pair&&new Set(f.variants.map(v=>JSON.stringify(v[key]||{}))).size===1;
   button.disabled=!pair||locked;button.style.visibility=pair&&!locked?'visible':'hidden';
   button.style.setProperty('--swatch',col?.swatch||'#eee');
   button.title=labels[key]+' 색상'+(col?' · '+col.name:'');
   button.setAttribute('aria-label',button.title);
  }
 }
 function choose(n,c=catalog[n].hero){k=n;i=c;look=preset(db,k,i);update()}
 function toggle(){if(paused)player.play('Motion');else player.pause('Motion');paused=!paused;play.textContent=paused?'▶':'Ⅱ';play.setAttribute('aria-label',paused?'재생':'일시정지')}
 function animate(n){
  if(paused)toggle();
  motion=(n+motions.length)%motions.length;inputs[motion].fire();
  $('#motion').selectedIndex=motion;$('#num').textContent=String(motion+1).padStart(2,'0')+' / 28';
  [...$('#motions').children].forEach((b,j)=>pressed(b,motion===j));
 }
 function palette(key,btn){
  if(popup.dataset.open===key&&!popup.hidden){popup.hidden=true;return}
  popup.dataset.open=key;
  const [n,c]=look[key],f=catalog[n],panel=elm('div');panel.className='palette';
  popup.replaceChildren(elm('strong',labels[key]+' · '+f.variants[c].name),panel);
  dots(panel,f,c,a=>{look[key]=[n,a];update()});popup.hidden=false;
  const p=btn.getBoundingClientRect();
  popup.style.left=Math.max(5,Math.min(innerWidth-popup.offsetWidth-8,p.right-popup.offsetWidth))+'px';
  popup.style.top=(p.top>popup.offsetHeight+15?p.top-popup.offsetHeight-6:p.bottom+5)+'px';
 }
 catalog.forEach((f,n)=>{
  let tile=elm('button'),pic=elm('img');pic.src=thumbs[n];pic.alt='';tile.className='tile';tile.title=f.label;
  tile.append(pic,elm('span',f.label));tile.onclick=()=>choose(n);$('#sets').append(tile)
 });
 for(const key of keys){
  const row=elm('div'),select=elm('select'),button=elm('button');row.className='row';
  select.setAttribute('aria-label',labels[key]);button.className='pick';
  if(!['top','bottom','shoes'].includes(key))select.add(new Option('없음',''));
  for(const category of ['subscription','gacha']){
   const group=elm('optgroup');group.label=category==='gacha'?'가챠 스킨':'구독 스킨';
   catalog.forEach((f,n)=>{if(f.slots.includes(key)&&f.category===category)group.append(new Option(names[f.id][key],n))});
   if(group.children.length)select.append(group);
  }
  select.onchange=()=>{const idx=+select.value;look[key]=select.value===''?null:[idx,catalog[idx].hero];update()};
  button.onclick=()=>palette(key,button);
  row.append(elm('span',labels[key]),select,button);rows[key]={select,button};$('#parts').append(row);
 }
 motions.forEach((name,n)=>{
  $('#motion').add(new Option(name,n));
  const b=elm('button');b.append(elm('i',String(n+1).padStart(2,'0')),name);b.onclick=()=>animate(n);$('#motions').append(b)
 });
 $('#sub').onclick=()=>choose(0);$('#gacha').onclick=()=>choose(8);
 $('#motion').onchange=e=>animate(+e.target.value);
 $('#next').onclick=()=>animate(motion+1);$('#prev').onclick=()=>animate(motion-1);
 play.onclick=toggle;$('#reset').onclick=()=>{choose(0);animate(0)};$('#restore').onclick=()=>choose(k,i);
 $('#random').onclick=()=>{for(const key of keys){
  const opts=rows[key].select.options,opt=opts[Math.floor(Math.random()*opts.length)].value;
  look[key]=opt===''?null:[+opt,Math.floor(Math.random()*11)]
 }update()};
 document.addEventListener('click',e=>{if(!e.target.closest('#popup,.pick'))popup.hidden=true});
 window.addEventListener('resize',()=>popup.hidden=true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')popup.hidden=true;if(e.target.closest('select,button'))return;if(e.code==='Space'){e.preventDefault();toggle()}if(e.key==='ArrowRight')animate(motion+1);if(e.key==='ArrowLeft')animate(motion-1)});
 $('#download').onclick=()=>{
  const f=catalog[k],v=f.variants[i];
  const token=JSON.stringify(look)===JSON.stringify(preset(db,k,i))?f.label.replaceAll(' ','_')+'_'+v.name:'맞춤_'+catalog[look.top[0]].label.replaceAll(' ','_')+'_'+keys.map(key=>look[key]?look[key].map(n=>n.toString(16)).join(''):'xx').join('-');
  save(customize(original,db,resolve(db,look)),'FINGOO_'+token+'.riv');
  notice('현재 코디와 28개 동작이 담긴 RIV 다운로드를 시작했어요.')
 };
 $('#master').onclick=()=>save(original,'FINGOO_Wardrobe.riv');
 update();animate(0);$('#loading').hidden=true;$('#app').setAttribute('aria-busy','false');$('#download').disabled=false;
}
start().catch(err=>{console.error(err);$('#loading').textContent='불러오지 못했어요. 새로고침하거나 오프라인 HTML을 열어 주세요.'});
