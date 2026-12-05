/* ---------- Tablero de ajedrez para los cursos de ajedrez ----------
   Dos modos:
   - Ejercicios: posiciones de partidas reales (problemas de lichess, comprobados con un motor) que se adaptan a tu nivel. Empiezan
     según el nivel del curso y suben o bajan de dificultad según aciertes.
   - Tablero libre: para reproducir lo que se ve en el vídeo (jugadas legales, deshacer, girar
     y cargar una posición en formato FEN).
   Las reglas las comprueba chess.js; las piezas son el juego rhosGFX de lichess (CC0), ver piezas.js. */
(()=>{
const pieza=(t,c)=>(window.PIEZAS||{})[c+t]||'';
const NOM={p:'peón',n:'caballo',b:'alfil',r:'torre',q:'dama',k:'rey'};
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICO={atras:SV('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),girar:SV('<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>'),
 inicio:SV('<path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/>'),pista:SV('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'),
 ver:SV('<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/>'),sig:SV('<path d="M5 12h14M13 6l6 6-6 6"/>'),
 fen:SV('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 12h16M12 4v16"/>'),ok:SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),x:SV('<path d="M6 6l12 12M18 6 6 18"/>')};
// solo posiciones de partidas reales: problemas de lichess por temas (CC0). vendor/ajedrez-lichess.json se prepara al compilar;
// ajedrez-ejercicios.json es una copia pequeña de esos mismos problemas por si falta el archivo grande.
let BANCO=null;const cargar=u=>fetch(u).then(r=>r.ok?r.json():[]).catch(()=>[]);
const banco=()=>BANCO||(BANCO=Promise.all([cargar('ajedrez-ejercicios.json'),cargar('vendor/ajedrez-lichess.json')]).then(([a,b])=>{const v=new Set(b.map(x=>x.fen));return b.concat(a.filter(x=>x.temas&&!v.has(x.fen)))}));
const TEMAS_AJ=[
 {k:'mateIn1',n:'Mate en 1',base:true,re:/mate en (1|uno)\b|mate in (1|one)\b/},
 {k:'mateIn2',n:'Mate en 2',re:/mate en (2|dos)\b|mate in (2|two)\b/},
 {k:'mateIn3',n:'Mate en 3',re:/mate en (3|tres)\b|mate in (3|three)\b/},
 {k:'backRankMate',n:'Mate del pasillo',re:/pasillo|ultima fila|back.?rank/},
 {k:'smotheredMate',n:'Mate de la coz',re:/\bcoz\b|smother/},
 {k:'doubleCheck',n:'Jaque doble',re:/jaque doble|double check/},
 {k:'fork',n:'Ataque doble',re:/ataque doble|doble ataque|horquilla|tenedor|\bforks?\b/},
 {k:'pin',n:'Clavada',re:/clavad|clavar|\bpins?\b|pinned/},
 {k:'skewer',n:'Enfilada',re:/enfilad|skewer/},
 {k:'discoveredAttack',n:'Ataque a la descubierta',re:/descubiert|discover/},
 {k:'xRayAttack',n:'Rayos X',re:/rayos? x|x-?ray/},
 {k:'sacrifice',n:'Sacrificio',re:/sacrifici|sacrifice/},
 {k:'deflection',n:'Desviación',re:/desvia|deflect/},
 {k:'attraction',n:'Atracción',re:/atraccion|decoy|attraction/},
 {k:'capturingDefender',n:'Eliminar al defensor',re:/eliminar (al|el) defensor|remov\w* the defender|capturing the defender/},
 {k:'interference',n:'Interferencia',re:/interferencia|interference/},
 {k:'clearance',n:'Despeje',re:/despeje|clearance/},
 {k:'intermezzo',n:'Jugada intermedia',re:/jugada intermedia|intermezzo|zwischenzug/},
 {k:'quietMove',n:'Jugada tranquila',re:/jugada tranquila|quiet move/},
 {k:'zugzwang',n:'Zugzwang',re:/zugzwang/},
 {k:'trappedPiece',n:'Pieza atrapada',re:/atrapad|trapped/},
 {k:'pawnEndgame',n:'Final de peones',re:/finales? de (rey y )?peon|pawn endgame|king and pawn/},
 {k:'rookEndgame',n:'Final de torres',re:/finales? de torre|rook endgame|lucena|philidor/},
 {k:'bishopEndgame',n:'Final de alfiles',re:/finales? de alfil|bishop endgame/},
 {k:'knightEndgame',n:'Final de caballos',re:/finales? de caballo|knight endgame/},
 {k:'queenEndgame',n:'Final de damas',re:/finales? de dama|queen endgame/},
 {k:'promotion',n:'Coronación',re:/corona|promoci|promot|peon pasado|passed pawn/},
 {k:'endgame',n:'Finales',re:/\bfinal(es)?\b|endgame|ending/},
 {k:'opening',n:'Aperturas',re:/apertura|opening|gambito|gambit|defensa (siciliana|francesa|caro|escandinava|india|holandesa|pirc|alekhine)|italiana|espanola|ruy lopez|london|londres|primeras jugadas|desarrollo/},
 {k:'castling',n:'Enroque',re:/enroque|enrocar|castl/},
 {k:'kingsideAttack',n:'Ataque al rey',re:/ataque al rey|ataque al enroque|kingside attack|attack(ing)? the king/},
 {k:'exposedKing',n:'Rey expuesto',re:/rey expuesto|seguridad del rey|exposed king|king safety/},
 {k:'defensiveMove',n:'Defensa',re:/\bdefender\b|\bdefensa\b|defensiv|defending/},
 {k:'hangingPiece',n:'Pieza indefensa',re:/indefens|colgad|hanging|ganar material|win(ning)? material|captur/},
 {k:'movimiento',n:'Mover y capturar',re:/movimiento|como se mueve|mover las piezas|reglas del ajedrez|las piezas|captura/,g:['hangingPiece','mateIn1']},
 {k:'mates',n:'Patrones de mate',re:/\bmates?\b|jaque mate|checkmat/,g:['mateIn1','mateIn2','backRankMate','smotheredMate']},
 {k:'tactica',n:'Táctica',re:/tactic|calcul|combinac|combinat/,g:['fork','pin','skewer','discoveredAttack','deflection','sacrifice']},
 {k:'caballo',n:'El caballo',re:/caballo|knight/,g:['fork','smotheredMate']},
 {k:'alfil',n:'El alfil',re:/alfil|bishop/,g:['pin','skewer','bishopEndgame']},
 {k:'torre',n:'La torre',re:/\btorre|\brook/,g:['backRankMate','rookEndgame']},
 {k:'dama',n:'La dama',re:/\bdama\b|\breina\b|queen/,g:['queenEndgame','mateIn1']},
 {k:'peon',n:'El peón',re:/\bpeon|\bpawn/,g:['promotion','pawnEndgame']},
 {k:'rey',n:'El rey',re:/\brey\b|\bking\b/,g:['exposedKing','kingsideAttack']},
 {k:'jaque',n:'Jaque',re:/\bjaque|\bcheck\b/,g:['mateIn1','doubleCheck','discoveredAttack']}];
const META=5;
const ELO0={Principiante:800,Intermedio:1200,Avanzado:1600,Experto:1900};
const sq=(f,r)=>'abcdefgh'[f]+(r+1);

function montar(el,ctx){const X=window.TERCEROS;if(!X||!X.Chess){el.innerHTML='<p class="prac-vacio">No se pudo cargar el tablero.</p>';return}
 let tema=INTEGRACIONES.temaLeccion('ajedrez',ctx);
 const A={modo:tema?'leccion':(st.get('aj.modo','ej')==='libre'?'libre':'ej'),ses:{n:0},g:new X.Chess(),sel:null,ult:null,girado:false,ej:null,paso:0,fallo:false,hecho:false,msj:null,pista:null,anim:false,promo:null,hist:[]};
 const perfil=()=>(()=>{const q=st.get('aj.perfil',null);if(q&&!q.g2){q.g2=1;q.elo=1500;q.rd=500;q.vol=.09;q.jug={};st.set('aj.perfil',q)}return q||{g2:1,elo:1500,rd:500,vol:.09,res:{},jug:{},n:0}})();
 el.innerHTML=`<div class="aj"><div class="aj-izq"><div class="aj-tab" id="ajTab" role="grid" aria-label="Tablero de ajedrez"></div><div class="aj-promo" id="ajPromo" hidden></div></div><div class="aj-der" id="ajDer"></div></div>`;
 const tab=el.querySelector('#ajTab'),der=el.querySelector('#ajDer');

 function pintarTab(){const g=A.g,b=g.board(),leg=A.sel?g.moves({square:A.sel,verbose:true}):[],jaque=g.inCheck()?g.turn():null;let h='';
  const nueva=A.ult&&A.ult!==A._visto;if(nueva){A._visto=A.ult;if(g.isCheckmate())A._mateT=Date.now()}else if(!A.ult)A._visto=null;
  const mate=g.isCheckmate(),fresco=mate&&A._mateT&&Date.now()-A._mateT<2600;
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){const r=A.girado?i:7-i,f=A.girado?7-j:j,s=sq(f,r),p=b[7-r][f],osc=(f+r)%2===0;
   const m=leg.find(x=>x.to===s);const cls=['aj-c',osc?'aj-os':'aj-cl',A.ult&&(A.ult.from===s||A.ult.to===s)?'ult':'',A.sel===s?'sel':'',m?(m.captured||m.flags.includes('e')?'cap':'dst'):'',p&&jaque&&p.type==='k'&&p.color===jaque?(mate?'mate':'jaque'):'',p&&mate&&p.type==='k'&&p.color!==g.turn()?'gana':'',p&&mate&&p.type==='k'&&fresco?'anim':'',A.pista===s?'pista':'',A.marca&&A.marca.s===s?'m-'+A.marca.t:''].filter(Boolean).join(' ');
   h+=`<div class="${cls}" data-sq="${s}" role="gridcell" aria-label="${s}${p?' '+NOM[p.type]+(p.color==='w'?' blanco':' negro'):''}">${j===0?`<span class="co co-r">${r+1}</span>`:''}${i===7?`<span class="co co-f">${'abcdefgh'[f]}</span>`:''}${p?pieza(p.type,p.color):''}</div>`}
  tab.innerHTML=h;
  if(nueva)efectos(A.ult,mate)}
 function efectos(u,mate){const g=A.g;window.SONIDO&&SONIDO.tocar(mate?'mate':g.inCheck()?'jaque':u.captured?'capturar':'mover');
  if(u.captured){const c=tab.querySelector(`[data-sq="${u.flags.includes('e')?u.to[0]+u.from[1]:u.to}"]`);if(c){const d=document.createElement('div');d.className='aj-capt';d.innerHTML=pieza(u.captured,u.color==='w'?'b':'w');c.append(d);setTimeout(()=>d.remove(),800)}}}
 function estadoTxt(){const g=A.g;if(g.isCheckmate())return(g.turn()==='w'?'Ganan las negras':'Ganan las blancas')+' · jaque mate';if(g.isStalemate())return'Tablas por rey ahogado';if(g.isThreefoldRepetition())return'Tablas por repetición';if(g.isInsufficientMaterial())return'Tablas: no queda material para dar mate';if(g.isDraw())return'Tablas';return(g.turn()==='w'?'Juegan blancas':'Juegan negras')+(g.inCheck()?' · ¡jaque!':'')}
 function jugadas(){const h=A.g.history();if(!h.length)return'<p class="aj-vacio">Todavía no hay jugadas.</p>';const ini=A.inicioNegras?1:0,ls=[];let n=A.numIni||1;
  const arr=ini?['…',...h]:h;for(let i=0;i<arr.length;i+=2)ls.push(`<li><span>${n++}.</span><b>${esc(arr[i])}</b><b>${arr[i+1]?esc(arr[i+1]):''}</b></li>`);return`<ol class="aj-jug">${ls.join('')}</ol>`}
 function pintarDer(){if(A.msj&&A.msj!==A._msjV){A._msjV=A.msj;if(A.msj.t==='mal')window.SONIDO&&SONIDO.tocar('mal');else if(A.msj.t==='bien'&&A.hecho)setTimeout(()=>window.SONIDO&&SONIDO.tocar('bien'),A.g.isCheckmate()?650:120)}const p=perfil();
  const tabs=`<div class="seg aj-modos">${tema?`<button class="${A.modo==='leccion'?'on':''}" data-aj="modo" data-m="leccion">Esta lección</button>`:''}<button class="${A.modo==='ej'?'on':''}" data-aj="modo" data-m="ej">${tema?'Otros ejercicios':'Ejercicios'}</button><button class="${A.modo==='libre'?'on':''}" data-aj="modo" data-m="libre">Práctica libre</button></div>`;
  if(A.modo==='libre'){der.innerHTML=`${tabs}<div class="aj-est ${A.g.isGameOver()?'fin':''}"><i class="aj-turno ${A.g.turn()}"></i>${estadoTxt()}</div>
   <div class="aj-lista">${jugadas()}</div>
   <div class="aj-ctrl"><button class="btn sm" data-aj="deshacer" ${A.g.history().length?'':'disabled'}>${ICO.atras}Deshacer</button><button class="btn sm" data-aj="girar">${ICO.girar}Girar</button><button class="btn sm" data-aj="inicio">${ICO.inicio}Empezar</button></div>
   <details class="aj-fen"><summary>${ICO.fen}Poner una posición del vídeo</summary><p>Pega la posición en formato FEN (la mayoría de webs de ajedrez la permiten copiar).</p><div class="aj-fen-f"><input id="ajFen" spellcheck="false" placeholder="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"><button class="btn sm pri" data-aj="fen">Cargar</button></div></details>`;return}
  const e=A.ej;if(!e){der.innerHTML=`${tabs}<div class="aj-carga">Preparando ejercicios…</div>`;return}
  const total=Object.keys(p.res).length,lado=new X.Chess(e.fen).turn()==='w'?'blancas':'negras';
  der.innerHTML=`${tabs}
   ${A.modo==='leccion'&&tema?`<div class="aj-ses"><span>${esc(tema.n)}</span><div class="aj-pasos">${Array.from({length:A.req||META},(_,i)=>`<i class="${i<A.ses.n?'ok':''}"></i>`).join('')}</div></div>`:''}
   <div class="aj-ej"><span class="aj-k">${esc(e.t)}</span><h3>Juegan ${lado}${e.t.startsWith('Mate')?': da '+e.t.toLowerCase():': encuentra la mejor jugada'}</h3>
    <div class="aj-nivel"><div><small>Tu nivel</small><b>${Math.round(p.elo)}${(p.rd||500)>110?'?':''}${A.delta?`<em class="${A.delta>0?'sube':'baja'}">${A.delta>0?'+':''}${A.delta}</em>`:''}</b></div><div><small>Dificultad</small><b>${e.r}</b></div><div><small>Resueltos</small><b>${total}</b></div></div></div>
   <div class="aj-msj ${A.msj?A.msj.t:''}" aria-live="polite">${A.msj?`${A.msj.t==='bien'?(A.hecho&&typeof ci==='function'?ci('diana'):ICO.ok):A.msj.t==='mal'?ICO.x:''}<span>${esc(A.msj.x)}</span>`:'<span>Mueve una pieza arrastrándola o tocando la pieza y luego la casilla.</span>'}</div>
   ${A.modo==='leccion'&&A.ses.n>=(A.req||META)&&A.hecho?`<div class="aj-fin-ses"><b>Has practicado esta lección</b><span>Puedes seguir con más ejercicios del tema o probar otros.</span></div>`:''}
   <div class="aj-ctrl">${A.hecho&&A.modo==='leccion'&&A.ses.n>=(A.req||META)?`<button class="btn pri sm" data-aj="siguiente">${ICO.sig}Más de este tema</button><button class="btn sm" data-aj="modo" data-m="ej">Otros ejercicios</button>`:A.hecho?`<button class="btn pri sm" data-aj="siguiente">${ICO.sig}Siguiente ejercicio</button><button class="btn sm" data-aj="repetir">${ICO.inicio}Repetir</button>`:`<button class="btn sm" data-aj="pista">${ICO.pista}Pista</button><button class="btn sm" data-aj="solucion">${ICO.ver}Ver solución</button><button class="btn sm ghost" data-aj="siguiente">Saltar</button>`}</div>`}
 function pintarTodo(){pintarTab();pintarDer()}

 /* ----- ejercicios adaptativos (Elo) ----- */
 async function nuevoEj(repetir){const B=await banco();if(!B.length){A.modo='libre';return pintarTodo()}const p=perfil();
  const lec=A.modo==='leccion'&&tema,claves=lec?(tema.g||[tema.k]):null,F0=claves?B.filter(x=>(x.temas||[]).some(t=>claves.includes(t))):B;
  if(lec){A.req=INTEGRACIONES.metaLeccion(ctx,F0.length);A.ses.n=INTEGRACIONES.hechosL(ctx).length}
  const yaL=lec?INTEGRACIONES.hechosL(ctx):[],F1=F0.filter(x=>!yaL.includes(x.fen)&&x!==A.ej),F=F1.length?F1:F0;
  let e=repetir&&A.ej;if(!e){const pend=F.filter(x=>!p.res[x.fen]).sort((a,b)=>Math.abs(a.r-p.elo)-Math.abs(b.r-p.elo));const lst=(pend.length?pend:F.slice().sort((a,b)=>Math.abs(a.r-p.elo)-Math.abs(b.r-p.elo))).slice(0,4);e=lst[Math.floor(Math.random()*lst.length)]}
  A.gen=(A.gen||0)+1;Object.assign(A,{anim:false,promo:null,rep:!!repetir,ej:e,paso:0,fallo:false,hecho:false,msj:null,pista:null,sel:null,ult:null,delta:0,marca:null});A.g=new X.Chess(e.fen);A.girado=A.g.turn()==='b';pintarTodo()}
 /* Puntuación de puzles igual que en Lichess: Glicko-2 (tau 0,75). Se empieza en 1500 con desviación 500; solo cuenta el
    primer intento de cada problema; fallar, pedir pista o ver la solución cuenta como derrota; repetir no puntúa. Mientras la
    desviación sea alta (más de 110) la puntuación es provisional y se muestra con «?». */
 function glicko(r,rd,vol,ro,rdo,s){const Q=173.7178,mu=(r-1500)/Q,ph=rd/Q,muj=(ro-1500)/Q,phj=rdo/Q,g=1/Math.sqrt(1+3*phj*phj/(Math.PI*Math.PI)),E=1/(1+Math.exp(-g*(mu-muj))),v=1/(g*g*E*(1-E)),De=v*g*(s-E),a=Math.log(vol*vol),tau=.75,eps=1e-6,f=x=>Math.exp(x)*(De*De-ph*ph-v-Math.exp(x))/(2*Math.pow(ph*ph+v+Math.exp(x),2))-(x-a)/(tau*tau);
  let A1=a,B;if(De*De>ph*ph+v)B=Math.log(De*De-ph*ph-v);else{let k=1;while(f(a-k*tau)<0)k++;B=a-k*tau}let fA=f(A1),fB=f(B),n=0;while(Math.abs(B-A1)>eps&&n++<100){const C=A1+(A1-B)*fA/(fB-fA),fC=f(C);if(fC*fB<=0){A1=B;fA=fB}else fA/=2;B=C;fB=fC}
  const nv=Math.exp(A1/2),pst=Math.sqrt(ph*ph+nv*nv),nph=1/Math.sqrt(1/(pst*pst)+1/v),nmu=mu+nph*nph*g*(s-E);return{r:nmu*Q+1500,rd:Math.min(500,Math.max(45,nph*Q)),vol:Math.min(.1,nv)}}
 function puntuar(gana){if(A.rep)return;const p=perfil(),e=A.ej;p.jug=p.jug||{};if(p.jug[e.fen]){A.delta=0;return}
  const n=glicko(p.elo,p.rd||500,p.vol||.09,e.r,e.rd||80,gana?1:0),d=Math.round(Math.max(400,Math.min(3000,n.r))-p.elo);p.elo+=d;p.rd=n.rd;p.vol=n.vol;p.n++;p.jug[e.fen]=gana?1:-1;if(gana)p.res[e.fen]=1;st.set('aj.perfil',p);A.delta=d}
 function jugarEj(m){const e=A.ej,esperada=e.sol[A.paso],uci=m.from+m.to+(m.promotion||'');
  const ultimo=A.paso===e.sol.length-1;let ok=uci===esperada;
  if(!ok&&ultimo&&e.t.startsWith('Mate')){const g=new X.Chess(A.g.fen());try{g.move(m);ok=g.isCheckmate()}catch(_){}}
  const r=A.g.move(m);A.ult=r;A.sel=null;A.pista=null;
  if(!ok){A.marca={s:m.to,t:'mal'};if(!A.fallo){A.fallo=true;puntuar(false)}A.msj={t:'mal',x:'Esa no es. Piensa en las jugadas que obligan: jaques, capturas y amenazas.'};pintarTodo();
   A.anim=true;const gn=A.gen;setTimeout(()=>{if(gn!==A.gen)return;A.g.undo();A.ult=null;A.marca=null;A.anim=false;pintarTodo()},700);return}
  A.marca={s:m.to,t:'bien'};A.paso++;
  if(A.paso>=e.sol.length){A.hecho=true;if(A.modo==='leccion'&&tema&&!A.rep)A.ses.n=INTEGRACIONES.anotar(ctx,e.fen);if(!A.fallo)puntuar(true);A.msj={t:'bien',x:A.fallo?'Resuelto. Esta vez no suma a tu nivel, pero ya sabes la idea.':A.g.isCheckmate()?'¡Jaque mate! Ejercicio resuelto.':'¡Correcto! Ejercicio resuelto.'};return pintarTodo()}
  A.msj={t:'bien',x:'¡Bien! Sigue…'};pintarTodo();A.anim=true;const gn=A.gen;
  setTimeout(()=>{if(gn!==A.gen)return;const u=e.sol[A.paso];A.ult=A.g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});A.paso++;A.marca=null;A.anim=false;A.msj={t:'',x:'Te toca. ¿Cuál es la siguiente?'};pintarTodo()},520)}
 function solucion(){if(!A.fallo){A.fallo=true;puntuar(false)}A.anim=true;const gn=A.gen;const paso=()=>{if(gn!==A.gen)return;if(A.paso>=A.ej.sol.length){A.anim=false;A.hecho=true;A.msj={t:'',x:'Esta era la solución. Pulsa Repetir para intentarlo tú.'};return pintarTodo()}const u=A.ej.sol[A.paso++];A.ult=A.g.move({from:u.slice(0,2),to:u.slice(2,4),promotion:u[4]});pintarTodo();setTimeout(paso,700)};paso()}

 /* ----- mover piezas: tocar o arrastrar ----- */
 function intentar(de,a,promo){if(A.anim||(A.modo!=='libre'&&(A.hecho||!A.ej)))return false;const g=A.g;const m=g.moves({square:de,verbose:true}).filter(x=>x.to===a);if(!m.length)return false;
  if(m.some(x=>x.promotion)&&!promo){A.promo={de,a};mostrarPromo();return true}
  const mv={from:de,to:a,promotion:promo||undefined};
  if(A.modo!=='libre')jugarEj(mv);else{A.ult=g.move(mv);A.sel=null;pintarTodo()}return true}
 function mostrarPromo(){const d=el.querySelector('#ajPromo'),c=A.g.turn();d.hidden=false;d.innerHTML=`<div><p>Corona el peón</p><div>${['q','r','b','n'].map(t=>`<button data-promo="${t}" aria-label="${NOM[t]}">${pieza(t,c)}</button>`).join('')}</div></div>`}
 const propia=s=>{const p=A.g.get(s);return p&&p.color===A.g.turn()};
 let drag=null;
 tab.addEventListener('dragstart',e=>e.preventDefault());
 tab.addEventListener('pointerdown',e=>{if(e.button>0||!e.isPrimary)return;if(drag)drag.fin(null);const c=e.target.closest('[data-sq]');if(!c||A.anim)return;e.preventDefault();const s=c.dataset.sq;
  if(A.sel&&A.sel!==s&&!propia(s)){intentar(A.sel,s)||(A.sel=null,pintarTab());return}
  if(!propia(s)){A.sel=null;return pintarTab()}
  A.sel=s;pintarTab();const svg=tab.querySelector(`[data-sq="${s}"] .pz`);if(!svg)return;
  const R=tab.querySelector(`[data-sq="${s}"]`).getBoundingClientRect();const fl=svg.cloneNode(true);fl.classList.add('aj-vuela');fl.style.width=R.width+'px';fl.style.height=R.height+'px';document.documentElement.append(fl);
  const mover=ev=>{fl.style.transform=`translate(${ev.clientX-R.width/2}px,${ev.clientY-R.height/2}px)`;const o=tab.querySelector('.sobre');o&&o.classList.remove('sobre');const t=document.elementFromPoint(ev.clientX,ev.clientY);const k=t&&t.closest&&t.closest('#ajTab [data-sq]');k&&k.classList.add('sobre')};
  const pid=e.pointerId,atenuar=()=>{const p=tab.querySelector(`[data-sq="${s}"] .pz`);if(p)p.style.opacity=.25};
  drag={s,fl,movido:false,x:e.clientX,y:e.clientY};mover(e);atenuar();
  try{tab.setPointerCapture(pid)}catch(_){}
  const mv=ev=>{if(ev.pointerId!==pid||!drag)return;if(Math.hypot(ev.clientX-drag.x,ev.clientY-drag.y)>4)drag.movido=true;atenuar();mover(ev)};
  const fin=ev=>{if(!drag||drag.fl!==fl)return;const d=drag;drag=null;removeEventListener('pointermove',mv,true);removeEventListener('pointerup',up,true);removeEventListener('pointercancel',cancel,true);removeEventListener('blur',cancel);try{tab.releasePointerCapture(pid)}catch(_){}fl.remove();const o=tab.querySelector('.sobre');o&&o.classList.remove('sobre');
   const t=ev&&document.elementFromPoint(ev.clientX,ev.clientY),k=t&&t.closest&&t.closest('#ajTab [data-sq]');
   if(ev&&d.movido&&k&&k.dataset.sq!==d.s){if(!intentar(d.s,k.dataset.sq)){A.sel=null;pintarTab()}}else pintarTab()};
  const up=ev=>{if(ev.pointerId===pid)fin(ev)},cancel=()=>fin(null);drag.fin=fin;
  addEventListener('pointermove',mv,true);addEventListener('pointerup',up,true);addEventListener('pointercancel',cancel,true);addEventListener('blur',cancel)});
 el.addEventListener('click',e=>{const pb=e.target.closest('[data-promo]');if(pb){const{de,a}=A.promo;A.promo=null;el.querySelector('#ajPromo').hidden=true;intentar(de,a,pb.dataset.promo);return}
  const b=e.target.closest('[data-aj]');if(!b||b.disabled)return;const k=b.dataset.aj;
  if(k==='modo'){A.gen=(A.gen||0)+1;A.anim=false;A.modo=b.dataset.m;if(A.modo!=='leccion')st.set('aj.modo',A.modo);A.sel=null;A.marca=null;if(A.modo!=='libre')return nuevoEj();A.g=new X.Chess(A.libreFen||undefined);A.ult=null;A.girado=false;A.inicioNegras=A.g.turn()==='b';A.numIni=A.g.moveNumber();return pintarTodo()}
  if(k==='deshacer'){A.g.undo();A.ult=null;A.sel=null;return pintarTodo()}
  if(k==='girar'){A.girado=!A.girado;return pintarTab()}
  if(k==='inicio'){A.g=new X.Chess();A.libreFen=null;A.ult=null;A.sel=null;A.inicioNegras=false;A.numIni=1;return pintarTodo()}
  if(k==='fen'){const v=el.querySelector('#ajFen').value.trim();try{const g=new X.Chess(v);A.g=g;A.libreFen=v;A.ult=null;A.sel=null;A.inicioNegras=g.turn()==='b';A.numIni=g.moveNumber();A.girado=g.turn()==='b';pintarTodo()}catch(err){toast('Esa posición no es válida: revisa el FEN')}return}
  if(k==='pista'){const u=A.ej.sol[A.paso];A.pista=u.slice(0,2);if(!A.fallo){A.fallo=true;puntuar(false)}A.msj={t:'',x:`Mueve tu ${NOM[A.g.get(A.pista).type]} de ${A.pista}.`};return pintarTodo()}
  if(k==='solucion')return solucion();
  if(k==='siguiente')return nuevoEj();
  if(k==='repetir')return nuevoEj(true)});
 if(A.modo!=='libre')nuevoEj();else pintarTodo();
 return{destruir(){document.querySelectorAll('.aj-vuela').forEach(x=>x.remove())},
  leccion(c2){const k0=INTEGRACIONES.claveL(ctx);ctx=Object.assign({},ctx,c2);const t2=INTEGRACIONES.temaLeccion('ajedrez',ctx);if((t2&&t2.k)===(tema&&tema.k)&&k0===INTEGRACIONES.claveL(ctx))return;tema=t2;A.gen=(A.gen||0)+1;A.anim=false;A.ses={n:0};A.modo=tema?'leccion':(A.modo==='leccion'?'ej':A.modo);A.ej=null;if(A.modo!=='libre')nuevoEj();else pintarTodo()}}}
INTEGRACIONES.registrar('ajedrez',montar,TEMAS_AJ);
})();
