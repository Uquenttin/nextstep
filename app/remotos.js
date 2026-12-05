/* ---------- Cursos de Internet Archive y PeerTube en el catálogo ----------
   El catálogo solo guarda la dirección del curso (c.fuente). Al abrirlo, NextStep pide la lista
   de vídeos a la API pública del sitio y crea las lecciones con la misma partición que el resto.
   Después, en segundo plano, ajusta los cortes automáticos al silencio más cercano para que
   ninguna lección empiece a mitad de frase. */
(()=>{
const _completar=completar;
completar=async function(c){if(!c||!c.fuente||!esLigero(c))return _completar(c);
 if(!NS)throw new Error('Abre el curso en la app de escritorio');
 const x=await NS.fuente(c.fuente);if(!x||x.estado!=='ok')throw new Error(x&&x.motivo||'El curso no está disponible ahora');
 const en=c.lang==='en',vs=x.videos.filter(v=>v.url&&v.dur>20);if(!vs.length)throw new Error('El curso no tiene vídeos que se puedan reproducir');
 // lecciones de cada vídeo: el título del vídeo, partido en tramos si es largo
 const porVideo=vs.map(v=>PARTICION.lecciones({dur:v.dur,caps:[{a:0,t:limpiarTitulo(v.t)}].concat((v.caps||[]).filter(k=>k.a>0).map(k=>({a:k.a,t:limpiarTitulo(k.t)})))},{objetivo:CFG.tramo})
  .map(l=>({...l,url:v.url})));
 // fases cortas: se juntan vídeos seguidos hasta tener unas 5 lecciones (un vídeo largo puede ser una fase él solo)
 const fases=[];let cur=null;
 vs.forEach((v,i)=>{const t0=limpiarTitulo(v.t).replace(/^(lecture|lec|clase)\s*\d+\s*[:.-]\s*/i,'').replace(/^\d+[.)]\s*/,'');
  if(!cur||cur.lec.length>=5||cur.lec.length+porVideo[i].length>7){cur={t:t0.slice(0,48),lec:[]};fases.push(cur)}
  porVideo[i].forEach(l=>{conDur(l);cur.lec.push(l)})});
 fases.forEach((f,i)=>f.t=fases.length===1?(en?'Course':'Curso'):`${i+1}. ${f.t}`);
 const lec=fases.flatMap(f=>f.lec),dur=vs.reduce((a,v)=>a+v.dur,0);
 const temas=c.temas&&c.temas.length?c.temas:[...new Set(vs.map(v=>limpiarTitulo(v.t).replace(/^(lecture|lec|clase)\s*\d+\s*[:.-]\s*/i,'').replace(/^\d+[.)]\s*/,'')))].filter(t=>t.length>3&&!/^(clase|part|parte)\s*\d+$/i.test(t)).slice(0,6);
 const datos={fases,temas,dur,n:lec.length,ligero:false};st.set('cf3.'+c.id,datos);Object.assign(c,datos);return c};

// Ficha: texto de carga adecuado para estos cursos
const _ficha=V.ficha;
V.ficha=()=>{const h=_ficha();const c=todos().find(x=>x.id===S.fid);
 return c&&c.fuente&&esLigero(c)?h.replace('Preparando las lecciones: leyendo capítulos y cambios de escena…',`Leyendo las clases en ${/archive\.org/.test(c.fuente)?'Internet Archive':'PeerTube'}…`):h};

/* ----- ajuste de cortes al silencio, en segundo plano ----- */
let ocupado=false;
async function afinarCurso(ci){const c=MIOS[ci];if(ocupado||!c||!NS||!window.PARTICION)return;
 const L=plano(c),act=actual(c);
 // las próximas lecciones con corte automático que vienen de un archivo de vídeo
 const pend=L.map((l,g)=>({l,g})).filter(({l,g})=>g>=act&&g<act+6&&l.auto&&!l.af&&(l.url||l.archivo)&&g>0);
 if(!pend.length)return;ocupado=true;
 try{if(c.fuente)await NS.fuente(c.fuente).catch(()=>null);else NS.permitirRemotos([...new Set(pend.map(p=>p.l.url).filter(Boolean))]);
  for(const {l,g} of pend){if(S.v==='leccion')break; // no compite con el vídeo que se está viendo
   const src=l.archivo?'/video?p='+encodeURIComponent(l.archivo):'/remoto?u='+encodeURIComponent(l.url);
   const [t]=await PARTICION.afinarAudio(src,[l.a]).catch(()=>[l.a]);
   const prev=L[g-1],ok=Math.abs(t-l.a)<=12&&t>prev.a+30;
   // se guarda en el curso real (fases), no en la copia plana
   const fl=c.fases[l.fi].lec[l.li];if(ok){fl.a=Math.round(t*10)/10;const pf=c.fases[prev.fi].lec[prev.li];if(pf.url===fl.url||pf.archivo===fl.archivo)pf.b=fl.a}fl.af=1;guardar()}}
 finally{ocupado=false}}
const _pintar2=pintar;
pintar=function(){_pintar2();if(S.v==='curso')setTimeout(()=>afinarCurso(S.c),1500)};
})();
