(() => {
'use strict';
if(window.siteHealth)window.siteHealth.mobile='started';
const listen=(m,f)=>{if(m.addEventListener)m.addEventListener('change',f);else if(m.addListener)m.addListener(f);};
const phone=matchMedia('(max-width:640px)'),reduce=matchMedia('(prefers-reduced-motion:reduce)'),tall=matchMedia('(min-height:540px) and (prefers-reduced-motion:no-preference)'),root=document.documentElement;
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>{n=clamp(n);return n*n*(3-2*n)};
const track=document.querySelector('.architecture-scroll'),room=document.querySelector('.architecture-exhibition'),cards=[...room.querySelectorAll('.architecture-card')],hero=document.querySelector('.hero'),portrait=hero.querySelector('.portrait>img');
const controls=document.createElement('nav');controls.className='gallery-controls';controls.setAttribute('aria-label','建筑作品场景');
cards.forEach((card,i)=>{card.dataset.galleryScene=String(i);const b=document.createElement('button');b.type='button';const thumb=card.querySelector('img').cloneNode();thumb.alt='';thumb.removeAttribute('id');thumb.loading='lazy';const number=document.createElement('span');number.textContent=('0'+(i+1)).slice(-2);b.appendChild(thumb);b.appendChild(number);b.setAttribute('aria-label',`查看建筑作品 ${i+1}`);b.addEventListener('click',()=>{const top=track.getBoundingClientRect().top+scrollY;scrollTo({top:top+(.15+i*.55+.02)*room.clientHeight,behavior:'instant'});request();});controls.appendChild(b);});room.appendChild(controls);
const meta=document.createElement('div');meta.className='gallery-meta';meta.setAttribute('aria-live','off');room.appendChild(meta);
const detail=document.createElement('button');detail.type='button';detail.className='phone-detail';detail.setAttribute('aria-label','展开手机界面细节原图');const detailImage=document.querySelector('.work-card[data-scene="2"] img').cloneNode();detailImage.alt='手机界面对话区域细节';const detailLabel=document.createElement('span');detailLabel.textContent='界面细节 ↗';detail.appendChild(detailImage);detail.appendChild(detailLabel);detail.addEventListener('click',()=>document.querySelector('.view-image').click());document.querySelector('.media-rig').appendChild(detail);
const targets=[...document.querySelectorAll('.about-top,.about h2,.about-visual,.about-copy>p,.about-copy>a,.practice-heading,.architecture-heading,.spatial-transition>span,.spatial-transition>h2,.spatial-transition>a,.stage-heading,.stage-copy>p,.stage-copy h3,.view-image,.deck,footer h2,.footer-contacts,.footer-bottom')];
const freeWorks=[...document.querySelectorAll('.foundation-art,.foundation-frame figcaption,.architecture-open,.architecture-card figcaption')];
const individualTranslate=typeof CSS!=='undefined'&&CSS.supports('translate','0 1px'),fallbackTransforms=new WeakMap();
let raf=0,last=-1;
function enabled(){return phone.matches&&!reduce.matches&&!root.classList.contains('compat-safe');}
function pinned(){return enabled()&&tall.matches&&!root.classList.contains('compat-no-sticky');}
function resetElement(el){delete el.dataset.revealOffset;el.style.removeProperty('translate');el.style.removeProperty('opacity');if(fallbackTransforms.has(el))el.style.removeProperty('transform');}
function reveal(el,h){const r=el.getBoundingClientRect();if(!r.width||!r.height)return;const prior=Number(el.dataset.revealOffset||0),stage=(pinned()?el.closest('.stage'):null)||el.closest('footer'),anchorTop=stage?stage.getBoundingClientRect().top:r.top-prior,p=ease((h-anchorTop)/(Math.min(h*.42,260)));const dy=(1-p)*64;el.dataset.revealOffset=String(dy);if(individualTranslate){el.style.translate=`0 ${dy}px`;}else if(!el.classList.contains('deck')){if(!fallbackTransforms.has(el))fallbackTransforms.set(el,getComputedStyle(el).transform);const base=fallbackTransforms.get(el);el.style.transform=`translateY(${dy}px) ${base==='none'?'':base}`;}el.style.opacity=String(.22+.78*p);}
function paint(){raf=0;const on=enabled(),pin=pinned(),h=innerHeight;root.classList.toggle('mobile-exhibition',pin);
 if(!on){[...targets,...freeWorks].forEach(resetElement);cards.forEach(card=>{card.inert=false;card.style.removeProperty('opacity');card.style.removeProperty('visibility');card.style.removeProperty('transform');card.style.removeProperty('clip-path');});return;}
 targets.forEach(el=>reveal(el,h));if(!pin)freeWorks.forEach(el=>reveal(el,h));else freeWorks.forEach(resetElement);
 // The opening scene responds to the finger's scroll, not only to page load.
 const heroProgress=clamp(-hero.getBoundingClientRect().top/hero.clientHeight);hero.style.setProperty('--mobile-title-drift',`${heroProgress*-34}px`);hero.style.setProperty('--mobile-portrait-drift',`${heroProgress*24}px`);
 if(!pin)return;
 const software=document.querySelector('.showcase'),softwareStage=software.querySelector('.stage'),arrival=ease((h-software.getBoundingClientRect().top)/h);softwareStage.style.setProperty('--product-arrival',String(arrival));
 const t=Math.max(0,Math.min(7,(-track.getBoundingClientRect().top/room.clientHeight-.15)/.55)),base=Math.floor(t),blend=ease(t-base),active=Math.min(7,base+(blend>.5?1:0));
 cards.forEach((card,i)=>{const first=i===base,next=i===base+1,visible=first||(next&&blend>0);card.style.visibility=visible?'visible':'hidden';card.style.opacity=visible?'1':'0';card.style.transform=first?`translateX(${-blend*26}px) scale(${1-blend*.025})`:`translateX(${(1-blend)*36}px) scale(${.975+blend*.025})`;card.style.clipPath=first?`inset(0 ${blend*100}% 0 0)`:`inset(0 0 0 ${(1-blend)*100}%)`;if(root.classList.contains('compat-no-clip')){card.style.clipPath='none';card.style.opacity=first?String(1-blend):next?String(blend):'0';}card.inert=i!==active;});
 room.style.setProperty('--gallery-progress',String(t/7));
 if(active!==last){last=active;meta.textContent=`${cards[active].closest('.render-group').querySelector('h3').textContent}`;[...controls.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===active)));const current=controls.children[active];controls.scrollLeft=Math.max(0,current.offsetLeft-controls.clientWidth/2+current.clientWidth/2);}
}
function request(){if(!raf)raf=requestAnimationFrame(paint);}
function configure(){last=-1;root.classList.toggle('mobile-exhibition',pinned());if(!pinned()){cards.forEach(card=>{card.inert=false;card.style.removeProperty('visibility');card.style.removeProperty('transform');card.style.removeProperty('clip-path');card.style.removeProperty('opacity');});}request();}
addEventListener('scroll',request,{passive:true});addEventListener('resize',configure);addEventListener('pageshow',configure);[phone,reduce,tall].forEach(m=>listen(m,configure));document.addEventListener('visibilitychange',()=>{if(!document.hidden)request();});
// Keep everything readable without JavaScript. Only enhance after handlers exist.
configure();if(window.siteHealth)window.siteHealth.mobile='ready';
const opening=()=>{if(!enabled()||scrollY>hero.offsetHeight*.3||document.hidden||typeof Element.prototype.animate!=='function')return;hero.querySelectorAll('h1>span').forEach((el,i)=>el.animate([{opacity:.15,transform:'translateY(36px)'},{opacity:1,transform:'translateY(0)'}],{duration:1100,delay:i*140,easing:'cubic-bezier(.2,.65,.2,1)'}));};
(portrait.decode?portrait.decode().catch(()=>{}):Promise.resolve()).then(opening);
})();
