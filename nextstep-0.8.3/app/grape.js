/* ---------- Grape, la mascota de NextStep ----------
   Poses originales de Grape; las animaciones son CSS (flotar, saltar, sacudirse, inclinarse). Aparece en el inicio y en los ejercicios. */
const GRAPE={
 // ojos y boca por expresión
 _caras:{
  normal:{ojo:'abierto',boca:'M27 40q5 3.2 10 0',ceja:0},
  feliz:{ojo:'feliz',boca:'M25.5 38.5q6.5 6 13 0z',ceja:-1},
  pensando:{ojo:'arriba',boca:'M28 41h8',ceja:2},
  sorpresa:{ojo:'abierto',boca:'M32 38.4a2.6 3 0 1 0 .01 0z',ceja:-2},
  animo:{ojo:'abierto',boca:'M26.5 39q5.5 4.5 11 0',ceja:3},
  duerme:{ojo:'cerrado',boca:'M29.5 40.5q2.5 1.4 5 0',ceja:1},
  celebra:{ojo:'feliz',boca:'M24.5 37.5q7.5 8 15 0z',ceja:-2}
 },
 // Se usan las poses originales de Grape (imágenes de la autora). Cada expresión elige una pose.
 pose:{normal:'hola',feliz:'feliz',pensando:'pensando',sorpresa:'curioso',animo:'hola',duerme:'duerme',celebra:'estrella'},
 svg(cara='normal',cls=''){return`<img class="grape ${cls}" data-cara="${cara}" src="grape/${GRAPE.pose[cara]||'hola'}.webp" alt="Grape" draggable="false">`},
 // compatibilidad: antes había imágenes por pose
 img(p,cls=''){return`<img class="grape ${cls}" data-cara="normal" src="grape/${p}.webp" alt="Grape" draggable="false">`},
 mini:()=>GRAPE.img('feliz','grape-mini'),
 frase(){const h=new Date().getHours(),r=typeof racha==='function'?racha():0,hn=typeof hoyN==='function'?hoyN():0,m=CFG.meta||1;
  if(!MIOS.length)return['sorpresa','¿Empezamos? Elige un curso en el catálogo y te acompaño.'];
  if(hn>=m)return['celebra',`¡Objetivo de hoy cumplido! ${r>1?'Llevas '+r+' días seguidos.':'Mañana, a por otro.'}`];
  if(h>=23||h<6)return['duerme','Es tarde… ¿una lección cortita antes de dormir?'];
  if(r>0)return['feliz',`Llevas ${r} ${r===1?'día':'días'} de racha. ¡Que no se rompa!`];
  return['pensando','¿Qué aprendemos hoy? Una lección al día hace mucho.']},
 // cambia la cara de un Grape ya pintado y lanza una animación
 poner(el,cara,anim){if(!el)return;const n=document.createElement('div');n.innerHTML=GRAPE.svg(cara,el.getAttribute('class').replace(/\bgr-a-\S+/g,'').replace(/^grape\s*/,''));
  const s=n.firstElementChild;el.replaceWith(s);if(anim){s.classList.add('gr-a-'+anim);s.addEventListener('animationend',()=>s.classList.remove('gr-a-'+anim),{once:true})}return s}
};

/* ---- Inicio: saludo | reloj centrado | Grape ---- */
const _vInicioG=V.inicio;V.inicio=function(){const h=_vInicioG(),[cara,t]=GRAPE.frase();
 return h.replace('<div class="head">','<div class="head head-g">').replace(/(<div class="hero">)/,'$1').replace(/(<div class="head head-g">[\s\S]*?)(\s*<\/div>\s*<div class="hero">)/,
  `$1<button class="grape-saludo" data-a="grape" aria-label="Grape: ${esc(t)}"><span class="grape-bocadillo">${esc(t)}</span>${GRAPE.svg(cara,'grape-vive')}</button>$2`)};
const FRASES_TOQUE=['¡Hola! 👋','¡Vamos a por ello!','Paso a paso se llega lejos.','¿Otra lección? Yo me apunto.','¡Me haces cosquillas!'];
document.addEventListener('click',e=>{const b=e.target.closest('[data-a="grape"]');if(!b)return;
 const g=b.querySelector('.grape'),bo=b.querySelector('.grape-bocadillo'),orig=g.dataset.cara,texto=bo.textContent;
 GRAPE.poner(g,'celebra','salto');bo.textContent=FRASES_TOQUE[(b._n=(b._n||0)+1)%FRASES_TOQUE.length];bo.classList.remove('gr-pop');void bo.offsetWidth;bo.classList.add('gr-pop');
 clearTimeout(b._t);b._t=setTimeout(()=>{GRAPE.poner(b.querySelector('.grape'),orig);bo.textContent=texto},2600)});

/* ---- Logros con Grape ---- */
const _logroG=logro;logro=function(t){_logroG(t);const d=document.querySelector('.logro:last-of-type');if(d&&!d.querySelector('.grape-mini')){const s=d.querySelector('svg');s?s.outerHTML=GRAPE.mini():d.insertAdjacentHTML('afterbegin',GRAPE.mini())}};

/* ---- Grape en los ejercicios: pistas y ánimos ----
   Se coloca en la zona de práctica de la lección (#prac, ejercicios de texto u OpenStax) y reacciona
   a aciertos y fallos (SONIDO.tocar('bien'|'mal')). El botón de pista muestra la pista del ejercicio activo. */
const GR_EJ={
 bien:['¡Eso es!','¡Muy bien!','¡Perfecto!','¡Lo tienes!','¡Genial, sigue así!'],
 mal:['Casi. Vuelve a leerlo con calma.','No pasa nada, fallando se aprende.','Prueba otra vez, vas bien.','Fíjate en el enunciado: la pista está ahí.'],
 inicio:['Vamos con la práctica. Si te atascas, pídeme una pista.','Estos ejercicios son de esta lección. ¡Tú puedes!'],
 fin:'¡Lección superada! Ya puedes pasar a la siguiente.',
 al(a){return a[Math.random()*a.length|0]},
 caja(){return document.querySelector('.grape-ej')},
 decir(cara,t,anim){const c=GR_EJ.caja();if(!c)return;GRAPE.poner(c.querySelector('.grape'),cara,anim);const b=c.querySelector('.grape-bocadillo');b.textContent=t;b.classList.remove('gr-pop');void b.offsetWidth;b.classList.add('gr-pop');
  clearTimeout(c._t);c._t=setTimeout(()=>{const g=c.querySelector('.grape');if(g&&g.dataset.cara!=='normal')GRAPE.poner(g,'normal')},3200)},
 pista(){// usa la pista propia del ejercicio activo si la tiene (ajedrez, mates, código…)
  const pr=[...document.querySelectorAll('#prac button,.ejt button,.tx-quiz button')].find(x=>x.offsetParent&&!x.disabled&&/pista/i.test(x.textContent+(x.dataset.aj||'')+(x.dataset.a||''))&&x.dataset.a!=='grPista');
  if(pr){pr.click();return GR_EJ.decir('pensando','Ahí tienes una pista. Míralo con calma.','inclina')}
  const ej=[...document.querySelectorAll('[data-pista]')].find(x=>x.offsetParent);
  GR_EJ.decir('pensando',ej?'Pista: '+ej.dataset.pista:'Vuelve a la parte de la lección que explica esto: la respuesta está ahí.','inclina')},
 zona(){return S.v==='leccion'&&document.querySelector('#prac,.tx-quiz,.ejt,.os-p')},
 montar(){const z=GR_EJ.zona(),c=GR_EJ.caja();if(!z){c&&c.remove();return}if(c)return;
  document.body.insertAdjacentHTML('beforeend',`<div class="grape-ej" role="status" aria-live="polite"><div class="grape-ej-txt"><span class="grape-bocadillo gr-pop">${GR_EJ.al(GR_EJ.inicio)}</span><button class="btn sm ghost" data-a="grPista">Pedir pista</button></div><button class="grape-ej-fig" data-a="grOcultar" title="Ocultar el globo">${GRAPE.svg('feliz','grape-vive')}</button></div>`)},
 fin(){GR_EJ.decir('celebra',GR_EJ.fin,'salto')}
};
document.addEventListener('click',e=>{if(e.target.closest('[data-a="grPista"]'))GR_EJ.pista();const o=e.target.closest('[data-a="grOcultar"]');if(o)o.parentElement.classList.toggle('plegado')});
if(window.SONIDO&&SONIDO.tocar){const _t=SONIDO.tocar;SONIDO.tocar=function(n,...r){const x=_t.call(this,n,...r);
 if(n==='bien')GR_EJ.decir('feliz',GR_EJ.al(GR_EJ.bien),'salto');else if(n==='mal')GR_EJ.decir('animo',GR_EJ.al(GR_EJ.mal),'sacude');return x}}
let _grR=0;new MutationObserver(()=>{if(_grR)return;_grR=setTimeout(()=>{_grR=0;GR_EJ.montar()},250)}).observe(document.body,{childList:true,subtree:true});
window.GRAPE=GRAPE;window.GR_EJ=GR_EJ;
