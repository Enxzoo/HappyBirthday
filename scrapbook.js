const el = selector => document.querySelector(selector);
const art = {
 heart:'<path d="M25 46C18 38 -6 19 6 8Q15 0 25 16C33 -1 50 6 46 19Q44 28 25 46Z" fill="#f38b93" stroke="#db6570" stroke-width="1.6"/><path d="M10 16q1 -5 5 -4" fill="none" stroke="#ffe5cd" stroke-width="3" stroke-linecap="round"/>',
 star:'<path fill="#ffcd64" stroke="#dea54d" stroke-width="2" d="M24 3Q26 0 29 15L46 20L34 31L36 46L23 38L8 43L13 29L3 16L17 16Z"/>',
 shine:'<path fill="#ffd064" stroke="#eba847" stroke-width="2" d="M23 2Q26 22 45 25Q26 27 24 48Q20 26 3 24Q21 23 23 2Z"/>',
 flower:'<path fill="#f59b9c" stroke="#e78a83" stroke-width="1.4" d="M17 17C9 -4 38 -2 32 17C54 8 51 37 34 31C48 48 20 55 23 35C13 54 -5 32 15 28C-6 25 6 5 17 17Z"/><circle cx="24" cy="25" r="6.6" fill="#ffda78"/>',
 curl:'<path d="M4 42Q29 41 29 24C30 9 9 25 19 30S40 16 44 6" stroke="#ec8e82" fill="none" stroke-width="5" stroke-linecap="round"/>',
 dot:'<circle cx="25" cy="25" r="18" fill="#eda59b"/>',
 dash:'<path d="M17 5h14l4 39H18Z" fill="#e7b365"/>'
};
const doodle = type => '<svg aria-hidden="true" viewBox="0 0 50 50">'+art[type]+'</svg>';
const bits=[
 [14,36,3.1,'heart',-15],[83,57,2.5,'heart',13],[24,22,2.3,'shine',8],[32,7,1.2,'dot',0],
 [73,25,3,'flower',16],[69,7,1.7,'shine',0],[20,60,2.5,'flower',14],[24,71,1.5,'shine',6],
 [29,44,1.3,'dash',-32],[69,42,2,'star',14],[72,67,1.6,'curl',-27],[76,76,1,'dot',0],
 [28,83,2.4,'heart',-14],[67,87,2.1,'shine',9],[6,62,1.6,'star',-18],[91,34,1.4,'shine',6],
 [18,16,1,'dot',0],[77,36,.88,'dot',0],[31,66,.7,'dot',0],[37,92,1.3,'dash',22],
 [59,93,1,'dot',0],[86,73,1.3,'dash',42],[8,28,1.3,'curl',4],[21,47,.78,'dot',0]
];
bits.forEach(([x,y,size,type,r],i)=>{
 const b=document.createElement('div');b.className='float';
 b.style.cssText='left:'+x+'%;top:'+y+'%;--s:'+size+'vw;--r:'+r+'deg;--t:'+(3+i%4)+'s;--d:-'+i%6+'s';
 b.innerHTML=doodle(type);el('#sprinkles').append(b);
});

const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const narrow=matchMedia('(max-width:760px),(max-aspect-ratio:9/10)');
const landscape=matchMedia('(orientation:landscape) and (max-height:520px)');
const album=el('#album'), dialog=el('#letter');
let current=0, busy=false;
const wait=ms=>new Promise(done=>setTimeout(done,reduced.matches?0:ms));
function scene(name){
 document.body.dataset.scene=name;
 if(name==='reader'){
  // Start within the opening tap, before awaiting any page animation.
  if(!manuallyPaused)playMusic();
 }else{
  music.pause();
  if(name==='hello'){manuallyPaused=false;music.currentTime=0}
 }
 document.querySelectorAll('.scene').forEach(s=>s.hidden=s.id!==name);
 window.scrollTo(0,0);
}
function shower(target){
 if(reduced.matches || el('#sprinkles').hidden || el('#sprinkles').classList.contains('still'))return;
 const {top,left,width}=target.getBoundingClientRect();
 for(let n=0;n<26;n++){
  const particle=document.createElement('div');
  particle.style.cssText='pointer-events:none;position:fixed;z-index:10;top:'+top+'px;left:'+(left+width/2)+'px;width:'+(10+Math.random()*17)+'px';
  particle.innerHTML=doodle(['heart','shine','flower','dash','star'][n%5]);document.body.append(particle);
  const x=(Math.random()-.5)*Math.min(innerWidth,800),y=-100-Math.random()*innerHeight*.68;
  particle.animate([{transform:'translate(0,0)'},{transform:'translate('+x+'px,'+y+'px) rotate(220deg)',offset:.65,opacity:1},{transform:'translate('+x*1.2+'px,'+(y+90)+'px) rotate(280deg)',opacity:0}],{duration:900+Math.random()*700,easing:'ease-out'}).onfinish=()=>particle.remove();
 }
}
// The birthday PIN is part of the surprise. It is checked locally.
const pinCard=el('#pin-card'), pinKeys=el('#pin-keys'), pinSlots=el('#pin-slots');
const pinHelp=el('#pin-help'), pinConfig=window.birthdayDesign;
const expectedPin=String(pinConfig.birthdayPin);
const pinFormat=pinConfig.pinFormat?.length===6 ? pinConfig.pinFormat : '••••••';
let enteredPin='';
el('#pin-clue').textContent=pinConfig.birthdayClue;
for(let i=0;i<6;i++)pinSlots.append(document.createElement('span'));
function renderPin(state='typing'){
 pinCard.dataset.state=state;
 Array.from(pinSlots.children).forEach((slot,i)=>{
  const filled=i<enteredPin.length;
  slot.classList.toggle('filled',filled);
  slot.classList.toggle('current',i===enteredPin.length && state==='typing');
  slot.textContent=filled?'♥':pinFormat[i];
 });
 pinHelp.textContent=state==='wrong'?'Not quite, love. Try again ♡':
  state==='success'?'Unlocked! ♡':enteredPin.length?enteredPin.length+' of 6 digits entered':'Enter the six digits to open your gift';
}
el('#gift').onclick=()=>{
 if(busy||pinCard.open)return;
 enteredPin='';renderPin();pinCard.showModal();pinCard.scrollTop=0;
};
el('#pin-close').onclick=()=>{if(!busy)pinCard.close()};
pinCard.oncancel=e=>{if(busy)e.preventDefault()};
pinCard.onclose=()=>{enteredPin='';if(!busy)el('#gift').focus({preventScroll:true})};
pinKeys.onclick=e=>{
 const button=e.target.closest('button');
 if(button)enterPin(button.dataset.action||button.textContent);
};
pinCard.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 const key=e.key==='Backspace'?'erase':e.key==='Delete'?'clear':e.key;
 if(!/^[0-9]$/.test(key)&&key!=='erase'&&key!=='clear')return;
 e.preventDefault();
 if(!e.repeat||key==='erase')enterPin(key);
});
pinCard.addEventListener('paste',e=>{
 e.preventDefault();
 const value=e.clipboardData.getData('text').trim();
 if(/^[0-9]{6}$/.test(value)&&!busy){enteredPin='';enterPin(value)}
});
async function enterPin(key){
 if(!pinCard.open||busy)return;
 if(key==='clear')enteredPin='';
 else if(key==='erase')enteredPin=enteredPin.slice(0,-1);
 else if(/^[0-9]+$/.test(key))enteredPin=(enteredPin+key).slice(0,6);
 if(enteredPin.length<6){renderPin();return}
 if(enteredPin!==expectedPin){
  enteredPin='';renderPin('wrong');return;
 }
 busy=true;
 renderPin('success');
 await wait(520);
 pinCard.close();
 shower(el('#gift'));
 if(!reduced.matches)await el('#hello').animate([{opacity:1},{transform:'scale(.87) translateY(-30px)',opacity:0}],{duration:450,easing:'ease-in'}).finished;
 scene('wrapped');
 el('#begin').focus({preventScroll:true});busy=false;
};
const monthKeys='January February March April May June July August September October November December Letter'.split(' ');
const imagePath = path => typeof pictures !== 'undefined' && pictures[path] || path;
function placeDecoration(node,opt){
 node.style.setProperty('--shift-x',(Number(opt.x)||0)+'vw');
 node.style.setProperty('--shift-y',(Number(opt.y)||0)+'svh');
 node.style.setProperty('--tilt',(Number(opt.angle)||0)+'deg');
 node.style.setProperty('--object-size',Math.max(1,Number(opt.size)||100)/100);
 node.classList.add('adjustable');
}
const tapeColors=['#ef9d9c','#d6aa76','#b1bfa3','#a2c8ca','#eca1b0','#aabaad','#eac08b','#ebaa98','#b2c398','#d69a77','#dfa5a5','#9eb69d'];
const angles=[-5,4,-2,6,-4,3,5,-6,2,-3,4,-5];
function sticker(index,slot){
 const design=window.birthdayDesign;
 const choice=design?.monthlyStickers?.[monthKeys[index]]?.[slot];
 if(!choice || typeof choice!=='string')return '';
 const builtIn=['bow','stamp','flowers','mail'].includes(choice);
 const opt=builtIn ? design.pageStickers?.[choice] || {} : {};
 if(opt.show===false)return '';
 const piece=document.createElement('img');
 piece.className=slot==='photo'?'badge':'ornament';
 piece.alt='';
 piece.src=imagePath(opt.image || (builtIn ? 'art/'+choice+'.webp' : choice));
 placeDecoration(piece,opt);
 return piece.outerHTML;
}
function makeLeaf(kind,side,html){
 const page=document.createElement('div');
 page.className='leaf '+kind+' '+side;
 page.innerHTML=html;
 return page;
}
function spread(n){
 if(n===12){
  const last='<h2>A Letter for You</h2><p>Before you close this book, there\'s one more thing I want you to read.</p>';
  const seal='<div class="env" aria-hidden="true"><div class="paper">My love,</div><div class="flap"></div><div class="seal">♥</div></div><button class="primary open">Open</button>';
  return [makeLeaf('words finale','l',sticker(n,'note')+last+'<div class="endmark">'+doodle('heart')+'</div>'),makeLeaf('sealed','r',seal),makeLeaf('mini sealed','',last+seal)];
 }
 const memory=memories[n];
 const picture='<figure class="polaroid"><i class="tape"></i><span></span><img alt=""><figcaption></figcaption></figure>'+sticker(n,'photo')+'<div class="tiny">'+doodle(['heart','shine','flower','star'][n%4])+'</div>';
 const heading='<header><h2></h2><time></time></header>';
 const a=makeLeaf('pic '+['','dots','stripe'][n%3],n%2?'r':'l',picture);
 const b=makeLeaf('words '+['ruled','','note'][n%3],n%2?'l':'r',sticker(n,'note')+heading+'<p></p><div class="endmark">'+doodle(['heart','flower','shine'][n%3])+'</div>');
 const c=makeLeaf('mini','',heading+picture+'<p></p>');
 for(const page of [a,c]){
  if([1,2,5,6,9,11].includes(n))page.classList.add('side');
  page.style.setProperty('--accent',tapeColors[n]);
  page.style.setProperty('--angle',angles[n]+'deg');
  const image=page.querySelector('figure img');
  image.src=memory.photo;image.alt=memory.alt;
  image.style.objectPosition=memory.position||'center';
  page.querySelector('figcaption').textContent=memory.note;
 }
 for(const page of [b,c]){
  for(const [selector,field] of [['h2','month'],['time','date'],['p','caption']])page.querySelector(selector).textContent=memory[field];
 }
 return [a,b,c];
}
function mount(n){
 current=n;
 album.replaceChildren(...spread(n));
 el('#prev').textContent=n===0?'Cover':'Previous';
 el('#next').textContent=n===12?'Restart':'Next';
 el('#progress').textContent=(n===12?'Letter':memories[n].month)+' · '+(n+1)+'/13';
 el('#track').innerHTML=Array.from({length:13},(_,k)=>'<i class="'+(k===n?'here visited':k<n?'visited':'')+'"></i>').join('');
 if(n<11){const preload=new Image();preload.src=memories[n+1].photo}
}
function reset(){dialog.close();scene('hello');el('#gift').focus({preventScroll:true})}
el('#begin').onclick=async()=>{
 if(busy)return;
 busy=true;
 const cover=el('.coverart').cloneNode(true);
 const bounds=el('.cover').getBoundingClientRect();
 mount(0);scene('reader');
 if(!reduced.matches){
  const rect=album.getBoundingClientRect(),width=rect.width*(narrow.matches&&!landscape.matches?1:.5);
  const dx=(innerWidth-width)/2,dy=bounds.top+(bounds.height-rect.height)/2;
  cover.style.cssText='position:fixed;inset:auto;left:0;top:0;width:'+width+'px;height:'+rect.height+'px;pointer-events:none;z-index:6;backface-visibility:hidden';
  document.body.append(cover);
  const end='translate('+(rect.right-width)+'px,'+rect.top+'px) perspective(1800px) ';
  await cover.animate([{transform:'translate('+dx+'px,'+dy+'px) rotate(-4deg)'},{transform:end+'rotateY(-8deg)',offset:.35},{transform:end+'rotateY(-155deg)'}],{duration:1030,easing:'ease-in-out'}).finished;
  cover.remove();
 }
 busy=false;el('#next').focus({preventScroll:true});
};
async function turn(step){
 if(busy||dialog.open||el('#reader').hidden)return;
 const n=current+step;
 if(n===-1){scene('wrapped');el('#begin').focus({preventScroll:true});return}
 if(n===13){reset();return}
 busy=true;
 const single=narrow.matches&&!landscape.matches,forward=step>0;
 const front=single?'.mini':forward?'.r':'.l';
 const back=single?'.mini':forward?'.l':'.r';
 const old=album.querySelector(front),stationary=album.querySelector(back);
 mount(n);
 if(!reduced.matches){
  const card=document.createElement('div');
  card.className='turn'+(forward?'':' reverse');
  card.setAttribute('aria-hidden','true');card.inert=true;
  if(!single){stationary.inert=true;album.append(stationary)}
  const reverse=album.querySelector(back).cloneNode(true);
  reverse.classList.add('back');
  card.append(old,reverse);album.append(card);
  const angle=forward?-180:180;
  await card.animate([{transform:'rotateY(0deg)','--shade':0},{transform:'rotateY('+angle/2+'deg) skewY(-2deg)','--shade':1},{transform:'rotateY('+angle+'deg)','--shade':0}],{duration:single?510:780,easing:'cubic-bezier(.45,.08,.35,.96)'}).finished;
  card.remove();if(!single)stationary.remove();
 }
 busy=false;
}
el('#next').onclick=()=>turn(1);
el('#prev').onclick=()=>turn(-1);
document.addEventListener('keydown',e=>{
 if(dialog.open||el('#reader').hidden)return;
 if(e.key==='ArrowRight'&&current<12)turn(1);
 if(e.key==='ArrowLeft')turn(-1);
});
let start;
album.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
album.addEventListener('touchend',e=>{
 if(!start)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
 if(Math.abs(dx)>56&&Math.abs(dx)>Math.abs(dy)*1.5&&(dx>0||current<12))turn(dx>0?-1:1);
 start=null;
},{passive:true});
letter.forEach(line=>{const p=document.createElement('p');p.textContent=line;el('article').append(p)});
album.onclick=async e=>{
 if(!e.target.closest('.open,.env')||busy)return;
 busy=true;album.classList.add('opened');await wait(1050);
 el('#close').after(sound);dialog.showModal();dialog.scrollTop=0;busy=false;
};
dialog.onclose=()=>{album.classList.remove('opened');el('.player-slot').append(sound)};
el('#close').onclick=()=>dialog.close();
el('#again').onclick=reset;

// One player stays alive across the pages and the letter.
const defaultTrack='Nothing.mp3';
const customTrack=window.birthdayDesign?.musicFile?.trim() || song;
const music=new Audio(), sound=el('#sound');
let manuallyPaused=false, usingCustom=Boolean(customTrack);
music.preload='none';
music.loop=true;
music.volume=Math.max(0,Math.min(1,window.birthdayDesign?.musicVolume ?? .58));
const albumArt=el('#album-art'), bundledArt=albumArt.getAttribute('src');
const trackName=window.birthdayDesign?.musicTitle?.trim() ||
 (customTrack && customTrack.split('/').pop().replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ')) ||
 'Birthday Music Box';
el('#song-title').textContent=trackName;
if(window.birthdayDesign?.albumCover){
 albumArt.onerror=()=>{albumArt.onerror=null;albumArt.src=bundledArt};
 albumArt.src=window.birthdayDesign.albumCover;
}
music.src=customTrack || defaultTrack;
function updateSound(){
 const playing=!music.paused && !music.error;
 sound.title=playing?'Pause music':'Play music';
 sound.setAttribute('aria-label',sound.title);
 sound.setAttribute('aria-pressed',String(playing));
 sound.title+=' — '+el('#song-title').textContent;
 el('#play-state').textContent=playing?'Now playing':'Paused';
 if(!playing)sound.classList.remove('spinning');
}
function playMusic(){
 if(manuallyPaused || document.body.dataset.scene!=='reader')return;
 // If a device blocks playback, the play button remains available.
 music.play().catch(updateSound);
}
music.onplaying=()=>{
 updateSound();
 sound.classList.toggle('spinning',!music.paused && !music.error);
};
music.onwaiting=()=>sound.classList.remove('spinning');
music.onpause=music.onplay=updateSound;
updateSound();
music.onerror=()=>{
 if(usingCustom){
  usingCustom=false;
  el('#song-title').textContent='Birthday Music Box';
  music.src=defaultTrack;
  playMusic();
 }
 updateSound();
};
sound.onclick=()=>{
 manuallyPaused=!music.paused;
 if(manuallyPaused)music.pause();
 else playMusic();
};

// Apply design.js without changing the original artwork or the album photos.
function applyBirthdayDesign(config) {
 const phone = matchMedia('(max-width:700px)');
 const setting = key => ({...config[key], ...(phone.matches && config.phone?.[key])});
 const root = document.documentElement;
 const selectors = {
  heading:'.birthday-heading', lettering:'.cut-title', girl:'.birthday-girl',
  kitten:'.party-cat', ribbon:'.ribbon', stamp:'.postage', flowers:'.bouquet',
  envelope:'.mail', giftButton:'#gift', musicButton:'#sound',
  coverBow:'.coverart .bookbow', coverFlowers:'.coverart .posy', coverStamp:'.coverart .cherry'
 };
 const originals = {};
 for(const key of Object.keys(selectors)){
  const node=el(selectors[key]);
  const img=node.matches('button')?null:node.matches('img')?node:node.querySelector('img');
  originals[key]={node,img,src:img?.getAttribute('src'),alt:img?.alt};
 }
 const customTitle=document.createElement('span');
 customTitle.className='personal-title';
 el('.cut-title').append(customTitle);
 function refresh(){
  for(const [key,{node,img,src,alt}] of Object.entries(originals)){
   const opt=setting(key);
   const size=Math.max(1,Number(opt.size)||100);
   node.hidden=opt.show===false && !node.matches('button');
   placeDecoration(node,opt);
   if(key==='heading')node.style.setProperty('--header-width',size+'%');
   if(img){
    const path=opt.image ? imagePath(opt.image) : src;
    if(img.getAttribute('src')!==path)img.setAttribute('src',path);
    img.alt=opt.alt ?? alt;
    node.classList.toggle('custom-image',!!opt.image);
   }
   if(key==='lettering'){
    customTitle.textContent=opt.text||'';
    node.classList.toggle('custom-text',!!opt.text);
    img.hidden=!!opt.text;
   }
   if(key==='giftButton')node.firstChild.nodeValue=(opt.text||'Unlock')+' ';
  }
  for(const [name,color] of Object.entries(setting('colors'))){
   if(CSS.supports('color',color))root.style.setProperty('--design-'+name,color);
  }
  const options={...config,...(phone.matches?config.phone:{})};
  for(const [key,selector] of Object.entries({showGingham:'.scrap',showDottedLines:'.trail',showConfetti:'#sprinkles'})){
   document.querySelectorAll(selector).forEach(node=>node.hidden=options[key]===false);
  }
  el('.postage').classList.toggle('no-mark',options.showPostmark===false);
  el('#sprinkles').classList.toggle('still',options.animateConfetti===false);
  document.querySelectorAll('.extra-sticker').forEach(node=>node.remove());
  for(const opt of options.stickers||[]){
   if(!opt.image||opt.show===false)continue;
   const sticker=document.createElement('img');
   sticker.className='extra-sticker';
   sticker.src=imagePath(opt.image);sticker.alt='';
   Object.assign(sticker.style,{left:opt.x+'%',top:opt.y+'%',width:opt.width+'vw',rotate:(opt.angle||0)+'deg'});
   el('#hello').prepend(sticker);
  }
 }
 refresh();
 phone.addEventListener('change',refresh);
}
if(window.birthdayDesign)applyBirthdayDesign(window.birthdayDesign);
