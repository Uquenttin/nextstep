/* ---------- Tablero de ajedrez para los cursos de ajedrez ----------
   Dos modos:
   - Ejercicios: posiciones reales (comprobadas con un motor) que se adaptan a tu nivel. Empiezan
     según el nivel del curso y suben o bajan de dificultad según aciertes.
   - Tablero libre: para reproducir lo que se ve en el vídeo (jugadas legales, deshacer, girar
     y cargar una posición en formato FEN).
   Las reglas las comprueba chess.js; las piezas son propias de NextStep. */
(()=>{
const BASE='<path d="M29 83.5Q29 77 36 77H64Q71 77 71 83.5V85Q71 89 66 89H34Q29 89 29 85Z"/>';
const FIG={
 p:'<path d="M37 77C37 66 43 60 45 54H55C57 60 63 66 63 77Z"/><ellipse cx="50" cy="53" rx="11" ry="4"/><circle cx="50" cy="36" r="12"/>',
 r:'<path d="M35 77L38 50H62L65 77Z"/><path d="M31 28H39V34H45.5V28H54.5V34H61V28H69V42Q69 50 61 50H39Q31 50 31 42Z"/>',
 b:'<path d="M37 77C37 68 42 62 44 57H56C58 62 63 68 63 77Z"/><ellipse cx="50" cy="56" rx="12" ry="4"/><path d="M50 21C61 29 65 40 60 53H40C35 40 39 29 50 21Z"/><path class="ln" d="M55 30L47 40"/><circle cx="50" cy="17" r="5"/>',
 n:'<path d="M36 77C36 67 42 61 46 55C39 57 31 55 29 49C27 43 36 37 42 30C45 25 48 19 50 14C53 18 55 20 58 21C69 25 72 41 70 56C69 66 66 71 65 77Z"/><circle class="ojo" cx="47" cy="32" r="3"/><path class="ln" d="M60 26C64 34 64 44 61 52"/>',
 q:'<path d="M37 77C37 68 41 62 43 58H57C59 62 63 68 63 77Z"/><path d="M33 57L28 30L40 42L50 25L60 42L72 30L67 57Z"/><ellipse cx="50" cy="57" rx="17" ry="4.5"/><circle cx="28" cy="27" r="5"/><circle cx="50" cy="20" r="5"/><circle cx="72" cy="27" r="5"/>',
 k:'<path d="M37 77C37 68 41 62 43 58H57C59 62 63 68 63 77Z"/><path d="M33 56C29 40 38 33 50 33C62 33 71 40 67 56Z"/><ellipse cx="50" cy="57" rx="17" ry="4.5"/><path d="M46 12H54V18H60V25H54V33H46V25H40V18H46Z"/>'};
const pieza=(t,c)=>`<svg viewBox="0 0 100 100" class="pz pz-${c}" aria-hidden="true"><ellipse class="sombra" cx="50" cy="89" rx="30" ry="6.5"/><g class="cu" transform="translate(50 89) scale(1.26 1.07) translate(-50 -89)">${BASE}${FIG[t]}</g></svg>`;
const NOM={p:'peón',n:'caballo',b:'alfil',r:'torre',q:'dama',k:'rey'};
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICO={atras:SV('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),girar:SV('<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>'),
 inicio:SV('<path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/>'),pista:SV('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'),
 ver:SV('<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/>'),sig:SV('<path d="M5 12h14M13 6l6 6-6 6"/>'),
 fen:SV('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 12h16M12 4v16"/>'),ok:SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),x:SV('<path d="M6 6l12 12M18 6 6 18"/>')};
let BANCO=null;const banco=()=>BANCO||(BANCO=fetch('ajedrez-ejercicios.json').then(r=>r.json()).catch(()=>[]));
const ELO0={Principiante:800,Intermedio:1200,Avanzado:1600,Experto:1900};
const sq=(f,r)=>'abcdefgh'[f]+(r+1);

function montar(el,ctx){const X=window.TERCEROS;if(!X||!X.Chess){el.innerHTML='<p class="prac-vacio">No se pudo cargar el tablero.</p>';return}
 const A={modo:st.get('aj.modo','ej'),g:new X.Chess(),sel:null,ult:null,girado:false,ej:null,paso:0,fallo:false,hecho:false,msj:null,pista:null,anim:false,promo:null,hist:[]};
 const perfil=()=>st.get('aj.perfil',{elo:ELO0[ctx.nivel]||1000,res:{},n:0});
 el.innerHTML=`<div class="aj"><div class="aj-izq"><div class="aj-tab" id="ajTab" role="grid" aria-label="Tablero de ajedrez"></div><div class="aj-promo" id="ajPromo" hidden></div></div><div class="aj-der" id="ajDer"></div></div>`;
 const tab=el.querySelector('#ajTab'),der=el.querySelector('#ajDer');

 function pintarTab(){const g=A.g,b=g.board(),leg=A.sel?g.moves({square:A.sel,verbose:true}):[],jaque=g.inCheck()?g.turn():null;let h='';
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){const r=A.girado?i:7-i,f=A.girado?7-j:j,s=sq(f,r),p=b[7-r][f],osc=(f+r)%2===0;
   const m=leg.find(x=>x.to===s);const cls=['aj-c',osc?'aj-os':'aj-cl',A.ult&&(A.ult.from===s||A.ult.to===s)?'ult':'',A.sel===s?'sel':'',m?(m.captured||m.flags.includes('e')?'cap':'dst'):'',p&&jaque&&p.type==='k'&&p.color===jaque?'jaque':'',A.pista===s?'pista':'',A.marca&&A.marca.s===s?'m-'+A.marca.t:''].filter(Boolean).join(' ');
   h+=`<div class="${cls}" data-sq="${s}" role="gridcell" aria-label="${s}${p?' '+NOM[p.type]+(p.color==='w'?' blanco':' negro'):''}">${j===0?`<span class="co co-r">${r+1}</span>`:''}${i===7?`<span class="co co-f">${'abcdefgh'[f]}</span>`:''}${p?pieza(p.type,p.color):''}</div>`}
  tab.innerHTML=h}
 function estadoTxt(){const g=A.g;if(g.isCheckmate())return(g.turn()==='w'?'Ganan las negras':'Ganan las blancas')+' · jaque mate';if(g.isStalemate())return'Tablas por rey ahogado';if(g.isThreefoldRepetition())return'Tablas por repetición';if(g.isInsufficientMaterial())return'Tablas: no queda material para dar mate';if(g.isDraw())return'Tablas';return(g.turn()==='w'?'Juegan blancas':'Juegan negras')+(g.inCheck()?' · ¡jaque!':'')}
 function jugadas(){const h=A.g.history();if(!h.length)return'<p class="aj-vacio">Todavía no hay jugadas.</p>';const ini=A.inicioNegras?1:0,ls=[];let n=A.numIni||1;
  const arr=ini?['…',...h]:h;for(let i=0;i<arr.length;i+=2)ls.push(`<li><span>${n++}.</span><b>${esc(arr[i])}</b><b>${arr[i+1]?esc(arr[i+1]):''}</b></li>`);return`<ol class="aj-jug">${ls.join('')}</ol>`}
 function pintarDer(){const p=perfil();
  const tabs=`<div class="seg aj-modos"><button class="${A.modo==='ej'?'on':''}" data-aj="modo" data-m="ej">Ejercicios</button><button class="${A.modo==='libre'?'on':''}" data-aj="modo" data-m="libre">Tablero libre</button></div>`;
  if(A.modo==='libre'){der.innerHTML=`${tabs}<div class="aj-est ${A.g.isGameOver()?'fin':''}"><i class="aj-turno ${A.g.turn()}"></i>${estadoTxt()}</div>
   <div class="aj-lista">${jugadas()}</div>
   <div class="aj-ctrl"><button class="btn sm" data-aj="deshacer" ${A.g.history().length?'':'disabled'}>${ICO.atras}Deshacer</button><button class="btn sm" data-aj="girar">${ICO.girar}Girar</button><button class="btn sm" data-aj="inicio">${ICO.inicio}Empezar</button></div>
   <details class="aj-fen"><summary>${ICO.fen}Poner una posición del vídeo</summary><p>Pega la posición en formato FEN (la mayoría de webs de ajedrez la permiten copiar).</p><div class="aj-fen-f"><input id="ajFen" spellcheck="false" placeholder="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"><button class="btn sm pri" data-aj="fen">Cargar</button></div></details>`;return}
  const e=A.ej;if(!e){der.innerHTML=`${tabs}<div class="aj-carga">Preparando ejercicios…</div>`;return}
  const total=Object.keys(p.res).length,lado=new X.Chess(e.fen).turn()==='w'?'blancas':'negras';
  der.innerHTML=`${tabs}
   <div class="aj-ej"><span class="aj-k">${esc(e.t)}</span><h3>Juegan ${lado}${e.t.startsWith('Mate')?': da '+e.t.toLowerCase():': encuentra la mejor jugada'}</h3>
    <div class="aj-nivel"><div><small>Tu nivel</small><b>${Math.round(p.elo)}${A.delta?`<em class="${A.delta>0?'sube':'baja'}">${A.delta>0?'+':''}${A.delta}</em>`:''}</b></div><div><small>Dificultad</small><b>${e.r}</b></div><div><small>Resueltos</small><b>${total}</b></div></div></div>
   <div class="aj-msj ${A.msj?A.msj.t:''}" aria-live="polite">${A.msj?`${A.msj.t==='bien'?ICO.ok:A.msj.t==='mal'?ICO.x:''}<span>${esc(A.msj.x)}</span>`:'<span>Mueve una pieza arrastrándola o tocando la pieza y luego la casilla.</span>'}</div>
   <div class="aj-ctrl">${A.hecho?`<button class="btn pri sm" data-aj="siguiente">${ICO.sig}Siguiente ejercicio</button><button class="btn sm" data-aj="repetir">${ICO.inicio}Repetir</button>`:`<button class="btn sm" data-aj="pista">${ICO.pista}Pista</button><button class="btn sm" data-aj="solucion">${ICO.ver}Ver solución</button><button class="btn sm ghost" data-aj="siguiente">Saltar</button>`}</div>`}
 function pintarTodo(){pintarTab();pintarDer()}

 /* ----- ejercicios adaptativos (Elo) ----- */
 async function nuevoEj(repetir){const B=await banco();if(!B.length){A.modo='libre';return pintarTodo()}const p=perfil();
  let e=repetir&&A.ej;if(!e){const pend=B.filter(x=>!p.res[x.fen]).sort((a,b)=>Math.abs(a.r-p.elo)-Math.abs(b.r-p.elo));const lst=(pend.length?pend:B.slice().sort((a,b)=>Math.abs(a.r-p.elo)-Math.abs(b.r-p.elo))).slice(0,4);e=lst[Math.floor(Math.random()*lst.length)]}
  Object.assign(A,{rep:!!repetir,ej:e,paso:0,fallo:false,hecho:false,msj:null,pista:null,sel:null,ult:null,delta:0,marca:null});A.g=new X.Chess(e.fen);A.girado=A.g.turn()==='b';pintarTodo()}
 function puntuar(gana){if(A.rep)return;const p=perfil(),e=A.ej;const esp=1/(1+Math.pow(10,(e.r-p.elo)/400)),K=p.n<10?48:24;const d=Math.round(K*((gana?1:0)-esp));p.elo=Math.max(400,Math.min(2600,p.elo+d));p.n++;if(gana)p.res[e.fen]=1;st.set('aj.perfil',p);A.delta=d}
 function jugarEj(m){const e=A.ej,esperada=e.sol[A.paso],uci=m.from+m.to+(m.promotion||'');
  const ultimo=A.paso===e.sol.length-1;let ok=uci===esperada;
  if(!ok&&ultimo&&e.t.startsWith('Mate')){const g=new X.Chess(A.g.fen());try{g.move(m);ok=g.isCheckmate()}catch(_){}}
  const r=A.g.move(m);A.ult=r;A.sel=null;A.pista=null;
  if(!ok){A.marca={s:m.to,t:'mal'};if(!A.fallo){A.fallo=true;puntuar(false)}A.msj={t:'mal',x:'Esa no es. Piensa en las jugadas que obligan: jaques, capturas y amenazas.'};pintarTodo();
   A.anim=true;setTimeout(()=>{A.g.undo();A.ult=null;A.marca=null;A.anim=false;pintarTodo()},700);return}
  A.marca={s:m.to,t:'bien'};A.paso++;
  if(A.paso>=e.sol.length){A.hecho=true;if(!A.fallo)puntuar(true);A.msj={t:'bien',x:A.fallo?'Resuelto. Esta vez no suma a tu nivel, pero ya sabes la idea.':A.g.isCheckmate()?'¡Jaque mate! Ejercicio resuelto.':'¡Correcto! Ejercicio resuelto.'};return pintarTodo()}
  A.msj={t:'bien',x:'¡Bien! Sigue…'};pintarTodo();A.anim=true;
  setTimeout(()=>{const u=e.sol[A.paso];A.ult=A.g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});A.paso++;A.marca=null;A.anim=false;A.msj={t:'',x:'Te toca. ¿Cuál es la siguiente?'};pintarTodo()},520)}
 function solucion(){if(!A.fallo){A.fallo=true;puntuar(false)}A.anim=true;const paso=()=>{if(A.paso>=A.ej.sol.length){A.anim=false;A.hecho=true;A.msj={t:'',x:'Esta era la solución. Pulsa Repetir para intentarlo tú.'};return pintarTodo()}const u=A.ej.sol[A.paso++];A.ult=A.g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});pintarTodo();setTimeout(paso,700)};paso()}

 /* ----- mover piezas: tocar o arrastrar ----- */
 function intentar(de,a,promo){if(A.anim||(A.modo==='ej'&&A.hecho))return false;const g=A.g;const m=g.moves({square:de,verbose:true}).filter(x=>x.to===a);if(!m.length)return false;
  if(m.some(x=>x.promotion)&&!promo){A.promo={de,a};mostrarPromo();return true}
  const mv={from:de,to:a,promotion:promo||undefined};
  if(A.modo==='ej')jugarEj(mv);else{A.ult=g.move(mv);A.sel=null;pintarTodo()}return true}
 function mostrarPromo(){const d=el.querySelector('#ajPromo'),c=A.g.turn();d.hidden=false;d.innerHTML=`<div><p>Corona el peón</p><div>${['q','r','b','n'].map(t=>`<button data-promo="${t}" aria-label="${NOM[t]}">${pieza(t,c)}</button>`).join('')}</div></div>`}
 const propia=s=>{const p=A.g.get(s);return p&&p.color===A.g.turn()};
 let drag=null;
 tab.addEventListener('pointerdown',e=>{const c=e.target.closest('[data-sq]');if(!c||A.anim)return;const s=c.dataset.sq;
  if(A.sel&&A.sel!==s&&!propia(s)){intentar(A.sel,s)||(A.sel=null,pintarTab());return}
  if(!propia(s)){A.sel=null;return pintarTab()}
  A.sel=s;pintarTab();const svg=tab.querySelector(`[data-sq="${s}"] .pz`);if(!svg)return;
  const R=tab.querySelector(`[data-sq="${s}"]`).getBoundingClientRect();const fl=svg.cloneNode(true);fl.classList.add('aj-vuela');fl.style.width=R.width+'px';fl.style.height=R.height+'px';document.body.append(fl);
  const mover=ev=>{fl.style.transform=`translate(${ev.clientX-R.width/2}px,${ev.clientY-R.height/2}px)`;const o=tab.querySelector('.sobre');o&&o.classList.remove('sobre');const t=document.elementFromPoint(ev.clientX,ev.clientY);const k=t&&t.closest&&t.closest('#ajTab [data-sq]');k&&k.classList.add('sobre')};
  drag={s,fl,movido:false,x:e.clientX,y:e.clientY};mover(e);tab.querySelector(`[data-sq="${s}"] .pz`).style.opacity=.25;
  const mv=ev=>{if(Math.hypot(ev.clientX-drag.x,ev.clientY-drag.y)>4)drag.movido=true;mover(ev)};
  const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);fl.remove();const t=document.elementFromPoint(ev.clientX,ev.clientY),k=t&&t.closest&&t.closest('#ajTab [data-sq]');const d=drag;drag=null;
   if(d.movido&&k&&k.dataset.sq!==d.s){if(!intentar(d.s,k.dataset.sq)){A.sel=null;pintarTab()}}else pintarTab()};
  addEventListener('pointermove',mv);addEventListener('pointerup',up)});
 el.addEventListener('click',e=>{const pb=e.target.closest('[data-promo]');if(pb){const{de,a}=A.promo;A.promo=null;el.querySelector('#ajPromo').hidden=true;intentar(de,a,pb.dataset.promo);return}
  const b=e.target.closest('[data-aj]');if(!b||b.disabled)return;const k=b.dataset.aj;
  if(k==='modo'){A.modo=b.dataset.m;st.set('aj.modo',A.modo);A.sel=null;A.marca=null;if(A.modo==='ej')return nuevoEj();A.g=new X.Chess(A.libreFen||undefined);A.ult=null;A.girado=false;A.inicioNegras=A.g.turn()==='b';A.numIni=A.g.moveNumber();return pintarTodo()}
  if(k==='deshacer'){A.g.undo();A.ult=null;A.sel=null;return pintarTodo()}
  if(k==='girar'){A.girado=!A.girado;return pintarTab()}
  if(k==='inicio'){A.g=new X.Chess();A.libreFen=null;A.ult=null;A.sel=null;A.inicioNegras=false;A.numIni=1;return pintarTodo()}
  if(k==='fen'){const v=el.querySelector('#ajFen').value.trim();try{const g=new X.Chess(v);A.g=g;A.libreFen=v;A.ult=null;A.sel=null;A.inicioNegras=g.turn()==='b';A.numIni=g.moveNumber();A.girado=g.turn()==='b';pintarTodo()}catch(err){toast('Esa posición no es válida: revisa el FEN')}return}
  if(k==='pista'){const u=A.ej.sol[A.paso];A.pista=u.slice(0,2);if(!A.fallo){A.fallo=true;puntuar(false)}A.msj={t:'',x:`Mueve tu ${NOM[A.g.get(A.pista).type]} de ${A.pista}.`};return pintarTodo()}
  if(k==='solucion')return solucion();
  if(k==='siguiente')return nuevoEj();
  if(k==='repetir')return nuevoEj(true)});
 if(A.modo==='ej')nuevoEj();else pintarTodo();
 return{destruir(){document.querySelectorAll('.aj-vuela').forEach(x=>x.remove())}}}
INTEGRACIONES.registrar('ajedrez',montar);
})();
