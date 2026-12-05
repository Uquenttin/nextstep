/* ---------- Grape, la mascota de NextStep ----------
   Seis poses (imágenes de la autora del proyecto) y una versión pequeña en SVG que parpadea. */
const GRAPE={
 poses:['hola','curioso','pensando','feliz','duerme','estrella'],
 img:(p,cls='')=>`<img class="grape ${cls}" src="grape/${p}.webp" alt="Grape" draggable="false">`,
 // versión vectorial pequeña (para avisos y logros), con parpadeo
 mini:()=>`<svg class="grape-mini" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="60" rx="18" ry="2.6" fill="#7c5cff" opacity=".18"/>
  <path d="M12 52c0-13 9-22 20-22s20 9 20 22c0 5-4 7-8 7H20c-4 0-8-2-8-7z" fill="#8b5cf6"/><circle cx="21" cy="26" r="11" fill="#8b5cf6"/><circle cx="43" cy="26" r="11" fill="#8b5cf6"/>
  <ellipse cx="32" cy="49" rx="12" ry="8.5" fill="#e4d8ff"/>
  <g class="gm-ojos"><circle cx="21" cy="26" r="7.4" fill="#fff"/><circle cx="43" cy="26" r="7.4" fill="#fff"/><circle cx="22" cy="27" r="3.9" fill="#22163d"/><circle cx="44" cy="27" r="3.9" fill="#22163d"/><circle cx="23.4" cy="25.4" r="1.2" fill="#fff"/><circle cx="45.4" cy="25.4" r="1.2" fill="#fff"/></g>
  <path d="M28 37q4 3 8 0" stroke="#22163d" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
 frase(){const h=new Date().getHours(),r=typeof racha==='function'?racha():0,hn=typeof hoyN==='function'?hoyN():0,m=CFG.meta||1;
  if(!MIOS.length)return['curioso','¿Empezamos? Elige un curso en el catálogo y te acompaño.'];
  if(hn>=m)return['estrella',`¡Objetivo de hoy cumplido! ${r>1?'Llevas '+r+' días seguidos.':'Mañana, a por otro.'}`];
  if(h>=22||h<6)return['duerme','Es tarde… ¿una lección cortita antes de dormir?'];
  if(r>0)return['hola',`Llevas ${r} ${r===1?'día':'días'} de racha. ¡Que no se rompa!`];
  return['pensando','¿Qué aprendemos hoy? Una lección al día hace mucho.']}
};
// Inicio: Grape saluda junto al título
const _vInicioG=V.inicio;V.inicio=function(){const h=_vInicioG(),[p,t]=GRAPE.frase();
 return h.replace('<div class="head">',`<div class="head"><button class="grape-saludo" data-a="grape" title="Grape" aria-label="Grape: ${esc(t)}">${GRAPE.img(p,'grape-flota')}<span class="grape-bocadillo">${esc(t)}</span></button>`)};
// Al tocarla se alegra
document.addEventListener('click',e=>{const b=e.target.closest('[data-a="grape"]');if(!b)return;const im=b.querySelector('img.grape'),orig=im.getAttribute('src');
 im.classList.remove('grape-salta');void im.offsetWidth;im.src='grape/feliz.webp';im.classList.add('grape-salta');clearTimeout(b._t);b._t=setTimeout(()=>{im.src=orig;im.classList.remove('grape-salta')},1300)});
// Los logros salen con Grape
const _logroG=logro;logro=function(t){_logroG(t);const d=document.querySelector('.logro:last-of-type');if(d&&!d.querySelector('.grape-mini')){const s=d.querySelector('svg');s?s.outerHTML=GRAPE.mini():d.insertAdjacentHTML('afterbegin',GRAPE.mini())}};
