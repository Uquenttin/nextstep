/* ---------- Tarjetas de vocabulario y pronunciación para los cursos de idiomas ----------
   - Repasar: repetición espaciada (las tarjetas que fallas vuelven antes).
   - Pronunciar: escucha la palabra con la voz del sistema y grábate para comparar.
     La grabación se queda en memoria y se borra al cambiar de tarjeta: no se guarda ni se envía.
   - Mis tarjetas: añade las palabras que salen en el vídeo. */
(()=>{
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICO={voz:SV('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>'),mic:SV('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>'),
 play:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',stop:'<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/></svg>',
 girar:SV('<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5"/>'),papelera:SV('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>'),cambiar:SV('<path d="M7 7h11l-3-3M17 17H6l3 3"/>')};
const IDIOMAS=[['en-GB',/ingl[eé]s|english/i,'Inglés'],['fr-FR',/franc[eé]s|french/i,'Francés'],['de-DE',/alem[aá]n|german/i,'Alemán'],['it-IT',/italian/i,'Italiano'],['pt-PT',/portugu/i,'Portugués'],['ja-JP',/japon[eé]s|japanese/i,'Japonés'],['zh-CN',/chino|chinese|mandar/i,'Chino'],['ko-KR',/coreano|korean/i,'Coreano'],['es-ES',/spanish/i,'Español']];
const MAZOS={
 'en-GB':[['hello','hola'],['goodbye','adiós'],['please','por favor'],['thank you','gracias'],['sorry','perdón'],['yes','sí'],['no','no'],['water','agua'],['food','comida'],['house','casa'],['friend','amigo, amiga'],['family','familia'],['work','trabajo'],['school','escuela'],['book','libro'],['car','coche'],['city','ciudad'],['street','calle'],['day','día'],['night','noche'],['today','hoy'],['tomorrow','mañana'],['yesterday','ayer'],['always','siempre'],['never','nunca'],['to be','ser, estar'],['to have','tener'],['to go','ir'],['to want','querer'],['to know','saber, conocer'],['to eat','comer'],['to drink','beber'],['to speak','hablar'],['to learn','aprender'],['beautiful','bonito, precioso'],['big','grande'],['small','pequeño'],['happy','feliz'],['tired','cansado'],['How are you?','¿Cómo estás?'],['What is your name?','¿Cómo te llamas?'],['Nice to meet you','Encantado de conocerte'],['Where is the station?','¿Dónde está la estación?'],['How much is it?','¿Cuánto cuesta?'],['I don\'t understand','No lo entiendo']],
 'fr-FR':[['bonjour','hola, buenos días'],['au revoir','adiós'],['s\'il vous plaît','por favor'],['merci','gracias'],['pardon','perdón'],['oui','sí'],['non','no'],['l\'eau','el agua'],['le pain','el pan'],['la maison','la casa'],['l\'ami','el amigo'],['la famille','la familia'],['le travail','el trabajo'],['l\'école','la escuela'],['le livre','el libro'],['la voiture','el coche'],['la ville','la ciudad'],['la rue','la calle'],['le jour','el día'],['la nuit','la noche'],['aujourd\'hui','hoy'],['demain','mañana'],['hier','ayer'],['toujours','siempre'],['jamais','nunca'],['être','ser, estar'],['avoir','tener'],['aller','ir'],['vouloir','querer'],['savoir','saber'],['manger','comer'],['boire','beber'],['parler','hablar'],['apprendre','aprender'],['beau, belle','bonito, bonita'],['grand','grande'],['petit','pequeño'],['heureux','feliz'],['Comment ça va ?','¿Qué tal?'],['Comment tu t\'appelles ?','¿Cómo te llamas?'],['Enchanté','Encantado'],['Où est la gare ?','¿Dónde está la estación?'],['Combien ça coûte ?','¿Cuánto cuesta?'],['Je ne comprends pas','No entiendo']],
 'de-DE':[['Hallo','hola'],['Tschüss','adiós'],['bitte','por favor'],['danke','gracias'],['Entschuldigung','perdón'],['ja','sí'],['nein','no'],['das Wasser','el agua'],['das Brot','el pan'],['das Haus','la casa'],['der Freund','el amigo'],['die Familie','la familia'],['die Arbeit','el trabajo'],['die Schule','la escuela'],['das Buch','el libro'],['das Auto','el coche'],['die Stadt','la ciudad'],['die Straße','la calle'],['der Tag','el día'],['die Nacht','la noche'],['heute','hoy'],['morgen','mañana'],['gestern','ayer'],['immer','siempre'],['nie','nunca'],['sein','ser, estar'],['haben','tener'],['gehen','ir (a pie)'],['wollen','querer'],['wissen','saber'],['essen','comer'],['trinken','beber'],['sprechen','hablar'],['lernen','aprender'],['schön','bonito'],['groß','grande'],['klein','pequeño'],['glücklich','feliz'],['Wie geht es dir?','¿Cómo estás?'],['Wie heißt du?','¿Cómo te llamas?'],['Freut mich','Encantado'],['Wo ist der Bahnhof?','¿Dónde está la estación?'],['Wie viel kostet das?','¿Cuánto cuesta?'],['Ich verstehe nicht','No entiendo']],
 'it-IT':[['ciao','hola, adiós'],['grazie','gracias'],['per favore','por favor'],['sì','sí'],['acqua','agua'],['casa','casa'],['amico','amigo'],['oggi','hoy'],['domani','mañana'],['mangiare','comer'],['parlare','hablar'],['Come stai?','¿Cómo estás?'],['Come ti chiami?','¿Cómo te llamas?'],['Quanto costa?','¿Cuánto cuesta?'],['Non capisco','No entiendo']],
 'pt-PT':[['olá','hola'],['obrigado','gracias'],['por favor','por favor'],['sim','sí'],['água','agua'],['casa','casa'],['amigo','amigo'],['hoje','hoy'],['amanhã','mañana'],['comer','comer'],['falar','hablar'],['Como estás?','¿Cómo estás?'],['Como te chamas?','¿Cómo te llamas?'],['Quanto custa?','¿Cuánto cuesta?'],['Não percebo','No entiendo']],
 'es-ES':[['hola','hello'],['gracias','thank you'],['por favor','please'],['agua','water'],['casa','house'],['amigo','friend'],['hoy','today'],['mañana','tomorrow'],['comer','to eat'],['hablar','to speak'],['¿Cómo estás?','How are you?'],['¿Cómo te llamas?','What is your name?'],['¿Cuánto cuesta?','How much is it?'],['No entiendo','I don\'t understand']]};
const DIAS=[0,1,2,4,8,16,32];const hoy=()=>Math.floor(Date.now()/864e5);
function idiomaDe(c){const t=[c.t,c.cat,c.sub,...(c.temas||[])].join(' ');for(const[l,re,n]of IDIOMAS)if(re.test(t))return{l,n};return{l:'en-GB',n:'Inglés'}}
function voz(lang){const vs=speechSynthesis.getVoices();const b=lang.slice(0,2);return vs.find(v=>v.lang===lang)||vs.find(v=>v.lang&&v.lang.slice(0,2)===b)||null}

function montar(el,ctx){const id=idiomaDe(ctx.c),clave='tj.'+ctx.c.id;
 let D=st.get(clave,null);if(!D){D={cards:(MAZOS[id.l]||[]).map((x,i)=>({id:'b'+i,a:x[0],b:x[1],box:0,due:0})),dir:'ab',modo:'repasar'};st.set(clave,D)}
 const S2={vuelta:false,i:0,grab:null,graba:null,rec:null,url:null,niv:null};const guardar=()=>st.set(clave,D);
 // en los cursos de lectura, las palabras de la lección entran primero en el mazo
 const vocab=L=>{if(!L||!L.vocab)return;let n=0;for(const[a,b]of L.vocab)if(!D.cards.some(c=>c.a===a)){D.cards.unshift({id:'v'+Date.now()+n,a,b,box:0,due:0});n++}if(n)guardar()};vocab(ctx.L);
 const pend=()=>D.cards.filter(c=>c.due<=hoy()).sort((a,b)=>a.box-b.box||a.due-b.due);
 function hablar(t){if(!('speechSynthesis'in window))return toast('Este equipo no tiene voces instaladas');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t),v=voz(id.l);u.lang=id.l;if(v)u.voice=v;else toast('No hay voz de '+id.n.toLowerCase()+' instalada en Windows: añádela en Configuración → Hora e idioma → Voz');u.rate=.92;speechSynthesis.speak(u)}
 function tarjetaHTML(c){const fr=D.dir==='ab'?c.a:c.b,bk=D.dir==='ab'?c.b:c.a;
  return`<div class="tj-carta ${S2.vuelta?'vuelta':''}" data-tj="girar" tabindex="0" role="button" aria-label="Dar la vuelta"><div class="tj-cara"><small>${D.dir==='ab'?id.n:'Español'}</small><b>${esc(fr)}</b>${D.dir==='ab'?`<button class="tj-voz" data-tj="voz" aria-label="Escuchar">${ICO.voz}</button>`:''}<em>Toca para ver la respuesta</em></div>
   <div class="tj-cara tj-dorso"><small>${D.dir==='ab'?'Español':id.n}</small><b>${esc(bk)}</b>${D.dir==='ba'?`<button class="tj-voz" data-tj="voz" aria-label="Escuchar">${ICO.voz}</button>`:''}${c.ej?`<p>${esc(c.ej)}</p>`:''}</div></div>`}
 function pintar(){const P=pend(),tot=D.cards.length,dom=D.cards.filter(c=>c.box>=4).length;
  const tabs=`<div class="tj-top"><div class="seg">${[['repasar','Repasar'],['pronunciar','Pronunciar'],['mis','Mis tarjetas']].map(([k,t])=>`<button class="${D.modo===k?'on':''}" data-tj="modo" data-m="${k}">${t}${k==='repasar'&&P.length?` <span class="tj-n">${P.length}</span>`:''}</button>`).join('')}</div>
   <div class="tj-prog"><span style="width:${tot?dom/tot*100:0}%"></span></div><small class="tj-dom">${dom} de ${tot} dominadas</small></div>`;
  let cuerpo='';
  if(D.modo==='repasar'){const c=P[0];
   cuerpo=c?`<div class="tj-rep">${tarjetaHTML(c)}<div class="tj-bot ${S2.vuelta?'':'oculto'}">${[['0','Otra vez','hoy'],['1','Difícil',DIAS[Math.max(1,c.box)]+' d'],['2','Bien',DIAS[Math.min(6,c.box+1)]+' d'],['3','Fácil',DIAS[Math.min(6,c.box+2)]+' d']].map(([v,t,s])=>`<button class="tj-r r${v}" data-tj="nota" data-v="${v}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>
    <div class="tj-pie"><button class="btn sm ghost" data-tj="dir">${ICO.cambiar}${D.dir==='ab'?id.n+' → Español':'Español → '+id.n}</button><small>Quedan ${P.length} para hoy</small></div></div>`
   :`<div class="tj-vacio"><b>¡Al día!</b><p>${tot?'Has repasado todas las tarjetas de hoy. Vuelve mañana o practica la pronunciación.':'Añade palabras del vídeo en «Mis tarjetas» para empezar.'}</p><button class="btn sm" data-tj="modo" data-m="${tot?'pronunciar':'mis'}">${tot?'Practicar pronunciación':'Añadir tarjetas'}</button></div>`}
  else if(D.modo==='pronunciar'){const c=D.cards[S2.i%Math.max(1,tot)];
   cuerpo=c?`<div class="tj-pron"><div class="tj-pal"><small>${id.n}</small><b>${esc(c.a)}</b><span>${esc(c.b)}</span></div>
    <div class="tj-ond"><canvas id="tjOnda"></canvas></div>
    <div class="tj-acc"><button class="tj-big" data-tj="voz">${ICO.voz}<span>Escuchar</span></button><button class="tj-big rec ${S2.graba?'on':''}" data-tj="grabar">${S2.graba?ICO.stop:ICO.mic}<span>${S2.graba?'Parar':'Grabarme'}</span></button><button class="tj-big" data-tj="oir" ${S2.url?'':'disabled'}>${ICO.play}<span>Oírme</span></button></div>
    <p class="tj-nota">Escucha, grábate y compara. Tu voz no se guarda ni se envía.</p>
    <div class="tj-pie"><button class="btn sm ghost" data-tj="prev">Anterior</button><small>${S2.i%tot+1} de ${tot}</small><button class="btn sm" data-tj="sigp">Siguiente</button></div></div>`:`<div class="tj-vacio"><p>No hay tarjetas todavía.</p></div>`}
  else cuerpo=`<div class="tj-mis"><form class="tj-add" data-tj-form><input name="a" placeholder="Palabra en ${id.n.toLowerCase()}" required maxlength="80" autocomplete="off"><input name="b" placeholder="Traducción" required maxlength="80" autocomplete="off"><input name="ej" placeholder="Ejemplo (opcional)" maxlength="160" autocomplete="off"><button class="btn sm pri">Añadir</button></form>
   <ul class="tj-ls">${D.cards.slice().reverse().map(c=>`<li><button class="tj-voz pq" data-tj="vozc" data-id="${c.id}" aria-label="Escuchar">${ICO.voz}</button><b>${esc(c.a)}</b><span>${esc(c.b)}</span><i class="tj-box b${c.box}" title="Nivel ${c.box} de 6"></i><button class="ico-b" data-tj="quitar" data-id="${c.id}" aria-label="Quitar">${ICO.papelera}</button></li>`).join('')}</ul></div>`;
  el.innerHTML=`<div class="tj">${tabs}${cuerpo}</div>`;if(D.modo==='pronunciar')onda()}
 function onda(){const cv=el.querySelector('#tjOnda');if(!cv)return;const R=cv.getBoundingClientRect(),d=devicePixelRatio||1;cv.width=R.width*d;cv.height=R.height*d;const g=cv.getContext('2d');g.scale(d,d);
  const col=getComputedStyle(el).getPropertyValue('--ac').trim()||'#7b6cf6';const pinta=(arr)=>{g.clearRect(0,0,R.width,R.height);const n=arr.length,w=R.width/n;g.fillStyle=col;arr.forEach((v,i)=>{const h=Math.max(3,v*R.height*.9);g.globalAlpha=.35+.65*v;g.beginPath();g.roundRect(i*w+1,(R.height-h)/2,Math.max(2,w-2),h,2);g.fill()})};
  pinta(S2.niv||new Array(48).fill(.04));S2.pinta=pinta}
 async function grabar(){if(S2.graba){S2.graba.stop();return}
  let s;try{s=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return toast('No se puede usar el micrófono. Revisa los permisos de Windows.')}
  if(S2.url){URL.revokeObjectURL(S2.url);S2.url=null}
  const ac=new AudioContext(),src=ac.createMediaStreamSource(s),an=ac.createAnalyser();an.fftSize=256;src.connect(an);const buf=new Uint8Array(an.fftSize);const niv=[];
  const mr=new MediaRecorder(s);const trozos=[];mr.ondataavailable=e=>trozos.push(e.data);
  mr.onstop=()=>{s.getTracks().forEach(t=>t.stop());ac.close();clearTimeout(S2.tope);S2.graba=null;S2.url=URL.createObjectURL(new Blob(trozos,{type:mr.mimeType}));
   const k=48,arr=[];for(let i=0;i<k;i++){const a=niv.slice(Math.floor(i*niv.length/k),Math.floor((i+1)*niv.length/k));arr.push(a.length?Math.max(...a):0)}const mx=Math.max(.05,...arr);S2.niv=arr.map(v=>v/mx);pintar()};
  const medir=()=>{if(!S2.graba)return;an.getByteTimeDomainData(buf);let m=0;for(const v of buf)m=Math.max(m,Math.abs(v-128)/128);niv.push(m);if(S2.pinta){const u=niv.slice(-48);S2.pinta(u.concat(new Array(48-u.length).fill(.04)).map(v=>Math.min(1,v*2.2)))}requestAnimationFrame(medir)};
  S2.graba=mr;mr.start();pintar();medir();S2.tope=setTimeout(()=>mr.state==='recording'&&mr.stop(),6000)}
 function limpiarGrab(){if(S2.graba)try{S2.graba.stop()}catch(e){}if(S2.url)URL.revokeObjectURL(S2.url);S2.url=null;S2.niv=null}
 el.addEventListener('click',e=>{const b=e.target.closest('[data-tj]');if(!b||b.disabled)return;const k=b.dataset.tj,P=pend();
  if(k==='voz'){e.stopPropagation();const c=D.modo==='repasar'?P[0]:D.cards[S2.i%D.cards.length];return c&&hablar(c.a)}
  if(k==='vozc'){const c=D.cards.find(x=>x.id===b.dataset.id);return c&&hablar(c.a)}
  if(k==='girar'){S2.vuelta=!S2.vuelta;return pintar()}
  if(k==='modo'){D.modo=b.dataset.m;S2.vuelta=false;limpiarGrab();guardar();return pintar()}
  if(k==='dir'){D.dir=D.dir==='ab'?'ba':'ab';S2.vuelta=false;guardar();return pintar()}
  if(k==='nota'){const c=P[0],v=+b.dataset.v;c.box=v===0?0:v===1?Math.max(1,c.box):Math.min(6,c.box+(v===3?2:1));c.due=hoy()+(v===0?0:DIAS[c.box]);if(v===0)c.due=hoy();c.vistas=(c.vistas||0)+1;
   // la que se falla vuelve al final de la sesión de hoy
   if(v===0){D.cards.splice(D.cards.indexOf(c),1);D.cards.push(c);c.box=0}S2.vuelta=false;guardar();return pintar()}
  if(k==='grabar')return grabar();
  if(k==='oir'){if(S2.url)new Audio(S2.url).play();return}
  if(k==='sigp'||k==='prev'){limpiarGrab();S2.i=(S2.i+(k==='sigp'?1:D.cards.length-1))%Math.max(1,D.cards.length);return pintar()}
  if(k==='quitar'){D.cards=D.cards.filter(x=>x.id!==b.dataset.id);guardar();return pintar()}});
 el.addEventListener('keydown',e=>{if(D.modo!=='repasar'||e.target.closest('input'))return;if(e.key===' '){e.preventDefault();S2.vuelta=!S2.vuelta;pintar()}else if(S2.vuelta&&/^[1-4]$/.test(e.key)){const b=el.querySelector(`[data-tj=nota][data-v="${+e.key-1}"]`);b&&b.click()}});
 el.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),a=String(f.get('a')).trim(),b=String(f.get('b')).trim();if(!a||!b)return;
  D.cards.push({id:'u'+Date.now(),a,b,ej:String(f.get('ej')||'').trim(),box:0,due:0,lec:ctx.g});guardar();pintar();toast('Tarjeta añadida');el.querySelector('[name=a]').focus()});
 if('speechSynthesis'in window)speechSynthesis.getVoices();
 pintar();
 return{destruir(){limpiarGrab();try{speechSynthesis.cancel()}catch(e){}},leccion(x){ctx.g=x.g;vocab(x.L)}}}
INTEGRACIONES.registrar('tarjetas',montar);
})();
