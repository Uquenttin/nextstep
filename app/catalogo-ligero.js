/* ---------- Cursos ligeros del catálogo ----------
   La mayoría de cursos del catálogo solo guardan el vídeo, el título y cuántas lecciones van en cada fase.
   Al abrir uno, NextStep lee sus capítulos de YouTube, crea las lecciones y lo guarda en el ordenador.
   Así el catálogo pesa poco y cada curso usa siempre los capítulos actuales del vídeo. */
const esLigero=c=>!!c.ligero&&!c.fases.some(f=>f.lec.length);
function prepararCatalogo(){for(const c of CATALOGO){if(c._prep)continue;c._prep=1;
 if(c.fases.some(f=>f.n&&!f.lec.length)){c.ligero=true;c.vid=c.vid||(c.fuente?null:c.id);c.n=c.fases.reduce((a,f)=>a+f.n,0);c.nivel=NIVELES.includes(c.nivel)?c.nivel:'Principiante';
  if(!c.desc){c.descAuto=true;c.desc=c.lang==='en'?`A course by ${c.autor} in ${c.n} lessons and ${hm(Math.round(c.dur/60))} of video, organised following the chapters published by the creator.`:`Curso de ${c.autor} en ${c.n} lecciones y ${hm(Math.round(c.dur/60))} de vídeo, organizado según los capítulos que publicó el autor.`}
  c.temas=c.temas||[];const g=st.get('cf3.'+c.id,null);if(g)Object.assign(c,g)}}}
const EMOJI=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}⏺✅]/gu;
function limpiarTitulo(t){t=(t||'').replace(EMOJI,'').replace(/^[\s\-|·:—–]+|[\s\-|·:—–]+$/g,'').replace(/^\d{1,3}\s*[-.)]\s*/,'').trim();
 if(t.length>3&&t===t.toUpperCase()&&/[A-ZÁÉÍÓÚÑ]/.test(t))t=t.charAt(0)+t.slice(1).toLowerCase();return t.slice(0,80)||'Lección'}
async function completar(c){if(!esLigero(c))return c;if(!NS)throw new Error('Abre el curso en la app de escritorio');
 const x=await NS.video(c.vid);if(x.estado!=='ok')throw new Error(x.motivo||'El vídeo no está disponible');
 const caps=x.caps.map(k=>({a:k.a,t:limpiarTitulo(k.t)}));
 // cortes: capítulos del autor + cambios de escena del vídeo (ver particion.js)
 const esc=await NS.escenas(c.vid).catch(()=>null);
 let lec=PARTICION.lecciones({dur:x.dur,caps,escenas:esc},{objetivo:CFG.tramo,titulo:c.t,parte:c.lang==='en'?'Part':'Parte',intro:c.lang==='en'?'Introduction':'Introducción'});
 lec.forEach(conDur);lec.forEach(l=>{delete l.src;delete l.vid});
 // fases cortas: entre 3 y 6 lecciones por fase (unos 20-30 minutos), así cada fase se hace llevadera
 const cuentas=c.fases.map(f=>f.n),nF=Math.max(c.fases.length,Math.ceil(lec.length/5));let fases;
 if(nF===c.fases.length&&cuentas.reduce((a,b)=>a+b,0)===lec.length){let i=0;fases=cuentas.map(n=>({lec:lec.slice(i,i+=n)}))}else fases=repartir(lec,nF).map(f=>({lec:f.lec}));
 const P=c.lang==='en'?'Part':'Parte';fases.forEach((f,i)=>f.t=(nF===c.fases.length&&c.fases[i]&&c.fases[i].t)||`${P} ${i+1}: ${f.lec[0].t.replace(/ \(\d+\/\d+\)$/,'').slice(0,40)}`);
 const paso=Math.max(1,Math.floor(lec.length/6)),temas=[];
 for(let i=0;i<lec.length&&temas.length<6;i+=paso){const t=lec[i].t.replace(/ \(\d+\/\d+\)$/,'');if(!temas.includes(t)&&!/^(intro|introducción|introduction|presentación|conclus|outro|despedida|próximos pasos)/i.test(t))temas.push(t)}
 const dur=x.dur||c.dur,datos={fases,temas:c.temas.length?c.temas:temas,dur,n:lec.length,ligero:false,yt:{vistas:x.vistas||0,megusta:x.megusta||''}};
 if(c.descAuto)datos.desc=c.lang==='en'?`A course by ${c.autor} in ${lec.length} lessons and ${hm(Math.round(dur/60))} of video. It covers ${datos.temas.slice(0,3).join(', ')} and more, following the chapters published by the creator.`:`Curso de ${c.autor} en ${lec.length} lecciones y ${hm(Math.round(dur/60))} de vídeo. Recorre ${datos.temas.slice(0,3).join(', ').toLowerCase()} y más, siguiendo los capítulos que publicó el autor.`;
 st.set('cf3.'+c.id,datos);Object.assign(c,datos);return c}

// Las tarjetas muestran el número de lecciones aunque el curso aún no esté completo
tarjetaCat=function(c){const ya=MIOS.some(m=>m.id===c.id),n=total(c)||c.n||0;
 return`<button class="card" data-ficha="${c.id}"><div class="thumb" style="${portada(c)}"><span class="dur">${hm(Math.round(c.dur/60))}</span></div><div class="bd"><span class="tag">${esc(c.sub||c.cat)} · ${(c.lang||'es')==='en'?'English':'Español'}${c.comunidad?' · Comunidad':''}</span><h4>${esc(c.t)}</h4><span class="autor">${esc(c.autor)}</span>
 <span class="meta" style="margin-top:auto;padding-top:6px">${etqNivel(c)} ${c.fases.length} fases · ${n} lecciones${c.votos?` · ★ ${c.media}`:''}${ya?' · <b style="color:var(--ok)">En tus cursos</b>':''}</span></div></button>`};

// La ficha completa el curso al abrirla para enseñar el temario real
const _ficha=V.ficha;
V.ficha=()=>{const c=todos().find(x=>x.id===S.fid);if(!esLigero(c))return _ficha();
 const id=c.id;completar(c).then(()=>{if(S.v==='ficha'&&S.fid===id)pintar()}).catch(e=>{const el=$('#cargaFicha');if(el)el.textContent='No se pudo cargar este curso: '+e.message});
 return`<div class="top"><div class="in"><button class="back" data-go="catalogo" aria-label="Volver">${ic('atras')}</button><h2>Catálogo</h2></div></div>
 <div class="wrap"><div class="ficha"><div><div class="thumb" style="${portada(c)}"><span class="dur">${hm(Math.round(c.dur/60))}</span></div></div>
 <div><span class="sello">${esc(c.cat)}</span><h1>${esc(c.t)}</h1><span style="color:var(--mu)">${esc(c.autor)}</span>
 <p style="margin:18px 0" id="cargaFicha">Preparando las lecciones: leyendo capítulos y cambios de escena…</p></div></div></div>`};

// Antes de añadir un curso ligero a "Mis cursos" se completan sus lecciones
document.addEventListener('click',e=>{const b=e.target.closest('[data-add],[data-a="bFin"]');if(!b||b.dataset.listo)return;
 const id=b.dataset.add||(b.classList.contains('pri')&&S.elige);if(!id)return;const c=CATALOGO.find(x=>x.id===id);if(!c||!esLigero(c))return;
 e.stopPropagation();e.preventDefault();const txt=b.textContent;b.disabled=true;b.textContent='Preparando el curso…';
 completar(c).then(()=>{b.disabled=false;b.textContent=txt;b.dataset.listo=1;b.click()}).catch(err=>{b.disabled=false;b.textContent=txt;toast('Este curso no está disponible ahora: '+err.message)})},true);

const _pintar=pintar;
pintar=function(){prepararCatalogo();_pintar()};
if(CATALOGO.length)pintar();

/* 0.8.3: los cursos de vídeo que ya estaban en «Mis cursos» sin empezar se reparten en lecciones más cortas
   (unos 5 minutos) y fases de 3 a 6 lecciones. Los cursos con progreso o editados a mano no se tocan. */
(()=>{if(st.get('corto083',0))return;let n=0;
 for(const c of MIOS){if(c.tipo==='texto'||c.propio||c.editado||(c.prog||[]).some(Boolean)||!c.fases||!c.fases.length)continue;
  const P=c.fases.flatMap(f=>f.lec);if(!P.length||P.some(l=>l.texto!=null||l.a==null||l.b==null))continue;
  const T=(CFG.tramo||5)*60,lec=[];
  for(const l of P){const L=l.b-l.a,k=L>T*1.7?Math.round(L/T):1,s=L/k,t0=l.t.replace(/ \(\d+\/\d+\)$/,'');
   for(let i=0;i<k;i++){const x={...l,a:Math.round(l.a+i*s),b:Math.round(l.a+(i+1)*s),t:k>1?`${t0} (${i+1}/${k})`:l.t};delete x.preguntas;if(i===0&&l.preguntas)x.preguntas=l.preguntas;x.dur=Math.max(1,Math.round((x.b-x.a)/60));lec.push(x)}}
  if(lec.length===P.length&&c.fases.every(f=>f.lec.length<=6))continue;
  const nF=Math.max(1,Math.ceil(lec.length/5)),F=repartir(lec,nF),P0=c.lang==='en'?'Part':'Parte';
  F.forEach((f,i)=>f.t=`${P0} ${i+1}: ${f.lec[0].t.replace(/ \(\d+\/\d+\)$/,'').slice(0,40)}`);c.fases=F;c.prog=[];n++}
 st.set('corto083',1);if(n)guardar()})();
