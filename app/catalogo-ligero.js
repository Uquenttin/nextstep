/* ---------- Cursos ligeros del catálogo ----------
   La mayoría de cursos del catálogo solo guardan el vídeo, el título y cuántas lecciones van en cada fase.
   Al abrir uno, NextStep lee sus capítulos de YouTube, crea las lecciones y lo guarda en el ordenador.
   Así el catálogo pesa poco y cada curso usa siempre los capítulos actuales del vídeo. */
const esLigero=c=>!!c.ligero&&!c.fases.some(f=>f.lec.length);
function prepararCatalogo(){for(const c of CATALOGO){if(c._prep)continue;c._prep=1;
 if(c.fases.some(f=>f.n&&!f.lec.length)){c.ligero=true;c.vid=c.vid||c.id;c.n=c.fases.reduce((a,f)=>a+f.n,0);c.nivel=NIVELES.includes(c.nivel)?c.nivel:'Principiante';
  if(!c.desc){c.descAuto=true;c.desc=c.lang==='en'?`A course by ${c.autor} in ${c.n} lessons and ${hm(Math.round(c.dur/60))} of video, organised following the chapters published by the creator.`:`Curso de ${c.autor} en ${c.n} lecciones y ${hm(Math.round(c.dur/60))} de vídeo, organizado según los capítulos que publicó el autor.`}
  c.temas=c.temas||[];const g=st.get('cf.'+c.id,null);if(g)Object.assign(c,g)}}}
const EMOJI=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}⏺✅]/gu;
function limpiarTitulo(t){t=(t||'').replace(EMOJI,'').replace(/^[\s\-|·:—–]+|[\s\-|·:—–]+$/g,'').replace(/^\d{1,3}\s*[-.)]\s*/,'').trim();
 if(t.length>3&&t===t.toUpperCase()&&/[A-ZÁÉÍÓÚÑ]/.test(t))t=t.charAt(0)+t.slice(1).toLowerCase();return t.slice(0,80)||'Lección'}
async function completar(c){if(!esLigero(c))return c;if(!NS)throw new Error('Abre el curso en la app de escritorio');
 const x=await NS.video(c.vid);if(x.estado!=='ok')throw new Error(x.motivo||'El vídeo no está disponible');
 let caps=x.caps.map(k=>({a:k.a,t:limpiarTitulo(k.t)})),m=[];
 caps.forEach((k,i)=>{const b=i+1<caps.length?caps[i+1].a:x.dur;if(b-k.a<25&&i+1<caps.length)return;if(m.length&&k.a-m[m.length-1].a<25)return;m.push(k)});
 let lec=m.flatMap((k,i)=>{const b=i+1<m.length?m[i+1].a:x.dur;return b>k.a?trocear(k.t,k.a,b,c.vid,'capítulo'):[]});
 if(!lec.length){const T=CFG.tramo*60,n=Math.max(1,Math.ceil(x.dur/T));lec=[...Array(n)].map((_,i)=>({t:`${c.lang==='en'?'Part':'Parte'} ${i+1}`,a:i*T,b:Math.min(x.dur,(i+1)*T),vid:c.vid}))}
 lec.forEach(conDur);lec.forEach(l=>{delete l.src;delete l.vid});
 const cuentas=c.fases.map(f=>f.n);let fases;
 if(cuentas.reduce((a,b)=>a+b,0)===lec.length){let i=0;fases=cuentas.map(n=>({lec:lec.slice(i,i+=n)}))}else fases=repartir(lec,c.fases.length).map(f=>({lec:f.lec}));
 const P=c.lang==='en'?'Part':'Parte';fases.forEach((f,i)=>f.t=c.fases[i]&&c.fases[i].t||`${P} ${i+1}: ${f.lec[0].t.slice(0,40)}`);
 const paso=Math.max(1,Math.floor(lec.length/6)),temas=[];
 for(let i=0;i<lec.length&&temas.length<6;i+=paso){const t=lec[i].t.replace(/ \(\d+\/\d+\)$/,'');if(!temas.includes(t)&&!/^(intro|introducción|introduction|presentación|conclus|outro|despedida|próximos pasos)/i.test(t))temas.push(t)}
 const dur=x.dur||c.dur,datos={fases,temas:c.temas.length?c.temas:temas,dur,n:lec.length,ligero:false,yt:{vistas:x.vistas||0,megusta:x.megusta||''}};
 if(c.descAuto)datos.desc=c.lang==='en'?`A course by ${c.autor} in ${lec.length} lessons and ${hm(Math.round(dur/60))} of video. It covers ${datos.temas.slice(0,3).join(', ')} and more, following the chapters published by the creator.`:`Curso de ${c.autor} en ${lec.length} lecciones y ${hm(Math.round(dur/60))} de vídeo. Recorre ${datos.temas.slice(0,3).join(', ').toLowerCase()} y más, siguiendo los capítulos que publicó el autor.`;
 st.set('cf.'+c.id,datos);Object.assign(c,datos);return c}

// Las tarjetas muestran el número de lecciones aunque el curso aún no esté completo
tarjetaCat=function(c){const ya=MIOS.some(m=>m.id===c.id),n=total(c)||c.n||0;
 return`<button class="card" data-ficha="${c.id}"><div class="thumb" style="${portada(c)}"><span class="dur">${hm(Math.round(c.dur/60))}</span></div><div class="bd"><span class="tag">${esc(c.cat)} · ${(c.lang||'es')==='en'?'English':'Español'}${c.comunidad?' · Comunidad':''}</span><h4>${esc(c.t)}</h4><span class="autor">${esc(c.autor)}</span>
 <span class="meta" style="margin-top:auto;padding-top:6px">${etqNivel(c)} ${c.fases.length} fases · ${n} lecciones${c.votos?` · ★ ${c.media}`:''}${ya?' · <b style="color:var(--ok)">En tus cursos</b>':''}</span></div></button>`};

// La ficha completa el curso al abrirla para enseñar el temario real
const _ficha=V.ficha;
V.ficha=()=>{const c=todos().find(x=>x.id===S.fid);if(!esLigero(c))return _ficha();
 const id=c.id;completar(c).then(()=>{if(S.v==='ficha'&&S.fid===id)pintar()}).catch(e=>{const el=$('#cargaFicha');if(el)el.textContent='No se pudo cargar este curso: '+e.message});
 return`<div class="top"><div class="in"><button class="back" data-go="catalogo" aria-label="Volver">${ic('atras')}</button><h2>Catálogo</h2></div></div>
 <div class="wrap"><div class="ficha"><div><div class="thumb" style="${portada(c)}"><span class="dur">${hm(Math.round(c.dur/60))}</span></div></div>
 <div><span class="sello">${esc(c.cat)}</span><h1>${esc(c.t)}</h1><span style="color:var(--mu)">${esc(c.autor)}</span>
 <p style="margin:18px 0" id="cargaFicha">Leyendo los capítulos del vídeo en YouTube…</p></div></div></div>`};

// Antes de añadir un curso ligero a "Mis cursos" se completan sus lecciones
document.addEventListener('click',e=>{const b=e.target.closest('[data-add],[data-a="bFin"]');if(!b||b.dataset.listo)return;
 const id=b.dataset.add||(b.classList.contains('pri')&&S.elige);if(!id)return;const c=CATALOGO.find(x=>x.id===id);if(!c||!esLigero(c))return;
 e.stopPropagation();e.preventDefault();const txt=b.textContent;b.disabled=true;b.textContent='Preparando el curso…';
 completar(c).then(()=>{b.disabled=false;b.textContent=txt;b.dataset.listo=1;b.click()}).catch(err=>{b.disabled=false;b.textContent=txt;toast('Este curso no está disponible ahora: '+err.message)})},true);

const _pintar=pintar;
pintar=function(){prepararCatalogo();_pintar()};
if(CATALOGO.length)pintar();
