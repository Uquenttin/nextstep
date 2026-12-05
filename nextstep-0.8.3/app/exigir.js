/* ---------- Superar una lección exige practicar ----------
   - Lecciones de lectura: hay que acertar sus ejercicios (todos si son 10 o menos; si hay más, 10).
     Todas traen al menos 5, hechos sobre lo que explica la lección.
   - Lecciones de vídeo con práctica de programación, ajedrez o mates: de 5 a 10 ejercicios distintos del tema de la lección
     (según lo que dure), sin repetir. Con tarjetas de idiomas o mecanografía: 5 aciertos.
   - Lecciones de libros de OpenStax: 5 ejercicios resueltos (o todos los que tenga la sección, si son menos).
   - Vídeos sin ejercicios fiables del tema: no se exige nada (no se inventan ejercicios).
   Saltar una lección sigue siendo posible: queda marcada como saltada, no como superada. */
(()=>{
const CNT=st.get('exige',{});const guardarC=()=>st.set('exige',CNT);
const leccion=()=>{if(S.v!=='leccion')return null;const c=MIOS[S.c];if(!c)return null;const L=plano(c)[S.l];return L?{c,L,k:c.id+'.'+S.l}:null};
function estado(){const x=leccion();if(!x)return null;const{c,L,k}=x;
 if(L.texto!=null){const Q=L.preguntas||[],R=RESP[k]||{},bien=Q.filter((_,i)=>R[i]===Q[i].ok).length,E=window.EJTX?EJTX.cuenta(L,k):{n:0,ok:0};
  const tot=Q.length+E.n;return{req:Math.min(10,tot),hechos:bien+E.ok}}
 const n=CNT[k]||0;
 if(L.os){const g=document.querySelectorAll('.os-p').length,R=(typeof OSR!=='undefined'&&OSR[k])||{};return{req:Math.min(5,g),hechos:Object.keys(R).filter(i=>/^\d+$/.test(i)&&R[i]===1).length}}
 const prac=document.querySelector('#prac');if(!prac)return{req:0,hechos:n};
 // prácticas con tema (código, ajedrez, mates): ejercicios distintos del tema de la lección, sin repetir
 const pg=window.INTEGRACIONES&&INTEGRACIONES.progreso(k);if(pg)return pg;
 // si la práctica se queda sin ejercicios (tarjetas al día), no se bloquea la lección
 if(prac.querySelector('.tj-vacio,.prac-vacio'))return{req:Math.min(5,n),hechos:n};
 return{req:5,hechos:n}}
const cumple=()=>{const e=estado();return!e||e.hechos>=e.req};
function sumar(){const x=leccion();if(!x||x.L.texto!=null||x.L.os||(window.INTEGRACIONES&&INTEGRACIONES.progreso(x.k)))return;CNT[x.k]=(CNT[x.k]||0)+1;guardarC();marcador()}
// cada acierto de cualquier práctica suena «bien»: se cuenta para la lección abierta
if(window.SONIDO&&SONIDO.tocar){const t0=SONIDO.tocar.bind(SONIDO);SONIDO.tocar=function(q,...r){if(q==='bien')sumar();return t0(q,...r)}}
// tarjetas de vocabulario: «Bien» o «Fácil» cuentan como acierto
document.addEventListener('click',e=>{const b=e.target.closest('[data-tj="nota"]');if(b&&+b.dataset.v>=2)sumar()},true);
// marcador junto al botón Siguiente
function marcador(){const sig=$('#sig');if(!sig)return;const e=estado(),x=leccion();let m=document.getElementById('exige');
 if(!e||!e.req||(x&&(x.c.prog||[])[S.l]==='hecha')){m&&m.remove();return}
 const ok=e.hechos>=e.req;if(ok&&x&&marcador._ok!==x.k){marcador._ok=x.k;if(m&&!m.classList.contains('ok')&&window.GR_EJ)GR_EJ.fin()}if(!m){m=document.createElement('span');m.id='exige';sig.before(m)}
 m.className='exige '+(ok?'ok':'');m.innerHTML=`${ok?ci('diana'):''}<b>${Math.min(e.hechos,e.req)}/${e.req}</b> ejercicios`;m.title=ok?'¡Lección superada! Ya puedes seguir':'Acierta los ejercicios de esta lección para superarla';
 sig.classList.toggle('pri',ok);sig.classList.toggle('brilla',ok)}
const _pintarE=pintar;pintar=function(...a){const r=_pintarE.apply(this,a);try{marcador()}catch(e){}return r};
// la práctica de vídeo se monta un poco después: refresca el marcador
new MutationObserver(()=>{if(S.v==='leccion')requestAnimationFrame(marcador)}).observe(document.body,{childList:true,subtree:true,attributes:false});
// Siguiente / Terminar: solo si la lección está superada
document.addEventListener('click',e=>{const b=e.target.closest('[data-a="sig"]');if(!b||S.v!=='leccion')return;const x=leccion();if(!x||(x.c.prog||[])[S.l]==='hecha')return;
 if(cumple())return;e.preventDefault();e.stopImmediatePropagation();const s=estado(),f=s.req-s.hechos;
 toast(`Te ${f===1?'falta 1 ejercicio':'faltan '+f+' ejercicios'} para superar esta lección`);
 const z=document.querySelector('.tx-quiz,.ejt,#prac');if(z){z.scrollIntoView({behavior:'smooth',block:'start'});const t=z.querySelector('.prac-tg[aria-expanded="false"]');t&&t.click()}
 const m=$('#exige');if(m){m.classList.remove('aviso');void m.offsetWidth;m.classList.add('aviso')}},true);
// el atajo de teclado N también respeta el requisito (usa el mismo botón)
window.EXIGE={estado,cumple}})();
