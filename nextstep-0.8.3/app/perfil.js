/* ---------- Perfil y notificaciones (abajo a la izquierda) ----------
   Foto redonda, nombre y campana. La foto se elige de un repertorio propio de NextStep
   (dibujos hechos para la app) o se sube una imagen del ordenador, que se reduce y se guarda solo aquí. */
// 8 personajes dibujados para NextStep (originales), estilo plano y amable
const OJO=(x,y,r=6,c='#22163d')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+r*.15}" cy="${y+r*.12}" r="${r*.52}" fill="${c}"/><circle cx="${x+r*.38}" cy="${y-r*.2}" r="${r*.17}" fill="#fff"/>`;
const AVATARES=[
 ['Grape','<path d="M9 66V42c0-13 10-21 23-21s23 8 23 21v24z" fill="#8b5cf6"/><circle cx="20" cy="25" r="9.5" fill="#8b5cf6"/><circle cx="44" cy="25" r="9.5" fill="#8b5cf6"/>'+OJO(20,25,6.4)+OJO(44,25,6.4)+'<ellipse cx="32" cy="56" rx="14" ry="10" fill="#e4d8ff"/><path d="M28 41q4 3 8 0" stroke="#22163d" stroke-width="2" fill="none" stroke-linecap="round"/>'],
 ['Chispa','<path d="M14 18l5 7 3-9 4 8 6-9 6 9 4-8 3 9 5-7-1 12H15z" fill="#ff7a45"/><path d="M11 66V39c0-12 9-20 21-20s21 8 21 20v27z" fill="#ff7a45"/><path d="M11 50h42v16H11z" fill="#f2622b"/>'+OJO(32,36,10)+'<path d="M26 52q6 4 12 0" stroke="#7a2a10" stroke-width="2.4" fill="none" stroke-linecap="round"/>'],
 ['Bit','<path d="M32 9v9" stroke="#8a97a8" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="8" r="3.4" fill="#ff5a5f"/><rect x="13" y="18" width="38" height="31" rx="11" fill="#e9edf2"/><rect x="18" y="26" width="28" height="14" rx="7" fill="#1f2a37"/><circle cx="26" cy="33" r="3" fill="#5ee6ff"/><circle cx="38" cy="33" r="3" fill="#5ee6ff"/><rect x="17" y="51" width="30" height="18" rx="8" fill="#c9d1db"/><circle cx="32" cy="58" r="3" fill="#5ee6ff"/>'],
 ['Brote','<path d="M32 22c0-7 4-12 11-13-1 7-5 12-11 13z" fill="#7ddc5a"/><path d="M32 22c0-5-3-9-8-10 0 5 3 9 8 10z" fill="#5bbf3d"/><path d="M10 66V44c0-12 10-21 22-21s22 9 22 21v22z" fill="#1fb89a"/>'+OJO(24,40,6)+OJO(40,40,6)+'<path d="M27 52q5 4 10 0" stroke="#0b5a4a" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="17" cy="49" r="3" fill="#ff9fb8" opacity=".85"/><circle cx="47" cy="49" r="3" fill="#ff9fb8" opacity=".85"/>'],
 ['Sol','<path d="M18 25l-3-11 9 7zM46 25l3-11-9 7z" fill="#ffe08a"/><path d="M10 66V44c0-13 10-22 22-22s22 9 22 22v22z" fill="#ffc531"/>'+OJO(24,39,5.6)+OJO(40,39,5.6)+'<path d="M28 47h8l-4 5z" fill="#ff8a3d"/><path d="M10 58h44v8H10z" fill="#f5b316"/>'],
 ['Gota','<path d="M9 66V40c0-14 10-23 23-23s23 9 23 23v26z" fill="#ff6fa5"/><path d="M15 30c3 0 3 5 6 5s3-6 6-6 3 6 6 6 3-6 6-6 3 5 6 5 3-4 6-4" stroke="#ff9cc2" stroke-width="3" fill="none" stroke-linecap="round"/>'+OJO(23,42,5)+OJO(32,38,5.6)+OJO(41,42,5)+'<path d="M28 53q4 3 8 0" stroke="#8a1f4a" stroke-width="2.3" fill="none" stroke-linecap="round"/>'],
 ['Kai','<path d="M10 66V40c0-13 10-22 22-22s22 9 22 22v26z" fill="#4c7cf5"/><rect x="9" y="29" width="46" height="12" rx="4" fill="#22304a"/><path d="M53 31l9-4-3 7 4 4-10-1z" fill="#22304a"/>'+OJO(24,35,4.6)+OJO(40,35,4.6)+'<path d="M27 51q5 3 10 0" stroke="#1a2b66" stroke-width="2.3" fill="none" stroke-linecap="round"/>'],
 ['Rubí','<ellipse cx="20" cy="17" rx="6" ry="13" fill="#e5484d"/><ellipse cx="44" cy="17" rx="6" ry="13" fill="#e5484d"/><ellipse cx="20" cy="18" rx="3" ry="9" fill="#ffb3b6"/><ellipse cx="44" cy="18" rx="3" ry="9" fill="#ffb3b6"/><path d="M10 66V44c0-13 10-21 22-21s22 8 22 21v22z" fill="#e5484d"/>'+OJO(24,40,5.6)+OJO(40,40,5.6)+'<rect x="29" y="49" width="6" height="6" rx="1.5" fill="#fff"/><path d="M27 49h10" stroke="#8a1c20" stroke-width="2.2" stroke-linecap="round"/>']
];
const avatarSVG=i=>`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#f2efe6"/>${AVATARES[i%AVATARES.length][1]}</svg>`;
function avatarHTML(){const f=st.get('avatarFoto',null);if(f&&/^data:image\/(png|jpeg|webp);base64,/.test(f))return`<img src="${f}" alt="">`;return avatarSVG(st.get('avatar',0))}

/* notificaciones: se guardan en el ordenador; nunca salen de la app */
const NOTIF={lista:()=>st.get('notifs',[]),
 add(id,t,txt,go){const l=NOTIF.lista();if(l.some(n=>n.id===id))return;l.unshift({id,t,txt,go:go||null,ts:Date.now(),leida:false});st.set('notifs',l.slice(0,40));const s=$('#side');if(s&&S.v!=='bienvenida')s.innerHTML=lateral()},
 sinLeer:()=>NOTIF.lista().filter(n=>!n.leida).length,
 leerTodas(){st.set('notifs',NOTIF.lista().map(n=>({...n,leida:true})))}};
function revisarNotifs(){const hoy=new Date().toISOString().slice(0,10);
 NOTIF.add('hola','Bienvenido a NextStep','Aquí verás avisos de tu racha, cursos nuevos y logros.');
 const nv=CATALOGO.length,ant=st.get('catVisto',0);
 if(ant&&nv>ant)NOTIF.add('cat'+nv,'Cursos nuevos en el catálogo',`Hay ${nv-ant} cursos nuevos para explorar.`,'catalogo');st.set('catVisto',nv);
 const h=new Date().getHours();if(h>=18&&typeof hoyN==='function'&&hoyN()<CFG.meta&&typeof racha==='function'&&racha()>0)NOTIF.add('racha'+hoy,'Tu racha te espera',`Completa ${CFG.meta===1?'una lección':CFG.meta+' lecciones'} hoy para mantener tus ${racha()} días.`,'cursos')}
// novedades de cada versión: se avisan una vez al actualizar
const NOVEDADES={
 '0.8.3':['Los ejercicios de cada lección son de su tema: de 5 a 10 distintos, sin repetir, en programación, ajedrez y mates','Más de 270 ejercicios nuevos de Python, JavaScript, SQL y HTML/CSS','Grape te acompaña en los ejercicios: te anima y te da pistas','Lecciones más cortas (unos 5 minutos) y fases más llevaderas','Portadas para todos los cursos y tarjetas del mismo tamaño','Editor: al quitar una parte, su tiempo pasa a la vecina (o «Saltar esta parte» si quieres dejar el hueco)','Crear curso: elige la práctica y las lecciones de texto traen ejercicios automáticos','Cursos nuevos: Git y GitHub, la terminal de Linux y hojas de cálculo','Arreglado: la barra lateral decía «Sin cuenta» aunque hubieras entrado'],'0.8.0':['Conoce a Grape, la mascota de NextStep','Perfil con 8 fotos nuevas y tu nombre de usuario público','Avisos con las novedades de cada versión','Ajedrez: la pieza sigue al ratón y se ve bien cuánto sube o baja tu nivel','Para superar una lección hay que acertar sus ejercicios (de 5 a 10)','Cursos nuevos: MDN, C#, Dart, Swift, ajedrez, Solidity, nube, hardware y radio, blue y purple team','Crear curso: solo YouTube, repositorios de GitHub y vídeos de tu ordenador, con términos de uso','Más seguridad en las cuentas y nueva política de privacidad']};
function avisarVersion(v){const ant=st.get('verVista',null);st.set('verVista',v);if(!ant||ant===v)return;const n=NOVEDADES[v];
 NOTIF.add('v'+v,'Novedades de NextStep '+v,n?n.map(x=>'• '+x).join('\n'):'NextStep se ha actualizado.')}
const _logroN=logro;logro=function(t){_logroN(t);if(/curso/i.test(t))NOTIF.add('lg'+Date.now(),t,'¡Sigue así!')};

const fechaN=ts=>{const d=(Date.now()-ts)/6e4;return d<1?'ahora':d<60?`hace ${Math.round(d)} min`:d<1440?`hace ${Math.round(d/60)} h`:new Date(ts).toLocaleDateString('es-ES',{day:'numeric',month:'short'})};
const nomPublico=()=>!CUENTA.dentro?'Sin cuenta':CUENTA.usuario?'@'+CUENTA.usuario:'Elige tu usuario';
function perfilHTML(){const nom=nomPublico(),n=NOTIF.sinLeer();
 return`<div class="perfil"><button class="pf-yo" data-a="perfil" title="Editar perfil"><span class="pf-av">${avatarHTML()}</span><span class="pf-tx"><b>${esc(nom)}</b><small>${racha()?racha()+' días de racha':'Empieza tu racha hoy'}</small></span></button>
 <button class="pf-campana" data-a="notifs" title="Notificaciones" aria-label="Notificaciones${n?', '+n+' sin leer':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>${n?`<i>${n>9?'9+':n}</i>`:''}</button></div>`}
const _latP=lateral;lateral=function(){return _latP()+perfilHTML()};

function modalPerfil(){const sel=st.get('avatarFoto',null)?-1:st.get('avatar',0);
 modal(`<h3>Tu perfil</h3><div class="pf-grande">${avatarHTML()}</div>
 ${CUENTA.dentro?`<div class="campo" style="margin:0"><label for="uPerfil">Nombre de usuario</label>${campoUsuario('uPerfil','Guardar')}<small class="nota">Es el nombre que ve todo el mundo en NextStep. Solo letras minúsculas, números, punto y guion bajo (3-20).</small></div>`
 :`<div class="campo" style="margin:0"><p class="nota" style="margin:0 0 8px">Tu nombre de usuario es público y único. Para tenerlo necesitas una cuenta de NextStep.</p><button class="btn" data-go="ajustes">Entrar o crear cuenta</button></div>`}
 <span class="kicker" style="margin-top:6px">Elige una foto</span><div class="pf-rep">${AVATARES.map((_,i)=>`<button class="${i===sel?'on':''}" data-avatar="${i}" aria-label="Foto ${i+1}">${avatarSVG(i)}</button>`).join('')}</div>
 <div class="row" style="justify-content:space-between"><span><button class="btn ghost" data-a="pfSubir">Subir una foto</button>${sel<0?` <button class="btn ghost" data-a="pfQuitar">Quitar mi foto</button>`:''}</span><button class="btn pri" data-a="pfOk">Listo</button></div>
 <input type="file" id="pfFile" accept="image/png,image/jpeg,image/webp" hidden>`);
 const f=$('#pfFile');f.onchange=()=>{const x=f.files[0];if(!x)return;if(x.size>15e6)return toast('La imagen es demasiado grande');
  const u=URL.createObjectURL(x),im=new Image();im.onload=()=>{const k=document.createElement('canvas');k.width=k.height=160;const g=k.getContext('2d'),m=Math.min(im.width,im.height);
   g.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,160,160);URL.revokeObjectURL(u);st.set('avatarFoto',k.toDataURL('image/jpeg',.85));modalPerfil();pintarLat()};
  im.onerror=()=>{URL.revokeObjectURL(u);toast('No se pudo abrir esa imagen')};im.src=u}}
function modalNotifs(){const l=NOTIF.lista();
 modal(`<h3>Notificaciones</h3>${l.length?`<div class="pf-nots">${l.map(n=>`<button class="pf-not ${n.leida?'':'nueva'}" ${n.go?`data-go="${esc(n.go)}"`:'data-a="cerrar"'}><b>${esc(n.t)}</b><span class="pf-txt">${esc(n.txt)}</span><small>${fechaN(n.ts)}</small></button>`).join('')}</div>`:`<div class="pf-vacio">${window.GRAPE?GRAPE.img('duerme'):''}<p>No tienes notificaciones.</p></div>`}
 <div class="row">${l.length?'<button class="btn ghost" data-a="pfBorrarN">Vaciar</button>':''}<button class="btn pri" data-a="cerrar">Cerrar</button></div>`);
 NOTIF.leerTodas();pintarLat()}
const pintarLat=()=>{const s=$('#side');if(s&&S.v!=='bienvenida')s.innerHTML=lateral()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-avatar]');if(!b)return;
 if(b.dataset.avatar!=null){st.set('avatar',+b.dataset.avatar);st.set('avatarFoto',null);$('.pf-grande').innerHTML=avatarHTML();document.querySelectorAll('.pf-rep button').forEach(x=>x.classList.toggle('on',x===b));return pintarLat()}
 const a=b.dataset.a;
 if(a==='perfil')modalPerfil();else if(a==='notifs')modalNotifs();
 else if(a==='pfSubir')$('#pfFile').click();
 else if(a==='pfQuitar'){st.set('avatarFoto',null);modalPerfil();pintarLat()}
 else if(a==='pfOk'){cerrar();pintar()}
 else if(a==='pfBorrarN'){st.set('notifs',[]);cerrar();pintarLat()}});
document.addEventListener('click',e=>{const b=e.target.closest('.pf-not[data-go]');if(b)cerrar()},true);
setTimeout(()=>{try{revisarNotifs();if(NS&&NS.version)NS.version().then(v=>{avisarVersion(String(v).replace(/^v/,''));pintarLat()});pintarLat()}catch(e){}},2500);
