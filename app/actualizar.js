// Actualizaciones: aviso flotante y panel en Configuración
(()=>{if(!NS||!NS.estadoActu)return;
let E={fase:'nada'},actual='',oculto='';
const txt=()=>({buscando:'Buscando actualizaciones…',descargando:`Descargando la versión ${E.version||''}… ${E.pct||0}%`,lista:`La versión ${E.version} está lista`,'al-dia':'Tienes la última versión',error:'No se pudo comprobar. Revisa tu conexión.',dev:'Las actualizaciones funcionan en la app instalada.'}[E.fase]||'');
function pill(){let p=document.getElementById('actuPill');
 if(!['descargando','lista'].includes(E.fase)||oculto===E.fase){p&&p.remove();return}
 if(!p){p=document.createElement('div');p.id='actuPill';p.className='actu-pill';document.body.append(p)}
 p.innerHTML=E.fase==='lista'
  ?`<span class="ap-ic">↻</span><span><b>Nueva versión ${esc(E.version)}</b><small>Se instala en segundos, sin perder nada</small></span><button class="btn pri sm" data-a="reiniciar">Actualizar</button><button class="ap-x" data-a="actuLuego" aria-label="Más tarde">×</button>`
  :`<span class="ap-ic gira">↻</span><span><b>Descargando ${esc(E.version||'actualización')}</b><small>${E.pct||0}%</small></span><span class="ap-bar"><i style="width:${E.pct||0}%"></i></span>`}
function panel(){const el=document.getElementById('actuPanel');if(!el)return;
 el.innerHTML=`<h3>Actualizaciones</h3><div class="fila"><span><b>NextStep ${esc(actual)}</b><small>${esc(txt())}</small></span>${E.fase==='lista'?`<button class="btn pri sm" data-a="reiniciar">Reiniciar y actualizar</button>`:`<button class="btn sm" data-a="actuBuscar" ${['buscando','descargando','dev'].includes(E.fase)?'disabled':''}>Buscar ahora</button>`}</div>${E.fase==='descargando'?`<div class="ap-bar ancho"><i style="width:${E.pct||0}%"></i></div>`:''}<p class="nota" style="margin:8px 0 0">NextStep busca versiones nuevas sola y las descarga en segundo plano. Tus cursos y tu progreso no se tocan.</p>`}
const pintarTodo=()=>{pill();panel()};
NS.estadoActu().then(x=>{actual=x.actual;E=x;pintarTodo()});
NS.alActualizar(x=>{if(x&&typeof x==='object'){E=x;pintarTodo()}});
new MutationObserver(()=>{if(document.getElementById('actuPanel')&&!document.getElementById('actuPanel').firstChild)panel()}).observe(document.getElementById('main'),{childList:true,subtree:true});
document.addEventListener('click',e=>{const a=e.target.closest('[data-a]')?.dataset.a;
 if(a==='actuBuscar'){E={...E,fase:'buscando'};panel();NS.buscarActu()}
 else if(a==='actuLuego'){oculto=E.fase;pill()}});
})();
