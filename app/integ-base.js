/* ---------- Prácticas dentro de las lecciones ----------
   Cada curso puede tener una herramienta para practicar mientras ves el vídeo:
   tablero de ajedrez, editor de código (JavaScript, Python, SQL, HTML/CSS), calculadora gráfica,
   tarjetas de vocabulario con pronunciación o práctica de mecanografía.
   Todo funciona sin internet y en este ordenador. Se elige sola según el tema del curso
   y se puede cambiar en Editar curso → Detalles del curso. */
(()=>{
const SV=(p,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${extra}>${p}</svg>`;
const C32=x=>`<svg viewBox="0 0 32 32" aria-hidden="true">${x}</svg>`;
const ICON={
 ajedrez:C32('<rect x="7" y="25" width="18" height="5" rx="2.5" fill="#5a4bd1"/><path d="M10 25c0-5 2-8 4.4-10.4-3 .7-5.6-.2-6.3-2.4-.7-2 3-4.6 5.1-7 1.1-1.3 2-3 2.6-4.2 1 1.6 2 2.3 3.2 2.6 4.4 1.6 5.8 7.6 5 13.4-.4 3.8-1.5 6.2-2 8z" fill="#7b6cf6"/><circle cx="14.6" cy="9.4" r="1.3" fill="#2d2470"/><path d="M19.6 7.8c1.6 2.8 1.7 6.4.6 9.4" stroke="#a99eff" stroke-width="1.6" stroke-linecap="round" fill="none"/>'),
 js:C32('<rect x="3.5" y="5" width="25" height="24" rx="6" fill="#d4a800"/><rect x="3.5" y="3.5" width="25" height="23.5" rx="6" fill="#f7cd1c"/><text x="16" y="21.5" text-anchor="middle" font-size="12" font-weight="900" font-family="Nunito,system-ui,sans-serif" fill="#2b2400">JS</text>'),
 py:C32('<rect x="3.5" y="5" width="25" height="24" rx="6" fill="#255d91"/><rect x="3.5" y="3.5" width="25" height="23.5" rx="6" fill="#3776ab"/><path d="M3.5 18h25v3a6 6 0 0 1-6 6h-13a6 6 0 0 1-6-6z" fill="#ffd43b"/><text x="16" y="17" text-anchor="middle" font-size="11" font-weight="900" font-family="Nunito,system-ui,sans-serif" fill="#fff">Py</text>'),
 sql:C32('<ellipse cx="16" cy="25" rx="11" ry="4.5" fill="#0c8a7d"/><path d="M5 8v17h22V8z" fill="#14b8a6"/><ellipse cx="16" cy="16.5" rx="11" ry="4.5" fill="#0fa596"/><path d="M5 8v8.5c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V8z" fill="#14b8a6"/><ellipse cx="16" cy="8" rx="11" ry="4.5" fill="#5eead4"/>'),
 web:C32('<rect x="3" y="6" width="26" height="22" rx="5" fill="#c8501f"/><rect x="3" y="4.5" width="26" height="21.5" rx="5" fill="#ef6c3a"/><path d="M3 11h26" stroke="#c8501f" stroke-width="2"/><circle cx="7.5" cy="7.8" r="1.2" fill="#ffd0bd"/><circle cx="11" cy="7.8" r="1.2" fill="#ffd0bd"/><path d="m12.5 15.5-3 3 3 3M19.5 15.5l3 3-3 3" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),
 mates:C32('<rect x="3.5" y="5" width="25" height="24" rx="6" fill="#d23f6b"/><rect x="3.5" y="3.5" width="25" height="23.5" rx="6" fill="#ff5c8a"/><path d="M8 9v13h17" stroke="#ffd1de" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M9.5 20c3-8 5-10 7-10s3 6 7.5 4" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/>'),
 tarjetas:C32('<rect x="10" y="3" width="17" height="22" rx="4" transform="rotate(10 18 14)" fill="#0f86c9"/><rect x="5" y="6.5" width="17" height="22.5" rx="4" fill="#1199dd"/><rect x="5" y="5.5" width="17" height="22" rx="4" fill="#1cb0f6"/><text x="13.5" y="21" text-anchor="middle" font-size="12" font-weight="900" font-family="Nunito,system-ui,sans-serif" fill="#fff">Aa</text>'),
 teclado:C32('<rect x="2.5" y="9" width="27" height="17" rx="4.5" fill="#5b5f68"/><rect x="2.5" y="7.5" width="27" height="16.5" rx="4.5" fill="#7d828e"/><g fill="#fff"><rect x="6" y="11" width="3" height="3" rx="1"/><rect x="10.5" y="11" width="3" height="3" rx="1"/><rect x="15" y="11" width="3" height="3" rx="1"/><rect x="19.5" y="11" width="3" height="3" rx="1"/><rect x="24" y="11" width="2.5" height="3" rx="1"/><rect x="6" y="16" width="3" height="3" rx="1"/><rect x="10.5" y="16" width="11" height="3" rx="1"/><rect x="23" y="16" width="3.5" height="3" rx="1"/></g>')};
const lista=[
 {id:'ajedrez',n:'Tablero de ajedrez',d:'Juega posiciones y resuelve ejercicios',corto:'Ajedrez'},
 {id:'py',n:'Python',d:'Editor y consola de Python',corto:'Python',arch:'main.py'},
 {id:'js',n:'JavaScript',d:'Editor y consola de JavaScript',corto:'JavaScript',arch:'main.js'},
 {id:'web',n:'HTML y CSS',d:'Editor con vista previa en directo',corto:'HTML y CSS'},
 {id:'sql',n:'SQL',d:'Base de datos de práctica',corto:'SQL',arch:'consulta.sql'},
 {id:'mates',n:'Calculadora gráfica',d:'Dibuja funciones y calcula',corto:'Matemáticas'},
 {id:'tarjetas',n:'Tarjetas de idiomas',d:'Vocabulario y pronunciación',corto:'Vocabulario'},
 {id:'teclado',n:'Mecanografía',d:'Velocidad y precisión al teclear',corto:'Mecanografía'}].map(x=>({...x,icono:ICON[x.id]}));
// Detección por tema (sin IA): primero la categoría del catálogo y después palabras clave del título
const tx=c=>[c.t,...(c.temas||[])].join(' ');
function porTema(c){const cat=c.cat||'',sub=c.sub||'',t=tx(c);
 if(cat==='Ajedrez'||/\b(ajedrez|chess)\b/i.test(t))return'ajedrez';
 if(sub==='Mecanografía'||/mecanograf|touch typing|\btyping\b|teclear/i.test(t))return'teclado';
 if(cat==='Idiomas')return'tarjetas';
 if(cat==='Matemáticas'||sub==='Física')return'mates';
 // cursos propios o de la comunidad: no tienen categoría del catálogo, se mira solo el título
 const libre=!cat||cat==='Mío'||cat==='Comunidad'||c.comunidad;
 if(libre&&/ingl[eé]s|english|franc[eé]s|french|alem[aá]n|german|italian|portugu|japon[eé]s|japanese|chino|chinese|coreano|korean|\bidiomas?\b|spanish/i.test(t))return'tarjetas';
 if(libre&&/matem|[aá]lgebra|algebra|c[aá]lculo (diferencial|integral)|calculus|derivad|integrales|trigonom|f[ií]sica|physics/i.test(t))return'mates';
 if(cat==='Programación'||cat==='Datos e IA'||libre){
  if(sub==='Bases de datos'||/\bsql\b|bases? de datos|database|postgres|mysql|sqlite/i.test(t))return'sql';
  if(/php|laravel|spring|django|ruby|rails|\.net|java\b/i.test(t))return/django/i.test(t)?'py':null;
  if(sub==='Python'||/python|pandas|numpy/i.test(t))return'py';
  if(/\bhtml\b|\bcss\b|desarrollo web|web development|front-?end|maquetaci/i.test(t))return'web';
  if(sub==='JavaScript y TypeScript'||/javascript|typescript|node\.?js/i.test(t))return'js';
  if(sub==='Desarrollo web'&&/react|vue|angular|next\.?js|svelte/i.test(t))return'web'}
 return null}
// Cada curso solo tiene su propia práctica. Solo en los cursos propios (sin categoría del catálogo) se puede elegir otra.
const propio=c=>!c.cat||c.cat==='Mío';
function detectar(c){if(!c)return null;if(c.integ==='no')return null;if(propio(c)&&c.integ&&lista.some(x=>x.id===c.integ))return c.integ;return porTema(c)}
const H={}; // montadores registrados por cada herramienta
window.INTEGRACIONES={lista,detectar,propio,porTema,ICON,registrar:(id,fn)=>{H[id]=fn}};

/* ----- panel en la lección ----- */
const PR=()=>st.get('prac',{abierta:true,amplia:false});
const _lec=V.leccion;
V.leccion=()=>{let h=_lec();const c=MIOS[S.c],id=detectar(c);if(!id)return h;const x=lista.find(i=>i.id===id),p=PR();
 const panel=`<section class="prac ${p.abierta?'':'cerr'}" id="prac" data-integ="${id}">
  <header class="prac-h"><button class="prac-tg" data-pr="abrir" aria-expanded="${p.abierta}"><span class="prac-ic">${x.icono}</span><span><b>Practica</b><small>${esc(x.n)} · funciona sin internet</small></span>${SV('<path d="m6 9 6 6 6-6"/>','class="prac-fl"')}</button>
   ${p.abierta?`<button class="ico-b" data-pr="amplia" title="${p.amplia?'Volver al tamaño normal':'Ampliar la práctica'}">${p.amplia?SV('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'):SV('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')}</button>`:''}</header>
  ${p.abierta?'<div class="prac-c" id="pracC"></div>':''}</section>`;
 h=h.replace('<div class="lec">',`<div class="lec ${p.abierta&&p.amplia?'amplia':''}">`);
 // la práctica va bajo el vídeo, antes de la columna de notas
 return h.replace(/(<\/div>\s*)(<aside class="panel notas">)/,`${panel}$1$2`)};
let montada=null;
function montar(){if(S.v!=='leccion')return desmontar();const el=$('#pracC');if(!el)return desmontar();const c=MIOS[S.c],id=detectar(c),P=plano(c),L=P[S.l];
 const clave=c.id+'|'+id;if(montada&&montada.clave===clave&&montada.el===el)return montada.api&&montada.api.leccion&&montada.api.leccion({c,L,g:S.l});
 desmontar();if(!H[id])return;el.innerHTML='';montada={clave,el,api:H[id](el,{c,L,g:S.l,nivel:nivelDe(c)})||{}}}
function desmontar(){if(montada){try{montada.api.destruir&&montada.api.destruir()}catch(e){}montada=null}}
const p0=window.pintar;window.pintar=pintar=function(){
 // se conserva la práctica montada entre repintados de la misma lección (no se pierde lo escrito)
 const viejo=montada&&montada.el&&montada.el.isConnected?montada.el:null;
 const r=p0.apply(this,arguments);const nuevo=$('#pracC');
 if(viejo&&nuevo&&S.v==='leccion'&&montada.clave===MIOS[S.c].id+'|'+detectar(MIOS[S.c])){nuevo.replaceWith(viejo);viejo.id='pracC';montada.el=viejo;montada.api.leccion&&montada.api.leccion({c:MIOS[S.c],L:plano(MIOS[S.c])[S.l],g:S.l})}else montar();
 return r};
document.addEventListener('click',e=>{const b=e.target.closest('[data-pr]');if(!b)return;const p=PR();
 if(b.dataset.pr==='abrir')p.abierta=!p.abierta;else if(b.dataset.pr==='amplia')p.amplia=!p.amplia;st.set('prac',p);
 if(!p.abierta)desmontar();pintar();if(p.abierta)setTimeout(()=>{const x=$('#prac');x&&x.scrollIntoView({behavior:CFG.mov?'smooth':'auto',block:'nearest'})},60)});
// Las teclas de la práctica no deben controlar el vídeo (espacio, flechas, F…): no salen de la sección
document.addEventListener('focusin',e=>{const p=e.target.closest&&e.target.closest('#prac');if(p&&!p._aislada){p._aislada=1;['keydown','keyup','keypress'].forEach(t=>p.addEventListener(t,ev=>ev.stopPropagation()))}});
})();
// En el catálogo: distintivo en la tarjeta y explicación en la ficha
(()=>{const I=window.INTEGRACIONES;
 const _t=tarjetaCat;tarjetaCat=function(c){const h=_t(c),id=I.detectar(c);if(!id)return h;const x=I.lista.find(i=>i.id===id);
  return h.replace('<div class="thumb"',`<div class="thumb"`).replace('</div><div class="bd">',`<span class="prac-sello" title="Incluye práctica: ${esc(x.n)}">${x.icono}${esc(x.corto)}</span></div><div class="bd">`)};
 const _f=V.ficha;V.ficha=()=>{const h=_f(),c=todos().find(x=>x.id===S.fid),id=c&&I.detectar(c);if(!id)return h;const x=I.lista.find(i=>i.id===id);
  return h.replace('<h3 style="font-size:16px;margin-bottom:10px">Qué aprenderás</h3>',`<div class="prac-ficha"><span class="prac-ic">${x.icono}</span><div><b>Incluye práctica: ${esc(x.n)}</b><small>${esc(x.d)}, junto al vídeo de cada lección. Funciona sin internet.</small></div></div><h3 style="font-size:16px;margin-bottom:10px">Qué aprenderás</h3>`)}})();
