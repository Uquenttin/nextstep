/* ---------- Editor de curso ----------
   Dos columnas: a la izquierda el temario (fases y lecciones, se ordena arrastrando),
   a la derecha la lección elegida con vista previa y sus tiempos de inicio y fin.
   Todo se guarda al momento y se puede deshacer (Ctrl+Z) o rehacer (Ctrl+Y). */
(()=>{
Object.assign(I,{
 deshacer:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
 rehacer:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
 asa:'<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>',
 flecha:'<path d="m9 6 6 6-6 6"/>',
 partir:'<path d="M12 3v18"/><path d="M8 8 4 12l4 4M16 8l4 4-4 4"/>',
 unir:'<path d="M4 12h16"/><path d="m8 8-4 4 4 4M16 8l4 4-4 4" transform="rotate(180 12 12)"/>',
 papelera2:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
 reproducir:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>'});
const E={sel:null,cerradas:{},antes:[],despues:[],tab:'leccion',vecina:true};window.EDITOR=E;
const fmt=s=>{s=Math.max(0,Math.round(s||0));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const leer=t=>{const p=String(t).trim().split(':').map(Number);if(!p.length||p.some(isNaN))return null;return p.reduce((a,x)=>a*60+x,0)};
const minDe=s=>Math.max(1,Math.round(s/60));
const curso=()=>MIOS[S.c];
const foto=c=>JSON.stringify({mio:c.mio,t:c.t,nivel:c.nivel,desc:c.desc,integ:c.integ,cat:c.cat,sub:c.sub,lang:c.lang,temas:c.temas,img:c.img,fases:c.fases,prog:c.prog});
function recordar(){const c=curso();E.antes.push(foto(c));if(E.antes.length>80)E.antes.shift();E.despues=[]}
function volverA(de,a){const av=document.getElementById('edAviso');if(av)av.classList.remove('on');const c=curso();if(!de.length)return toast('No hay nada que '+(de===E.antes?'deshacer':'rehacer'));a.push(foto(c));Object.assign(c,JSON.parse(de.pop()));guardar();validarSel();pintar()}
function cambiar(fn,msg){recordar();reorganizar(curso(),fn);curso().editado=1;validarSel();if(msg)avisoDeshacer(msg)}
function validarSel(){const c=curso();if(!E.sel)return;const[f,l]=E.sel;if(!c.fases[f]||!c.fases[f].lec[l]){const P=plano(c);E.sel=P.length?[P[0].fi,P[0].li]:null}}
let tAv;function avisoDeshacer(t){let e=document.getElementById('edAviso');if(!e){e=document.createElement('div');e.id='edAviso';e.className='ed2-aviso';document.body.append(e)}
 e.innerHTML=`<span>${esc(t)}</span><button data-e="deshacer">Deshacer</button>`;e.classList.add('on');clearTimeout(tAv);tAv=setTimeout(()=>e.classList.remove('on'),5000)}
const durF=f=>f.lec.reduce((a,l)=>a+(l.dur||0),0);
const INTEG=()=>window.INTEGRACIONES?INTEGRACIONES.lista:[];

V.editar=()=>{const c=curso();if(!c)return'';validarSel();if(!E.sel){const P=plano(c);if(P.length)E.sel=[P[0].fi,P[0].li]}
 let n=0;const tl=total(c),dur=c.fases.reduce((a,f)=>a+durF(f),0);
 const temario=c.fases.map((f,fi)=>{const cerr=E.cerradas[fi];const ini=n;n+=f.lec.length;
  return`<section class="ed2-f ${cerr?'cerr':''}" data-zf="${fi}">
   <header><button class="ed2-tg" data-e="plegar" data-f="${fi}" aria-label="${cerr?'Desplegar':'Plegar'} fase">${ic('flecha')}</button><span class="ed2-pt" style="background:${fc(fi)[0]}"></span>
    <input class="ed2-fn" value="${esc(f.t)}" data-rf2="${fi}" aria-label="Nombre de la fase" spellcheck="false"><small>${f.lec.length} · ${hm(durF(f))}</small>
    <span class="ed2-acc"><button class="ico-b" data-e="subirF" data-f="${fi}" title="Subir fase" ${fi?'':'disabled'}>${ic('arriba')}</button><button class="ico-b" data-e="bajarF" data-f="${fi}" title="Bajar fase" ${fi<c.fases.length-1?'':'disabled'}>${ic('abajo')}</button><button class="ico-b" data-e="borrarF" data-f="${fi}" title="Quitar fase">${ic('papelera2')}</button></span></header>
   <ol class="ed2-ls">${f.lec.map((l,li)=>{const on=E.sel&&E.sel[0]===fi&&E.sel[1]===li,h=(c.prog||[])[ini+li];
    return`${li?`<li class="ed2-ins-l" aria-hidden="false"><button data-e="insertar" data-f="${fi}" data-i="${li}" title="Crear una parte nueva entre estas dos">${ic('mas')}<span>Nueva parte aquí</span></button></li>`:''}<li class="ed2-l ${on?'on':''}" draggable="true" data-l2="${fi}.${li}" tabindex="0"><span class="ed2-asa" aria-hidden="true">${ic('asa')}</span><span class="ed2-n ${h?'h':''}">${ini+li+1}</span><span class="ed2-t">${esc(l.t)}</span><small>${l.dur} min</small></li>`}).join('')||'<li class="ed2-vacia">Arrastra lecciones aquí</li>'}</ol></section>`}).join('');
 return`<div class="top"><div class="in"><button class="back" data-a="finEditar" aria-label="Volver">${ic('atras')}</button><h2>Editar curso</h2>
  <span class="ed2-hist"><button class="ico-b" data-e="deshacer" title="Deshacer (Ctrl+Z)" ${E.antes.length?'':'disabled'}>${ic('deshacer')}</button><button class="ico-b" data-e="rehacer" title="Rehacer (Ctrl+Y)" ${E.despues.length?'':'disabled'}>${ic('rehacer')}</button></span>
  <button class="btn pri sm" data-a="finEditar">Listo</button></div></div>
 <div class="wrap ed2">
  <div class="ed2-izq">
   <div class="ed2-res"><div><b>${esc(c.t)}</b><small>${c.fases.length} ${c.fases.length===1?'fase':'fases'} · ${tl} ${tl===1?'lección':'lecciones'} · ${hm(dur)}</small></div></div>
   <div class="ed2-tem">${temario}</div>
   <div class="ed2-bot"><button class="btn sm" data-e="nuevaF">${ic('mas')}Nueva fase</button><button class="btn sm" data-e="nuevaLec">${ic('libro')}Lección de lectura</button><button class="btn sm" data-a="addLinks">${ic('subir')}Añadir vídeos</button></div>
  </div>
  <div class="ed2-der">
   <div class="seg ed2-tabs"><button class="${E.tab==='leccion'?'on':''}" data-e="tab" data-t="leccion">Lección</button><button class="${E.tab==='curso'?'on':''}" data-e="tab" data-t="curso">Detalles del curso</button></div>
   ${E.tab==='curso'?detalles(c):inspector(c)}
  </div>
 </div>`};

function detalles(c){const ig=INTEG(),act=c.integ||'auto';
 return`<div class="panel ed2-ins">
  <div class="campo"><label for="et2">Nombre del curso</label><input id="et2" value="${esc(c.t)}" data-ec="t"></div>
  <div class="campo"><label for="ed2d">Descripción</label><textarea id="ed2d" rows="3" data-ec="desc" placeholder="Qué aprenderá quien haga este curso">${esc(c.desc||'')}</textarea></div>
  <div class="campo"><label>Nivel</label><div class="seg" style="align-self:flex-start">${NIVELES.map(x=>`<button class="${nivelDe(c)===x?'on':''}" data-e="nivel" data-n="${x}">${x}</button>`).join('')}</div></div>
  ${(()=>{const T=todos(),cats=[...new Set(T.map(x=>x.cat).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es')),subs=[...new Set(T.filter(x=>x.cat===c.cat).map(x=>x.sub).filter(Boolean))].sort();
   return`<div class="ed2-2c"><div class="campo"><label for="ed2cat">Categoría</label><select id="ed2cat" data-ec="cat">${['Mío',...cats].map(x=>`<option ${c.cat===x?'selected':''}>${esc(x)}</option>`).join('')}</select></div>
   <div class="campo"><label for="ed2sub">Subcategoría</label><input id="ed2sub" list="ed2subs" value="${esc(c.sub||'')}" data-ec="sub" placeholder="Por ejemplo: ${esc(subs[0]||'Primeros pasos')}"><datalist id="ed2subs">${subs.map(x=>`<option value="${esc(x)}">`).join('')}</datalist></div></div>
   <div class="campo"><label>Idioma del curso</label><div class="seg" style="align-self:flex-start">${[['es','Español'],['en','English']].map(([k,t])=>`<button class="${(c.lang||'es')===k?'on':''}" data-e="lang" data-v="${k}">${t}</button>`).join('')}</div></div>
   <div class="campo"><label for="ed2tm">Temas del curso</label><input id="ed2tm" value="${esc((c.temas||[]).join(', '))}" data-ec="temas" placeholder="Separados por comas, en el orden del curso"><p class="ed2-ay">Van en el orden del curso: cada lección sin tema propio practica el tema que le toca según su posición.</p></div>
   <div class="campo"><label for="ed2img">Portada</label><div class="ed2-port"><span style="${portada(c)}"></span><input id="ed2img" value="${esc(c.img||'')}" data-ec="img" placeholder="Dirección de una imagen (déjalo vacío para usar la del vídeo)"></div></div>`})()}
  ${ig.length?(()=>{const I=INTEGRACIONES,pro=I.propio(c),tema=I.porTema(c),x=tema&&ig.find(i=>i.id===tema);
   if(!pro)return`<div class="campo"><label>Práctica del curso</label><div class="ed2-integ"><button class="${c.integ!=='no'?'on':''}" data-e="integ" data-i="auto" ${x?'':'disabled'}>${x?`<span class="ed2-ii">${x.icono}</span><b>${esc(x.n)}</b><small>${esc(x.d)}</small>`:'<b>Sin práctica</b><small>Este tema no tiene herramienta</small>'}</button>${x?`<button class="${c.integ==='no'?'on':''}" data-e="integ" data-i="no"><b>Ocultar</b><small>Solo el vídeo</small></button>`:''}</div></div>`;
   return`<div class="campo"><label>Herramienta de práctica</label><p class="ed2-ay">Es un curso tuyo: elige la práctica que encaje con su tema.</p>
   <div class="ed2-integ"><button class="${act==='auto'?'on':''}" data-e="integ" data-i="auto"><b>Automática</b><small>${x?esc(x.n):'Ninguna para este tema'}</small></button>
   ${ig.map(y=>`<button class="${act===y.id?'on':''}" data-e="integ" data-i="${y.id}"><span class="ed2-ii">${y.icono}</span><b>${esc(y.n)}</b><small>${esc(y.d)}</small></button>`).join('')}
   <button class="${act==='no'?'on':''}" data-e="integ" data-i="no"><b>Ninguna</b><small>Solo el vídeo</small></button></div></div>`})():''}
 </div>`}

function inspector(c){if(!E.sel)return`<div class="panel ed2-ins ed2-nada">Este curso no tiene lecciones todavía.</div>`;
 const[fi,li]=E.sel,f=c.fases[fi],l=f.lec[li],P=plano(c),g=P.findIndex(x=>x.fi===fi&&x.li===li);
 const tiempos=l.a!=null&&l.b!=null;const sig=f.lec[li+1]||null;
 return`<div class="panel ed2-ins">
  <div class="ed2-cab"><span class="ed2-k">Lección ${g+1} de ${P.length} · ${esc(f.t)}</span>
   <span class="ed2-nav"><button class="ico-b" data-e="selPrev" title="Anterior (↑)" ${g?'':'disabled'}>${ic('arriba')}</button><button class="ico-b" data-e="selSig" title="Siguiente (↓)" ${g<P.length-1?'':'disabled'}>${ic('abajo')}</button></span></div>
  <input class="ed2-tit" value="${esc(l.t)}" data-rl2="${fi}.${li}" aria-label="Nombre de la lección" spellcheck="false">
  <div class="ed2-prev" id="ed2Prev"><button class="ed2-play" data-e="ver" style="${prevFondo(c,l)}"><span>${ic('reproducir')}</span><small>Ver la lección</small></button></div>
  ${tiempos?`<div class="ed2-rango">
   <div class="ed2-bar" id="ed2Bar">${barra(c,fi,li)}</div>
   <div class="ed2-tms"><label>Empieza<input value="${fmt(l.a)}" data-tm="a" inputmode="numeric"></label><span>${fmt(l.b-l.a)} de vídeo</span><label>Termina<input value="${fmt(l.b)}" data-tm="b" inputmode="numeric"></label></div>
   <label class="ed2-chk"><input type="checkbox" data-e="vecina" ${E.vecina?'checked':''}> Ajustar también las lecciones vecinas para no dejar huecos</label>
  </div>`:`<p class="ed2-ay">Esta lección usa el vídeo completo (${l.dur} min).</p>`}
  ${(()=>{const id=INTEGRACIONES.detectar(c),T=id?INTEGRACIONES.temas(id):[];if(!T.length)return'';const auto=INTEGRACIONES.temaLeccion(id,{c,L:{...l,tema:null}});
   return`<label class="ed2-tema"><span>Ejercicios de esta lección</span><select data-e="tema"><option value="auto" ${!l.tema||l.tema==='auto'?'selected':''}>Automático${auto?' · '+esc(auto.n):' · sin tema'}</option><option value="no" ${l.tema==='no'?'selected':''}>Ninguno · solo los ejercicios de la lección</option>${T.map(x=>`<option value="${x.k}" ${l.tema===x.k?'selected':''}>${esc(x.n)}</option>`).join('')}</select></label>`})()}
  ${l.texto!=null?`<div class="campo ed2-txt"><label for="ed2tx">Texto de la lección</label><textarea id="ed2tx" rows="12" data-el="texto" spellcheck="true">${esc(l.texto)}</textarea><p class="ed2-ay">Usa ### para apartados, **negrita**, listas con -, código entre \`comillas\`, tablas con | y diagramas de ajedrez con !tablero seguido de la posición FEN.</p></div>`
   :`<div class="campo"><label for="ed2ap">Apuntes para el alumno <small>(opcional)</small></label><textarea id="ed2ap" rows="4" data-el="apunte" placeholder="Un resumen, enlaces o lo más importante de esta lección. Se muestra debajo del vídeo.">${esc(l.apunte||'')}</textarea></div>`}
  <div class="campo ed2-qs"><label>Preguntas de repaso <small>(${(l.preguntas||[]).length})</small></label>
   ${(l.preguntas||[]).map((q,i)=>`<div class="ed2-q"><div class="ed2-qh"><input value="${esc(q.p)}" data-qp="${i}" placeholder="Escribe la pregunta"><button class="ico-b" data-e="qBorrar" data-i="${i}" title="Quitar pregunta">${ic('papelera2')}</button></div>
    ${q.ops.map((o,j)=>`<label class="ed2-qo ${q.ok===j?'ok':''}"><input type="radio" name="qok${i}" data-qok="${i}.${j}" ${q.ok===j?'checked':''} title="Respuesta correcta"><input value="${esc(o)}" data-qo="${i}.${j}" placeholder="Opción ${j+1}"></label>`).join('')}
    ${q.ops.length<4?`<button class="ed2-qmas" data-e="qOpcion" data-i="${i}">${ic('mas')}Opción</button>`:''}</div>`).join('')}
   <button class="btn sm" data-e="qNueva">${ic('mas')}Añadir pregunta</button><p class="ed2-ay">Marca con el círculo la respuesta correcta. Se muestran en la lección para comprobar lo aprendido.</p></div>
  <div class="ed2-ops">
   <button class="btn sm" data-e="duplicar">${ic('mas')}Duplicar</button>
   <button class="btn sm" data-e="partir" ${l.dur<2&&!tiempos?'disabled':''}>${ic('partir')}${tiempos?'Partir aquí':'Partir en dos'}</button>
   <button class="btn sm" data-e="unir" ${sig?'':'disabled'}>${ic('unir')}Unir con la siguiente</button>
   <label class="ed2-mover">Mover a <select data-e="mover">${c.fases.map((x,k)=>`<option value="${k}" ${k===fi?'selected':''}>${esc(x.t)}</option>`).join('')}</select></label>
   ${tiempos?`<button class="btn sm" data-e="saltarL" title="Quita la lección y deja ese trozo del vídeo sin ver">${ic('papelera2')}Saltar esta parte</button>`:''}<button class="btn sm ed2-borrar" data-e="borrarL" title="${tiempos?'Quita la lección; su tiempo pasa a la vecina':'Quita la lección'}">${ic('papelera2')}Quitar</button>
  </div>
  <p class="ed2-atajos"><kbd>↑</kbd><kbd>↓</kbd> cambiar de lección · <kbd>Supr</kbd> quitar · <kbd>Ctrl</kbd>+<kbd>Z</kbd> deshacer</p>
 </div>`}
function prevFondo(c,l){const v=l.vid||c.vid;return v?`background-image:linear-gradient(#0006,#0006),url(https://i.ytimg.com/vi/${v}/mqdefault.jpg)`:c.img?`background-image:linear-gradient(#0006,#0006),url(${c.img})`:''}
// Barra de todo el vídeo con las lecciones que salen de él; la elegida se puede estirar por sus bordes
function barra(c,fi,li){const l=c.fases[fi].lec[li],v=l.vid||l.url||c.vid;const mismas=plano(c).filter(x=>(x.vid||x.url||c.vid)===v&&x.a!=null&&x.b!=null);
 const fin=Math.max(...mismas.map(x=>x.b),l.b)||1;E._fin=fin;E._pos=null;
 return mismas.map(x=>{const on=x.fi===fi&&x.li===li;return`<span class="ed2-sg ${on?'on':''}" data-e="${on?'':'irA'}" data-g="${x.fi}.${x.li}" style="left:${x.a/fin*100}%;width:${(x.b-x.a)/fin*100}%" title="${esc(x.t)}">${on?`<i class="ed2-h" data-hd="a"></i><i class="ed2-h" data-hd="b"></i>`:''}</span>`}).join('')+`<span class="ed2-cur" id="ed2Cur"></span>`}

/* ----- cambios ----- */
function vecinas(c,fi,li){const l=c.fases[fi].lec[li],v=l.vid||l.url||c.vid,P=plano(c).filter(x=>(x.vid||x.url||c.vid)===v&&x.a!=null);
 const ant=P.filter(x=>Math.abs(x.b-l.a)<1.5&&!(x.fi===fi&&x.li===li))[0],sig=P.filter(x=>Math.abs(x.a-l.b)<1.5&&!(x.fi===fi&&x.li===li))[0];
 return{ant:ant&&c.fases[ant.fi].lec[ant.li],sig:sig&&c.fases[sig.fi].lec[sig.li]}}
function fijarTiempo(k,s,sinRecordar){const c=curso(),[fi,li]=E.sel,l=c.fases[fi].lec[li];if(s==null)return toast('Escribe el tiempo como 1:23 o 1:02:03');
 s=Math.max(0,Math.round(s));const{ant,sig}=vecinas(c,fi,li);
 if(k==='a'){s=Math.min(s,l.b-20);if(E.vecina&&ant)s=Math.max(s,ant.a+20)}else{s=Math.max(s,l.a+20);if(E.vecina&&sig)s=Math.min(s,sig.b-20)}
 if(!sinRecordar)recordar();
 l[k]=s;l.af=1;l.dur=minDe(l.b-l.a);if(E.vecina){if(k==='a'&&ant){ant.b=s;ant.dur=minDe(ant.b-ant.a)}if(k==='b'&&sig){sig.a=s;sig.dur=minDe(sig.b-sig.a)}}
 guardar();pintar()}
function partir(){const c=curso(),[fi,li]=E.sel,x=c.fases[fi].lec[li];
 let m=null;if(x.a!=null&&x.b!=null){m=E._pos!=null&&E._pos>x.a+20&&E._pos<x.b-20?E._pos:Math.round((x.a+x.b)/2)}
 cambiar(()=>{const h=m!=null?minDe(m-x.a):Math.floor(x.dur/2);const a={...x,t:x.t,dur:h,b:m??x.b},z={...x,t:x.t+' (continuación)',dur:m!=null?minDe(x.b-m):x.dur-h,a:m??x.a};if(m!=null){a.af=z.af=1}c.fases[fi].lec.splice(li,1,a,z)},'Lección partida en dos')}
/* Crea una parte nueva entre dos lecciones de la misma fase. Si las dos vienen del mismo vídeo, la nueva parte se queda con
   la mitad final de la primera y la mitad inicial de la segunda, sin huecos: luego se ajustan las tres con la barra. */
function insertar(fi,pos){const c=curso(),f=c.fases[fi],x=f.lec[pos-1],y=f.lec[pos];if(!x||!y)return;
 const vx=x.vid||x.url||c.vid,vy=y.vid||y.url||c.vid,tiempos=x.a!=null&&x.b!=null&&y.a!=null&&y.b!=null&&vx===vy&&x.texto==null&&y.texto==null;
 cambiar(()=>{let n;
  if(tiempos){const ma=Math.round((x.a+x.b)/2),mb=Math.round((y.a+y.b)/2),ini=x.b-ma<20?x.b:ma,fin=mb-y.a<20?y.a:mb;
   n={...structuredClone(x),t:'Nueva parte',a:ini,b:Math.max(fin,ini+20),af:1};delete n.preguntas;delete n.apunte;delete n.tema;
   if(ini<x.b){x.b=ini;x.dur=minDe(x.b-x.a);x.af=1}if(fin>y.a){y.a=fin;y.dur=minDe(y.b-y.a);y.af=1}n.dur=minDe(n.b-n.a);E.vecina=true}
  else if(x.texto!=null||y.texto!=null)n={t:'Nueva parte',texto:'### Introducción\nEscribe aquí el contenido de esta parte.',dur:5,a:0,b:300};
  else{n={...structuredClone(x),t:'Nueva parte'};delete n.preguntas;delete n.apunte;delete n.tema}
  delete n._p;f.lec.splice(pos,0,n);E.sel=[fi,pos];E.tab='leccion'},tiempos?'Parte creada entre las dos: ajusta los tiempos con la barra':'Parte nueva creada')}
function unir(){const c=curso(),[fi,li]=E.sel;cambiar(()=>{const f=c.fases[fi],x=f.lec[li],y=f.lec[li+1];x.dur+=y.dur;if(x.b!=null&&y.b!=null&&(x.vid||x.url)===(y.vid||y.url))x.b=y.b;x._p=x._p&&y._p?x._p:'';f.lec.splice(li+1,1)},'Lecciones unidas')}
/* Quitar una lección: su trozo de vídeo pasa a la lección vecina (la anterior si es contigua, si no la siguiente),
   así no queda un hueco sin querer. «Saltar esta parte» sí deja el hueco: es la forma voluntaria de omitir un trozo. */
function borrarL(saltar){const c=curso();if(total(c)<2)return toast('Un curso necesita al menos una lección');const[fi,li]=E.sel,l=c.fases[fi].lec[li],t=l.t;
 const{ant,sig}=l.a!=null&&l.b!=null?vecinas(c,fi,li):{};let a=null;
 if(!saltar&&ant&&Math.abs(ant.b-l.a)<=2)a=()=>{ant.b=l.b;ant.dur=minDe(ant.b-ant.a);ant.af=1};
 else if(!saltar&&sig&&Math.abs(sig.a-l.b)<=2)a=()=>{sig.a=l.a;sig.dur=minDe(sig.b-sig.a);sig.af=1};
 cambiar(()=>{a&&a();c.fases[fi].lec.splice(li,1);const f=c.fases[fi];if(!f.lec.length&&c.fases.length>1){c.fases.splice(fi,1);E.sel=[Math.max(0,fi-1),0]}else E.sel=[fi,Math.min(li,f.lec.length-1)]},
  saltar?'“'+t.slice(0,40)+'” saltada: ese trozo del vídeo no se verá':a?'“'+t.slice(0,40)+'” quitada; su tiempo pasa a la lección vecina':'“'+t.slice(0,40)+'” quitada')}
function mover(de,a,pos){const c=curso();cambiar(()=>{const[x]=c.fases[de[0]].lec.splice(de[1],1);let p=pos??c.fases[a].lec.length;if(a===de[0]&&p>de[1])p--;c.fases[a].lec.splice(p,0,x);E.sel=[a,p]})}
function sel(d){const c=curso(),P=plano(c),g=P.findIndex(x=>x.fi===E.sel[0]&&x.li===E.sel[1])+d;if(P[g]){E.sel=[P[g].fi,P[g].li];if(E.cerradas[P[g].fi])delete E.cerradas[P[g].fi];pintar();setTimeout(()=>{const e=document.querySelector('.ed2-l.on');e&&e.scrollIntoView({block:'nearest'})},0)}}

/* ----- vista previa ----- */
let prev=null;
async function ver(){const c=curso(),[fi,li]=E.sel,l=c.fases[fi].lec[li],box=$('#ed2Prev');if(!box)return;const a=l.a||0,b=l.b??l.dur*60,v=l.vid||c.vid;
 box.innerHTML='';const d=document.createElement('div');box.append(d);cerrarPrev();
 const pos=t=>{E._pos=t;const k=$('#ed2Cur');if(k&&E._fin){k.style.left=t/E._fin*100+'%';k.classList.add('on')}};
 if(l.url){const u=String(l.url);const vd=document.createElement('video');vd.src=u;vd.controls=true;vd.autoplay=true;vd.addEventListener('loadedmetadata',()=>vd.currentTime=a);d.replaceWith(vd);const t=setInterval(()=>{pos(vd.currentTime);if(vd.currentTime>=b)vd.pause()},250);prev={x:()=>{clearInterval(t);vd.pause()}};return}
 if(!v){box.innerHTML='<div class="ed2-sin">Vista previa no disponible para este vídeo</div>';return}
 try{await ytApi()}catch(e){box.innerHTML='<div class="ed2-sin">Sin conexión con YouTube</div>';return}
 const p=new YT.Player(d,{videoId:v,playerVars:{start:Math.floor(a),end:Math.ceil(b),autoplay:1,rel:0,modestbranding:1}});
 const t=setInterval(()=>{try{pos(p.getCurrentTime())}catch(e){}},250);prev={x:()=>{clearInterval(t);try{p.destroy()}catch(e){}}}}
function cerrarPrev(){if(prev){prev.x();prev=null}}

/* ----- arrastre de lecciones ----- */
let arr=null;
function enganchar(){if(S.v!=='editar')return;
 document.querySelectorAll('.ed2-l[draggable]').forEach(e=>{e.ondragstart=ev=>{arr=e.dataset.l2.split('.').map(Number);e.classList.add('arr');ev.dataTransfer.effectAllowed='move';ev.dataTransfer.setData('text/plain','')};e.ondragend=()=>{e.classList.remove('arr');limpiar()}});
 document.querySelectorAll('.ed2-f').forEach(z=>{z.ondragover=ev=>{if(!arr)return;ev.preventDefault();limpiar();const fila=ev.target.closest('.ed2-l[data-l2]');
   if(fila){const r=fila.getBoundingClientRect();fila.classList.add(ev.clientY<r.top+r.height/2?'d-antes':'d-despues')}else z.classList.add('d-fin')};
  z.ondrop=ev=>{ev.preventDefault();if(!arr)return;const fi=+z.dataset.zf,fila=ev.target.closest('.ed2-l[data-l2]');let pos=null;
   if(fila){const[,li]=fila.dataset.l2.split('.').map(Number);const r=fila.getBoundingClientRect();pos=li+(ev.clientY<r.top+r.height/2?0:1)}
   const de=arr;arr=null;limpiar();if(fi===de[0]&&(pos===de[1]||pos===de[1]+1))return;mover(de,fi,pos)}});
 // asas de la barra de tiempo
 const bar=$('#ed2Bar');if(bar)bar.querySelectorAll('[data-hd]').forEach(h=>{h.onpointerdown=ev=>{ev.preventDefault();ev.stopPropagation();h.setPointerCapture(ev.pointerId);const k=h.dataset.hd,R=bar.getBoundingClientRect(),seg=h.parentElement,c=curso(),[fi,li]=E.sel,l=c.fases[fi].lec[li];let s=l[k];
  const tip=document.createElement('b');tip.className='ed2-tip';bar.append(tip);
  h.onpointermove=e=>{s=Math.round(Math.max(0,Math.min(1,(e.clientX-R.left)/R.width))*E._fin);const a=k==='a'?s:l.a,b=k==='b'?s:l.b;if(b-a<20)return;seg.style.left=a/E._fin*100+'%';seg.style.width=(b-a)/E._fin*100+'%';tip.style.left=s/E._fin*100+'%';tip.textContent=fmt(s)};
  h.onpointerup=()=>{h.onpointermove=h.onpointerup=null;tip.remove();if(s!==l[k])fijarTiempo(k,s)}}});
}
function limpiar(){document.querySelectorAll('.d-antes,.d-despues,.d-fin').forEach(e=>e.classList.remove('d-antes','d-despues','d-fin'))}

/* ----- eventos ----- */
document.addEventListener('click',e=>{if(S.v!=='editar')return;const b=e.target.closest('[data-e],[data-l2]');if(!b||b.disabled)return;const d=b.dataset,c=curso();
 if(d.l2&&!d.e){if(e.target.closest('input'))return;cerrarPrev();E.sel=d.l2.split('.').map(Number);E.tab='leccion';return pintar()}
 switch(d.e){
  case'deshacer':return volverA(E.antes,E.despues);
  case'rehacer':return volverA(E.despues,E.antes);
  case'plegar':E.cerradas[d.f]=!E.cerradas[d.f];return pintar();
  case'subirF':case'bajarF':{const f=+d.f,dir=d.e==='subirF'?-1:1;return cambiar(()=>{const[x]=c.fases.splice(f,1);c.fases.splice(f+dir,0,x);if(E.sel&&E.sel[0]===f)E.sel[0]=f+dir;else if(E.sel&&E.sel[0]===f+dir)E.sel[0]=f})}
  case'borrarF':{const f=+d.f;if(c.fases.length<2)return toast('Un curso necesita al menos una fase');const n=c.fases[f].lec.length,t=c.fases[f].t;return cambiar(()=>{const[x]=c.fases.splice(f,1);c.fases[Math.max(0,f-1)].lec.push(...x.lec)},n?`Fase “${t}” quitada; sus ${n} lecciones pasan a la anterior`:`Fase “${t}” quitada`)}
  case'nuevaF':return cambiar(()=>c.fases.push({t:'Fase '+(c.fases.length+1),lec:[]}),'Fase añadida');
  case'tab':E.tab=d.t;cerrarPrev();return pintar();
  case'nivel':recordar();c.nivel=d.n;guardar();return pintar();
  case'integ':recordar();c.integ=d.i==='auto'?null:d.i;guardar();return pintar();
  case'selPrev':cerrarPrev();return sel(-1);
  case'selSig':cerrarPrev();return sel(1);
  case'ver':return ver();
  case'irA':cerrarPrev();E.sel=d.g.split('.').map(Number);return pintar();
  case'partir':cerrarPrev();return partir();
  case'insertar':cerrarPrev();return insertar(+d.f,+d.i);
  case'unir':cerrarPrev();return unir();
  case'borrarL':cerrarPrev();return borrarL();
  case'saltarL':cerrarPrev();return borrarL(true);
  case'vecina':E.vecina=b.checked;return;
  case'lang':recordar();c.lang=d.v;guardar();return pintar();
  case'nuevaLec':{const fi=E.sel?E.sel[0]:c.fases.length-1,pos=E.sel?E.sel[1]+1:c.fases[fi].lec.length;return cambiar(()=>{c.fases[fi].lec.splice(pos,0,{t:'Nueva lección',texto:'### Introducción\nEscribe aquí el contenido de la lección.',dur:5,a:0,b:300});E.sel=[fi,pos]},'Lección de lectura añadida')}
  case'duplicar':{if(!E.sel)return;const[fi,li]=E.sel;return cambiar(()=>{const x=structuredClone(c.fases[fi].lec[li]);x.t+=' (copia)';delete x._p;c.fases[fi].lec.splice(li+1,0,x);E.sel=[fi,li+1]},'Lección duplicada')}
  case'qNueva':case'qBorrar':case'qOpcion':{if(!E.sel)return;const[fi,li]=E.sel,L=c.fases[fi].lec[li];recordar();L.preguntas=L.preguntas||[];
   if(d.e==='qNueva')L.preguntas.push({p:'',ops:['','',''],ok:0});else if(d.e==='qBorrar')L.preguntas.splice(+d.i,1);else L.preguntas[+d.i].ops.push('');
   if(!L.preguntas.length)delete L.preguntas;guardar();return pintar()}
 }});
document.addEventListener('change',e=>{if(S.v!=='editar')return;const t=e.target,c=curso();
 const LS=()=>E.sel&&c.fases[E.sel[0]].lec[E.sel[1]];
 if(t.dataset.el){const L=LS();if(!L)return;recordar();const v=t.value;if(t.dataset.el==='apunte'){if(v.trim())L.apunte=v;else delete L.apunte}else{L.texto=v;L.dur=Math.max(2,Math.round(v.split(/\s+/).length/170+(L.preguntas||[]).length));L.a=0;L.b=L.dur*60}guardar();return}
 if(t.dataset.qp!=null||t.dataset.qo!=null||t.dataset.qok!=null){const L=LS();if(!L||!L.preguntas)return;recordar();
  if(t.dataset.qp!=null)L.preguntas[+t.dataset.qp].p=t.value.trim();
  else if(t.dataset.qo!=null){const[i,j]=t.dataset.qo.split('.').map(Number);L.preguntas[i].ops[j]=t.value.trim()}
  else{const[i,j]=t.dataset.qok.split('.').map(Number);L.preguntas[i].ok=j;guardar();return pintar()}
  guardar();return}
 if(t.dataset.ec==='cat'){recordar();if(window.INTEGRACIONES&&INTEGRACIONES.propio(c))c.mio=true;c.cat=t.value;guardar();return pintar()}
 if(t.dataset.ec==='sub'){recordar();c.sub=t.value.trim();guardar();return}
 if(t.dataset.ec==='temas'){recordar();c.temas=t.value.split(',').map(x=>x.trim()).filter(Boolean);guardar();return pintar()}
 if(t.dataset.ec==='img'){recordar();const v=t.value.trim();if(v&&!/^https:\/\//.test(v)){toast('La portada debe ser una dirección https://');return}if(v)c.img=v;else delete c.img;guardar();return pintar()}
 if(t.dataset.e==='tema'&&E.sel){const[fi,li]=E.sel;recordar();const L=c.fases[fi].lec[li];if(t.value==='auto')delete L.tema;else L.tema=t.value;guardar();return pintar()}
 if(t.dataset.e==='mover'){const a=+t.value;if(E.sel&&a!==E.sel[0])mover(E.sel,a,null);return}
 if(t.dataset.tm)return fijarTiempo(t.dataset.tm,leer(t.value));
 const txt=(v,f)=>{v=v.trim();if(!v)return pintar();recordar();f(v);guardar();pintar()};
 if(t.dataset.rf2!=null)return txt(t.value,v=>c.fases[+t.dataset.rf2].t=v);
 if(t.dataset.rl2){const[f,l]=t.dataset.rl2.split('.').map(Number);return txt(t.value,v=>c.fases[f].lec[l].t=v)}
 if(t.dataset.ec==='t')return txt(t.value,v=>c.t=v);
 if(t.dataset.ec==='desc'){recordar();c.desc=t.value.trim();guardar()}});
document.addEventListener('keydown',e=>{if(S.v!=='editar')return;const enCampo=/INPUT|TEXTAREA|SELECT/.test(document.activeElement&&document.activeElement.tagName);
 if(enCampo&&e.key==='Enter'&&document.activeElement.tagName==='INPUT'){document.activeElement.blur();return}
 if((e.ctrlKey||e.metaKey)&&!enCampo){const k=e.key.toLowerCase();if(k==='z'&&!e.shiftKey){e.preventDefault();return volverA(E.antes,E.despues)}if(k==='y'||k==='z'&&e.shiftKey){e.preventDefault();return volverA(E.despues,E.antes)}}
 if(enCampo||!E.sel||$('#modal.on'))return;
 if(e.key==='ArrowDown'){e.preventDefault();cerrarPrev();sel(1)}else if(e.key==='ArrowUp'){e.preventDefault();cerrarPrev();sel(-1)}else if(e.key==='Delete'){cerrarPrev();borrarL()}});
// se engancha tras cada pintado
const p0=window.pintar;window.pintar=pintar=function(){if(S.v!=='editar')cerrarPrev();const r=p0.apply(this,arguments);enganchar();return r};
})();
