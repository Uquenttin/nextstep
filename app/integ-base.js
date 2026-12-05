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
 ajedrez:'<svg viewBox="4 2 64 66" aria-hidden="true"><path d="m58 54.74-1.55-1.49c5.76-22.22-.61-33.41-7.13-38.91-3.03-2.56-6.88-3.98-11.18-4.15l-2.28-3.2a5.578 5.578 0 0 0-4.53-2.33c-1.57 0-3.07.67-4.12 1.83-2.03 2.24-3.02 5.01-2.9 7.89-3 2.44-3.98 5.63-4.23 6.64l-1.28 4.15c-.14.45-.38.86-.71 1.19l-3.84 3.93c-1.65 1.69-2.43 4-2.14 6.34a7.679 7.679 0 0 0 3.79 5.73l.77.42c1.33.73 2.84 1.12 4.37 1.12.99 0 1.97-.16 2.9-.48-3.36 3.34-4.48 6.98-4.85 9.15l-2.23 2.14c-.16.15-.3.31-.44.48a6.31 6.31 0 0 0-1.51 4.1v2.85c0 2.85 2.32 5.17 5.17 5.17h34.7c2.85 0 5.17-2.32 5.17-5.17v-2.85c0-1.49-.54-2.94-1.51-4.09-.14-.17-.28-.33-.44-.48Z" style="fill:#1b1d22"/><path d="M55.37 57.78c-.05-.05-.08-.11-.13-.16l-3.27-3.14c6.1-21.19 1.05-31.8-5.23-37.09-2.99-2.53-6.87-3.43-10.64-3.18l-3.49-4.9c-.58-.81-1.76-.89-2.43-.14-1.21 1.34-2.58 3.74-1.49 7.13-.4.21-.78.43-1.15.67-2.97 1.93-3.59 5.09-3.59 5.09l-1.32 4.29c-.33 1.06-.9 2.02-1.67 2.81l-3.85 3.93a3.72 3.72 0 0 0 .71 5.77l.78.42c1.56.86 3.46.83 5-.06.81-.55 1.82-.67 2.76-.39 5.27 1.56 9.52-2.67 9.52-2.67-.45 4.76-2.94 6.05-4.83 7.04-8.29 4.32-8.15 11.29-8.15 11.29l-3.27 3.14-.13.16c-.37.43-.59.97-.59 1.54v2.85c0 .65.53 1.17 1.17 1.17h34.7c.65 0 1.17-.53 1.17-1.17v-2.85c0-.57-.22-1.11-.59-1.54Z" style="fill:#f4f6f9"/><path d="M33.74 23.98c-.04-.53-.47-.96-1-1-1.04-.09-2.15.29-2.99 1.13s-1.22 1.94-1.13 2.99c.04.53.47.96 1 1 1.04.09 2.15-.29 2.99-1.13s1.22-1.94 1.13-2.99" style="fill:#aab8c7"/><path d="M37.43 50.81c-4.37 0-8.46-1.11-11.97-3.04-2.63 3.45-2.57 6.72-2.57 6.72h29.07c1.07-3.72 1.79-7.12 2.23-10.21-4.27 4.03-10.2 6.54-16.77 6.54Z" style="fill:#e2e8ef"/><path d="M18.9 62.17c0 .65.53 1.17 1.17 1.17h34.71c.65 0 1.17-.53 1.17-1.17v-2.85c0-.57-.22-1.11-.59-1.54H19.49c-.37.43-.59.97-.59 1.54z" style="fill:#c9d3de"/></svg>',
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
const propio=c=>!!c.mio||!c.cat||c.cat==='Mío';
function detectar(c){if(!c)return null;if(c.integ==='no')return null;if(propio(c)&&c.integ&&lista.some(x=>x.id===c.integ))return c.integ;return porTema(c)}
const H={}; // montadores registrados por cada herramienta
/* Tema de la lección para elegir ejercicios, sin IA: primero el tema que el usuario fijó en el editor
   (L.tema), luego palabras clave del título de la lección y, si no hay, los temas y el título del curso. */
const TEMAS={};
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function temaLeccion(id,ctx){const T=TEMAS[id]||[],L=ctx.L||{},c=ctx.c||{};
 if(!T.length||L.tema==='no')return null;
 if(L.tema&&L.tema!=='auto'){const f=T.find(x=>x.k===L.tema);if(f)return f}
 const busca=txt=>{const t=norm(txt);if(!t)return null;return T.find(x=>x.re&&x.re.test(t))||null};
 const propia=busca(L.t)||busca(L.cap);if(propia)return propia;
 // Si el título no dice el tema, la lección sigue con el de la anterior (los cursos avanzan en orden);
 // al principio del curso se usa el tema más básico. Así toda lección con práctica tiene sus ejercicios.
 const P=c.fases?plano(c):[],g=ctx.g!=null?ctx.g:P.indexOf(L);
 for(let i=g-1;i>=0;i--){const x=P[i];if(x.tema==='no')continue;if(x.tema&&x.tema!=='auto'){const f=T.find(y=>y.k===x.tema);if(f)return f}const f=busca(x.t)||busca(x.cap);if(f)return f}
 return T.find(x=>x.base)||T[T.length-1]}
/* ----- objetivo de cada lección: de 5 a 10 ejercicios distintos del tema, sin repetir -----
   Las lecciones cortas piden 5; las largas, hasta 10 (uno por cada 2 minutos y medio de vídeo).
   Se guardan los ejercicios resueltos en cada lección para no repetirlos y para el requisito de «Siguiente». */
const LX=st.get('exl',{}),REQ={};
const claveL=ctx=>ctx.c.id+'.'+(ctx.g!=null?ctx.g:S.l);
function metaLeccion(ctx,pool){const L=ctx.L||{},min=((L.b??(L.dur||0)*60)-(L.a||0))/60||L.dur||8;
 const r=Math.max(5,Math.min(10,Math.round(min/2.5)));return REQ[claveL(ctx)]=Math.max(1,Math.min(r,pool==null?r:pool))}
const hechosL=ctx=>LX[claveL(ctx)]||[];
function anotar(ctx,id){const k=claveL(ctx),a=LX[k]=LX[k]||[];if(!a.includes(id)){a.push(id);st.set('exl',LX)}return a.length}
const progreso=k=>REQ[k]!=null?{req:REQ[k],hechos:Math.min((LX[k]||[]).length,REQ[k])}:null;
window.INTEGRACIONES={lista,detectar,propio,porTema,ICON,registrar:(id,fn,temas)=>{H[id]=fn;if(temas)TEMAS[id]=temas},temas:id=>TEMAS[id]||[],temaLeccion,metaLeccion,hechosL,anotar,progreso,claveL};

/* ----- panel en la lección ----- */
const PR=()=>st.get('prac',{abierta:true,amplia:false});
const _lec=V.leccion;
V.leccion=()=>{let h=_lec();const c=MIOS[S.c],id=detectar(c);if(!id)return h;const x=lista.find(i=>i.id===id),p=PR();
 const panel=`<section class="prac ${p.abierta?'':'cerr'}" id="prac" data-integ="${id}">
  <header class="prac-h"><button class="prac-tg" data-pr="abrir" aria-expanded="${p.abierta}"><span class="prac-ic">${x.icono}</span><span><b>Practica</b><small>${esc(x.n)}</small></span>${SV('<path d="m6 9 6 6 6-6"/>','class="prac-fl"')}</button>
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
  return h.replace('<h3 style="font-size:16px;margin-bottom:10px">Qué aprenderás</h3>',`<div class="prac-ficha"><span class="prac-ic">${x.icono}</span><div><b>Incluye práctica: ${esc(x.n)}</b><small>${esc(x.d)}${c.tipo==='texto'?', junto al texto de cada lección':', junto al vídeo de cada lección'}. Funciona sin internet.</small></div></div><h3 style="font-size:16px;margin-bottom:10px">Qué aprenderás</h3>`)}})();
