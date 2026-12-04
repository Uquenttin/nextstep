/* ---------- Práctica de mecanografía ----------
   Lecciones por filas del teclado español, con el dedo que toca cada tecla.
   Mide pulsaciones por minuto y precisión, recuerda las teclas en las que fallas
   y prepara repasos con ellas. Todo se guarda solo en este ordenador. */
(()=>{
const FILAS=[['º1234567890\'¡'],['qwertyuiop`+'],['asdfghjklñ´ç'],['<zxcvbnm,.-']].map(r=>[...r[0]]);
// dedo de cada tecla (0 meñique izq … 3 índice izq, 4 índice der … 7 meñique der)
const DEDO={};['º1qaz<','2wsx','3edc','4rfv5tgb','6yhn7ujm','8ik,','9ol.','0pñ-\'¡`´+ç'].forEach((g,i)=>[...g].forEach(k=>DEDO[k]=i));
const PAL='casa mesa sala lado dado cada fama gala nada masa daña saga hada llama alfa ajá falda salsa jaula sala hola libro agua tiempo mundo vida trabajo parte gente día hombre mujer país forma caso mano lugar momento año ciudad noche hora ojo tierra cosa razón ejemplo historia verdad idea agua fuerza punto grupo familia cuenta libre nivel poder vez manera problema escuela padre madre camino amigo nombre música calle luz color papel puerta teclado pantalla rápido despacio bien mal mucho poco siempre nunca ahora antes después también porque cuando donde como sobre entre hasta desde para sin con muy más menos todo nada algo alguien nadie quiero puedo tengo hago digo voy vengo sé leo escribo aprendo practico mejoro sigo empiezo termino'.split(' ');
const FRASES=['La práctica diaria hace que cada día escribas un poco más rápido.','No mires el teclado: confía en la posición de tus dedos.','Respira, mantén los hombros relajados y escribe con ritmo.','El año pasado aprendí a tocar la guitarra; este año, a teclear.','¿Sabes cuántas palabras por minuto escribes? ¡Vamos a medirlo!','Con paciencia y constancia se llega lejos.','Los índices descansan sobre la F y la J: tienen una pequeña marca.'];
const LECC=[
 {t:'Fila central',d:'a s d f · j k l ñ',k:'asdfjklñ',meta:12},
 {t:'Fila central completa',d:'añade g y h',k:'asdfghjklñ',meta:14},
 {t:'Fila superior',d:'q w e r · u i o p',k:'asdfghjklñqweruiop',meta:15},
 {t:'Fila superior completa',d:'añade t e y',k:'asdfghjklñqwertyuiop',meta:16},
 {t:'Fila inferior',d:'z x c v · m , .',k:'asdfghjklñqwertyuiopzxcvm,.',meta:17},
 {t:'Todas las letras',d:'añade b y n',k:'abcdefghijklmnñopqrstuvwxyz,.',meta:18},
 {t:'Palabras frecuentes',d:'palabras completas',pal:true,meta:22},
 {t:'Frases',d:'mayúsculas, tildes y signos',fr:true,meta:24},
 {t:'Números',d:'la fila de arriba',k:'1234567890 ',num:true,meta:18},
 {t:'Mayúsculas',d:'nombres propios y principio de frase',may:true,meta:18,libre:true},
 {t:'Tildes y eñe',d:'á é í ó ú ñ ü',tl:true,meta:18,libre:true},
 {t:'Signos de puntuación',d:'¿? ¡! , ; : ( )',sig:true,meta:18,libre:true},
 {t:'Símbolos de programación',d:'{ } [ ] ( ) = ; " _',cod:true,meta:14,libre:true},
 {t:'Velocidad',d:'textos largos para ganar ritmo',vel:true,meta:30,libre:true}];
const NOMBRES=['Ana','Luis','Madrid','Sevilla','Marta','España','Toledo','Pablo','Lucía','Europa','Valencia','Jorge','Elena','Bilbao','Carmen','Andrés','Lunes','Enero','Atlántico','Pirineos'];
const TILDES='canción camión corazón también además está así árbol fácil difícil música número teléfono sábado miércoles último rápido página público pájaro niño año español mañana montaña señal compañero sueño pequeño baño pingüino cigüeña vergüenza acción información después aquí allá jamás quizá azúcar lápiz'.split(' ');
const SIGNOS=['¿Dónde está la estación?','¡Qué buena idea!','Compré pan, leche y huevos.','Hoy no puedo; mañana, sí.','Te lo dije: practica cada día.','Llegó (por fin) el verano.','¿Vienes? ¡Claro que sí!','Uno, dos, tres: ¡ya!','Ella dijo: «Nos vemos a las ocho».','El precio es 12,50 € (con IVA).'];
const CODIGO=['let total = 0;','if (x > 10) { y = x * 2; }','for (let i = 0; i < 5; i++) {','const lista = [1, 2, 3];','print("Hola, mundo")','def suma(a, b): return a + b','nombre_usuario = input()','SELECT * FROM clientes;','obj = { clave: "valor" };','x += 1; y -= 2;','<a href="/inicio">Inicio</a>','arr.map(n => n * 2);'];
const TEMAS_TC=[[11,'Signos de puntuación',/signo|puntuacion|interrogac|exclamac|coma|punto y coma/],[12,'Símbolos de programación',/programa|codigo|simbolo|llave|corchete/],[10,'Tildes y eñe',/tilde|acento|ñ|enie|dieresis/],[9,'Mayúsculas',/mayuscula|shift|bloq/],[8,'Números',/numero|digito|cifra/],[13,'Velocidad',/velocidad|rapid|ppm|palabras por minuto|speed/],[7,'Frases',/frase|oracion|texto completo/],[6,'Palabras frecuentes',/palabra/],[4,'Fila inferior',/fila inferior|bottom row|zxcv/],[2,'Fila superior',/fila superior|top row|qwer/],[0,'Fila central',/fila central|fila guia|fila base|home row|posicion (inicial|de las manos)|asdf/],[5,'Todas las letras',/alfabeto|todas las letras|abecedario/]].map(([k,n,re])=>({k:String(k),n,re}));
const ok=(w,k)=>[...w].every(c=>k.includes(c));
function texto(L,debiles){const n=L.fr?2:L.pal?22:20;let ws;const mez=a=>a.slice().sort(()=>Math.random()-.5);
 if(L.may){const ws2=[];for(let i=0;i<14;i++)ws2.push(Math.random()<.45?NOMBRES[Math.floor(Math.random()*NOMBRES.length)]:(i%5===0?(w=>w[0].toUpperCase()+w.slice(1))(PAL[Math.floor(Math.random()*PAL.length)]):PAL[Math.floor(Math.random()*PAL.length)]));return ws2.join(' ')}
 if(L.tl)return mez(TILDES).slice(0,16).join(' ');
 if(L.sig)return mez(SIGNOS).slice(0,4).join(' ');
 if(L.cod)return mez(CODIGO).slice(0,4).join(' ');
 if(L.vel)return mez(FRASES).slice(0,4).join(' ');
 if(L.fr){const a=FRASES.slice().sort(()=>Math.random()-.5);return a.slice(0,2).join(' ')}
 if(L.num)return Array.from({length:16},()=>String(Math.floor(Math.random()*(Math.random()<.5?100:10000)))).join(' ');
 const pool=L.pal?PAL:PAL.filter(w=>ok(w,L.k));
 ws=[];for(let i=0;i<n;i++){let w;if(pool.length>6&&Math.random()<.7)w=pool[Math.floor(Math.random()*pool.length)];
  else{const ks=[...L.k].filter(c=>/[a-zñ]/.test(c));const pref=debiles.filter(c=>ks.includes(c));const len=3+Math.floor(Math.random()*3);w='';for(let j=0;j<len;j++){const src=pref.length&&Math.random()<.5?pref:ks;w+=src[Math.floor(Math.random()*src.length)]}}
  // en los repasos se cuelan más palabras con tus teclas difíciles
  if(debiles.length&&Math.random()<.35){const c=PAL.filter(x=>(!L.k||ok(x,L.k))&&debiles.some(d=>x.includes(d)));if(c.length)w=c[Math.floor(Math.random()*c.length)]}
  ws.push(w)}return ws.join(' ')}
const sinTilde=c=>c.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();

function montar(el,ctx){let tema=ctx?INTEGRACIONES.temaLeccion('teclado',ctx):null;const D=st.get('tc',{lec:0,hecho:{},teclas:{},mejor:0,hist:[]});const guardar=()=>st.set('tc',D);
 let R=null;
 function debiles(){return Object.entries(D.teclas).filter(([k,v])=>v.n>=6&&v.e/v.n>.08).sort((a,b)=>b[1].e/b[1].n-a[1].e/a[1].n).slice(0,5).map(x=>x[0])}
 function empezar(i,repaso){D.lec=i;guardar();const L=LECC[i];R={L,i,repaso,t:texto(L,repaso?debiles():[]),pos:0,err:new Set(),ini:0,fallos:0,pulsa:0,fin:false};pintar();setTimeout(()=>el.querySelector('#tcIn')?.focus(),0)}
 function teclado(sig){const s=sig&&sinTilde(sig),may=sig&&sig!==sig.toLowerCase()&&sig.toLowerCase()!==sig.toUpperCase();
  return`<div class="tc-kb" aria-hidden="true">${FILAS.map((f,i)=>`<div class="tc-fila f${i}">${f.map(k=>`<span class="tc-k d${DEDO[k]} ${k===s||(s===' '&&false)?'sig':''} ${'fj'.includes(k)?'guia':''}">${k==='<'?'&lt;':esc(k)}</span>`).join('')}${i===2?'':''}</div>`).join('')}
   <div class="tc-fila f4"><span class="tc-k mayus ${may?'sig':''}">Mayús</span><span class="tc-k esp ${sig===' '?'sig':''}">espacio</span><span class="tc-k mayus ${may?'sig':''}">Mayús</span></div></div>`}
 function pintar(){if(!R){const deb=debiles();
   el.innerHTML=`<div class="tc"><div class="tc-menu"><div class="tc-cab"><div><b>Lecciones</b><small>Supera cada una con un 95 % de precisión y la velocidad indicada.</small></div>${D.mejor?`<div class="tc-rec"><small>Tu récord</small><b>${D.mejor}<em>ppm</em></b></div>`:''}</div>
    ${tema?`<button class="tc-rec-lec" data-tc="lec" data-i="${tema.k}"><small>Para esta lección</small><b>${esc(tema.n)}</b><span>Empezar</span></button>`:''}
    <ol class="tc-lecs">${LECC.map((L,i)=>{const h=D.hecho[i],ab=i===0||D.hecho[i-1]||h||L.libre||(tema&&+tema.k===i);return`<li><button class="tc-lec ${h?'h':''} ${i===D.lec?'on':''}" data-tc="lec" data-i="${i}" ${ab?'':'disabled'}><span class="n">${h?'✓':i+1}</span><span><b>${L.t}</b><small>${L.d} · objetivo ${L.meta} ppm</small></span>${h?`<em>${h.ppm} ppm</em>`:''}</button></li>`}).join('')}</ol>
    ${deb.length?`<button class="tc-rep" data-tc="repaso"><b>Repasa tus teclas difíciles</b><span>${deb.map(k=>`<kbd>${esc(k)}</kbd>`).join('')}</span></button>`:''}</div></div>`;return}
  const L=R.L,t=R.t,seg=R.ini?(Date.now()-R.ini)/6e4:0,ppm=seg?Math.round((R.pos/5)/seg):0,prec=R.pulsa?Math.round((1-R.fallos/R.pulsa)*100):100;
  if(R.fin){const pasa=prec>=95&&ppm>=L.meta;
   el.innerHTML=`<div class="tc"><div class="tc-res ${pasa?'ok':''}"><span class="tc-k-res">${pasa?'¡Lección superada!':'Casi lo tienes'}</span><div class="tc-cifras"><div><b>${ppm}</b><small>palabras por minuto</small></div><div><b>${prec}%</b><small>precisión</small></div><div><b>${R.fallos}</b><small>fallos</small></div></div>
    <p>${pasa?(LECC[R.i+1]?'Ya puedes pasar a la siguiente lección.':'Has completado todas las lecciones. ¡Sigue practicando para subir tu récord!'):prec<95?'Ve un poco más despacio: la precisión es lo primero y la velocidad llega sola.':'La precisión es buena: ahora intenta mantener un ritmo constante.'}</p>
    <div class="tc-acc"><button class="btn" data-tc="menu">Lecciones</button><button class="btn ${pasa&&LECC[R.i+1]?'':'pri'}" data-tc="otra">Repetir</button>${pasa&&LECC[R.i+1]?`<button class="btn pri" data-tc="sig">Siguiente lección</button>`:''}</div></div></div>`;return}
  const sig=t[R.pos];
  el.innerHTML=`<div class="tc"><div class="tc-bar"><button class="ico-b" data-tc="menu" aria-label="Volver a las lecciones">‹</button><b>${R.repaso?'Repaso de teclas difíciles':esc(L.t)}</b><span class="tc-esp"></span><span class="tc-dato"><b id="tcPpm">${ppm}</b> ppm</span><span class="tc-dato"><b id="tcPre">${prec}%</b> precisión</span><div class="tc-pr"><i style="width:${R.pos/t.length*100}%"></i></div></div>
   <div class="tc-txt" id="tcTxt" data-tc="foco">${[...t].map((c,i)=>`<span class="${i<R.pos?(R.err.has(i)?'mal':'ok'):i===R.pos?'cur':''}">${c===' '?'<i class="sp"> </i>':esc(c)}</span>`).join('')}</div>
   <textarea id="tcIn" class="tc-in" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Escribe aquí"></textarea>
   <p class="tc-ay" id="tcAy">${R.ini?'':'Empieza a escribir cuando quieras: el tiempo cuenta desde la primera tecla.'}</p>
   ${teclado(sig)}</div>`;
  const inp=el.querySelector('#tcIn');inp.addEventListener('input',alEscribir);inp.addEventListener('keydown',alTecla);
  el.querySelector('#tcTxt').onclick=()=>inp.focus();inp.focus({preventScroll:true})}
 function alTecla(e){if(e.key==='Backspace'){e.preventDefault();if(R.pos>0){R.pos--;R.err.delete(R.pos);actualizar()}}else if(e.key==='Escape'){R=null;pintar()}}
 function alEscribir(e){const v=e.target.value;e.target.value='';if(!v||!R||R.fin)return;
  for(const c of v){if(!R.ini)R.ini=Date.now();const want=R.t[R.pos];R.pulsa++;const k=sinTilde(want===' '?' ':want);const reg=D.teclas[k]||(D.teclas[k]={n:0,e:0});reg.n++;
   if(c===want){}else{R.fallos++;R.err.add(R.pos);reg.e++;el.querySelector('.tc-txt')?.classList.add('fallo');setTimeout(()=>el.querySelector('.tc-txt')?.classList.remove('fallo'),160)}
   R.pos++;if(R.pos>=R.t.length){terminar();return}}
  actualizar()}
 function actualizar(){const spans=el.querySelectorAll('#tcTxt span');spans.forEach((s,i)=>s.className=i<R.pos?(R.err.has(i)?'mal':'ok'):i===R.pos?'cur':'');
  const seg=R.ini?(Date.now()-R.ini)/6e4:0;el.querySelector('#tcPpm').textContent=seg>.02?Math.round((R.pos/5)/seg):0;el.querySelector('#tcPre').textContent=(R.pulsa?Math.round((1-R.fallos/R.pulsa)*100):100)+'%';
  el.querySelector('.tc-pr i').style.width=R.pos/R.t.length*100+'%';const ay=el.querySelector('#tcAy');if(ay)ay.textContent='';
  const sig=R.t[R.pos],kb=el.querySelector('.tc-kb');if(kb)kb.outerHTML=teclado(sig);
  const cur=el.querySelector('#tcTxt .cur');cur&&cur.scrollIntoView({block:'nearest'})}
 function terminar(){R.fin=true;const seg=(Date.now()-R.ini)/6e4,ppm=Math.round((R.t.length/5)/seg),prec=Math.round((1-R.fallos/R.pulsa)*100);
  if(!R.repaso&&prec>=95&&ppm>=R.L.meta){const h=D.hecho[R.i];if(!h||ppm>h.ppm)D.hecho[R.i]={ppm,prec}}
  window.SONIDO&&SONIDO.tocar(prec>=95&&ppm>=R.L.meta?'bien':'mal');D.mejor=Math.max(D.mejor||0,prec>=90?ppm:0);D.hist=[...(D.hist||[]),{f:Date.now(),ppm,prec,l:R.i}].slice(-50);guardar();pintar()}
 el.addEventListener('click',e=>{const b=e.target.closest('[data-tc]');if(!b||b.disabled)return;const k=b.dataset.tc;
  if(k==='lec')empezar(+b.dataset.i);else if(k==='menu'){R=null;pintar()}else if(k==='otra')empezar(R.i,R.repaso);else if(k==='sig')empezar(R.i+1);
  else if(k==='repaso')empezar(Math.min(D.lec,5),true)});
 if(tema&&!st.get('tc.auto.'+(ctx.c.id)+'.'+(ctx.g||0),false)){st.set('tc.auto.'+ctx.c.id+'.'+(ctx.g||0),true);empezar(+tema.k)}else pintar();
 return{destruir(){},leccion(c2){ctx=Object.assign({},ctx,c2);const t2=INTEGRACIONES.temaLeccion('teclado',ctx);if((t2&&t2.k)===(tema&&tema.k))return;tema=t2;if(tema)empezar(+tema.k);else if(!R)pintar()}}}
INTEGRACIONES.registrar('teclado',montar,TEMAS_TC);
})();
