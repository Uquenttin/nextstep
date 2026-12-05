/* ---------- Perfil y notificaciones (abajo a la izquierda) ----------
   Foto redonda, nombre y campana. La foto se elige de un repertorio propio de NextStep
   (dibujos hechos para la app) o se sube una imagen del ordenador, que se reduce y se guarda solo aquí. */
const AVATARES=[
 ['#7c5cff','#4a2fd1','<path d="M32 14l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="#fff"/>'],
 ['#ff8a3d','#e0461f','<path d="M35 12L22 35h9l-3 17 14-24h-9z" fill="#fff"/>'],
 ['#22c55e','#11803c','<path d="M44 18C28 18 18 28 20 46c16 2 26-8 24-28zM20 46l14-14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'],
 ['#0ea5e9','#0369a1','<path d="M12 36c6-8 10-8 16 0s10 8 16 0 8-6 8-6M12 26c6-8 10-8 16 0s10 8 16 0 8-6 8-6" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>'],
 ['#64748b','#334155','<path d="M10 48l15-24 9 13 6-8 14 19z" fill="#fff"/>'],
 ['#312e81','#1e1b4b','<path d="M38 14a18 18 0 1 0 12 30A15 15 0 0 1 38 14z" fill="#fde68a"/>'],
 ['#facc15','#f59e0b','<circle cx="32" cy="32" r="9" fill="#fff"/><path d="M32 12v6M32 46v6M12 32h6M46 32h6M18 18l4 4M42 42l4 4M46 18l-4 4M22 42l-4 4" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>'],
 ['#ec4899','#be185d','<path d="M32 12l16 20-16 20-16-20z" fill="#fff"/>'],
 ['#14b8a6','#0f766e','<path d="M18 20h12a4 4 0 0 1 4 4v24a4 4 0 0 0-4-4H18zM46 20H34v28a4 4 0 0 1 4-4h8z" fill="#fff"/>'],
 ['#1f2937','#0b0f17','<path d="M24 22l-10 10 10 10M40 22l10 10-10 10M35 18l-6 28" stroke="#7dd3fc" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
 ['#8b5cf6','#5b21b6','<ellipse cx="32" cy="32" rx="20" ry="8" stroke="#fff" stroke-width="2.5" fill="none"/><ellipse cx="32" cy="32" rx="20" ry="8" stroke="#fff" stroke-width="2.5" fill="none" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="20" ry="8" stroke="#fff" stroke-width="2.5" fill="none" transform="rotate(-60 32 32)"/><circle cx="32" cy="32" r="3.5" fill="#fff"/>'],
 ['#ef4444','#991b1b','<path d="M24 50h16l-2-6h-12zM26 44l-2-14 8-8 8 8-2 14M28 24l4-8 4 8" fill="#fff"/>']
];
const avatarSVG=i=>{const[a,b,d]=AVATARES[i%AVATARES.length];return`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="av${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="64" height="64" fill="url(#av${i})"/>${d}</svg>`};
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
const _logroN=logro;logro=function(t){_logroN(t);if(/curso/i.test(t))NOTIF.add('lg'+Date.now(),t,'¡Sigue así!')};

const fechaN=ts=>{const d=(Date.now()-ts)/6e4;return d<1?'ahora':d<60?`hace ${Math.round(d)} min`:d<1440?`hace ${Math.round(d/60)} h`:new Date(ts).toLocaleDateString('es-ES',{day:'numeric',month:'short'})};
function perfilHTML(){const nom=st.get('nombre','')||'Tu perfil',n=NOTIF.sinLeer();
 return`<div class="perfil"><button class="pf-yo" data-a="perfil" title="Editar perfil"><span class="pf-av">${avatarHTML()}</span><span class="pf-tx"><b>${esc(nom)}</b><small>${racha()?racha()+' días de racha':'Empieza tu racha hoy'}</small></span></button>
 <button class="pf-campana" data-a="notifs" title="Notificaciones" aria-label="Notificaciones${n?', '+n+' sin leer':''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>${n?`<i>${n>9?'9+':n}</i>`:''}</button></div>`}
const _latP=lateral;lateral=function(){return _latP()+perfilHTML()};

function modalPerfil(){const sel=st.get('avatarFoto',null)?-1:st.get('avatar',0);
 modal(`<h3>Tu perfil</h3><div class="pf-grande">${avatarHTML()}</div>
 <div class="campo" style="margin:0"><label for="pfNom">Nombre</label><input id="pfNom" value="${esc(st.get('nombre',''))}" placeholder="Tu nombre" maxlength="40"></div>
 <span class="kicker" style="margin-top:6px">Elige una foto</span><div class="pf-rep">${AVATARES.map((_,i)=>`<button class="${i===sel?'on':''}" data-avatar="${i}" aria-label="Foto ${i+1}">${avatarSVG(i)}</button>`).join('')}</div>
 <div class="row" style="justify-content:space-between"><span><button class="btn ghost" data-a="pfSubir">Subir una foto</button>${sel<0?` <button class="btn ghost" data-a="pfQuitar">Quitar mi foto</button>`:''}</span><button class="btn pri" data-a="pfOk">Guardar</button></div>
 <input type="file" id="pfFile" accept="image/png,image/jpeg,image/webp" hidden>`);
 const f=$('#pfFile');f.onchange=()=>{const x=f.files[0];if(!x)return;if(x.size>15e6)return toast('La imagen es demasiado grande');
  const u=URL.createObjectURL(x),im=new Image();im.onload=()=>{const k=document.createElement('canvas');k.width=k.height=160;const g=k.getContext('2d'),m=Math.min(im.width,im.height);
   g.drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,160,160);URL.revokeObjectURL(u);st.set('avatarFoto',k.toDataURL('image/jpeg',.85));modalPerfil();pintarLat()};
  im.onerror=()=>{URL.revokeObjectURL(u);toast('No se pudo abrir esa imagen')};im.src=u}}
function modalNotifs(){const l=NOTIF.lista();
 modal(`<h3>Notificaciones</h3>${l.length?`<div class="pf-nots">${l.map(n=>`<button class="pf-not ${n.leida?'':'nueva'}" ${n.go?`data-go="${esc(n.go)}"`:'data-a="cerrar"'}><b>${esc(n.t)}</b><span>${esc(n.txt)}</span><small>${fechaN(n.ts)}</small></button>`).join('')}</div>`:'<p>No tienes notificaciones.</p>'}
 <div class="row">${l.length?'<button class="btn ghost" data-a="pfBorrarN">Vaciar</button>':''}<button class="btn pri" data-a="cerrar">Cerrar</button></div>`);
 NOTIF.leerTodas();pintarLat()}
const pintarLat=()=>{const s=$('#side');if(s&&S.v!=='bienvenida')s.innerHTML=lateral()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a],[data-avatar]');if(!b)return;
 if(b.dataset.avatar!=null){st.set('avatar',+b.dataset.avatar);st.set('avatarFoto',null);$('.pf-grande').innerHTML=avatarHTML();document.querySelectorAll('.pf-rep button').forEach(x=>x.classList.toggle('on',x===b));return pintarLat()}
 const a=b.dataset.a;
 if(a==='perfil')modalPerfil();else if(a==='notifs')modalNotifs();
 else if(a==='pfSubir')$('#pfFile').click();
 else if(a==='pfQuitar'){st.set('avatarFoto',null);modalPerfil();pintarLat()}
 else if(a==='pfOk'){st.set('nombre',$('#pfNom').value.trim());cerrar();pintar()}
 else if(a==='pfBorrarN'){st.set('notifs',[]);cerrar();pintarLat()}});
document.addEventListener('click',e=>{const b=e.target.closest('.pf-not[data-go]');if(b)cerrar()},true);
setTimeout(()=>{try{revisarNotifs();pintarLat()}catch(e){}},2500);
