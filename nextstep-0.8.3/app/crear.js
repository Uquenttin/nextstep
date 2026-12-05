/* ---------- Crear curso: asistente en 3 pasos con editor de cortes ----------
   1. Contenido: enlaces de YouTube, repositorios públicos de GitHub (texto e imágenes) o vídeos
      del ordenador. Nada más: así se evita usar material de terceros sin permiso. Cada vídeo se comprueba y se analiza en segundo plano.
   2. Lecciones: línea de tiempo de cada vídeo con los cortes propuestos. Se pueden arrastrar,
      añadir (doble clic), quitar y escuchar antes de decidir.
   3. Detalles: nombre, nivel, categoría, descripción y fases. */
(()=>{
Object.assign(I,{x:'<path d="M6 6l12 12M18 6 6 18"/>',play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',corte:'<path d="M12 3v18M5 8l-3 4 3 4M19 8l3 4-3 4"/>'});
const CR={paso:1,items:[],sel:0,obj:null,nf:0,nombre:'',nivel:'',cat:'',desc:'',fasesModo:'auto'};
window.CREAR=CR;CR._t={}; // ganchos para pruebas
const FUENTES=[['YouTube','Vídeos y listas de reproducción'],['GitHub','Repositorios públicos con texto e imágenes (.md)'],['Tu ordenador','MP4, M4V o WebM']];
const fmt=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const objetivo=()=>CR.obj||CFG.tramo||10;
const P=window.PARTICION;
let uid=0;

/* ----- fuentes ----- */
function tipoEnlace(u){if(idYT(u))return'yt';return repoGH(u)?'gh':null}
// github.com/dueño/repositorio[/tree/rama/carpeta]
function repoGH(u){try{const x=new URL(u.startsWith('http')?u:'https://'+u);if(x.hostname!=='github.com')return null;const p=x.pathname.split('/').filter(Boolean);
 if(p.length<2||!/^[\w.-]+$/.test(p[0])||!/^[\w.-]+$/.test(p[1]))return null;return{o:p[0],r:p[1].replace(/\.git$/,''),rama:p[2]==='tree'?p[3]:null,dir:p[2]==='tree'?p.slice(4).join('/'):''}}catch(e){return null}}
const GH='https://api.github.com/repos/',RAW='https://raw.githubusercontent.com/';
async function leerRepo(it){const g=repoGH(it.u),q=await fetch(GH+g.o+'/'+g.r,{headers:{Accept:'application/vnd.github+json'}});
 if(q.status===404)throw new Error('El repositorio no existe o es privado');if(!q.ok)throw new Error('GitHub no responde ahora mismo (prueba en un rato)');
 const info=await q.json();if(info.private)throw new Error('Solo se pueden usar repositorios públicos');const rama=g.rama||info.default_branch;
 const t=await fetch(GH+g.o+'/'+g.r+'/git/trees/'+encodeURIComponent(rama)+'?recursive=1');if(!t.ok)throw new Error('No se pudo leer el repositorio');const tree=(await t.json()).tree||[];
 const pre=g.dir?g.dir.replace(/\/$/,'')+'/':'';
 let mds=tree.filter(x=>x.type==='blob'&&/\.(md|markdown)$/i.test(x.path)&&x.path.startsWith(pre)&&x.size<300000&&!/(^|\/)(license|licence|code_of_conduct|contributing|security|changelog)[^/]*$/i.test(x.path));
 if(!pre)mds=mds.filter(x=>!/(^|\/)readme[-_.][a-z]{2}([-_][a-z]{2,4})?\.(md|markdown)$/i.test(x.path));
 mds.sort((a,b)=>{const ra=/readme/i.test(a.path)?0:1,rb=/readme/i.test(b.path)?0:1;return ra-rb||a.path.split('/').length-b.path.split('/').length||a.path.localeCompare(b.path,'es',{numeric:true})});
 if(!mds.length)throw new Error('El repositorio no tiene archivos de texto (.md)');mds=mds.slice(0,60);
 Object.assign(it,{t:info.name,autor:info.owner&&info.owner.login,autorUrl:'https://github.com/'+g.o,fuente:'GitHub'+(info.license&&info.license.spdx_id&&info.license.spdx_id!=='NOASSERTION'?' · '+info.license.spdx_id:' · sin licencia indicada'),
  lic:info.license&&info.license.spdx_id||'',thumb:'',videos:[],docs:mds.map(x=>({path:x.path,t:tituloDoc(x.path)})),gh:{o:g.o,r:g.r,rama}})}
const tituloDoc=p=>{const n=p.split('/').pop().replace(/\.(md|markdown)$/i,'');return/^readme$/i.test(n)?(p.includes('/')?p.split('/').slice(-2,-1)[0]:'Introducción'):n.replace(/^\d+[-_. ]*/,'').replace(/[-_]+/g,' ').replace(/^./,c=>c.toUpperCase())||n};
// descarga el texto y convierte las imágenes relativas en direcciones de raw.githubusercontent.com
async function bajarDoc(it,d){const base=RAW+it.gh.o+'/'+it.gh.r+'/'+it.gh.rama+'/',dir=d.path.includes('/')?d.path.slice(0,d.path.lastIndexOf('/')+1):'';
 const r=await fetch(base+d.path.split('/').map(encodeURIComponent).join('/'));if(!r.ok)throw 0;let md=await r.text();
 const abs=u=>{if(/^https:\/\/raw\.githubusercontent\.com\//.test(u))return u;const m=u.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:blob|raw)\/(.+)$/);if(m)return RAW+m[1]+'/'+m[2]+'/'+m[3];if(/^[a-z]+:/i.test(u)||u.startsWith('//'))return null;
  const parts=(u.startsWith('/')?u.slice(1):dir+u).split('/'),out=[];for(const x of parts){if(x==='..')out.pop();else if(x&&x!=='.')out.push(x)}return base+out.join('/')};
 md=md.replace(/<img[^>]*src=["']([^"']+)["'][^>]*>/gi,(m,u)=>{const a=abs(u);return a?`![](${a})`:''}).replace(/!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g,(m,t,u)=>{const a=abs(u);return a?`![${t}](${a})`:t}).replace(/<[^>]+>/g,'');
 return md.slice(0,120000)}
function anadirEnlaces(txt){const ls=txt.split(/[\n\s]+/).map(x=>x.trim()).filter(Boolean);let n=0;
 for(const u of ls){if(CR.items.some(i=>i.u===u))continue;const t=tipoEnlace(u);if(!t){toast('Solo se admiten enlaces de YouTube o repositorios públicos de GitHub');continue}
  const it={k:++uid,u,tipo:t,e:'wait',m:'Comprobando…',videos:[]};CR.items.push(it);n++;comprobarItem(it)}
 if(n)pintar();return n}
async function comprobarItem(it){
 try{
  if(it.tipo==='gh'){await leerRepo(it);it.e='ok';it.m=it.docs.length+(it.docs.length===1?' lección de lectura':' lecciones de lectura');if(S.v==='crear')pintar();return}
  if(it.tipo==='yt'){const r=idYT(it.u);if(!r||r.tipo==='v'&&!/^[\w-]{11}$/.test(r.id))throw new Error('El enlace de YouTube está incompleto');
   if(!NS)throw new Error('Se comprobará en la app de escritorio');
   if(r.tipo==='v'){const x=await NS.video(r.id);if(x.estado!=='ok')throw new Error(x.motivo||'No disponible');
    Object.assign(it,{t:x.t,autor:x.autor,fuente:'YouTube',thumb:`https://i.ytimg.com/vi/${r.id}/mqdefault.jpg`,videos:[nuevoVideo({t:x.t,dur:x.dur,caps:x.caps,vid:r.id})]})}
   else{const x=await NS.lista(r.id);if(x.estado!=='ok')throw new Error(x.motivo||'No disponible');
    Object.assign(it,{t:x.titulo||'Lista de YouTube',autor:x.autor,fuente:'YouTube · lista',thumb:`https://i.ytimg.com/vi/${x.videos[0].id}/mqdefault.jpg`,videos:x.videos.filter(v=>v.dur>0).map(v=>nuevoVideo({t:v.t,dur:v.dur,caps:null,vid:v.id}))})}}
  else{throw new Error('Solo se admiten enlaces de YouTube o repositorios de GitHub');const x=await NS.fuente(it.u);if(!x||x.estado!=='ok')throw new Error(x&&x.motivo||'No disponible');
   const nom={archive:'Internet Archive',commons:'Wikimedia Commons',peertube:'PeerTube',vimeo:'Vimeo',directo:'Enlace directo'}[x.fuente]||x.fuente;
   Object.assign(it,{t:x.titulo,autor:x.autor,fuente:nom+(x.licencia?' · '+x.licencia:''),thumb:x.fuente==='archive'?`https://archive.org/services/img/${encodeURIComponent(x.id)}`:'',
    videos:x.videos.map(v=>nuevoVideo({t:v.t,dur:v.dur,caps:v.caps||[],url:v.url,vimeo:v.vimeo,hash:v.hash}))})}
  it.e='ok';it.m=resumen(it);it.videos.forEach(analizar)}
 catch(err){it.e='mal';it.m=err.message||'No disponible'}
 if(S.v==='crear')pintar()}
function anadirArchivos(fs){for(const f of fs){const it={k:++uid,u:'archivo:'+f.ruta,tipo:'archivo',e:'ok',t:f.nombre,autor:'Tu ordenador',fuente:'Archivo del ordenador',videos:[nuevoVideo({t:f.nombre.replace(/\.[^.]+$/,''),dur:0,caps:[],archivo:f.ruta})]};
 CR.items.push(it);it.m=resumen(it);it.videos.forEach(analizar)}pintar()}
const resumen=it=>{const d=it.videos.reduce((a,v)=>a+(v.dur||0),0);return(it.videos.length>1?it.videos.length+' vídeos · ':'')+(d?hm(Math.round(d/60)):'duración al analizar')};
function nuevoVideo(o){return{k:++uid,...o,caps:o.caps||null,esc:null,estado:'pendiente',cortes:null,titulos:{},editado:false}}

/* ----- análisis: capítulos + escenas (+ silencios en archivos) ----- */
const cola=[];let activos=0;
function analizar(v){cola.push(v);bombear()}
function bombear(){while(activos<2&&cola.length){const v=cola.shift();activos++;analizarUno(v).finally(()=>{activos--;bombear();if(S.v==='crear')refrescar()})}}
const srcArchivo=v=>v.archivo?'/video?p='+encodeURIComponent(v.archivo):v.url?'/remoto?u='+encodeURIComponent(v.url):null;
async function analizarUno(v){v.estado='analizando';refrescar();
 try{
  if(v.vid){if(!v.caps||!v.dur){const x=await NS.video(v.vid);if(x.estado==='ok'){v.caps=x.caps;v.dur=x.dur||v.dur}}
   // vídeos cortos de una lista no necesitan análisis de escenas
   if(v.dur>objetivo()*60*1.4)v.esc=await NS.escenas(v.vid).catch(()=>null)}
  else if(v.vimeo){/* Vimeo no da acceso a fotogramas: capítulos no disponibles, cortes regulares */}
  else{const src=srcArchivo(v);if(!v.dur)v.dur=await duracion(src);
   if(v.dur>objetivo()*60*1.4){v.prog=0;v.esc=await P.escenasVideo(src,v.dur,p=>{v.prog=p;refrescar()}).catch(()=>null)}}
  recalcular(v);
  if((v.archivo||v.url)&&v.cortes.length>1){v.estado='afinando';refrescar();const src=srcArchivo(v);
   const auto=v.cortes.slice(1).filter(c=>c.auto).map(c=>c.a),fin=await P.afinarAudio(src,auto).catch(()=>auto);
   if(!v.editado){let j=0;v.cortes.forEach((c,i)=>{if(i&&c.auto)c.a=fin[j++]??c.a});v.silencio=true}}
  v.estado='listo'}
 catch(e){if(!v.cortes)recalcular(v);v.estado='listo'}}
const duracion=src=>new Promise(ok=>{const x=document.createElement('video');x.preload='metadata';x.onloadedmetadata=()=>ok(Math.round(x.duration)||0);x.onerror=()=>ok(0);setTimeout(()=>ok(0),15000);x.src=src});
// convierte el resultado de la partición en cortes editables: [{a, t, cap, auto}]
function recalcular(v,forzar){if(v.editado&&!forzar)return;
 const ls=P.lecciones({dur:v.dur||600,caps:v.caps||[],escenas:v.esc},{objetivo:objetivo(),titulo:v.t,parte:'Parte'});
 v.cortes=ls.map(l=>({a:l.a,t:ls.length===1?v.t:l.t,auto:!!l.auto,cap:!l.auto}));v.editado=false}
CR._t.recalcular=(...a)=>recalcular(...a);
const lecDe=v=>(v.cortes||[{a:0,t:v.t}]).map((c,i,arr)=>({t:c.t,a:Math.round(c.a),b:Math.round(i+1<arr.length?arr[i+1].a:v.dur),auto:c.auto}));
const todosVideos=()=>CR.items.filter(i=>i.e==='ok').flatMap(i=>i.videos);
const repos=()=>CR.items.filter(i=>i.e==='ok'&&i.docs);const hayAlgo=()=>todosVideos().length+repos().reduce((a,i)=>a+i.docs.length,0)>0;

/* ----- vistas ----- */
const pasoBtn=(n,t)=>`<button class="cr-paso ${CR.paso===n?'on':''} ${CR.paso>n?'hecho':''}" data-cr="paso" data-n="${n}" ${n>1&&!hayAlgo()?'disabled':''}><i>${CR.paso>n?ic('check'):n}</i>${t}</button>`;
V.crear=()=>{const add=S.addTo!=null;
 return`<div class="wrap cr"><div class="head"><div><h1>${add?'Añadir vídeos a '+esc(MIOS[S.addTo].t):'Crear curso'}</h1><p>${['','Añade vídeos de YouTube, repositorios de GitHub o vídeos de tu ordenador.','Revisa dónde empieza y acaba cada lección.','Ponle nombre y organízalo en fases.'][CR.paso]}</p></div>
 <div class="cr-pasos">${pasoBtn(1,'Contenido')}<span></span>${pasoBtn(2,'Lecciones')}<span></span>${pasoBtn(3,add?'Añadir':'Detalles')}</div></div>
 ${CR.paso===1?paso1():CR.paso===2?paso2():paso3()}</div>`};

function paso1(){const its=CR.items,n=todosVideos().length,nd=repos().reduce((a,i)=>a+i.docs.length,0);
 return`<div class="cr-1"><div class="panel">
  <label class="cr-lbl" for="crUrl">Pega un enlace</label>
  <div class="cr-in"><input id="crUrl" placeholder="youtube.com/watch?v=…  ·  github.com/usuario/repositorio" autocomplete="off" spellcheck="false"><button class="btn pri" data-cr="anadir">Añadir</button></div>
  <div class="cr-o"><span>o</span></div>
  <button class="drop" data-cr="archivos" style="width:100%;text-align:left">${ic('subir')}<span><b style="color:var(--tx)">Elegir vídeos del ordenador</b><br><small>MP4, M4V o WebM · se quedan en tu equipo</small></span></button>
  ${its.length?`<div class="cr-lista">${its.map(tarjeta).join('')}</div>`:''}
  <div class="cr-pie"><span>${n||nd?[n?`<b>${n} ${n===1?'vídeo':'vídeos'}</b> · ${hm(Math.round(todosVideos().reduce((a,v)=>a+(v.dur||0),0)/60))}`:'',nd?`<b>${nd} ${nd===1?'lección':'lecciones'} de lectura</b>`:''].filter(Boolean).join(' · '):'Aún no has añadido contenido'}</span><button class="btn pri" data-cr="paso" data-n="${n?2:3}" ${n||nd?'':'disabled'}>Siguiente: revisar lecciones</button></div></div>
  <div class="panel cr-ayuda"><span class="kicker">Fuentes compatibles</span><ul>${FUENTES.map(([a,b])=>`<li><b>${a}</b><small>${b}</small></li>`).join('')}</ul>
  <p class="nota">De YouTube, NextStep lee los capítulos del autor y busca los cambios de escena para cortar cada lección en un buen momento. De GitHub, cada archivo .md es una lección de lectura con sus imágenes. Usa solo contenido que tengas derecho a usar.</p></div></div>`}
function tarjeta(it){const st=it.e==='ok'?(it.videos.some(v=>v.estado!=='listo')?`<span class="cr-chip an">${it.videos.filter(v=>v.estado==='listo').length}/${it.videos.length} analizados</span>`:'<span class="cr-chip ok">Listo</span>'):it.e==='mal'?'<span class="cr-chip mal">Problema</span>':'<span class="cr-chip an">Comprobando</span>';
 return`<div class="cr-it ${it.e}"><div class="cr-th"${it.thumb?` style="background-image:url('${esc(it.thumb)}')"`:''}>${it.thumb?'':ic(it.tipo==='archivo'?'subir':'globo')}</div>
 <div class="cr-tx"><b>${esc(it.t||it.u)}</b><small>${esc([it.fuente,it.autor].filter(Boolean).join(' · '))}</small><small class="${it.e==='mal'?'err':''}">${esc(it.m||'')}</small></div>${st}
 <button class="ico-b" data-cr="quitar" data-k="${it.k}" title="Quitar">${ic('x')}</button></div>`}

function paso2(){const vs=todosVideos();if(!vs.length){CR.paso=3;return paso3()}if(CR.sel>=vs.length)CR.sel=0;const v=vs[CR.sel];const ls=lecDe(v),total=vs.reduce((a,x)=>a+lecDe(x).length,0);
 return`<div class="cr-2"><div class="cr-barra panel"><div><b>${total} lecciones</b><small>${vs.length} ${vs.length===1?'vídeo':'vídeos'} · ${hm(Math.round(vs.reduce((a,x)=>a+(x.dur||0),0)/60))}</small></div>
  <div class="cr-dur"><span>Duración de cada lección</span><div class="seg">${[5,8,10,15,20].map(m=>`<button class="${objetivo()===m?'on':''}" data-cr="obj" data-m="${m}">${m} min</button>`).join('')}</div></div>
  <button class="btn pri" data-cr="paso" data-n="3">Siguiente</button></div>
 <div class="cr-cols">${vs.length>1?`<div class="panel cr-vids">${vs.map((x,i)=>`<button class="${i===CR.sel?'on':''}" data-cr="sel" data-i="${i}"><b>${esc(x.t)}</b><small>${x.dur?fmt(x.dur):'…'} · ${lecDe(x).length} ${lecDe(x).length===1?'lección':'lecciones'}${x.estado!=='listo'?' · analizando':''}</small></button>`).join('')}</div>`:''}
 <div class="panel cr-ed" id="crEd">${editor(v,ls)}</div></div></div>`}
function editor(v,ls){const D=v.dur||1,est={analizando:v.prog!=null?`Analizando escenas… ${Math.round((v.prog||0)*100)}%`:'Analizando el vídeo…',afinando:'Ajustando cortes al silencio…',pendiente:'En cola…'}[v.estado];
 const caps=(v.caps||[]).map(c=>`<i class="cr-cap" style="left:${c.a/D*100}%" title="Capítulo: ${esc(c.t)}"></i>`).join('');
 const sc=v.esc&&v.esc.sc?v.esc.sc:null;let spark='';
 if(sc){const n=Math.min(300,sc.length),paso=sc.length/n;let pts='';for(let i=0;i<n;i++){let m=0;for(let k=Math.floor(i*paso);k<Math.max(Math.floor(i*paso)+1,Math.ceil((i+1)*paso));k++)m=Math.max(m,sc[k]||0);pts+=`${(i/(n-1)*100).toFixed(2)},${(22-m*10).toFixed(1)} `}
  spark=`<svg class="cr-spark" viewBox="0 0 100 22" preserveAspectRatio="none"><polyline points="${pts}"/></svg>`}
 return`<div class="cr-ed-h"><div><b>${esc(v.t)}</b><small>${v.dur?fmt(v.dur):''}${v.caps&&v.caps.length?' · '+v.caps.length+' capítulos del autor':''}${v.silencio?' · cortes ajustados al silencio':''}</small></div>${est?`<span class="cr-chip an">${est}</span>`:`<button class="btn sm ghost" data-cr="reset" title="Vuelve a los cortes automáticos">Restablecer cortes</button>`}</div>
 <div class="cr-prev" id="crPrev"><div class="cr-prev-in"><span>${ic('play')}Elige una lección o un corte para verlo aquí</span></div></div>
 <div class="cr-tl" id="crTl" data-dur="${D}">
  <div class="cr-segs">${ls.map((l,i)=>`<div class="cr-seg ${i%2?'b':''}" style="left:${l.a/D*100}%;width:${(l.b-l.a)/D*100}%" data-cr="ver" data-i="${i}" title="${esc(l.t)} · ${fmt(l.b-l.a)}"><span>${i+1}</span></div>`).join('')}</div>
  ${caps}${ls.slice(1).map((l,i)=>`<div class="cr-cut ${l.auto?'':'cap'}" style="left:${l.a/D*100}%" data-cut="${i+1}" title="Arrastra para mover · ${fmt(l.a)}"><i></i></div>`).join('')}
  ${spark}<div class="cr-hover" id="crHov"></div></div>
 <div class="cr-esc"><span>${fmt(0)}</span><small>Doble clic en la barra para añadir un corte${sc?' · la línea muestra los cambios de escena':''}</small><span>${fmt(D)}</span></div>
 <ol class="cr-ls">${ls.map((l,i)=>`<li><span class="n">${i+1}</span><input value="${esc(l.t)}" data-crt="${i}" aria-label="Título de la lección ${i+1}"><small>${fmt(l.a)} – ${fmt(l.b)} · ${hm(Math.max(1,Math.round((l.b-l.a)/60)))}</small>
  <button class="ico-b" data-cr="ver" data-i="${i}" title="Ver el principio">${ic('play')}</button>${i?`<button class="ico-b" data-cr="oir" data-i="${i}" title="Ver el corte: 5 s antes y después">${ic('corte')}</button><button class="ico-b" data-cr="unir" data-i="${i}" title="Unir con la anterior">${ic('unir')}</button>`:''}${l.b-l.a>=240?`<button class="ico-b" data-cr="partir" data-i="${i}" title="Partir en dos">${ic('tijera')}</button>`:''}</li>`).join('')}</ol>`}

function paso3(){const vs=todosVideos(),lec=fasesPropuestas().flatMap(f=>f.lec),add=S.addTo!=null;
 const cats=[...new Set(CATALOGO.map(c=>c.cat).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));const f=fasesPropuestas();
 if(!CR.nombre)CR.nombre=(CR.items.find(i=>i.e==='ok')||{}).t||'';
 return`<div class="cr-3"><div class="panel">
 ${add?'':`<div class="campo"><label for="crNom">Nombre del curso</label><input id="crNom" value="${esc(CR.nombre)}" placeholder="Ej.: Python desde cero" maxlength="90"></div>
 <div class="campo"><label for="crDesc">Descripción <small style="color:var(--fa)">(opcional)</small></label><textarea id="crDesc" rows="3" maxlength="600" placeholder="Qué aprenderá quien haga el curso">${esc(CR.desc)}</textarea></div>
 <div class="campo"><label>Nivel</label><div class="seg" style="align-self:flex-start">${NIVELES.map(n=>`<button class="${(CR.nivel||'Principiante')===n?'on':''}" data-cr="niv" data-n="${n}">${n}</button>`).join('')}</div></div>
 <div class="campo"><label for="crCat">Categoría</label><select id="crCat" class="inp"><option value="Mío">Sin categoría</option>${cats.map(c=>`<option ${CR.cat===c?'selected':''}>${esc(c)}</option>`).join('')}</select></div>`}
 ${add?'':`<div class="campo"><label for="crInteg">Práctica con ejercicios</label><select id="crInteg" class="inp"><option value="">Automática (según el nombre y la categoría)</option>${INTEGRACIONES.lista.map(x=>`<option value="${x.id}" ${CR.integ===x.id?'selected':''}>${esc(x.n)}</option>`).join('')}<option value="no" ${CR.integ==='no'?'selected':''}>Sin práctica</option></select><small class="nota">Con práctica, cada lección trae de 5 a 10 ejercicios de su tema que hay que acertar para pasar a la siguiente.</small></div>`}
 <div class="campo"><label>Fases</label><div class="cr-fm"><div class="seg">${vs.length>1?`<button class="${CR.fasesModo==='video'?'on':''}" data-cr="fm" data-m="video">Una por vídeo</button>`:''}<button class="${CR.fasesModo==='auto'?'on':''}" data-cr="fm" data-m="auto">Automático</button><button class="${CR.fasesModo==='n'?'on':''}" data-cr="fm" data-m="n">Elegir número</button></div>
 ${CR.fasesModo==='n'?`<div class="cr-num"><button class="btn sm" data-cr="nf" data-d="-1">−</button><b>${CR.nf||3}</b><button class="btn sm" data-cr="nf" data-d="1">+</button></div>`:''}</div></div>
 <div class="cr-pie"><button class="btn ghost" data-cr="paso" data-n="${todosVideos().length?2:1}">Atrás</button></div><label class="cr-term"><input type="checkbox" id="crTerm"><span>He leído y acepto los <button type="button" class="enlace" data-a="terminos">términos de uso</button>: confirmo que tengo derecho a usar este contenido y que soy responsable de él.</span></label><div class="cr-pie" style="margin-top:10px"><span></span><button class="btn ok" data-cr="crear">${add?'Añadir '+lec.length+' lecciones':'Crear curso'}</button></div></div>
 <div class="panel cr-res"><span class="kicker">Vista previa</span><h3>${esc(add?MIOS[S.addTo].t:CR.nombre||'Tu curso')}</h3><p class="nota" style="margin:4px 0 14px">${f.length} ${f.length===1?'fase':'fases'} · ${lec.length} lecciones · ${hm(Math.round(lec.reduce((a,l)=>a+l.b-l.a,0)/60))}</p>
 ${f.map((x,i)=>`<div class="cr-f"><span class="pt" style="background:${fc(i)[0]}"></span><input value="${esc(x.t)}" data-crf="${i}" aria-label="Nombre de la fase ${i+1}"><small>${x.lec.length} lecciones · ${hm(x.lec.reduce((a,l)=>a+l.dur,0))}</small></div><ol class="cr-fl">${x.lec.map(l=>`<li>${esc(l.t)}<small>${l.dur} min</small></li>`).join('')}</ol>`).join('')}<p class="nota" style="margin-top:12px">Puedes renombrar las fases aquí. Después podrás mover lecciones entre fases en Editar curso.</p></div></div>`}

// fases: por vídeo, automático (capítulos agrupados por duración, 3-6 fases) o número fijo
function fasesPropuestas(){const vs=todosVideos();let fases;
 if(CR.fasesModo==='video'&&vs.length>1)fases=vs.map(v=>({t:v.t.slice(0,60),lec:lecDe(v).map(l=>leccion(v,l))}));
 else{const lec=vs.flatMap(v=>lecDe(v).map(l=>leccion(v,l)));lec.forEach(conDur);const tot=lec.reduce((a,l)=>a+l.dur,0);
  const n=CR.fasesModo==='n'?(CR.nf||3):Math.max(1,Math.min(6,Math.max(Math.round(tot/40),Math.round(lec.length/5)),Math.ceil(lec.length/3)));fases=repartir(lec,n);
  fases.forEach((f,i)=>{const t=f.lec[0].t.replace(/ \(\d+\/\d+\)$/,'').replace(/^Parte \d+$/,'');f.t=t&&n>1?`${i+1}. ${t.slice(0,50)}`:`Fase ${i+1}`})}
 if(!vs.length)fases=[];
 repos().forEach(it=>fases.push({t:it.t.slice(0,60),lec:it.docs.map(d=>({t:d.t.slice(0,90),texto:null,gh:{...it.gh,path:d.path},a:0,b:300,dur:5}))}));
 (CR.fasesT||[]).forEach((t,i)=>{if(t&&fases[i])fases[i].t=t});fases.forEach(f=>f.lec.forEach(l=>{if(!l.gh)conDur(l)}));return fases}
function leccion(v,l){const o={t:(v.titulos[l.a]||l.t).slice(0,90),a:l.a,b:l.b};if(l.auto)o.auto=1;
 if(v.vid)o.vid=v.vid;else if(v.vimeo){o.vimeo=v.vimeo;if(v.hash)o.hash=v.hash}else if(v.url)o.url=v.url;else if(v.archivo)o.archivo=v.archivo;return o}

async function crear(){const ok=$('#crTerm');if(!ok||!ok.checked){toast('Acepta los términos de uso para continuar');ok&&ok.closest('.cr-term').classList.add('aviso');return}
 st.set('terminos',{v:TERMINOS_V,fecha:new Date().toISOString()});
 const f=fasesPropuestas(),lec=f.flatMap(x=>x.lec);if(!lec.length)return toast('No hay lecciones');
 const docs=lec.filter(l=>l.gh);if(docs.length){const btn=document.querySelector('[data-cr=crear]');if(btn){btn.disabled=true;btn.textContent='Descargando textos…'}
  for(const l of docs){const it=repos().find(i=>i.gh.o===l.gh.o&&i.gh.r===l.gh.r);try{l.texto=await bajarDoc(it,{path:l.gh.path})}catch(e){l.texto='No se pudo descargar este archivo. Ábrelo en GitHub: https://github.com/'+l.gh.o+'/'+l.gh.r}
   const pal=l.texto.split(/\s+/).length;l.dur=Math.max(3,Math.round(pal/170));l.b=l.dur*60;l.fuente='https://github.com/'+l.gh.o+'/'+l.gh.r+'/blob/'+l.gh.rama+'/'+l.gh.path}}
 // los textos muy largos se parten por sus apartados (##) para que cada lección sea manejable
 f.forEach(fa=>{fa.lec=fa.lec.flatMap(l=>{if(!l.gh)return[l];const partes=l.texto.split(/\n(?=## )/);if(partes.length<3||l.texto.split(/\s+/).length<1200)return[l];
  return partes.filter(x=>x.trim()).map((x,k)=>{const t=k?x.match(/^## (.+)/)[1].replace(/[*`#]/g,'').trim():l.t,pal=x.split(/\s+/).length,dur=Math.max(2,Math.round(pal/170));return{...l,t:t.slice(0,90),texto:x.trim(),dur,a:0,b:dur*60}})})});lec.length=0;lec.push(...f.flatMap(x=>x.lec));
 if(S.addTo!=null){const c=MIOS[S.addTo];c.fases.push(...f.map(x=>({...x,t:x.t||'Nuevos vídeos'})));c.dur=(c.dur||0)+lec.reduce((a,l)=>a+l.b-l.a,0);guardar();toast(lec.length+' lecciones añadidas');const i=S.addTo;reiniciar();return ir('editar',{c:i,addTo:null})}
 const nom=(CR.nombre||'').trim()||'Mi curso',v0=todosVideos()[0]||{};
 const it0=CR.items.find(i=>i.e==='ok')||{};const c={id:'u'+Date.now(),t:nom.slice(0,90),cat:CR.cat||'Mío',lang:'es',autor:it0.autor||st.get('nombre','')||'Tú',...(it0.autorUrl?{autorUrl:it0.autorUrl,autorRed:'GitHub'}:{}),...(it0.lic?{lic:it0.lic}:{}),nivel:NIVELES.includes(CR.nivel)?CR.nivel:'Principiante',propio:true,
  vid:v0.vid||null,dur:lec.reduce((a,l)=>a+(l.b-l.a),0),temas:[],desc:(CR.desc||'').trim().slice(0,600),fases:f,prog:[],vis:Date.now()};
 const ig=($('#crInteg')||{}).value??CR.integ;if(ig)c.integ=ig;
 f.forEach(fa=>fa.lec.forEach(l=>{if(l.texto!=null&&!(l.ej||[]).length)l.ej=ejerciciosDeTexto(l.texto,c)}));
 if(!c.vid&&v0.url&&v0.url.includes('archive.org/download/'))c.img=`https://archive.org/services/img/${encodeURIComponent(v0.url.split('/')[4])}`;
 MIOS.push(c);guardar();reiniciar();toast('Curso creado');abrirCurso(MIOS.length-1)}
function reiniciar(){Object.assign(CR,{paso:1,items:[],sel:0,obj:null,nf:0,nombre:'',nivel:'',cat:'',desc:'',fasesModo:'auto',fasesT:null,integ:''})}
/* Ejercicios automáticos para las lecciones de texto (sin IA), hechos con lo que dice cada lección:
   - completar: frases con un término en **negrita** o en `código` (se quita y hay que escribirlo);
   - ordenar: listas numeradas de pasos (se barajan).
   Entre 5 y 10 por lección cuando el texto da para ello; si no, los que salgan (nunca se inventan). */
function ejerciciosDeTexto(texto,c){const ej=[],usados=new Set();let enCod=false;const cod=/program|c[oó]digo|python|javascript|sql|html|css|git|linux|terminal/i.test(c.t+' '+(c.cat||''));
 const lineas=texto.split('\n');
 for(const raw of lineas){if(ej.length>=10)break;if(/^```/.test(raw)){enCod=!enCod;continue}if(enCod||/^\s*(\||#|>|!|<)/.test(raw))continue;
  const linea=raw.replace(/^\s*([-*+] |\d+\. )/,'').trim(),m=/\*\*([^*]{2,40})\*\*|`([^`]{2,30})`/.exec(linea);if(!m)continue;
  const pal=linea.replace(/[*`]/g,'').split(/\s+/).length;if(pal<6||pal>45||/:$/.test(linea))continue;
  const term=(m[1]||m[2]).trim();if(/[\[\]|]/.test(term)||term.split(/\s+/).length>4)continue;
  const txt=(linea.slice(0,m.index)+'[['+term+']]'+linea.slice(m.index+m[0].length)).replace(/\*\*([^*]+)\*\*/g,'$1').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1');
  if(usados.has(term.toLowerCase()))continue;usados.add(term.toLowerCase());ej.push({tipo:'huecos',p:'Completa con el término de la lección',txt,auto:1,...(cod&&m[2]?{cod:true}:{})})}
 // listas numeradas de 3 a 6 pasos -> ordenar
 let lista=[];const fin=()=>{if(lista.length>=3&&lista.length<=6&&ej.length<10)ej.push({tipo:'ordenar',p:'Ordena los pasos como en la lección',items:lista.map(x=>x.replace(/[*`]/g,'').slice(0,120)),auto:1});lista=[]};
 for(const raw of lineas){const m=/^\s*\d+\.\s+(.+)/.exec(raw);if(m)lista.push(m[1].trim());else if(raw.trim())fin()}fin();
 return ej.slice(0,10)}

/* ----- vista previa de un tramo ----- */
let PV=null;
async function verTramo(v,a,b){const box=$('#crPrev');if(!box)return;if(PV&&PV.parar)PV.parar();box.innerHTML='<div class="cr-prev-in"><span>Cargando…</span></div>';
 if(v.vid){try{await ytApi()}catch(e){box.innerHTML='<div class="cr-prev-in"><span>No se pudo cargar YouTube</span></div>';return}
  const d=document.createElement('div');box.innerHTML='';box.append(d);const p=new YT.Player(d,{videoId:v.vid,playerVars:{start:Math.floor(a),end:Math.ceil(b),autoplay:1,rel:0,modestbranding:1,playsinline:1},events:{onReady:e=>{e.target.setPlaybackRate(1);e.target.playVideo()}}});
  PV={parar:()=>{try{p.destroy()}catch(e){}}}}
 else if(v.vimeo){box.innerHTML=`<iframe allow="autoplay" src="https://player.vimeo.com/video/${encodeURIComponent(v.vimeo)}?${v.hash?'h='+encodeURIComponent(v.hash)+'&':''}autoplay=1&dnt=1#t=${Math.floor(a)}s"></iframe>`;PV=null}
 else{const x=document.createElement('video');x.controls=true;x.autoplay=true;x.src=v.archivo?'/video?p='+encodeURIComponent(v.archivo):v.url;box.innerHTML='';box.append(x);
  x.onloadedmetadata=()=>{x.currentTime=a};x.ontimeupdate=()=>{if(x.currentTime>=b)x.pause()};PV={parar:()=>{x.pause();x.removeAttribute('src');x.load()}}}}

/* ----- refresco sin perder el foco ni la vista previa ----- */
function refrescar(){if(S.v!=='crear')return;
 if(CR.paso===1){const l=document.querySelector('.cr-lista');if(l)l.innerHTML=CR.items.map(tarjeta).join('');return}
 if(CR.paso===2){const vs=todosVideos(),v=vs[CR.sel];if(!v)return;const ed=$('#crEd');if(!ed)return;
  if(document.activeElement&&document.activeElement.matches('[data-crt]'))return;
  const prev=$('#crPrev');ed.innerHTML=editor(v,lecDe(v));if(prev&&prev.querySelector('iframe,video'))$('#crPrev').replaceWith(prev);
  const lv=document.querySelector('.cr-vids');if(lv)lv.innerHTML=vs.map((x,i)=>`<button class="${i===CR.sel?'on':''}" data-cr="sel" data-i="${i}"><b>${esc(x.t)}</b><small>${x.dur?fmt(x.dur):'…'} · ${lecDe(x).length} ${lecDe(x).length===1?'lección':'lecciones'}${x.estado!=='listo'?' · analizando':''}</small></button>`).join('');
  const b=document.querySelector('.cr-barra b');if(b)b.textContent=vs.reduce((a,x)=>a+lecDe(x).length,0)+' lecciones'}}

/* ----- eventos ----- */
const vAct=()=>todosVideos()[CR.sel];
document.addEventListener('click',e=>{const b=e.target.closest('[data-cr]');if(!b||b.disabled||S.v!=='crear')return;const a=b.dataset.cr,v=vAct();
 if(a==='anadir'){const i=$('#crUrl');if(i&&i.value.trim()){if(anadirEnlaces(i.value))i.value=''}else toast('Pega primero un enlace')}
 else if(a==='archivos'){if(!NS)return toast('Disponible en la app de escritorio');NS.elegirMP4().then(fs=>fs&&fs.length&&anadirArchivos(fs))}
 else if(a==='quitar'){CR.items=CR.items.filter(i=>i.k!==+b.dataset.k);pintar()}
 else if(a==='paso'){const n=+b.dataset.n;if(n>1&&!hayAlgo())return;guardarTitulos();if(PV&&PV.parar)PV.parar();CR.paso=n;pintar()}
 else if(a==='sel'){guardarTitulos();if(PV&&PV.parar)PV.parar();CR.sel=+b.dataset.i;pintar()}
 else if(a==='obj'){CR.obj=+b.dataset.m;todosVideos().forEach(x=>{if(!x.editado)recalcular(x)});pintar()}
 else if(a==='reset'){recalcular(v,true);v.titulos={};pintar()}
 else if(a==='ver'){const l=lecDe(v)[+b.dataset.i];verTramo(v,l.a,l.b)}
 else if(a==='oir'){const l=lecDe(v)[+b.dataset.i];verTramo(v,Math.max(0,l.a-5),l.a+5)}
 else if(a==='unir'){guardarTitulos();const i=+b.dataset.i;v.cortes.splice(i,1);v.editado=true;pintar()}
 else if(a==='partir'){guardarTitulos();const i=+b.dataset.i,l=lecDe(v)[i],m=Math.round((l.a+l.b)/2);v.cortes.splice(i+1,0,{a:m,t:l.t.replace(/ \(\d+\/\d+\)$/,'')+' (2)',auto:true});v.editado=true;pintar()}
 else if(a==='niv'){CR.nivel=b.dataset.n;leer3();pintar()}
 else if(a==='fm'){leer3();CR.fasesModo=b.dataset.m;CR.fasesT=null;pintar()}
 else if(a==='nf'){leer3();CR.nf=Math.max(1,Math.min(12,(CR.nf||3)+ +b.dataset.d));CR.fasesT=null;pintar()}
 else if(a==='crear'){leer3();crear()}});
function guardarTitulos(){const v=vAct();if(!v||!v.cortes)return;document.querySelectorAll('[data-crt]').forEach(inp=>{const i=+inp.dataset.crt,t=inp.value.trim();if(t&&v.cortes[i])v.cortes[i].t=t.slice(0,90)})}
function leer3(){const n=$('#crNom'),d=$('#crDesc'),c=$('#crCat');if(n)CR.nombre=n.value;if(d)CR.desc=d.value;if(c)CR.cat=c.value;const gi=$('#crInteg');if(gi)CR.integ=gi.value;
 const fs=[...document.querySelectorAll('[data-crf]')];if(fs.length)CR.fasesT=fs.map(x=>x.value.trim())}
document.addEventListener('keydown',e=>{if(S.v!=='crear')return;if(e.key==='Enter'&&e.target.id==='crUrl'){e.preventDefault();document.querySelector('[data-cr=anadir]').click()}
 if(e.key==='Enter'&&e.target.matches('[data-crt]'))e.target.blur()});
document.addEventListener('paste',e=>{if(S.v!=='crear'||CR.paso!==1||e.target.id!=='crUrl')return;const t=(e.clipboardData||{}).getData?e.clipboardData.getData('text'):'';
 if(/\n/.test(t.trim())){e.preventDefault();anadirEnlaces(t)}});
document.addEventListener('change',e=>{if(S.v==='crear'&&e.target.matches('[data-crt]'))guardarTitulos()});

// arrastrar cortes y añadir con doble clic
let drag=null;
document.addEventListener('pointerdown',e=>{const c=e.target.closest('.cr-cut');if(!c||S.v!=='crear')return;e.preventDefault();guardarTitulos();
 drag={i:+c.dataset.cut,el:c,tl:$('#crTl')};c.setPointerCapture(e.pointerId);c.classList.add('drag')});
document.addEventListener('pointermove',e=>{const tl=$('#crTl');if(!tl||S.v!=='crear')return;const r=tl.getBoundingClientRect(),v=vAct(),D=v.dur||1;
 const t=Math.max(0,Math.min(D,(e.clientX-r.left)/r.width*D)),h=$('#crHov');
 if(h){if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top-10&&e.clientY<=r.bottom+10){h.style.display='block';h.style.left=(t/D*100)+'%';h.textContent=fmt(t)}else if(!drag)h.style.display='none'}
 if(!drag)return;const ant=v.cortes[drag.i-1].a+30,sig=drag.i+1<v.cortes.length?v.cortes[drag.i+1].a-30:D-30;let x=Math.max(ant,Math.min(sig,t));
 // imán: se pega a un capítulo o a un cambio de escena fuerte cercano
 const iman=[...(v.caps||[]).map(c=>c.a)];if(v.esc&&v.esc.sc)v.esc.sc.forEach((s,k)=>{if(s>1.2)iman.push(k*v.esc.iv)});
 const cerca=iman.filter(m=>Math.abs(m-x)<D*.006).sort((p,q)=>Math.abs(p-x)-Math.abs(q-x))[0];if(cerca!=null&&cerca>ant&&cerca<sig)x=cerca;
 v.cortes[drag.i].a=Math.round(x);v.cortes[drag.i].auto=false;drag.el.style.left=(x/D*100)+'%';drag.el.title=fmt(x)});
document.addEventListener('pointerup',()=>{if(!drag)return;const v=vAct();v.editado=true;drag=null;pintar()});
document.addEventListener('dblclick',e=>{const tl=e.target.closest('#crTl');if(!tl||S.v!=='crear')return;guardarTitulos();const r=tl.getBoundingClientRect(),v=vAct(),D=v.dur||1,t=Math.round((e.clientX-r.left)/r.width*D);
 if(v.cortes.some(c=>Math.abs(c.a-t)<30)||t<30||t>D-30)return toast('Demasiado cerca de otro corte');
 const i=v.cortes.findIndex(c=>c.a>t);const prev=v.cortes[(i<0?v.cortes.length:i)-1];v.cortes.splice(i<0?v.cortes.length:i,0,{a:t,t:prev.t.replace(/ \(\d+\/\d+\)$/,'')+' (cont.)',auto:false});v.editado=true;pintar()});

// la pantalla antigua de "Añadir vídeos" desde Editar curso entra en este asistente
const _ir=ir;ir=function(v,x={}){if(v==='crear'&&x.addTo!==undefined&&x.addTo!==S.addTo)reiniciar();return _ir(v,x)};
})();
