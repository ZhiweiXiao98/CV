(function(){
 'use strict';
 var root=document.documentElement,health=window.siteHealth={release:'20261127-copy5',main:'not started',mobile:'not started',windowScroll:0,documentScroll:0,errors:[],fallback:false};
 function supports(p,v){return !!(window.CSS&&CSS.supports&&CSS.supports(p,v));}
 function mq(q){try{return window.matchMedia(q).matches;}catch(e){return false;}}
 if(!supports('position','sticky'))root.className+=' compat-no-sticky';
 if(!supports('clip-path','inset(0)'))root.className+=' compat-no-clip';
 window.addEventListener('error',function(e){var name=e.target&&(e.target.src||e.target.href);health.errors.push(e.message||('Resource failed: '+(name||'unknown')));},true);
 window.addEventListener('unhandledrejection',function(e){health.errors.push(String(e.reason&&e.reason.message||e.reason));});
 window.addEventListener('scroll',function(){health.windowScroll++;},false);
 document.addEventListener('scroll',function(){health.documentScroll++;},true);
 function report(){var sc=document.scrollingElement||document.documentElement;return '页面版本：'+health.release+'\n主脚本：'+health.main+'\n手机动效：'+health.mobile+'\n视口：'+innerWidth+' × '+innerHeight+'\n光线模式：'+(health.light||'未初始化')+'\n精细/触摸指针：'+mq('(pointer:fine)')+' / '+mq('(pointer:coarse)')+'\n可悬停：'+mq('(hover:hover)')+'\n手机断点：'+mq('(max-width:640px)')+'\n系统减少动态：'+mq('(prefers-reduced-motion:reduce)')+'\n普通动态查询：'+mq('(prefers-reduced-motion:no-preference)')+'\n滚动位置：'+Math.round(window.pageYOffset||sc.scrollTop||0)+'\n滚动事件：'+health.windowScroll+' / '+health.documentScroll+'\nsvh / sticky / translate：'+supports('height','100svh')+' / '+supports('position','sticky')+' / '+supports('translate','0 1px')+'\n兼容阅读模式：'+health.fallback+'\n错误：'+(health.errors.length?health.errors.slice(0,3).join(' | '):'未记录');}
 window.addEventListener('load',function(){
  if(health.main!=='ready'||health.mobile!=='ready'){
   health.fallback=true;root.className+=' compat-safe';var all=document.querySelectorAll('[inert]');for(var j=0;j<all.length;j++){all[j].inert=false;all[j].removeAttribute('inert');}
   if(health.main!=='ready'){var list=document.createElement('nav');list.className='compat-work-index';list.setAttribute('aria-label','作品原图');var works=document.querySelectorAll('.work-card > img, .work-card .interface-viewport > img');for(var k=0;k<works.length;k++){var link=document.createElement('a');link.href=works[k].getAttribute('src');link.textContent=works[k].getAttribute('alt')||('作品 '+(k+1));list.appendChild(link);}var section=document.querySelector('.showcase');if(section)section.appendChild(list);}
   var nodes=document.querySelectorAll('.about h2,.architecture-heading h2,.spatial-transition h2,footer h2');
   function simple(){if(mq('(prefers-reduced-motion:reduce)'))return;for(var i=0;i<nodes.length;i++){var r=nodes[i].getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-r.top)/160));nodes[i].style.transform='translateY('+((1-p)*24)+'px)';}}
   window.addEventListener('scroll',simple,false);document.addEventListener('scroll',simple,true);simple();
  }
  if(!/(?:\?|&)check=1(?:&|$)/.test(location.search))return;
  var panel=document.createElement('details'),title=document.createElement('summary'),text=document.createElement('pre'),refresh=document.createElement('button');
  panel.style.cssText='position:fixed;z-index:2147483647;left:8px;right:8px;bottom:8px;max-height:65vh;overflow:auto;background:#10212d;color:#fff;border:1px solid #869ca8;padding:12px;font:13px/1.6 sans-serif;box-shadow:0 8px 28px #0009';
  title.textContent='页面自检 · '+health.release;refresh.textContent='刷新状态';refresh.style.cssText='padding:8px 12px;color:#10212d;background:#fff;border:0;border-radius:4px';text.style.cssText='white-space:pre-wrap;font:12px/1.65 monospace;margin:10px 0';
  refresh.onclick=function(){text.textContent=report();};title.onclick=function(){text.textContent=report();};text.textContent=report();panel.appendChild(title);panel.appendChild(text);panel.appendChild(refresh);document.body.appendChild(panel);panel.open=true;
 });
})();
