
/* ---------- reproductor real (YouTube o MP4) ---------- */
let tmr=null,PL=null;
let _ytApi=null;const ytApi=()=>_ytApi||(_ytApi=new Promise((ok,ko)=>{if(window.YT&&YT.Player)return ok();window.onYouTubeIframeAPIReady=ok;const sc=document.createElement('script');sc.src='https://www.youtube.com/iframe_api';sc.onerror=()=>{_ytApi=null;ko()};document.head.appendChild(sc)}));
const icoPP=on=>on?`<svg viewBox="0 0 24 24" style="width:20px;height:20px" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`:NODO.play.replace('<svg','<svg style="width:20px;height:20px"');
async function montarReproductor(){const c=MIOS[S.c],L=plano(c)[S.l],vid=L.vid||c.vid,a=Math.max(0,(L.a||0)-(L.auto&&!L.af&&window.PARTICION?PARTICION.REPASO:0)),b=L.b??(L.dur*60);
 const p={a,b,fin:false,on:false,listo:false};PL=p;const caja=$('#yt');
 const tick=()=>{if(PL!==p||!$('#bar'))return clearInterval(tmr);const t=p.time();const rel=Math.max(0,Math.min(t-a,b-a));$('#bar').style.width=rel/(b-a)*100+'%';$('#tt').textContent=reloj(rel);const on=p.playing();if(on!==p.on){p.on=on;$('#ppb').innerHTML=icoPP(on);$('#vid').classList.toggle('pausado',!on)}
  if(!p.fin&&t>=b-0.25){p.fin=true;p.pause();p.seek(b-0.1);$('#vid').classList.add('acabado');$('#sig').classList.add('brilla');if(CFG.sonidos)pitido();if(CFG.auto)setTimeout(()=>{const s=$('#sig');if(s&&S.v==='leccion'&&PL===p)s.click()},1500)}};
 if(L.vimeo)return montarVimeo(p,L,a,b,caja,tick);
 if(L.archivo||L.url){const v=document.createElement('video');v.src=L.archivo?'/video?p='+encodeURIComponent(L.archivo):L.url;v.preload='auto';v.style.cssText='width:100%;height:100%;background:#000';caja.replaceWith(v);v.id='yt';
  Object.assign(p,{play:()=>{if(p.fin)return;v.play()},pause:()=>v.pause(),seek:x=>{v.currentTime=x},time:()=>v.currentTime,playing:()=>!v.paused&&!v.ended,rate:r=>{v.playbackRate=r}});
  v.onloadedmetadata=()=>{v.currentTime=a;p.rate(+S.vel);$('#carga')&&$('#carga').remove();p.listo=true};v.onerror=()=>{const k=$('#carga');if(k)k.textContent=L.url?'No se pudo cargar el vídeo. Revisa tu conexión o si el enlace sigue existiendo.':'No se encuentra el archivo de vídeo. ¿Lo has movido o borrado?'};v.onclick=()=>pp();
  clearInterval(tmr);tmr=setInterval(tick,200);return}
 try{await ytApi()}catch(e){const k=$('#carga');if(k)k.textContent='No se pudo cargar YouTube. Revisa tu conexión a internet.';return}
 if(PL!==p)return;
 const yp=new YT.Player(caja,{videoId:vid,playerVars:{start:Math.floor(a),end:Math.ceil(b),controls:0,rel:0,modestbranding:1,playsinline:1,iv_load_policy:3,fs:0,disablekb:1,cc_load_policy:0},
  events:{onReady:()=>{p.listo=true;yp.setPlaybackRate(+S.vel);$('#carga')&&$('#carga').remove()},onError:e=>{const k=$('#carga')||document.createElement('div');k.className='carga';k.id='carga';$('#vid').appendChild(k);k.textContent={2:'El enlace del vídeo no es válido.',5:'Este vídeo no se puede reproducir aquí.',100:'El vídeo ya no existe o es privado.',101:'El autor no permite verlo fuera de YouTube.',150:'El autor no permite verlo fuera de YouTube.'}[e.data]||'No se pudo reproducir el vídeo.'}}});
 Object.assign(p,{yp,play:()=>{if(p.fin||!p.listo)return;yp.playVideo()},pause:()=>p.listo&&yp.pauseVideo(),seek:x=>p.listo&&yp.seekTo(x,true),time:()=>p.listo&&yp.getCurrentTime?yp.getCurrentTime()||a:a,playing:()=>p.listo&&yp.getPlayerState&&yp.getPlayerState()===1,rate:r=>p.listo&&yp.setPlaybackRate(r)});
 clearInterval(tmr);tmr=setInterval(tick,200)}
// Vimeo: reproductor oficial insertado, controlado con su API de mensajes
function montarVimeo(p,L,a,b,caja,tick){const f=document.createElement('iframe');f.id='yt';f.allow='autoplay; fullscreen';f.style.cssText='width:100%;height:100%;border:0;background:#000';
 f.src=`https://player.vimeo.com/video/${encodeURIComponent(L.vimeo)}?${L.hash?'h='+encodeURIComponent(L.hash)+'&':''}controls=0&dnt=1&title=0&byline=0&portrait=0#t=${Math.floor(a)}s`;caja.replaceWith(f);
 let t=a,on=false;const env=(method,value)=>f.contentWindow&&f.contentWindow.postMessage(JSON.stringify(value===undefined?{method}:{method,value}),'https://player.vimeo.com');
 const rx=e=>{if(e.origin!=='https://player.vimeo.com'||e.source!==f.contentWindow)return;let d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(x){return}
  if(d.event==='ready'){['timeupdate','play','pause','ended'].forEach(ev=>env('addEventListener',ev));env('setCurrentTime',a);env('setPlaybackRate',+S.vel);p.listo=true;$('#carga')&&$('#carga').remove()}
  else if(d.event==='timeupdate')t=d.data.seconds;else if(d.event==='play')on=true;else if(d.event==='pause'||d.event==='ended')on=false;
  else if(d.event==='error'){const k=$('#carga');if(k)k.textContent='Este vídeo de Vimeo no se puede ver aquí.'}};
 addEventListener('message',rx);
 Object.assign(p,{play:()=>{if(!p.fin&&p.listo)env('play')},pause:()=>env('pause'),seek:x=>{t=x;env('setCurrentTime',x)},time:()=>t,playing:()=>on,rate:r=>env('setPlaybackRate',r)});
 clearInterval(tmr);tmr=setInterval(()=>{if(PL!==p){removeEventListener('message',rx);return}tick()},200)}
// la barra de NextStep se oculta sola mientras se reproduce y vuelve al mover el ratón (también a pantalla completa)
let _ba=null;function barraAuto(){const v=$('#vid');if(!v)return;v.classList.add('pausado');const mostrar=()=>{v.classList.add('activo');clearTimeout(_ba);_ba=setTimeout(()=>v.classList.remove('activo'),2500)};
 v.onmousemove=mostrar;v.onmouseleave=()=>v.classList.remove('activo');const k=$('#capa');k.onclick=()=>{pp();mostrar()};k.ondblclick=()=>document.querySelector('[data-a=full]').click()}
function pp(){if(!PL||!PL.listo)return;if(PL.fin)return;PL.playing()?PL.pause():PL.play()}
function mover(seg){if(!PL||!PL.listo)return;const t=Math.max(PL.a,Math.min(PL.b-0.5,PL.time()+seg));PL.seek(t)}
function repetir(){if(!PL)return;PL.fin=false;$('#vid').classList.remove('acabado');PL.seek(PL.a);PL.play()}
function pitido(){try{const a=new AudioContext();[660,880].forEach((f,i)=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.setValueAtTime(.07,a.currentTime+i*.12);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+i*.12+.3);o.connect(g).connect(a.destination);o.start(a.currentTime+i*.12);o.stop(a.currentTime+i*.12+.3)})}catch(e){}}

/* ---------- comprobación de enlaces (YouTube de verdad) ---------- */
function idYT(u){try{const x=new URL(u.trim());const h=x.hostname.replace(/^www\.|^m\.|^music\./,'');
 if(h==='youtu.be')return{tipo:'v',id:x.pathname.slice(1,12)};
 if(h==='youtube.com'){const v=x.searchParams.get('v'),l=x.searchParams.get('list');if(l&&(!v||x.pathname==='/playlist'))return{tipo:'lista',id:l};if(v)return{tipo:'v',id:v};const m=x.pathname.match(/\/(?:shorts|live|embed)\/([\w-]{11})/);if(m)return{tipo:'v',id:m[1]}}
 return null}catch(e){return null}}
const CHK=new Map();   // enlace → {e:'wait'|'ok'|'mal', m, datos}
function comprobar(u){if(CHK.has(u))return CHK.get(u);const r=idYT(u);let k;
 if(!r)k={e:'mal',m:'No es un enlace de YouTube válido'};
 else if(r.tipo==='v'&&!/^[\w-]{11}$/.test(r.id))k={e:'mal',m:'El enlace está incompleto'};
 else if(!NS)k={e:'wait',m:'Se comprobará en la app de escritorio',r};
 else{k={e:'wait',m:'Comprobando en YouTube…',r};k.p=(r.tipo==='v'?NS.video(r.id):NS.lista(r.id)).then(x=>{k.datos=x;
   if(x.estado!=='ok'){k.e='mal';k.m=x.motivo||'No disponible'}
   else if(r.tipo==='v'){k.e='ok';k.m=`Disponible · ${hm(Math.round(x.dur/60))} · ${x.caps.length>=2?x.caps.length+' capítulos':'sin capítulos: tramos de '+CFG.tramo+' min'}`}
   else{k.e='ok';k.m=`Lista disponible · ${x.videos.length} vídeos`}
   pintarEnlaces()}).catch(()=>{k.e='mal';k.m='No se pudo comprobar';pintarEnlaces()})}
 CHK.set(u,k);return k}
let _pe=null;
function pintarEnlaces(){const el=$('#enl'),lk=$('#links');if(!el||!lk)return;const ls=lk.value.split(/\n+/).map(x=>x.trim()).filter(Boolean);
 el.innerHTML=ls.map(u=>{const k=comprobar(u);return`<div class="${k.e}"><i></i><span>${esc(u)}</span><small>${esc(k.m)}</small></div>`}).join('')+(S.mp4||[]).map((f,i)=>`<div class="ok"><i></i><span>${esc(f.nombre)}</span><small>Vídeo del ordenador <button class="ico-b" data-quitamp4="${i}" style="width:22px;height:22px;display:inline-grid" title="Quitar">×</button></small></div>`).join('')}

/* ---------- crear: lecciones y reparto ---------- */
function trocear(t,a,b,vid,src){const out=[],len=b-a;if(len>45*60){const k=Math.round(len/1800),s=len/k;for(let j=0;j<k;j++)out.push({t:`${t} (${j+1}/${k})`,a:Math.round(a+j*s),b:Math.round(a+(j+1)*s),vid,src})}else out.push({t,a,b,vid,src});return out}
function leccionesDe(k){const x=k.datos;
 if(k.r.tipo==='lista')return{titulo:x.titulo,autor:x.autor,vid:x.videos[0].id,lec:x.videos.filter(v=>v.dur>0).flatMap(v=>trocear(v.t,0,v.dur,v.id,'vídeo de la lista'))};
 if(x.caps.length>=2)return{titulo:x.t,autor:x.autor,vid:x.id,lec:x.caps.flatMap((c,i)=>trocear(c.t,c.a,i+1<x.caps.length?x.caps[i+1].a:x.dur,x.id,'capítulo'))};
 const T=CFG.tramo*60,n=Math.max(1,Math.ceil(x.dur/T));return{titulo:x.t,autor:x.autor,vid:x.id,lec:[...Array(n)].map((_,i)=>({t:n===1?x.t:`Parte ${i+1}`,a:i*T,b:Math.min(x.dur,(i+1)*T),vid:x.id,src:'tramo'}))}}
const conDur=l=>(l.dur=Math.max(1,Math.round((l.b-l.a)/60)),l);
function repartir(lec,nf){const n=Math.min(nf,lec.length),tot=lec.reduce((a,l)=>a+l.dur,0),fases=[...Array(n)].map((_,i)=>({t:`Fase ${i+1}`,lec:[]}));let acc=0,f=0;
 lec.forEach((l,i)=>{const quedan=lec.length-i;if(fases[f].lec.length&&acc>=tot*(f+1)/n&&f<n-1)f++;if(n-1-f>=quedan&&fases[f].lec.length)f++;fases[Math.min(f,n-1)].lec.push(l);acc+=l.dur});return fases}
const durMP4=ruta=>new Promise(ok=>{const v=document.createElement('video');v.preload='metadata';v.onloadedmetadata=()=>ok(Math.round(v.duration)||600);v.onerror=()=>ok(600);v.src='/video?p='+encodeURIComponent(ruta)});
async function analizar(){const btn=document.querySelector('[data-a=analizar]');const ls=$('#links').value.split(/\n+/).map(x=>x.trim()).filter(Boolean);S.links=$('#links').value;
 if(!ls.length&&!(S.mp4||[]).length)return toast('Pega un enlace o añade un vídeo MP4');
 const ks=ls.map(comprobar);pintarEnlaces();if(btn){btn.disabled=true;btn.textContent='Comprobando…'}
 await Promise.all(ks.map(k=>k.p).filter(Boolean));pintarEnlaces();if(btn){btn.disabled=false;btn.textContent='Comprobar y generar lecciones'}
 const malos=ks.filter(k=>k.e!=='ok');if(malos.length)return toast(malos.length===1?'Hay un enlace con problemas: revísalo en la lista':'Hay '+malos.length+' enlaces con problemas: revísalos en la lista');
 const partes=ks.map(leccionesDe);const lec=partes.flatMap(p=>p.lec);
 for(const f of S.mp4||[]){const d=await durMP4(f.ruta);lec.push(...trocear(f.nombre,0,d,null,'MP4').map(l=>({...l,archivo:f.ruta})))}
 lec.forEach(conDur);
 if(S.addTo!=null){const c=MIOS[S.addTo];c.fases.push({t:'Nuevos vídeos',lec});guardar();toast(lec.length+' lecciones añadidas en una fase nueva');S.links='';S.mp4=[];return ir('editar',{c:S.addTo,addTo:null})}
 const nom=$('#cn').value.trim()||(partes[0]&&partes[0].titulo)||'Mi curso',nf=Math.max(1,Math.min(12,+$('#nf').value||1));S.cn=$('#cn').value;S.nf=nf;const fases=repartir(lec,nf);
 const p0=partes[0]||{};
 S.bor={id:'u'+Date.now(),t:nom,cat:'Mío',lang:'es',autor:p0.autor||st.get('nombre','')||'Tú',nivel:NIVELES.includes(S.niv)?S.niv:'Principiante',propio:true,vid:p0.vid||null,dur:lec.reduce((a,l)=>a+(l.b-l.a),0),temas:[],desc:'',fases};
 $('#prev').innerHTML=`<div class="prev"><span class="kicker">${esc(nom)} · ${S.bor.nivel} · ${fases.length} fases · ${lec.length} lecciones · ${hm(Math.round(S.bor.dur/60))}</span>
 ${fases.length<nf?`<p class="nota" style="margin:8px 0 0">Solo hay ${lec.length} lecciones, así que se han hecho ${fases.length} fases.</p>`:''}
 ${fases.map((f,fi)=>`<h4 contenteditable spellcheck="false" data-ft="${fi}" style="color:${fc(fi)[0]}">${esc(f.t)}</h4><ol>${f.lec.map((l,li)=>`<li><span contenteditable spellcheck="false" data-lt="${fi}.${li}">${esc(l.t)}</span><small>${l.dur} min · ${l.src}</small></li>`).join('')}</ol>`).join('')}
 <p class="nota" style="margin:14px 0 16px">Haz clic en un título para renombrarlo. Después podrás reorganizarlo todo en Editar curso.</p><div style="display:flex;gap:10px"><button class="btn ok" data-a="guardarCurso">Crear curso</button><button class="btn ghost" data-a="analizar">Volver a repartir</button></div></div>`}

/* ---------- modal y toast ---------- */
function modal(h){$('#mbox').innerHTML=h;$('#modal').classList.add('on')}
function cerrar(){const m=$('#modal');if(m)m.classList.remove('on')}
let tt0;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt0);tt0=setTimeout(()=>e.classList.remove('on'),2400)}

function pintar(){clearInterval(tmr);if(PL){try{PL.yp&&PL.yp.destroy()}catch(e){}}PL=null;ro.disconnect();
 const full=S.v==='bienvenida';document.querySelector('.app').style.display=full?'none':'';$('#solo').style.display=full?'':'none';
 if(full){$('#solo').innerHTML=V.bienvenida();const b=$('#bNom');if(b)b.focus();return}
 $('#side').innerHTML=lateral();$('#main').innerHTML=V[S.v]();
 if(S.v==='curso'){ro.observe($('#path'));camino()}
 const q=$('#q');if(q)q.oninput=()=>{S.q=q.value;const p=q.selectionStart;pintar();const n=$('#q');n.focus();n.setSelectionRange(p,p)};
 const nq=$('#nq');if(nq)nq.oninput=()=>{S.nq=nq.value;const p=nq.selectionStart;pintar();const n=$('#nq');n.focus();n.setSelectionRange(p,p)};
 const o=$('#orden');if(o)o.onchange=()=>{S.orden=o.value;pintar()};
 const fn=$('#fNivel');if(fn)fn.onchange=()=>{S.nivel=fn.value;pintar()};
 const cm=$('#cMail');if(cm)cm.onkeydown=e=>{if(e.key==='Enter')document.querySelector('[data-a=cCodigo]').click()};const cc=$('#cCod');if(cc)cc.onkeydown=e=>{if(e.key==='Enter')document.querySelector('[data-a=cVerificar]').click()};
 const nt=$('#nota');if(nt)nt.oninput=()=>st.set('n.'+MIOS[S.c].id+'.'+S.l,nt.value);
 const vl=$('#vel');if(vl)vl.onchange=()=>{S.vel=vl.value;PL&&PL.rate(+S.vel)};
 if(S.v==='leccion'&&!plano(MIOS[S.c])[S.l].texto&&!plano(MIOS[S.c])[S.l].os){montarReproductor();barraAuto();$('#tl').onclick=ev=>{if(!PL||!PL.listo)return;const r=$('#tl').getBoundingClientRect();const x=(ev.clientX-r.left)/r.width;PL.fin=false;$('#vid').classList.remove('acabado');PL.seek(PL.a+x*(PL.b-PL.a))}}
 const lk=$('#links');if(lk){lk.oninput=()=>{clearTimeout(_pe);_pe=setTimeout(pintarEnlaces,600)};pintarEnlaces()}
 const cn=$('#cfgNom');if(cn)cn.onchange=()=>{st.set('nombre',cn.value.trim());toast('Nombre guardado')};
 const et=$('#et');if(et)et.onchange=()=>{MIOS[S.c].t=et.value.trim()||MIOS[S.c].t;guardar()};
 document.querySelectorAll('[data-rf]').forEach(i=>i.onchange=()=>{MIOS[S.c].fases[+i.dataset.rf].t=i.value.trim()||'Fase';guardar()});
 document.querySelectorAll('[data-rl]').forEach(i=>i.onchange=()=>{const[f,l]=i.dataset.rl.split('.').map(Number);MIOS[S.c].fases[f].lec[l].t=i.value.trim()||'Lección';guardar()});
 if(S.v==='editar')arrastre();
 if(S.v==='ficha'&&CUENTA.dentro){const k=todos().find(x=>x.id===S.fid);if(k&&k.remoto&&!k.mio&&(!S.miVal||S.miVal.id!==k.id)){S.miVal={id:k.id,n:0};NS.comunidad.miValoracion(k.id).then(r=>{if(r.ok&&r.datos&&S.fid===k.id){S.miVal={id:k.id,n:r.datos};pintar()}})}}}

/* ---------- edición: arrastrar, partir, unir ---------- */
// el progreso se guarda por posición: al reorganizar, se reconstruye siguiendo a cada lección
function reorganizar(c,fn){const P=plano(c);P.forEach((l,g)=>{c.fases[l.fi].lec[l.li]._p=(c.prog||[])[g]||''});fn();c.prog=plano(c).map(l=>l._p||'');c.fases.forEach(f=>f.lec.forEach(l=>delete l._p));guardar();pintar()}
function arrastre(){let src=null;
 document.querySelectorAll('[data-drag]').forEach(e=>{e.ondragstart=ev=>{src=e.dataset.drag;e.classList.add('arrastra');ev.dataTransfer.effectAllowed='move'};e.ondragend=()=>e.classList.remove('arrastra')});
 document.querySelectorAll('[data-dropf]').forEach(z=>{z.ondragover=ev=>{ev.preventDefault();z.classList.add('sobre')};z.ondragleave=()=>z.classList.remove('sobre');
  z.ondrop=ev=>{ev.preventDefault();z.classList.remove('sobre');if(!src)return;const[f,l]=src.split('.').map(Number),tf=+z.dataset.dropf;const fila=ev.target.closest('[data-drag]');
   reorganizar(MIOS[S.c],()=>{const c=MIOS[S.c];const[x]=c.fases[f].lec.splice(l,1);let pos=c.fases[tf].lec.length;if(fila){const[ff,ll]=fila.dataset.drag.split('.').map(Number);if(ff===tf)pos=ll-(ff===f&&l<ll?1:0)}c.fases[tf].lec.splice(pos,0,x)})}})}

/* ---------- clics ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button,[data-go]');if(!b||b.disabled)return;const d=b.dataset;const c=MIOS[S.c];
 if(b.id==='play')return pp();
 if(d.go)return ir(d.go);
 if(d.ficha)return ir('ficha',{fid:d.ficha});
 if(d.abrir!=null)return abrirCurso(+d.abrir);
 if(d.leccion!=null){const k=MIOS[+d.leccion];return ir('leccion',{c:+d.leccion,l:actual(k),vel:CFG.vel})}
 if(d.add){let i=MIOS.findIndex(x=>x.id===d.add);if(i<0){MIOS.push(Object.assign(structuredClone(todos().find(x=>x.id===d.add)),{prog:[],vis:Date.now()}));i=MIOS.length-1;guardar();toast('Añadido a tus cursos')}return abrirCurso(i)}
 if(d.quitamp4!=null){S.mp4.splice(+d.quitamp4,1);return pintarEnlaces()}
 if(d.cat){S.cat=d.cat;S.sub='';const m=$('#main');if(m)m.scrollTop=0;return pintar()}
 if(d.sub!==undefined&&(b.classList.contains('chip')||b.classList.contains('vsub'))){S.sub=d.sub;return pintar()}
 if(d.idioma){S.idioma=d.idioma;return pintar()}
 if(d.fmt){S.fmt=d.fmt;return pintar()}
 if(d.filtro){S.filtro=d.filtro;return pintar()}
 if(d.val){const k=todos().find(x=>x.id===S.fid);if(k&&k.remoto){const n=+d.val;NS.comunidad.valorar(k.id,n).then(r=>{if(!r.ok)return toast(r.error);S.miVal={id:k.id,n};toast('Gracias por tu valoración');cargarComunidad()});return}
  VAL[S.fid]=+d.val;st.set('val',VAL);toast('Guardado');return pintar()}
 if(d.niv){S.niv=d.niv;S.cn=$('#cn')?$('#cn').value:S.cn;S.links=$('#links')?$('#links').value:S.links;return pintar()}
 if(d.enivel){c.nivel=d.enivel;guardar();return pintar()}
 if(d.cfg){const v=d.v;return setc(d.cfg,['tramo','meta'].includes(d.cfg)?+v:v)}
 if(d.sw)return setc(d.sw,!CFG[d.sw]);
 if(d.tema){CFG.tema=d.tema;st.set('cfg',CFG);aplicar();return pintar()}
 if(d.elige){S.elige=S.elige===d.elige?null:d.elige;return pintar()}
 if(d.fase!=null){cerrar();S.f=+d.fase;if(d.irc)return ir('curso',{f:+d.fase,scroll:1});pintar();$('#main').scrollTop=0;return}
 if(d.saltar!=null){c.prog=c.prog||[];for(let i=0;i<+d.saltar;i++)c.prog[i]=c.prog[i]||'saltada';guardar();return ir('leccion',{l:+d.saltar,vel:CFG.vel})}
 if(d.nota){const[a,g]=d.nota.split('.').map(Number);return ir('leccion',{c:a,l:g,vel:CFG.vel})}
 if(d.lec!=null){const g=+d.lec;if(S.v==='curso'&&b.classList.contains('bloq')){return modal(`<h3>¿Saltar hasta aquí?</h3><p>Las lecciones anteriores se marcarán como saltadas. Podrás volver a ellas cuando quieras.</p><div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button><button class="btn pri" data-saltar="${g}">Saltar</button></div>`)}return ir('leccion',{l:g,vel:CFG.vel})}
 if(d.mf){const[f,dir]=d.mf.split('.').map(Number);return reorganizar(c,()=>{const[x]=c.fases.splice(f,1);c.fases.splice(f+dir,0,x)})}
 if(d.df){const f=+d.df;if(c.fases.length<2)return toast('Un curso necesita al menos una fase');return modal(`<h3>¿Borrar la fase “${esc(c.fases[f].t)}”?</h3><p>${c.fases[f].lec.length?'Sus '+c.fases[f].lec.length+' lecciones pasarán a la fase anterior.':'La fase está vacía.'}</p><div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button><button class="btn pri" data-dfok="${f}">Borrar fase</button></div>`)}
 if(d.dfok){const f=+d.dfok;cerrar();return reorganizar(c,()=>{const[x]=c.fases.splice(f,1);c.fases[Math.max(0,f-1)].lec.push(...x.lec)})}
 if(d.cut){const[f,l]=d.cut.split('.').map(Number);return reorganizar(c,()=>{const x=c.fases[f].lec[l],h=Math.floor(x.dur/2),m=x.a!=null?Math.round((x.a+x.b)/2):null;
  const a={...x,t:x.t+' (1)',dur:h,b:m??x.b},z={...x,t:x.t+' (2)',dur:x.dur-h,a:m??x.a};c.fases[f].lec.splice(l,1,a,z)})}
 if(d.join){const[f,l]=d.join.split('.').map(Number);return reorganizar(c,()=>{const x=c.fases[f].lec[l],y=c.fases[f].lec[l+1];x.dur+=y.dur;if(x.b!=null&&y.b!=null&&x.vid===y.vid)x.b=y.b;x._p=x._p&&y._p?x._p:'';c.fases[f].lec.splice(l+1,1)})}
 if(d.dl){const[f,l]=d.dl.split('.').map(Number);if(total(c)<2)return toast('Un curso necesita al menos una lección');return reorganizar(c,()=>c.fases[f].lec.splice(l,1))}
 const a=d.a;if(!a)return;
 if(a==='cerrar')cerrar();
 else if(a==='reiniciar'){volcar();NS&&NS.reiniciar()}
 else if(a==='bSig'){if(S.paso===0)st.set('nombre',($('#bNom').value||'').trim());S.paso++;pintar()}
 else if(a==='bAtras'){S.paso--;pintar()}
 else if(a==='bSalta'){S.paso=1;pintar()}
 else if(a==='bFin'){st.set('bienvenida',1);const el=b.classList.contains('pri')&&S.elige;S.paso=0;if(el){MIOS.push(Object.assign(structuredClone(CATALOGO.find(x=>x.id=== S.elige)),{prog:[],vis:Date.now()}));guardar();return abrirCurso(MIOS.length-1)}ir('inicio')}
 else if(a==='bienvenida'){S.paso=0;S.elige=null;ir('bienvenida')}
 else if(a==='nombre'){modal(`<h3>¿Cómo te llamas?</h3><div class="campo" style="margin:0"><input id="nom" value="${esc(st.get('nombre',''))}" placeholder="Tu nombre"></div><div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button><button class="btn pri" data-a="nomOk">Guardar</button></div>`);setTimeout(()=>$('#nom').focus(),0)}
 else if(a==='nomOk'){st.set('nombre',$('#nom').value.trim());cerrar();pintar()}
 else if(a==='meta')modal(`<h3>Objetivo diario</h3><p>¿Cuántas lecciones quieres completar cada día? Cumplirlo mantiene tu racha.</p><div class="seg" style="align-self:flex-start">${[1,2,3,5].map(n=>`<button class="${CFG.meta===n?'on':''}" data-cfg="meta" data-v="${n}">${n} ${n===1?'lección':'lecciones'}</button>`).join('')}</div>`);
 else if(a==='volverCurso')ir('curso',{f:plano(c)[S.l].fi,scroll:1});
 else if(a==='pp')pp();
 else if(a==='repetir')repetir();
 else if(a==='m10')mover(-10);
 else if(a==='p10')mover(10);
 else if(a==='full'){const v=$('#vid');if(document.fullscreenElement)return document.exitFullscreen();try{(v.requestFullscreen?v.requestFullscreen():Promise.reject()).catch(()=>toast('La pantalla completa no está disponible aquí'))}catch(e){toast('La pantalla completa no está disponible aquí')}}
 else if(a==='atajos')modal(`<h3>Atajos de teclado</h3><div class="atajos"><kbd>Espacio</kbd><span>Reproducir o pausar</span><kbd>←</kbd><span>Retroceder 10 segundos</span><kbd>→</kbd><span>Avanzar 10 segundos</span><kbd>N</kbd><span>Siguiente lección</span><kbd>M</kbd><span>Añadir marca de tiempo a tus notas</span><kbd>F</kbd><span>Pantalla completa</span><kbd>Esc</kbd><span>Cerrar ventanas</span></div><div class="row"><button class="btn pri" data-a="cerrar">Entendido</button></div>`);
 else if(a==='sig'){c.prog=c.prog||[];const nueva=!c.prog[S.l];if(nueva){c.prog[S.l]='hecha';sumarDia();logro('Lección superada')}else if(c.prog[S.l]==='saltada'){c.prog[S.l]='hecha';sumarDia()}guardar();
  const L=plano(c)[S.l],fin=L.li===c.fases[L.fi].lec.length-1&&hechasFase(c,L.fi)===c.fases[L.fi].lec.length;
  if(terminado(c)&&S.l+1>=total(c))return modal(`<div style="text-align:center"><div style="width:84px;height:84px;margin:0 auto 14px">${LOGOS[0].s('var(--ac)')}</div><h3 style="font-size:22px">¡Curso completado!</h3><p style="margin-top:6px">${esc(c.t)}</p></div><div class="row" style="justify-content:center"><button class="btn" data-a="repasoFin">Ver repaso</button>${!VAL[c.id]&&!c.propio?`<button class="btn" data-ficha="${c.id}">Valorar</button>`:''}<button class="btn pri" data-go="cursos">Mis cursos</button></div>`);
  if(fin)return ir('repaso',{rf:L.fi});
  ir('leccion',{l:Math.min(S.l+1,total(c)-1)})}
 else if(a==='repasoFin')ir('repaso',{rf:c.fases.length-1});
 else if(a==='verRepaso')ir('repaso',{rf:S.f});
 else if(a==='saltar'){c.prog=c.prog||[];if(!c.prog[S.l])c.prog[S.l]='saltada';guardar();ir('leccion',{l:Math.min(S.l+1,total(c)-1)})}
 else if(a==='marca'){const nt=$('#nota');nt.value+=(nt.value&&!nt.value.endsWith('\n')?'\n':'')+`[${$('#tt').textContent}] `;nt.focus();nt.dispatchEvent(new Event('input'))}
 else if(a==='analizar')analizar();
 else if(a==='mp4'){if(!NS)return toast('Disponible en la app de escritorio');S.links=$('#links').value;S.cn=$('#cn')?$('#cn').value:S.cn;NS.elegirMP4().then(fs=>{S.mp4=[...(S.mp4||[]),...fs];pintarEnlaces()})}
 else if(a==='nf-'||a==='nf+'){const el=$('#nf');el.value=Math.max(1,Math.min(12,(+el.value||1)+(a==='nf+'?1:-1)))}
 else if(a==='guardarCurso'){const B=S.bor;document.querySelectorAll('[data-ft]').forEach(h=>{const t=h.textContent.trim();if(t)B.fases[+h.dataset.ft].t=t});document.querySelectorAll('[data-lt]').forEach(s=>{const[f,l]=s.dataset.lt.split('.'),t=s.textContent.trim();if(t)B.fases[f].lec[l].t=t});B.prog=[];B.vis=Date.now();MIOS.push(B);guardar();S.cn='';S.links='';S.mp4=[];toast('Curso creado');abrirCurso(MIOS.length-1)}
 else if(a==='editar')ir('editar',{addTo:null});
 else if(a==='finEditar')ir('curso',{f:Math.min(S.f,c.fases.length-1)});
 else if(a==='nuevaFase')reorganizar(c,()=>c.fases.push({t:'Fase '+(c.fases.length+1),lec:[]}));
 else if(a==='addLinks')ir('crear',{addTo:S.c,links:''});
 else if(a==='pausar'){c.pausa=!c.pausa;guardar();toast(c.pausa?'Curso pausado':'Curso reanudado');pintar()}
 else if(a==='cGoogle'||a==='cGithub'){NS.cuenta.entrar(a==='cGoogle'?'google':'github').then(r=>r.ok?toast('Continúa en tu navegador'):toast(r.error))}
 else if(a==='cCodigo'){const m=$('#cMail').value.trim();S.correo=m;b.disabled=true;NS.cuenta.codigo(m).then(r=>{b.disabled=false;if(!r.ok)return toast(r.error);S.codigoPara=m.toLowerCase();pintar();setTimeout(()=>$('#cCod')&&$('#cCod').focus(),0)})}
 else if(a==='cVerificar'){b.disabled=true;NS.cuenta.verificar(S.codigoPara,$('#cCod').value).then(r=>{b.disabled=false;if(!r.ok)return toast(r.error);S.codigoPara=null;CUENTA=r.datos;toast('Has entrado en tu cuenta');cargarComunidad();pintar()})}
 else if(a==='cOtro'){S.codigoPara=null;pintar()}
 else if(a==='cSalir'){NS.cuenta.salir().then(r=>{CUENTA=r.datos||{activo:true,dentro:false};toast('Has cerrado sesión');pintar()})}
 else if(a==='publicarSel'){const p=MIOS.filter(x=>x.propio&&!x.publicado);modal(p.length?`<h3>Publicar un curso</h3><p>Elige uno de los cursos que has creado.</p>${p.map(x=>`<button class="fase" data-pub="${MIOS.indexOf(x)}"><b>${esc(x.t)}</b><small style="margin-left:auto">${total(x)} lecciones</small></button>`).join('')}`:`<h3>Publicar un curso</h3><p>Primero crea un curso con tus enlaces de YouTube. Después podrás publicarlo aquí para que otras personas lo usen y lo valoren.</p><div class="row"><button class="btn ghost" data-a="cerrar">Cerrar</button><button class="btn pri" data-go="crear">Crear curso</button></div>`)}
 else if(a==='publicar')formPublicar(S.c);
 else if(a==='pubOk'){if(!$('#pubTerm')||!$('#pubTerm').checked)return toast('Acepta los términos de uso para publicar');const k=MIOS[S.pub],desc=$('#pd').value.trim();if(desc.length<20)return toast('Escribe una descripción de al menos 20 caracteres');
  const temas=$('#pt').value.split(',').map(x=>x.trim()).filter(Boolean).slice(0,6);const cat=$('#pc').value,nivel=$('#pn').value;
  b.disabled=true;b.textContent='Publicando…';
  NS.comunidad.publicar({t:k.t,desc,cat,nivel,lang:k.lang||'es',vid:k.vid,temas:temas.length?temas:k.fases.map(f=>f.t).slice(0,6),fases:k.fases}).then(async r=>{b.disabled=false;b.textContent='Publicar';if(!r.ok)return toast(r.error);
   k.publicado=r.datos;k.nivel=nivel;guardar();cerrar();toast('Curso publicado en el catálogo');await cargarComunidad();ir('ficha',{fid:r.datos})})}
 else if(a==='despublicar'){const k=todos().find(x=>x.id===S.fid);modal(`<h3>¿Quitar tu curso del catálogo?</h3><p>Dejará de verse en el catálogo de la comunidad y se borrarán sus valoraciones. Tu copia en Mis cursos se conserva.</p><div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button><button class="btn pri" data-a="despubOk">Quitar del catálogo</button></div>`)}
 else if(a==='despubOk'){const id=S.fid;NS.comunidad.borrar(id).then(async r=>{cerrar();if(!r.ok)return toast(r.error);MIOS.forEach(m=>{if(m.publicado===id)delete m.publicado});guardar();toast('Curso quitado del catálogo');await cargarComunidad();ir('catalogo')})}
 else if(a==='borrar')modal(`<h3>¿Quitar este curso?</h3><p>Se borrará tu progreso en ${esc(c.t)}. Tus notas se conservan.</p><div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button><button class="btn pri" data-a="borrarOk">Quitar</button></div>`);
 else if(a==='borrarOk'){MIOS.splice(S.c,1);guardar();toast('Curso quitado');ir('cursos')}
 else if(a==='exportar'){volcar();const t=JSON.stringify({app:'NextStep',version:1,datos:DB});if(NS)NS.exportar(t).then(ok=>ok&&toast('Copia de seguridad guardada'));else toast('Disponible en la app de escritorio')}
 else if(a==='importar'){if(!NS)return toast('Disponible en la app de escritorio');NS.importar().then(t=>{if(!t)return;try{const o=JSON.parse(t);if(o.app!=='NextStep'||!o.datos)throw 0;modal(`<h3>¿Restaurar esta copia?</h3><p>Se sustituirán tus cursos, progreso, notas y racha actuales por los de la copia.</p><div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button><button class="btn pri" data-a="importarOk">Restaurar</button></div>`);S.imp=o.datos}catch(e){toast('Ese archivo no es una copia de NextStep')}})}
 else if(a==='importarOk'){for(const k in DB)delete DB[k];Object.assign(DB,S.imp);volcar();location.reload()}
 else if(a==='reset')modal(`<h3>¿Restablecer el progreso?</h3><p>Todas las lecciones volverán a estar sin hacer. Tus notas y tu racha se conservan.</p><div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button><button class="btn pri" data-a="resetOk">Restablecer</button></div>`);
 else if(a==='resetOk'){MIOS.forEach(x=>x.prog=[]);guardar();cerrar();toast('Progreso restablecido');pintar()}
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-pub]');if(b){formPublicar(+b.dataset.pub)}});
function formPublicar(i){S.pub=i;const k=MIOS[i];const cats=[...new Set(CATALOGO.map(c=>c.cat))].sort((a,b)=>a.localeCompare(b));
 if(!NS||!CUENTA.activo)return modal(`<h3>Publicar un curso</h3><p>La publicación en el catálogo llegará con las cuentas de NextStep.</p><div class="row"><button class="btn pri" data-a="cerrar">Entendido</button></div>`);
 if(!CUENTA.dentro)return modal(`<h3>Entra para publicar</h3><p>Para publicar cursos y que otras personas los valoren necesitas una cuenta. Puedes entrar con Google, GitHub o tu correo.</p><div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button><button class="btn pri" data-go="ajustes">Ir a mi cuenta</button></div>`);
 if(k.fases.some(f=>f.lec.some(l=>!l.vid&&!k.vid||l.archivo||l.url||l.vimeo||l.texto!=null)))return modal(`<h3>No se puede publicar</h3><p>Este curso tiene lecciones que no son vídeos de YouTube (vídeos de tu ordenador o textos de GitHub). Solo se pueden publicar cursos hechos con enlaces de YouTube.</p><div class="row"><button class="btn pri" data-a="cerrar">Entendido</button></div>`);
 modal(`<h3>Publicar “${esc(k.t)}”</h3><p>Aparecerá en el catálogo para que cualquiera pueda añadirlo y valorarlo.</p>
 <div class="campo" style="margin:0"><label for="pc">Categoría</label><select id="pc" class="inp" style="width:100%">${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>
 <div class="campo" style="margin:0"><label for="pn">Nivel</label><select id="pn" class="inp" style="width:100%">${NIVELES.map(n=>`<option ${nivelDe(k)===n?'selected':''}>${n}</option>`).join('')}</select></div>
 <div class="campo" style="margin:0"><label for="pd">Descripción</label><textarea id="pd" rows="3" placeholder="¿Qué aprenderá quien haga este curso?"></textarea></div>
 <div class="campo" style="margin:0"><label for="pt">Temas (separados por comas)</label><input id="pt" placeholder="Ej.: variables, bucles, funciones"></div>
 <label class="cr-term"><input type="checkbox" id="pubTerm"><span>Acepto los <button type="button" class="enlace" data-a="terminos">términos de uso</button> y confirmo que tengo derecho a compartir este curso.</span></label>
 <div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button><button class="btn pri" data-a="pubOk">Publicar</button></div>`)}
function abrirCurso(i){const k=MIOS[i];ir('curso',{c:i,f:faseDe(k,actual(k)),scroll:1})}

document.addEventListener('keydown',e=>{if(e.key==='Escape')return cerrar();if(S.v!=='leccion'||/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||$('#modal').classList.contains('on'))return;

 if(e.key===' '){e.preventDefault();pp()}else if(e.key==='ArrowRight'){e.preventDefault();mover(10)}else if(e.key==='ArrowLeft'){e.preventDefault();mover(-10)}
 else if(e.key.toLowerCase()==='n')$('#sig').click();else if(e.key.toLowerCase()==='m'){e.preventDefault();document.querySelector('[data-a=marca]').click()}else if(e.key.toLowerCase()==='f')document.querySelector('[data-a=full]').click()});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')cerrar()});
setInterval(()=>{const h=$('#hora');if(h)h.textContent=new Date().toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})},10000);
const URL_CAT='https://raw.githubusercontent.com/Uquenttin/nextstep/main/app/';
// el catálogo se divide en varias partes: catalogo.json lista la versión y los archivos
// catalogo.json tiene la primera parte; catalogo-partes.json lista las partes añadidas después
async function leerCatalogo(base,opc){const pedir=p=>fetch(base+p,opc).then(r=>{if(!r.ok)throw new Error(p);return r.json()});
 const idx=await pedir('catalogo.json');let partes=[];try{partes=await pedir('catalogo-partes.json')}catch(e){}
 const ps=await Promise.all(partes.map(pedir));const todo=[idx,...ps];const vistos=new Set();let niv={},cats={};try{niv=await pedir('niveles.json')}catch(e){}try{cats=await pedir('categorias.json')}catch(e){}
 return{version:Math.max(...todo.map(p=>p.version||0)),cursos:todo.flatMap(p=>p.cursos||[]).filter(c=>!vistos.has(c.id)&&vistos.add(c.id)).map(c=>(niv[c.id]&&!c.nivel?{...c,nivel:niv[c.id]}:c)).map(c=>cats[c.id]?{...c,cat:cats[c.id][0],sub:cats[c.id][1]}:c)}}
// Los cursos de lectura que ya tienes se actualizan con la última versión del catálogo,
// conservando las lecciones hechas (se reconocen por su título).
function actualizarLectura(){let n=0;for(const m of MIOS){if(m.tipo!=='texto')continue;const c=CATALOGO.find(x=>x.id===m.id);if(!c)continue;
 const firma=x=>JSON.stringify(x.fases);if(firma(c)===firma(m))continue;const antes=plano(m).map((l,i)=>[l.t,(m.prog||[])[i]]),hechas=new Map(antes);
 const prog=plano(c).map(l=>hechas.get(l.t)||0);Object.assign(m,structuredClone({...c,prog}),{vis:m.vis});n++}
 if(n){guardar()}}
async function iniciar(){let cat=null;
 try{cat=await leerCatalogo('',{})}catch(e){cat={version:0,cursos:[]}}
 const guardado=st.get('catRemoto',null);if(guardado&&guardado.version>cat.version)cat=guardado;
 CATALOGO=cat.cursos.map(normalizar);actualizarLectura();
 const h0=location.hash.slice(1);if(VISTAS.includes(h0))S.v=h0;
 if(!st.get('bienvenida',0))S.v='bienvenida';
 if(NS&&NS.cuenta){try{CUENTA=await NS.cuenta.estado()}catch(e){}NS.cuenta.alCambiar(x=>{const antes=CUENTA.dentro;CUENTA=x;if(!x.activo&&COMUNIDAD.length){COMUNIDAD=[];pintar()}else if(x.activo&&!COMUNIDAD.length&&typeof cargarComunidad==='function')cargarComunidad();if(x.error)toast(x.error);else if(x.dentro&&!antes)toast('Has entrado en tu cuenta');cargarComunidad();pintar()})}
 aplicar();revisarHielo();pintar();cargarComunidad();
 if(NS){NS.version().then(v=>{const e=$('#ver');if(e)e.textContent='NextStep '+v})}
 // el catálogo se actualiza desde GitHub sin reinstalar la app
 try{const n=await leerCatalogo(URL_CAT,{cache:'no-store'});{if(n.version>cat.version&&Array.isArray(n.cursos)&&n.cursos.length){st.set('catRemoto',n);CATALOGO=n.cursos.map(normalizar);actualizarLectura();if(['catalogo','inicio'].includes(S.v))pintar()}}}catch(e){}}
iniciar();
