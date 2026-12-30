(() => {
'use strict';
if(window.siteHealth)window.siteHealth.main='started';
const listen=(m,f)=>{if(m.addEventListener)m.addEventListener('change',f);else if(m.addListener)m.addListener(f);};
const root=document.documentElement, section=document.querySelector('.showcase'), stage=document.querySelector('.stage'), rig=document.querySelector('.media-rig'), copy=document.querySelector('.stage-copy'), cards=[...document.querySelectorAll('.work-card')], nav=[...document.querySelectorAll('[data-go]')], chips=[...document.querySelectorAll('.craft-chips img')], progress=document.querySelector('.stage-progress i'), reduced=matchMedia('(prefers-reduced-motion: reduce)'), narrow=matchMedia('(max-width: 640px)'), short=matchMedia('(max-height: 639px)');
const scenes=[
{title:'把界面做轻。',kicker:'01 / 久胜 Code',premise:'作为编程小白重度用 AI，最怕界面太重。',desc:'把复杂配置收在后面，打开就能直接开始。',credit:'久胜科技旗下产品 · 由我独立设计与开发'},
{title:'改完，<br>就在旁边看。',kicker:'02 / 久胜 Code',desc:'对话和预览放一块，改对没改对一眼看清。',credit:'久胜科技旗下产品 · 由我独立设计与开发'},
{title:'不在电脑前，<br>也能跟上进度。',kicker:'03 / 久胜 Code',desc:'拿起手机就能看进展，有想法随时接着聊。',credit:'久胜科技旗下产品 · 由我独立设计与开发'},
{title:'把工具接在一起。',kicker:'04 / 久胜 Code',desc:'浏览器、文档和代码仓库，接进同一条线。',credit:'久胜科技旗下产品 · 由我独立设计与开发'}];
let index=0, animations=[], raf=0, manualUntil=-Infinity;
const clamp=n=>Math.min(1,Math.max(0,n)),smooth=n=>{n=clamp(n);return n*n*(3-2*n)};
const mobileMotion=matchMedia('(max-width:640px) and (min-height:540px) and (prefers-reduced-motion:no-preference)');
const animated=()=>!root.classList.contains('compat-safe')&&!reduced.matches&&!narrow.matches&&!short.matches;
root.classList.add('js-motion');
function fitFrame(){const img=cards[index].querySelector(':scope > img, .interface-viewport > img'),ratio=Number(cards[index].dataset.frameWidth||img.getAttribute('width'))/Number(cards[index].dataset.frameHeight||img.getAttribute('height')),label=narrow.matches?28:35,maxW=rig.clientWidth,maxH=rig.clientHeight;
 // Same principle as the supplied release page: fit image + proportional expert rise together.
 const expertRiseRatio=index===0?.25*(841.89/1190.55)*.92:0,width=Math.min(maxW,(maxH-label)/(1/ratio+expertRiseRatio)),rise=width*expertRiseRatio,deck=rig.querySelector('.deck');
 deck.style.width=`${width}px`;deck.style.height=`${width/ratio+label}px`;deck.style.top=`calc(50% + ${rise/2}px)`;
}
function settle(){animations.forEach(a=>a.cancel());animations=[];cards.forEach((card,i)=>{card.classList.toggle('active',i===index);card.classList.remove('leaving');card.inert=i!==index;card.style.zIndex='';});}
function activate(next){next=Math.max(0,Math.min(cards.length-1,next));if(next===index)return;const previous=index;settle();index=next;stage.dataset.scene=String(index);fitFrame();const incoming=cards[index],outgoing=cards[previous],direction=index>previous?1:-1;
 cards.forEach((card,i)=>{card.classList.toggle('active',i===index);card.inert=i!==index;});
 nav.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
 const scene=scenes[index],premise=document.querySelector('#scene-premise');premise.textContent=scene.premise||'';premise.hidden=!scene.premise;document.querySelector('#scene-title').innerHTML=scene.title;document.querySelector('#scene-kicker').textContent=scene.kicker;document.querySelector('#scene-desc').textContent=scene.desc;document.querySelector('#scene-credit').textContent=scene.credit;document.querySelector('#scene-count').textContent=('0'+(index+1)).slice(-2);setSceneHint();
 if(reduced.matches||typeof incoming.animate!=='function'||typeof outgoing.animate!=='function'){settle();return;}
 if(narrow.matches){copy.querySelectorAll('h3,#scene-desc').forEach((element,i)=>element.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],{duration:520,delay:i*60,easing:'cubic-bezier(.2,.7,.2,1)'}));}
 outgoing.classList.add('leaving');outgoing.inert=true;
 const fan=[{offset:0,transform:'translate3d(0,0,0) rotate(0deg) rotateY(0deg)',opacity:1},{offset:.44,transform:'translate3d(24%,-3%,70px) rotate(12deg) rotateY(-7deg)',opacity:1},{offset:.8,transform:'translate3d(72%,8%,110px) rotate(27deg) rotateY(-12deg)',opacity:1},{offset:1,transform:'translate3d(112%,22%,110px) rotate(36deg) rotateY(-14deg)',opacity:0}],under=[{transform:'scale(.94) rotate(-3deg)',filter:'brightness(.92)'},{transform:'scale(1) rotate(0)',filter:'brightness(1)'}],options={duration:narrow.matches?580:780,easing:'cubic-bezier(.22,.68,.3,1)',fill:'both'};
 incoming.style.zIndex=direction>0?'2':'4';outgoing.style.zIndex='3';
 animations=direction>0?[outgoing.animate(fan,options),incoming.animate(under,options)]:[incoming.animate(fan.map(f=>Object.assign({},f,{offset:1-f.offset})).reverse(),options),outgoing.animate([...under].reverse(),options)];
 const current=animations;Promise.all(current.map(a=>a.finished)).then(()=>{if(animations===current)settle()}).catch(()=>{});

}
function setSceneHint(){const hint=document.querySelector('.scroll-hint'),value=(animated()||(mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe')))?(index===cards.length-1?'继续往下':'继续滚动，翻下一张'):'选择场景查看';if(hint.textContent!==value)hint.textContent=value;}
function paint(){raf=0;setSceneHint();const y=section.getBoundingClientRect().top,h=innerHeight,travel=Math.max(0,-y/h);
 if(animated()){
 const move=smooth((travel-.45)/.65),reveal=move,exit=smooth((travel-4.2)/.7);stage.style.setProperty('--stage-dim',String(exit*.3));
 rig.style.transform=`translate3d(${move*19}%,${move*1}%,0) scale(${(1-move*.34)*(1-exit*.09)})`;
 const sharedDeck=rig.querySelector('.deck'),underX=rig.offsetLeft+(rig.clientWidth-sharedDeck.clientWidth)/2+sharedDeck.clientWidth*.12-copy.offsetLeft;
 copy.style.opacity=String(1-exit*.48);copy.style.transform=`translateX(${Math.max(0,underX)*(1-move)}px)`;copy.inert=move<.98;
 chips.forEach((chip,i)=>{const enter=clamp((travel-i*.065)/.14),t=enter-1,pop=1+2.25*t*t*t+1.25*t*t;chip.style.opacity=String(Math.min(1,enter*4));chip.style.transform=`translate3d(-50%,${12-104*pop}%,0) rotate(${(i%2?1:-1)*(3+12*(1-enter))}deg)`});
 progress.style.transform=`scaleX(${clamp(travel/(1.45+(cards.length-1)*.75+.75))})`;
 if(performance.now()>manualUntil)activate(Math.min(cards.length-1,Math.max(0,Math.floor((travel-1.45)/.75))));
 }else{if((mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe'))){const step=Math.max(0,-y/stage.clientHeight);if(performance.now()>manualUntil)activate(Math.min(cards.length-1,Math.floor(Math.max(0,step-.35)/.7)));progress.style.transform=`scaleX(${clamp(step/2.8)})`;}stage.style.setProperty('--stage-dim','0');chips.forEach(chip=>{chip.style.opacity='1';chip.style.transform='translate3d(-50%,-92%,0)'});rig.style.transform='';copy.style.opacity='1';copy.style.transform='none';copy.inert=false;}
 const hero=document.querySelector('.hero');
 if(!reduced.matches&&scrollY<hero.offsetHeight){hero.style.setProperty('--scroll-shift',`${Math.min(scrollY,800)*(narrow.matches?.035:.065)}px`);}else{hero.style.setProperty('--scroll-shift','0px');}

}
function requestPaint(){if(!raf)raf=requestAnimationFrame(paint)}
function go(next){if((mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe'))){manualUntil=performance.now()+100;activate(next);scrollTo({top:section.getBoundingClientRect().top+scrollY+(.35+next*.7+.03)*stage.clientHeight,behavior:'instant'});requestPaint();}else if(animated()){const top=section.getBoundingClientRect().top+scrollY;manualUntil=performance.now()+100;activate(next);scrollTo({top:top+(1.45+next*.75+.03)*innerHeight,behavior:'instant'});requestPaint();}else activate(next)}
nav.forEach(button=>button.addEventListener('click',()=>go(Number(button.dataset.go))));
nav.forEach((button,i)=>button.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const n=event.key==='Home'?0:event.key==='End'?cards.length-1:(i+(event.key==='ArrowRight'?1:cards.length-1))%cards.length;nav[n].focus();go(n)}));
let touchX=0,touchY=0;stage.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY},{passive:true});stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(narrow.matches&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)go(Math.max(0,Math.min(cards.length-1,index+(dx<0?1:-1))))},{passive:true});
const dialog=document.querySelector('.image-dialog'),dialogImage=dialog.querySelector('.dialog-image');let opener,modalSession=0;
// Never reuse a displayed bitmap across works. The clicked thumbnail is the immediate
// source of truth; an original may replace it only within the same open session.
function showWorkImage({source,original,title,mode='',cropStyle='',trigger}){
 const session=++modalSession;opener=trigger;dialog.classList.remove('has-crop','fit-practice','fit-interface');dialogImage.textContent='';
 const preview=source.cloneNode(false);preview.removeAttribute('id');preview.removeAttribute('srcset');preview.loading='eager';preview.decoding='sync';preview.src=source.currentSrc||source.src;
 const width=Number(source.getAttribute('width'))||source.naturalWidth,height=Number(source.getAttribute('height'))||source.naturalHeight;preview.width=width;preview.height=height;
 if(mode)dialog.classList.add('fit-practice');if(mode==='interface')dialog.classList.add('fit-interface');
 if(cropStyle){const crop=document.createElement('div');crop.className='modal-crop';crop.style.cssText=cropStyle;crop.appendChild(preview);dialogImage.appendChild(crop);dialog.classList.add('has-crop');}else dialogImage.appendChild(preview);
 const originalLink=dialog.querySelector('.dialog-original');originalLink.hidden=!mode;originalLink.href=original;document.querySelector('#dialog-title').textContent=title;
 dialog.querySelector(':scope > p').textContent=mode==='interface'?'应用窗口 · 打开原图查看完整截图 · 按 Esc 关闭':mode?'完整画面 · 打开原图查看细节 · 按 Esc 关闭':'滚动查看完整图片 · 按 Esc 关闭';
 dialog.showModal();document.body.classList.add('modal-open');dialogImage.scrollTop=0;
 if(new URL(original,document.baseURI).href===preview.src)return;
 const full=new Image();full.alt=source.alt;full.width=width;full.height=height;full.decoding='async';
 full.onload=()=>{const decoded=typeof full.decode==='function'?full.decode():Promise.resolve();decoded.then(()=>{if(session!==modalSession||!dialog.open||!preview.isConnected)return;preview.parentNode.replaceChild(full,preview);}).catch(()=>{});};
 full.onerror=()=>{}; // Keep this work's correct preview on network/decode failure.
 full.src=original;
}
function openImage(event){const card=event.currentTarget.closest('.work-card'),selected=card?Number(card.dataset.scene):index,source=cards[selected].querySelector(':scope > img, .interface-viewport > img');showWorkImage({source,original:source.currentSrc||source.src,title:scenes[selected].title.replace('<br>',''),mode:selected===0?'interface':'',cropStyle:selected===0?'--art-ratio:2048/1198;--crop-top:-3.67278798%;--crop-height:111.01836394%;':'',trigger:event.currentTarget});}
cards.forEach(card=>card.addEventListener('click',openImage));document.querySelector('.view-image').addEventListener('click',openImage);dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{modalSession++;document.body.classList.remove('modal-open');opener&&opener.focus({preventScroll:true})});
document.querySelectorAll('.architecture-open').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();showWorkImage({source:link.querySelector('img'),original:link.href,title:link.dataset.title,mode:link.closest('.practice')?'practice':'',cropStyle:link.dataset.cropped?link.style.cssText:'',trigger:link});}));
if(!narrow.matches&&!reduced.matches&&typeof Element.prototype.animate==='function'&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){if(reduced.matches){observer.unobserve(entry.target);return;}entry.target.animate([{opacity:narrow.matches?.2:.55,transform:`translateY(${narrow.matches?40:24}px)`},{opacity:1,transform:'translateY(0)'}],{duration:narrow.matches?900:650,easing:'ease-out'});observer.unobserve(entry.target);}}),{threshold:.15});document.querySelectorAll(narrow.matches?'.architecture-card,.foundation-frame,.about-visual':'.architecture-card').forEach(card=>observer.observe(card));}

// Foundation: image + copy are one reversible group, never independent entrances.
const foundation=document.querySelector('.foundation'),foundationFrames=[...foundation.querySelectorAll('.foundation-frame')],foundationNav=[...foundation.querySelectorAll('[data-foundation-go]')],foundationPhases=[...foundation.querySelectorAll('.foundation-phases span')],foundationMedia=matchMedia('(min-width:761px) and (min-height:640px) and (prefers-reduced-motion:no-preference)');
let foundationIndex=0,foundationRaf=0;
function paintFoundation(){foundationRaf=0;const moving=!root.classList.contains('compat-safe')&&(foundationMedia.matches||(mobileMotion.matches&&!root.classList.contains('compat-no-sticky'))),t=moving?Math.max(0,Math.min(4,-foundation.getBoundingClientRect().top/((mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe'))?foundation.querySelector('.foundation-stage').clientHeight:innerHeight)/.75)):0,base=Math.floor(t),blend=smooth((t-base-.62)/.38);foundationIndex=Math.min(4,base+(blend>.5?1:0));
 foundationFrames.forEach((frame,i)=>{if(!moving){frame.style.transform='none';frame.style.opacity='1';frame.style.visibility='visible';frame.style.clipPath='none';frame.querySelector('.foundation-art').style.clipPath='none';frame.querySelector('figcaption').style.visibility='visible';frame.inert=false;return;}const active=i===base,next=i===base+1,visible=active||(next&&blend>0),fromLeft=base+1>=3;const exposure=active?1-blend*.55:next?.45+blend*.55:.3;frame.style.setProperty('--mount-light',String(exposure));frame.style.setProperty('--cast-x',`${18+(1-exposure)*40}px`);frame.style.setProperty('--cast-y',`${24+(1-exposure)*28}px`);frame.style.setProperty('--cast-blur',`${35+(1-exposure)*35}px`);frame.style.opacity=visible?'1':'0';frame.style.visibility=visible?'visible':'hidden';frame.style.transform=active?`translate3d(${-blend*2}%,0,0)`:`translate3d(${(1-blend)*2}%,0,0)`;frame.style.clipPath=active?(fromLeft?`inset(0 0 0 ${blend*100}%)`:`inset(0 ${blend*100}% 0 0)`):next?(fromLeft?`inset(0 ${(1-blend)*100}% 0 0)`:`inset(0 0 0 ${(1-blend)*100}%)`):'inset(0 100% 0 0)';const art=frame.querySelector('.foundation-art'),caption=frame.querySelector('figcaption');if(base===2){art.style.clipPath='none';}else{art.style.clipPath=frame.style.clipPath;frame.style.clipPath='none';}if(root.classList.contains('compat-no-clip')){frame.style.clipPath='none';art.style.clipPath='none';frame.style.opacity=active?String(1-blend):next?String(blend):'0';}caption.style.visibility=i===foundationIndex?'visible':'hidden';frame.inert=i!==foundationIndex;});
 foundationNav.forEach((b,i)=>b.setAttribute('aria-current',String(i===foundationIndex)));foundationPhases.forEach((p,i)=>p.classList.toggle('current',i===(foundationIndex===0?0:foundationIndex<3?1:2)));foundation.querySelector('[data-foundation-prev]').disabled=foundationIndex===0;foundation.querySelector('[data-foundation-next]').disabled=foundationIndex===4;
}
function requestFoundation(){if(!foundationRaf)foundationRaf=requestAnimationFrame(paintFoundation)}
function goFoundation(i){i=Math.max(0,Math.min(4,i));if(foundationMedia.matches||(mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe'))){scrollTo({top:foundation.getBoundingClientRect().top+scrollY+i*.75*((mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe'))?foundation.querySelector('.foundation-stage').clientHeight:innerHeight),behavior:'instant'});paintFoundation();}else foundationFrames[i].scrollIntoView({behavior:'auto',block:'center'});}
foundationNav.forEach((b,i)=>b.addEventListener('click',()=>goFoundation(i)));foundation.querySelector('[data-foundation-prev]').addEventListener('click',()=>goFoundation(foundationIndex-1));foundation.querySelector('[data-foundation-next]').addEventListener('click',()=>goFoundation(foundationIndex+1));foundation.querySelector('.foundation-nav').addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const i=e.key==='Home'?0:e.key==='End'?4:Math.max(0,Math.min(4,foundationIndex+(e.key==='ArrowRight'?1:-1)));goFoundation(i);foundationNav[i].focus({preventScroll:true});});addEventListener('scroll',requestFoundation,{passive:true});addEventListener('resize',requestFoundation);listen(foundationMedia,requestFoundation);listen(mobileMotion,requestFoundation);paintFoundation();
addEventListener('keydown',e=>{if(dialog.open||e.altKey||e.metaKey||e.ctrlKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable)return;const r=foundation.getBoundingClientRect();if(!foundationMedia.matches||r.top>innerHeight*.25||r.bottom<innerHeight*.6)return;if(!/^[1-5]$/.test(e.key))return;e.preventDefault();e.stopPropagation();const i=Number(e.key)-1;goFoundation(i);foundationNav[i].focus({preventScroll:true});});

// One hero-space light polygon drives both the backdrop and aligned photo exposure.
const hero=document.querySelector('.hero'),portrait=hero.querySelector('.portrait'),portraitBase=portrait.querySelector('img'),surfaceMask=portrait.querySelector('.portrait-surface-mask'),fine=matchMedia('(pointer:fine)'),sceneLight=hero.querySelector('.scene-light'),sceneBand=sceneLight.querySelector('.scene-light-band');
const textSurfaces=[...hero.querySelectorAll('h1>span,.hero-intro')].map(element=>{const overlay=document.createElement('span');overlay.className='text-light-copy';overlay.setAttribute('aria-hidden','true');overlay.innerHTML=element.innerHTML;element.appendChild(overlay);return {element,overlay};});

let lightFrame=0,lightX=.33,lightY=.48,lightTargetX=.33,lightTargetY=.48,lightAngle=31,lightTargetAngle=31,lightEnabled=false;
// Authored 2.5D approximation, aligned to this portrait; source pixels are never edited.
const maskW=fine.matches?224:112,maskH=fine.matches?280:140,maskCanvas=document.createElement('canvas');maskCanvas.width=maskW;maskCanvas.height=maskH;
const maskContext=maskCanvas.getContext('2d'),maskPixels=maskContext?maskContext.createImageData(maskW,maskH):{data:new Uint8ClampedArray(maskW*maskH*4)},depth=new Float32Array(maskW*maskH),normalX=new Float32Array(maskW*maskH),normalY=new Float32Array(maskW*maskH),normalZ=new Float32Array(maskW*maskH),eyeOcclusion=new Float32Array(maskW*maskH);
const gaussian=(x,y,cx,cy,sx,sy)=>Math.exp(-.5*(((x-cx)/sx)**2+((y-cy)/sy)**2));
for(let y=0;y<maskH;y++)for(let x=0;x<maskW;x++){const px=x/maskW*1122,py=y/maskH*1402,i=y*maskW+x,eye=gaussian(px,py,514,509,58,29)+gaussian(px,py,682,520,57,29);depth[i]=16*gaussian(px,py,580,620,225,275)+32*gaussian(px,py,599,550,38,67)+22*gaussian(px,py,615,612,38,28)+22*gaussian(px,py,447,650,85,100)+20*gaussian(px,py,721,651,80,98)-10*eye;eyeOcclusion[i]=1-.16*Math.min(1,eye);}
for(let y=0;y<maskH;y++)for(let x=0;x<maskW;x++){const i=y*maskW+x,dx=(depth[y*maskW+Math.min(maskW-1,x+1)]-depth[y*maskW+Math.max(0,x-1)])/(2*1122/maskW),dy=(depth[Math.min(maskH-1,y+1)*maskW+x]-depth[Math.max(0,y-1)*maskW+x])/(2*1402/maskH),l=Math.hypot(dx,dy,1);normalX[i]=-dx/l;normalY[i]=-dy/l;normalZ[i]=1/l;}
let lastMaskPaint=0,lastLightTime=0;
function renderLight(force=false){const hr=hero.getBoundingClientRect(),pr=portrait.getBoundingClientRect(),w=hero.clientWidth,h=hero.clientHeight,angle=lightAngle*Math.PI/180,slope=Math.tan(angle),left=-40,right=w+40,cx=lightX*w,cy=lightY*h,ly=cy+(left-cx)*slope,ry=cy+(right-cx)*slope,beamScale=narrow.matches?pr.width/600:1,points=[[left,ly-12*beamScale],[right,ry-53*beamScale],[right,ry+53*beamScale],[left,ly+12*beamScale]];
 sceneLight.setAttribute('viewBox',`0 0 ${w} ${h}`);sceneBand.setAttribute('points',points.map(p=>p.join(',')).join(' '));
 textSurfaces.forEach(({element,overlay})=>{const r=element.getBoundingClientRect();overlay.style.clipPath=`polygon(${points.map(([x,y])=>`${x-(r.left-hr.left)}px ${y-(r.top-hr.top)}px`).join(',')})`;});

 if(!lightEnabled||!maskContext)return;const now=performance.now();if(!force&&now-lastMaskPaint<(fine.matches?30:60))return;lastMaskPaint=now;
 const scale=pr.width/1122,offsetX=pr.left-hr.left,offsetY=pr.top-hr.top,lx=-Math.cos(angle)*.78,lydir=-Math.sin(angle)*.78,lz=.63,data=maskPixels.data;
 for(let y=0;y<maskH;y++)for(let x=0;x<maskW;x++){const i=y*maskW+x,px=x/maskW*1122,py=y/maskH*1402,gx=offsetX+px*scale,gy=offsetY+py*scale,half=(12+41*clamp((gx-left)/(right-left)))*beamScale,distance=gy-(cy+(gx-cx)*slope)-depth[i]*.65*scale,edge=Math.max(3,16*scale),coverage=clamp((half-Math.abs(distance))/edge+.5);let value=0;
 if(coverage>0){const dot=Math.max(0,normalX[i]*lx+normalY[i]*lydir+normalZ[i]*lz);let shadow=1;
 // Conservative soft nose-side occlusion; original photographic shadows remain primary.
 shadow=1-.14*gaussian(px,py,655,630,32,50);
 value=coverage*(.8+.2*Math.min(1,dot*1.22))*eyeOcclusion[i]*shadow;}
 const j=i*4;data[j]=data[j+1]=data[j+2]=255;data[j+3]=Math.round(value*255);}
 maskContext.putImageData(maskPixels,0,0);surfaceMask.setAttribute('href',maskCanvas.toDataURL('image/png'));
}
function animateLight(time=performance.now()){lightFrame=0;const dt=Math.min(160,Math.max(1,time-lastLightTime)),ease=1-Math.exp(-dt/75);lastLightTime=time;lightX+=(lightTargetX-lightX)*ease;lightY+=(lightTargetY-lightY)*ease;lightAngle+=(lightTargetAngle-lightAngle)*ease;renderLight();if(Math.abs(lightTargetX-lightX)+Math.abs(lightTargetY-lightY)>.0003||Math.abs(lightTargetAngle-lightAngle)>.015)lightFrame=requestAnimationFrame(animateLight);else renderLight(true);}
function defaultLight(){const hr=hero.getBoundingClientRect(),pr=portrait.getBoundingClientRect();lightTargetX=(pr.left-hr.left+pr.width*.5)/hero.clientWidth;lightTargetY=(pr.top-hr.top+pr.height*.4)/hero.clientHeight;lightTargetAngle=31;}
function configureLight(){cancelAnimationFrame(lightFrame);lightFrame=0;lightEnabled=!reduced.matches;if(window.siteHealth)window.siteHealth.light=lightEnabled?((fine.matches&&!narrow.matches)?'pointer':'scroll'):'reduced';hero.classList.toggle('interactive-light',lightEnabled);defaultLight();lightX=lightTargetX;lightY=lightTargetY;lightAngle=lightTargetAngle;renderLight(true);}
hero.addEventListener('pointermove',e=>{if(!lightEnabled||narrow.matches||e.pointerType==='touch')return;const r=hero.getBoundingClientRect();lightTargetX=clamp((e.clientX-r.left)/r.width);lightTargetY=clamp((e.clientY-r.top)/r.height);lightTargetAngle=26+lightTargetX*10;if(!lightFrame){lastLightTime=performance.now();lightFrame=requestAnimationFrame(animateLight);}},{passive:true});
hero.addEventListener('pointerleave',()=>{if(!lightEnabled)return;defaultLight();if(!lightFrame){lastLightTime=performance.now();lightFrame=requestAnimationFrame(animateLight);}});
[fine,reduced,narrow].forEach(m=>listen(m,configureLight));addEventListener('resize',configureLight);addEventListener('scroll',()=>{if(!lightEnabled||hero.getBoundingClientRect().bottom<=0)return;if(!fine.matches||narrow.matches){defaultLight();const progress=clamp(-hero.getBoundingClientRect().top/hero.clientHeight);lightTargetY+=progress*.16;lightTargetAngle=31-progress*9;if(!lightFrame){lastLightTime=performance.now();lightFrame=requestAnimationFrame(animateLight);}}else renderLight();},{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(lightFrame);lightFrame=0;}});configureLight();

// Architectural surfaces: finite scroll-driven light, separate from the artwork pixels.
const rooms=[...document.querySelectorAll('.about,.foundation-stage,.architecture,.stage,footer')];
rooms.forEach(room=>{room.classList.add('spatial-room');const surface=document.createElement('div');surface.className='spatial-surface';surface.setAttribute('aria-hidden','true');surface.innerHTML='<i class="surface-wall"></i><i class="surface-joint"></i><i class="surface-floor"></i>';room.insertBefore(surface,room.firstChild);});
let roomFrame=0;
function paintRooms(){roomFrame=0;rooms.forEach(room=>{const r=room.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;let position=Math.max(-1,Math.min(1,(r.top+r.height*.35-innerHeight*.5)/innerHeight)),light=reduced.matches?.65:1-Math.abs(position)*.65;
 if(room.classList.contains('foundation-stage')&&(foundationMedia.matches||(mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe')))){const t=Math.max(0,Math.min(4,-foundation.getBoundingClientRect().top/((mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe'))?foundation.querySelector('.foundation-stage').clientHeight:innerHeight)/.75)),base=Math.floor(t),blend=smooth((t-base-.62)/.38),side=smooth((t-2.62)/.38);position=Math.sin(blend*Math.PI)*.65;light=.65+.35*Math.abs(blend-.5)*2;room.style.setProperty('--room-source',`${4+88*side}%`);room.style.setProperty('--room-spill-scale',String(1-2*side));}
 if(room.classList.contains('foundation-stage')&&!(foundationMedia.matches||(mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe')))){room.style.removeProperty('--room-source');room.style.removeProperty('--room-spill-scale');}
 if(room===stage&&(mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe'))){const phase=clamp(-section.getBoundingClientRect().top/stage.clientHeight/2.8);position=(phase-.5)*1.2;light=.55+.45*Math.sin(phase*Math.PI);room.style.setProperty('--room-source',`${22+55*phase}%`);}
 if(room===stage&&!animated()&&!(mobileMotion.matches&&!root.classList.contains('compat-no-sticky')&&!root.classList.contains('compat-safe'))){room.style.removeProperty('--room-source');room.style.removeProperty('--room-spill-scale');}
 if(room===stage&&animated()){const travel=Math.max(0,-section.getBoundingClientRect().top/innerHeight),move=smooth((travel-.45)/.65);position=(move-.5)*1.2;light=.5+.5*move;room.style.setProperty('--room-source',`${37+12*move}%`);}
 room.style.setProperty('--room-shift',`${reduced.matches?0:position*36}px`);room.style.setProperty('--room-light',String(light));room.style.setProperty('--room-shadow',`${28+(1-light)*75}px`);});const aperture=document.querySelector('.spatial-transition'),ar=aperture.getBoundingClientRect(),approach=smooth((innerHeight-ar.top)/(innerHeight*.9));aperture.style.setProperty('--aperture-arrival',String(reduced.matches?1:approach));}
function requestRooms(){if(!roomFrame)roomFrame=requestAnimationFrame(paintRooms)}
addEventListener('scroll',requestRooms,{passive:true});addEventListener('resize',requestRooms);listen(reduced,requestRooms);paintRooms();
// Precise light-point cursor. The click coordinate never trails behind the pointer.
const cursorMedia=matchMedia('(hover:hover) and (pointer:fine)'),cursor=document.createElement('div');cursor.className='light-cursor';cursor.setAttribute('aria-hidden','true');cursor.innerHTML='<i></i><span>查看</span>';document.body.appendChild(cursor);
let cursorX=0,cursorY=0,cursorSeen=false;
const cursorAllowed=()=>cursorMedia.matches&&!reduced.matches;
function hideCursor(){cursorSeen=false;root.classList.remove('cursor-ready','cursor-reading');cursor.classList.remove('visible');}
function cursorHost(){const host=dialog.open?dialog:document.body;if(cursor.parentElement!==host)host.appendChild(cursor);}
function cursorState(target){if(!(target instanceof Element))return;const control=target.closest('a,button,[role="button"],input,textarea,select,[contenteditable="true"]'),disabled=control&&control.matches(':disabled,[aria-disabled="true"]'),art=Boolean(target.closest('.architecture-open,.work-card,.view-image')),reading=control?control.matches('input:not([type=button]):not([type=submit]),textarea,[contenteditable="true"]'):Boolean(target.closest('p,h1,h2,h3,figcaption,.about-small,.hero-intro'));root.classList.toggle('cursor-reading',reading);cursor.classList.toggle('on-control',Boolean(control)&&!disabled);cursor.classList.toggle('on-art',art&&!disabled);cursor.classList.toggle('reading',reading);}
document.addEventListener('pointermove',e=>{if(!cursorAllowed()||e.pointerType==='touch'){hideCursor();return;}cursorHost();cursorX=e.clientX;cursorY=e.clientY;cursor.style.transform=`translate3d(${cursorX}px,${cursorY}px,0)`;cursorState(e.target);cursorSeen=true;root.classList.add('cursor-ready');cursor.classList.add('visible');const room=e.target.closest?e.target.closest('.spatial-room'):null;if(room){const r=room.getBoundingClientRect();room.style.setProperty('--room-pointer',String((e.clientX-r.left)/r.width-.5));}},{passive:true});
document.addEventListener('pointerover',e=>{if(cursorSeen)cursorState(e.target)},{passive:true});document.documentElement.addEventListener('pointerleave',hideCursor);addEventListener('blur',hideCursor);document.addEventListener('visibilitychange',()=>{if(document.hidden)hideCursor()});document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')hideCursor()},{passive:true});
[cursorMedia,reduced].forEach(m=>listen(m,()=>{if(!cursorAllowed())hideCursor()}));
addEventListener('scroll',()=>{if(cursorSeen)cursorState(document.elementFromPoint(cursorX,cursorY))},{passive:true});
new MutationObserver(()=>{cursorHost();if(cursorSeen)cursorState(document.elementFromPoint(cursorX,cursorY));}).observe(dialog,{attributes:true,attributeFilter:['open']});

// Writing carousel: tactile slide track with quick-index tabs, swipe, keyboard, and polite auto-advance.
const writingCarousel=document.querySelector('[data-writing-carousel]');
if(writingCarousel){
 const wTrack=writingCarousel.querySelector('[data-writing-track]'),wSlides=[...wTrack.querySelectorAll('.career-entry-card')],wTabs=[...writingCarousel.querySelectorAll('[data-writing-go]')],wPrev=writingCarousel.querySelector('[data-writing-prev]'),wNext=writingCarousel.querySelector('[data-writing-next]'),wCount=writingCarousel.querySelector('[data-writing-current]');
 let wIndex=0,wTimer=0,wPaused=false,wInView=false,wTouchX=0,wTouchY=0;
 const wStop=()=>{clearTimeout(wTimer);wTimer=0;writingCarousel.dataset.autoplay='paused';};
 const wRestartAnim=()=>{const bar=wTabs[wIndex]&&wTabs[wIndex].querySelector('i');if(!bar)return;bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';};
 const wSchedule=()=>{wStop();if(wPaused||!wInView||document.hidden||reduced.matches||wSlides.length<2)return;writingCarousel.dataset.autoplay='running';wRestartAnim();wTimer=setTimeout(()=>wGo(wIndex+1),6500);};
 function wGo(next){const n=wSlides.length;wIndex=((next%n)+n)%n;wTrack.style.transform=`translate3d(${-wIndex*100}%,0,0)`;wSlides.forEach((s,i)=>{s.inert=i!==wIndex;s.setAttribute('aria-hidden',String(i!==wIndex));});wTabs.forEach((b,i)=>b.setAttribute('aria-current',String(i===wIndex)));if(wCount)wCount.textContent=('0'+(wIndex+1)).slice(-2);wSchedule();}
 wPrev&&wPrev.addEventListener('click',()=>wGo(wIndex-1));
 wNext&&wNext.addEventListener('click',()=>wGo(wIndex+1));
 wTabs.forEach((b,i)=>b.addEventListener('click',()=>wGo(i)));
 const wTabsNav=writingCarousel.querySelector('.career-carousel-tabs');
 wTabsNav&&wTabsNav.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const n=wSlides.length,target=e.key==='Home'?0:e.key==='End'?n-1:(wIndex+(e.key==='ArrowRight'?1:n-1))%n;wGo(target);wTabs[target].focus({preventScroll:true});});
 writingCarousel.addEventListener('mouseenter',()=>{wPaused=true;wStop();});
 writingCarousel.addEventListener('mouseleave',()=>{wPaused=false;wSchedule();});
 writingCarousel.addEventListener('focusin',()=>{wPaused=true;wStop();});
 writingCarousel.addEventListener('focusout',e=>{if(!writingCarousel.contains(e.relatedTarget)){wPaused=false;wSchedule();}});
 wTrack.addEventListener('touchstart',e=>{wTouchX=e.changedTouches[0].clientX;wTouchY=e.changedTouches[0].clientY;wPaused=true;wStop();},{passive:true});
 wTrack.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-wTouchX,dy=e.changedTouches[0].clientY-wTouchY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)wGo(wIndex+(dx<0?1:-1));wPaused=false;wSchedule();},{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)wStop();else wSchedule();});
 listen(reduced,wSchedule);
 if('IntersectionObserver' in window){new IntersectionObserver(entries=>{wInView=entries[0].isIntersecting;if(wInView)wSchedule();else wStop();},{threshold:.25}).observe(writingCarousel);}else{wInView=true;}
 wGo(0);
}

addEventListener('scroll',requestPaint,{passive:true});addEventListener('resize',()=>{requestPaint();fitFrame()});[reduced,narrow,short,mobileMotion].forEach(m=>listen(m,()=>{settle();requestPaint()}));addEventListener('pageshow',requestPaint);paint();fitFrame();
if(window.siteHealth)window.siteHealth.main='ready';
})();
