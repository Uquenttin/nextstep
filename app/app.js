const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NS=window.ns||null;
const DB=NS?{...NS.datos}:(()=>{try{return JSON.parse(localStorage.getItem('nsdb')||'{}')}catch(e){return{}}})();let _g=null;
function volcar(){clearTimeout(_g);_g=null;if(NS)NS.guardar(DB);else try{localStorage.setItem('nsdb',JSON.stringify(DB))}catch(e){}}
const st={get(k,d){const v=DB[k];if(v==null)return d;try{return JSON.parse(v)}catch(e){return d}},set(k,v){DB[k]=JSON.stringify(v);clearTimeout(_g);_g=setTimeout(volcar,250)}};
// Al cerrar se guarda todo al instante (el guardado normal espera 250 ms)
window.addEventListener('beforeunload',()=>{clearTimeout(_g);_g=null;if(NS&&NS.guardarYa)NS.guardarYa(DB);else volcar()});
const I={
 casa:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 libro:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
 brujula:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 mas:'<path d="M12 5v14M5 12h14"/>',
 atras:'<path d="M15 5l-7 7 7 7"/>',
 buscar:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 subir:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 reloj:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 pin:'<path d="M5 4h14v17l-7-4-7 4z"/>',
 code:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
 globo:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 nota:'<path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
 func:'<path d="M14 4h-2a3 3 0 0 0-3 3v13M5 10h8M15 14l5 6M20 14l-5 6"/>',
 pincel:'<path d="M14 4l6 6-9 9H5v-6z"/><path d="M12 6l6 6"/>',
 cartera:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
 term:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>',
 ajustes:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z"/>'};
const CI={
 casa:'<path d="M7 15h18v11a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="#ffc21a"/><path d="M7 25h18v1a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" fill="#e8a400"/><path d="M13 29v-6.5a3 3 0 0 1 6 0V29z" fill="#b87400"/><path d="M14.2 4.3a2.7 2.7 0 0 1 3.6 0l10.3 9.4c1.7 1.6.6 4.3-1.7 4.3H5.6c-2.3 0-3.4-2.7-1.7-4.3z" fill="#ff5a36"/><path d="M4.1 16.6c.4.9 1.2 1.4 2.1 1.4h19.6c.9 0 1.7-.5 2.1-1.4z" fill="#e23f1c"/><path d="M9.5 12.2 15 7.2" stroke="#ff9a80" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
 libro:'<path d="M7 4h17a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H7z" fill="#1ea7f0"/><path d="M7 25h20v1a3 3 0 0 1-3 3H7z" fill="#1584c4"/><rect x="4.5" y="4" width="5.5" height="25" rx="2.7" fill="#1584c4"/><rect x="13" y="9" width="10" height="4" rx="2" fill="#fff"/><rect x="13" y="15.5" width="6.5" height="3.2" rx="1.6" fill="#bfe8ff"/><path d="M20 4h4v8.5l-2-1.6-2 1.6z" fill="#ff4b4b"/>',
 brujula:'<circle cx="16" cy="16.6" r="13" fill="#0f9e7e"/><circle cx="16" cy="15.4" r="13" fill="#18c29c"/><circle cx="16" cy="15.4" r="9.6" fill="#eafff9"/><path d="m16 7.6 3.2 7.8H12.8z" fill="#ff4b4b"/><path d="m16 23.2-3.2-7.8h6.4z" fill="#9aa8b4"/><circle cx="16" cy="15.4" r="1.9" fill="#3d4650"/>',
 mas:'<rect x="3.5" y="5" width="25" height="24" rx="8" fill="#46a302"/><rect x="3.5" y="3.5" width="25" height="23.5" rx="8" fill="#58cc02"/><path d="M8 9.5c1.5-2 3.5-3 6-3" stroke="#8ee04a" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M16 9.6v11.2M10.4 15.2h11.2" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
 notas:'<rect x="6" y="5" width="20" height="24.5" rx="4" fill="#e3a600"/><rect x="6" y="4" width="20" height="23.5" rx="4" fill="#ffc800"/><path d="M11 12h10M11 16.5h10M11 21h6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><rect x="10" y="2" width="3" height="5.5" rx="1.5" fill="#8a6a00"/><rect x="19" y="2" width="3" height="5.5" rx="1.5" fill="#8a6a00"/>',
 ajustes:'<path d="M14.1 3.4h3.8l.7 3.4a10 10 0 0 1 2.6 1.1l2.9-1.9 2.7 2.7-1.9 2.9a10 10 0 0 1 1.1 2.6l3.4.7v3.8l-3.4.7a10 10 0 0 1-1.1 2.6l1.9 2.9-2.7 2.7-2.9-1.9a10 10 0 0 1-2.6 1.1l-.7 3.4h-3.8l-.7-3.4a10 10 0 0 1-2.6-1.1l-2.9 1.9-2.7-2.7 1.9-2.9a10 10 0 0 1-1.1-2.6l-3.4-.7v-3.8l3.4-.7a10 10 0 0 1 1.1-2.6L5.2 9.4 7.9 6.7l2.9 1.9a10 10 0 0 1 2.6-1.1z" fill="#8f6ad8" transform="translate(0 1.2)"/><path d="M14.1 3.4h3.8l.7 3.4a10 10 0 0 1 2.6 1.1l2.9-1.9 2.7 2.7-1.9 2.9a10 10 0 0 1 1.1 2.6l3.4.7v3.8l-3.4.7a10 10 0 0 1-1.1 2.6l1.9 2.9-2.7 2.7-2.9-1.9a10 10 0 0 1-2.6 1.1l-.7 3.4h-3.8l-.7-3.4a10 10 0 0 1-2.6-1.1l-2.9 1.9-2.7-2.7 1.9-2.9a10 10 0 0 1-1.1-2.6l-3.4-.7v-3.8l3.4-.7a10 10 0 0 1 1.1-2.6L5.2 9.4 7.9 6.7l2.9 1.9a10 10 0 0 1 2.6-1.1z" fill="#b48cff"/><circle cx="16" cy="16" r="5.2" fill="#fff"/><circle cx="16" cy="16" r="2.6" fill="#8f6ad8"/>',
 reloj:'<circle cx="16" cy="17" r="13" fill="#d97a00"/><circle cx="16" cy="15.8" r="13" fill="#ff9600"/><circle cx="16" cy="15.8" r="9.5" fill="#fff4e3"/><path d="M16 9.5v6.3l4 2.6" stroke="#b35f00" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
 llama:'<path class="f1" d="M16 2.6c1.1 4.6 8.7 7.6 8.7 15.9a8.7 8.7 0 0 1-17.4 0c0-4.5 2.3-7.1 3.9-9.4.4 2.3 1.6 3.5 3.1 3.9C13.3 9 14 5.6 16 2.6z" fill="#ff9600"/><path class="f2" d="M16 14.6c1.4 2.4 4.4 3.8 4.4 6.9a4.4 4.4 0 0 1-8.8 0c0-3.1 3-4.5 4.4-6.9z" fill="#ffc800"/>',
 hielo:'<path d="M16 2.5 25.5 8l.5 11.6L16 27l-10-7.4.5-11.6z" fill="#6cc6fb"/><path d="M16 2.5 25.5 8 16 13 6.5 8z" fill="#bfe9ff"/><path d="M6.5 8 16 13v14l-10-7.4z" fill="#8fd6ff"/><path d="M16 13.6c1.2 2.1 3.7 3.3 3.7 6a3.7 3.7 0 0 1-7.4 0c0-2.7 2.5-3.9 3.7-6z" fill="#1d9bf0"/><rect x="9" y="21" width="2.8" height="6" rx="1.4" fill="#6cc6fb"/><rect x="20.6" y="21.5" width="2.8" height="7" rx="1.4" fill="#6cc6fb"/><path d="M10 9.4 15 6.6" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
 diana:'<circle cx="15" cy="17" r="12" fill="#58cc02"/><circle cx="15" cy="17" r="8.4" fill="#fff"/><circle cx="15" cy="17" r="5" fill="#58cc02"/><circle cx="15" cy="17" r="1.9" fill="#fff"/><path d="M15 17 27 5" stroke="#3f8f00" stroke-width="2.6" stroke-linecap="round"/><path d="M24.2 4.2 27 1.6l.6 3.8 3.8.6-2.6 2.8-3.4-.4z" fill="#3f8f00"/>'};
const NODO={
 lock:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 skip:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 6l7 6-7 6zM12 6l7 6-7 6z"/></svg>'};

const LOGOS=[
 {n:'Camino',d:'Tres pasos que suben: el progreso del curso',s:c=>`<svg viewBox="0 0 120 120"><rect x="6" y="6" width="108" height="108" rx="30" fill="${c}"/><circle cx="38" cy="80" r="12" fill="#fff"/><circle cx="60" cy="58" r="12" fill="#fff" opacity=".7"/><circle cx="82" cy="36" r="12" fill="#fff" opacity=".4"/></svg>`}
];

const ci=n=>`<svg class="ci ci-${n}" viewBox="0 0 32 32" aria-hidden="true">${CI[n]}</svg>`;
const ic=(n,c='i')=>`<svg class="${c}" viewBox="0 0 24 24">${I[n]}</svg>`;
Object.assign(I,{lapiz:'<path d="M15 5l4 4L8 20H4v-4z"/>',arriba:'<path d="M12 19V5M6 11l6-6 6 6"/>',abajo:'<path d="M12 5v14M6 13l6 6 6-6"/>',tijera:'<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 8.5 20 18M8.5 15.5 20 6"/>',unir:'<path d="M8 6v4a4 4 0 0 0 8 0V6M12 14v5"/>',papelera:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',teclado:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',publicar:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',pausa:'<path d="M9 5v14M15 5v14"/>',corazon:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'});

/* ---------- datos ---------- */
let CATALOGO=[];const normalizar=c=>{c.fases.forEach(f=>f.lec.forEach(l=>l.dur=Math.max(1,Math.round((l.b-l.a)/60))));return c};
let COMUNIDAD=[];                  // cursos publicados por otras personas (Supabase)
let CUENTA={activo:false};          // estado de la cuenta (sin tokens: viven en el proceso principal)
const NIVELES=['Principiante','Intermedio','Avanzado','Experto'];
const nivelDe=c=>NIVELES.includes(c.nivel)?c.nivel:'Principiante';
const etqNivel=c=>`<span class="nv n${NIVELES.indexOf(nivelDe(c))}">${nivelDe(c)}</span>`;
const todos=()=>[...CATALOGO,...COMUNIDAD];
let MIOS=st.get('mios',[]);
const guardar=()=>st.set('mios',MIOS);
let CFG={tema:'oscuro',texto:'normal',sonidos:true,auto:false,vel:'1',tramo:5,cartel:true,mov:true,hora:true,meta:1,...st.get('cfg',{})};
if(!st.get('cfg083',0)){if(CFG.tramo>=10)CFG.tramo=5;st.set('cfg083',1);st.set('cfg',CFG)}
let DIAS=st.get('dias',{});        // {"2026-12-02": nº de lecciones completadas ese día}
let OBJ=st.get('obj',{});          // {"2026-12-02": objetivo que había ese día al cumplirlo}
let VAL=st.get('val',{});          // {idCurso: 1..5}
const FC=[['#7b6cf6','#5d4fd6'],['#2f9be0','#1f78b3'],['#16b39a','#0e8774'],['#e8578f','#b83a6c'],['#f0a12b','#bf7a12'],['#58b947','#3d8c30'],['#ef6a4c','#be4a30'],['#8a63d8','#6744ad']];
const fc=i=>FC[i%FC.length];
const total=c=>c.fases.reduce((a,f)=>a+f.lec.length,0);
const plano=c=>c.fases.flatMap((f,fi)=>f.lec.map((l,li)=>({...l,fi,li})));
const hechas=c=>(c.prog||[]).filter(Boolean).length;
const pct=c=>total(c)?Math.round(hechas(c)/total(c)*100):0;
const actual=c=>{const p=c.prog||[];let i=0;while(p[i])i++;return Math.min(i,total(c)-1)};
const terminado=c=>hechas(c)>=total(c)&&total(c)>0;
const faseDe=(c,g)=>{let f=0;while(f<c.fases.length-1&&g>=c.fases[f].lec.length){g-=c.fases[f].lec.length;f++}return f};
const inicioFase=(c,f)=>c.fases.slice(0,f).reduce((a,x)=>a+x.lec.length,0);
const minTot=c=>plano(c).reduce((a,l)=>a+l.dur,0);
const minRest=c=>plano(c).filter((_,i)=>!(c.prog||[])[i]).reduce((a,l)=>a+l.dur,0);
/* Creador del curso: nombre subrayado con enlace a sus redes (texto) o a su canal (vídeo) y cartel para seguirle */
const CANAL=st.get('canales',{});
function urlAutor(c){return c.autorUrl||c.canal||(c.vid&&CANAL[c.vid])||null}
function redAutor(c){if(c.autorRed)return c.autorRed;const u=urlAutor(c)||'';return/youtube\.com|youtu\.be/.test(u)?'YouTube':/github\.com/.test(u)?'GitHub':/x\.com|twitter\.com/.test(u)?'X':/linkedin/.test(u)?'LinkedIn':/instagram/.test(u)?'Instagram':/mastodon|fosstodon/.test(u)?'Mastodon':'su web'}
function pedirCanal(c){if(!c.vid||c.autorUrl||c.canal||CANAL[c.vid]!=null||!navigator.onLine)return;CANAL[c.vid]='';
 fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v='+c.vid)}`).then(r=>r.ok?r.json():null).then(j=>{if(j&&/^https:\/\/www\.youtube\.com\//.test(j.author_url||'')){CANAL[c.vid]=j.author_url;st.set('canales',CANAL);pintar()}else delete CANAL[c.vid]}).catch(()=>{delete CANAL[c.vid]})}
function creador(c){const u=urlAutor(c);if(!u)pedirCanal(c);return u?`<a class="creador" href="${esc(u)}" target="_blank" rel="noopener" title="Abrir ${esc(redAutor(c))}">${esc(c.autor)}</a>`:`<span class="creador sin">${esc(c.autor)}</span>`}
function sigue(c){if(!c.autor||c.autor==='Tú'||c.propio)return'';return`<p class="por-autor">Por ${creador(c)}</p>`}
const esTxt=c=>c.tipo==='texto'||!!(c.fases&&c.fases.length&&c.fases.some(f=>f.lec.length)&&c.fases.every(f=>f.lec.every(l=>l.texto!=null||l.os)));
const durB=c=>esTxt(c)?'<span class="dur">Lectura</span>':`<span class="dur">${hm(Math.round((c.dur||0)/60))}</span>`;
const hm=m=>m>=60?`${Math.floor(m/60)} h${m%60?' '+m%60+' min':''}`:`${m} min`;
const reloj=s=>{s=Math.max(0,Math.round(s));const h=s/3600|0,m=(s%3600)/60|0,x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const hoyISO=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const miniatura=v=>`https://i.ytimg.com/vi/${v}/mqdefault.jpg`;
/* Portadas: miniatura del vídeo o imagen del curso; si no hay, una portada propia con la categoría y el título */
const PAL_CAT={'Programación':['#2f5fd0','#1d3f99'],'Ajedrez':['#3b3b46','#1f1f27'],'Idiomas':['#0f8f8a','#0a6460'],'Matemáticas':['#c2410c','#8a2d07'],'Ciberseguridad':['#14532d','#0b3a1f'],'Historia':['#8a5a1c','#5c3a10'],'Lengua y literatura':['#7c2d5a','#561e3e'],'Ciencias':['#0e7490','#0a5266'],'Datos e IA':['#5b3fd0','#3d28a0'],'Sistemas y nube':['#1e40af','#152c7a']};
function portadaPropia(c){const[a,b]=PAL_CAT[c.cat]||[fc(c.t.length)[0],fc(c.t.length+3)[0]],t=String(c.t||'').replace(/[<>&"]/g,'');
 const pal=t.split(/\s+/),L=[];let cur='';for(const w of pal){if((cur+' '+w).trim().length>20&&cur){L.push(cur);cur=w}else cur=(cur+' '+w).trim()}if(cur)L.push(cur);
 const lin=L.slice(0,3);if(L.length>3)lin[2]=lin[2].replace(/\s*\S*$/,'')+'…';const y0=180-lin.length*30;
 const cat=String(c.sub||(c.cat==='Mío'?'Curso propio':c.cat)||'Curso').toUpperCase().replace(/[<>&"]/g,'');
 const svg=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 225'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient><pattern id='p' width='22' height='22' patternUnits='userSpaceOnUse'><circle cx='2' cy='2' r='1.3' fill='#fff' opacity='.12'/></pattern></defs><rect width='400' height='225' fill='url(#g)'/><rect width='400' height='225' fill='url(#p)'/><circle cx='370' cy='20' r='90' fill='#fff' opacity='.06'/><text x='24' y='38' font-family='Nunito,Segoe UI,sans-serif' font-size='13' font-weight='800' letter-spacing='1.5' fill='#fff' opacity='.75'>${cat}</text>${lin.map((l,i)=>`<text x='24' y='${y0+i*30}' font-family='Nunito,Segoe UI,sans-serif' font-size='25' font-weight='900' fill='#fff'>${l}</text>`).join('')}<rect x='24' y='196' width='36' height='4' rx='2' fill='#fff' opacity='.8'/></svg>`;
 return`background-image:url(data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g,'%27').replace(/\(/g,'%28').replace(/\)/g,'%29')})`}
const portada=c=>c.img?`background-image:url(${c.img}),${portadaPropia(c).slice(17)}`:c.vid?`background-image:url(${miniatura(c.vid)})`:portadaPropia(c);// si la imagen no carga, se ve la portada propia debajo
const nota=(c,g)=>st.get('n.'+c.id+'.'+g,'');

/* ---------- aviso de logro (diana) ---------- */
function logro(t){const d=document.createElement('div');d.className='logro';d.innerHTML=`${ci('diana')}<b>${esc(t)}</b>`;document.body.append(d);window.SONIDO&&SONIDO.tocar('bien');setTimeout(()=>d.classList.add('fuera'),1700);setTimeout(()=>d.remove(),2200)}
/* ---------- racha ---------- */
// Un día cuenta para la racha si se cumplió el objetivo que había ese día (cambiar el objetivo no borra días pasados)
function sumarDia(){const k=hoyISO();DIAS[k]=(DIAS[k]||0)+1;if(DIAS[k]>=CFG.meta&&!OBJ[k]){OBJ[k]=CFG.meta;st.set('obj',OBJ)}st.set('dias',DIAS);if(DIAS[k]===CFG.meta)ganarHielo()}
// Protectores de racha: se gana 1 cada 7 días seguidos (máximo 2) y cubre un día sin estudiar
let HIELO=st.get('hielo',{n:0,usados:{},ganados:{}});
const congelado=k=>!!HIELO.usados[k];
const cumplido=k=>congelado(k)||(k===hoyISO()?(DIAS[k]||0)>=CFG.meta:(!!OBJ[k]||(DIAS[k]||0)>=CFG.meta));
function revisarHielo(){const d=new Date();d.setDate(d.getDate()-1);const faltan=[];
 while(faltan.length<3&&!cumplido(hoyISO(d))){faltan.push(hoyISO(d));d.setDate(d.getDate()-1)}
 if(!faltan.length||faltan.length>HIELO.n)return;let n=0;const e=new Date(d);while(cumplido(hoyISO(e))&&n<1){n++;e.setDate(e.getDate()-1)}if(!n)return;
 faltan.forEach(k=>HIELO.usados[k]=1);HIELO.n-=faltan.length;st.set('hielo',HIELO);setTimeout(()=>toast(faltan.length===1?'Un protector ha salvado tu racha de ayer':'Tus protectores han salvado tu racha'),1200)}
function ganarHielo(){const r=racha(),k=hoyISO();if(r>0&&r%7===0&&!HIELO.ganados[k]&&HIELO.n<2){HIELO.ganados[k]=1;HIELO.n++;st.set('hielo',HIELO);setTimeout(()=>toast('¡7 días seguidos! Has ganado un protector de racha'),900)}}
function racha(){let n=0;const d=new Date();if(!cumplido(hoyISO(d)))d.setDate(d.getDate()-1);
 while(cumplido(hoyISO(d))){n++;d.setDate(d.getDate()-1)}return n}
const hoyN=()=>DIAS[hoyISO()]||0;

/* ---------- estado ---------- */
let S={nivel:'Todos',niv:'Principiante',idioma:'todos',v:'inicio',c:0,f:0,l:0,cat:'Todas',sub:'',q:'',filtro:'curso',orden:'reciente',nq:'',paso:0};
const VISTAS=['inicio','cursos','catalogo','crear','notas','ajustes'];
function ir(v,x={}){cerrar();Object.assign(S,{v},x);if(VISTAS.includes(v))history.replaceState(null,'',v==='inicio'?location.pathname:'#'+v);pintar();const m=$('#main');if(m)m.scrollTop=0}
function aplicar(){const r=document.documentElement;r.dataset.theme=CFG.tema==='claro'?'light':'dark';const z={pequeño:.92,normal:1,grande:1.1}[CFG.texto]||1;document.body.style.zoom=z;r.style.setProperty('--z',z);r.classList.toggle('quieto',!CFG.mov)}
const setc=(k,v)=>{CFG[k]=v;st.set('cfg',CFG);aplicar();pintar()};

function lateral(){const n=[['inicio','casa','Inicio'],['cursos','libro','Mis cursos'],['catalogo','brujula','Catálogo'],['crear','mas','Crear curso'],['notas','notas','Mis notas'],['ajustes','ajustes','Configuración']];
 const on=['curso','leccion','editar','repaso'].includes(S.v)?'cursos':S.v==='ficha'?'catalogo':S.v;const r=racha(),hoyOk=hoyN()>=CFG.meta;
 return`<div class="marca"><span>${LOGOS[0].s('var(--ac)')}</span>NextStep</div>
 <div class="racha ${r?'':'off'} ${hoyOk?'hoy':''}" data-racha role="button" tabindex="0" title="Ver el calendario de tu racha"><div class="rc-top"><span class="rc-ic">${ci('llama')}</span><span><b>${r}</b><small>${r===1?'día de racha':'días de racha'}</small></span>${HIELO.n?`<span class="rc-hielo" title="Protectores de racha: cubren un día sin estudiar">${ci('hielo')}<b>${HIELO.n}</b></span>`:''}</div><div class="rc-sem">${(()=>{const d=new Date(),w=(d.getDay()+6)%7;return['L','M','X','J','V','S','D'].map((l,i)=>{const x=new Date(d);x.setDate(d.getDate()-w+i);const k=hoyISO(x),f=i>w?'fut':congelado(k)?'hielo':cumplido(k)?'ok':i===w?'hoy':'';return`<i class="${f}" title="${f==='hielo'?'Día salvado por un protector':l}">${f==='hielo'?ci('hielo'):`<em>${l}</em>`}</i>`}).join('')})()}</div>${!hoyOk&&r?'<small class="rc-av">Completa hoy para no perderla</small>':''}</div>
 ${n.map(([v,i,t])=>`<button class="nav ${on===v?'on':''}" data-go="${v}">${ci(i)}<span>${t}</span></button>`).join('')}`}

/* ---------- vistas ---------- */
const V={};
V.bienvenida=()=>{const p=S.paso;const pts=`<div class="puntos">${[0,1,2].map(i=>`<i class="${i<=p?'on':''}"></i>`).join('')}</div>`;
 const logo=`<div style="width:64px;height:64px;margin:0 auto">${LOGOS[0].s('var(--ac)')}</div>`;
 if(p===0)return`<div class="bien"><div class="caja">${logo}${pts}<h1>Bienvenido a NextStep</h1><p>Convierte vídeos de YouTube en cursos paso a paso. ¿Cómo te llamas?</p>
  <input id="bNom" placeholder="Tu nombre" value="${esc(st.get('nombre',''))}" autocomplete="off"><div style="margin-top:26px;display:flex;gap:10px;justify-content:center"><button class="btn ghost" data-a="bSalta">Ahora no</button><button class="btn pri" data-a="bSig">Continuar</button></div></div></div>`;
 if(p===1)return`<div class="bien"><div class="caja">${logo}${pts}<h1>Elige el aspecto</h1><p>Puedes cambiarlo cuando quieras en Configuración.</p>
  <div class="temas-e">${[['oscuro','Oscuro','#111214','#17181b','#2a2c31'],['claro','Claro','#f7f7f8','#ffffff','#e4e4e8']].map(([v,t,a,b,c])=>`<button class="tema-e ${CFG.tema===v?'on':''}" data-tema="${v}"><div class="m" style="background:${a};border:1px solid ${c}"><span style="background:${b};border-right:1px solid ${c}"></span><span style="display:grid;place-items:center"><span style="width:26px;height:24px;border-radius:50%;background:#7b6cf6;box-shadow:0 4px 0 #5d4fd6"></span></span></div><b>${t}</b></button>`).join('')}</div>
  <div style="display:flex;gap:10px;justify-content:center"><button class="btn ghost" data-a="bAtras">Atrás</button><button class="btn pri" data-a="bSig">Continuar</button></div></div></div>`;
 return`<div class="bien"><div class="caja">${logo}${pts}<h1>Elige tu primer curso</h1><p>Empieza con uno del catálogo. También puedes crear el tuyo más tarde.</p>
  <div class="elige">${CATALOGO.map(c=>`<button data-elige="${c.id}" class="${S.elige===c.id?'on':''}"><div class="thumb" style="${portada(c)}">${durB(c)}</div><b>${esc(c.t)}</b></button>`).join('')}</div>
  <div style="display:flex;gap:10px;justify-content:center"><button class="btn ghost" data-a="bAtras">Atrás</button><button class="btn ghost" data-a="bFin">Lo elegiré luego</button><button class="btn pri" data-a="bFin" ${S.elige?'':'disabled style="opacity:.5"'}>Empezar curso</button></div></div></div>`};

V.inicio=()=>{const n=st.get('nombre','');const d=new Date();const act=MIOS.filter(c=>!terminado(c)&&!c.pausa).sort((a,b)=>(b.vis||0)-(a.vis||0));const c=act[0];
 const h=d.getHours(),sal=h<6?'Buenas noches':h<14?'Buenos días':h<21?'Buenas tardes':'Buenas noches';const hn=hoyN(),m=CFG.meta,r=racha();
 const sem=[...Array(7)].map((_,i)=>{const x=new Date();x.setDate(x.getDate()-6+i);return x});
 return`<div class="wrap">
 <div class="head"><div><h1>${sal}${n?', '+esc(n):''}</h1><p>${n?'¿Qué aprendemos hoy?':'<button class="nombre" data-a="nombre">Añade tu nombre</button> para personalizar NextStep.'}</p></div>
 ${CFG.hora?`<div class="reloj"><b id="hora">${d.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})}</b>${d.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})}</div>`:''}</div>
 <div class="hero">
  ${c?`<div class="panel cont"><div class="mini" style="${portada(c)};width:190px"></div>
   <div style="flex:1"><h2>${esc(c.t)}</h2><p>Siguiente: ${esc(plano(c)[actual(c)].t)} · ${esc(c.fases[faseDe(c,actual(c))].t)}</p>
   <div class="prow" style="margin-bottom:16px"><div class="pbar"><i style="width:${pct(c)}%"></i></div>${pct(c)}%</div>
   <button class="btn pri" data-leccion="${MIOS.indexOf(c)}">Continuar</button></div></div>`
   :`<div class="panel cont"><div style="flex:1"><h2>Empieza tu primer curso</h2><p>Elige uno del catálogo o crea el tuyo con enlaces de YouTube.</p><div style="display:flex;gap:10px"><button class="btn pri" data-go="catalogo">Ver catálogo</button><button class="btn" data-go="crear">Crear curso</button></div></div></div>`}
  <div class="acciones">
   <button class="accion" data-go="cursos"><span class="ico">${ci('libro')}</span><span><b>Cursos activos</b><small>${act.length} en marcha</small></span></button>
   <button class="accion" data-go="catalogo"><span class="ico">${ci('brujula')}</span><span><b>Ver el catálogo</b><small>${todos().length} cursos gratis</small></span></button>
   <button class="accion" data-go="crear"><span class="ico">${ci('mas')}</span><span><b>Crear curso</b><small>Desde YouTube o MP4</small></span></button>
  </div></div>
 <div class="fila2">
  <div class="panel"><div class="obj"><div class="aro" style="--p:${Math.min(100,hn/m*100)}%"><b>${Math.min(hn,m)}/${m}</b></div>
   <div><h3 style="font-size:18px">${hn>=m?'Objetivo de hoy cumplido':'Objetivo de hoy'}${hn>m?` <small style="color:var(--mu);font-weight:700">· ${hn} lecciones hoy</small>`:''}</h3><p style="margin:4px 0 0;color:var(--mu);font-size:14px">${hn>=m?`Llevas ${r} ${r===1?'día':'días'} seguidos. Vuelve mañana para seguir.`:`Completa ${m-hn} ${m-hn===1?'lección':'lecciones'} más para ${r?'mantener tu racha de '+r+(r===1?' día':' días'):'empezar una racha'}.`}</p>
   <button class="btn sm ghost" data-a="meta" style="padding:0;margin-top:6px">Cambiar objetivo</button></div></div></div>
  <div class="panel"><div class="sec-t" style="margin:0"><h3 style="font-size:16px">Esta semana</h3><small style="color:var(--mu)">${Object.values(DIAS).reduce((a,b)=>a+b,0)} lecciones en total</small></div>
   <div class="cal">${sem.map(x=>`<span class="dia">${x.toLocaleDateString('es-ES',{weekday:'narrow'})}</span>`).join('')}${sem.map(x=>{const k=DIAS[hoyISO(x)]||0;return`<span class="${cumplido(hoyISO(x))?'m':k?'p':''} ${hoyISO(x)===hoyISO()?'hoy':''}" title="${k} lecciones">${x.getDate()}</span>`}).join('')}</div></div>
 </div>
 <div class="sec-t"><h3>Del catálogo</h3><button class="btn sm ghost" data-go="catalogo">Ver todo</button></div>
 <div class="grid">${CATALOGO.filter(x=>!MIOS.some(m=>m.id===x.id)).slice(0,4).map(tarjetaCat).join('')}</div></div>`};

V.cursos=()=>{const F={curso:c=>!terminado(c)&&!c.pausa,pausa:c=>c.pausa&&!terminado(c),hecho:terminado};
 const O={reciente:(a,b)=>(b.vis||0)-(a.vis||0),progreso:(a,b)=>pct(b)-pct(a),nombre:(a,b)=>a.t.localeCompare(b.t)};
 const l=MIOS.filter(F[S.filtro]).sort(O[S.orden]);const cnt=k=>MIOS.filter(F[k]).length;
 return`<div class="wrap"><div class="head"><div><h1>Mis cursos</h1><p>${MIOS.length} cursos · ${MIOS.reduce((a,c)=>a+hechas(c),0)} lecciones hechas</p></div><button class="btn pri" data-go="crear">${ic('mas')}Crear curso</button></div>
 <div class="filtros">${[['curso','En curso'],['pausa','Pausados'],['hecho','Completados']].map(([k,t])=>`<button class="chip ${S.filtro===k?'on':''}" data-filtro="${k}">${t} · ${cnt(k)}</button>`).join('')}
  <select class="sel" id="orden" aria-label="Ordenar">${[['reciente','Último abierto'],['progreso','Progreso'],['nombre','Nombre']].map(([k,t])=>`<option value="${k}" ${S.orden===k?'selected':''}>${t}</option>`).join('')}</select></div>
 ${l.length?`<div class="grid">${l.map(c=>tarjetaMia(c)).join('')}</div>`:`<div class="vacio">${S.filtro==='curso'?'No tienes cursos en marcha. Añade uno del catálogo o crea el tuyo.':S.filtro==='pausa'?'No tienes cursos pausados.':'Aún no has completado ningún curso.'}</div>`}</div>`};

V.catalogo=()=>{const q=S.q.toLowerCase(),T=todos().filter(c=>S.idioma==='todos'||(c.lang||'es')===S.idioma),cats=['Todas',...new Set(T.map(c=>c.cat).sort((a,b)=>a.localeCompare(b,'es'))),...(COMUNIDAD.length?['Comunidad']:[])];
 if(S.cat!=='Todas'&&!cats.includes(S.cat))S.cat='Todas';
 const fmt=S.fmt||'todos',T2=T;
 const enCat=T.filter(c=>(fmt==='todos'||(fmt==='texto')===(c.tipo==='texto'))&&(S.cat==='Todas'||c.cat===S.cat||(S.cat==='Comunidad'&&c.comunidad)));
 const subs=S.cat==='Todas'||S.cat==='Comunidad'?[]:[...new Set(enCat.map(c=>c.sub).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));if(!subs.includes(S.sub))S.sub='';
 const l=enCat.filter(c=>(S.nivel==='Todos'||nivelDe(c)===S.nivel)&&(!S.sub||c.sub===S.sub)&&(c.t+' '+c.autor+' '+(c.sub||'')+' '+c.cat+' '+c.temas.join(' ')).toLowerCase().includes(q));
 const cuenta=c=>c==='Todas'?T.length:c==='Comunidad'?T.filter(x=>x.comunidad).length:T.filter(x=>x.cat===c).length;
 // con "Todas" y sin búsqueda, los cursos se agrupan por categoría
 const grupos=S.cat==='Todas'&&!q&&!S.sub,porSub=S.cat!=='Todas'&&S.cat!=='Comunidad'&&!q&&!S.sub&&subs.length>1;
 const cuerpo=grupos?[...new Set(l.map(c=>c.cat))].sort((a,b)=>a.localeCompare(b,'es')).map(k=>{const xs=l.filter(c=>c.cat===k);return`<section class="cat-g"><div class="cat-h"><h2>${esc(k)}</h2><span>${xs.length} cursos</span><button class="btn sm ghost" data-cat="${esc(k)}">Ver todo</button></div><div class="fila-cat">${xs.slice(0,8).map(tarjetaCat).join('')}</div></section>`}).join('')
  :porSub?[...subs,''].map(k=>{const xs=l.filter(c=>(c.sub||'')===k);if(!xs.length)return'';return`<section class="cat-g"><div class="cat-h"><h2>${esc(k||'Otros')}</h2><span>${xs.length} cursos</span>${k?`<button class="btn sm ghost vsub" data-sub="${esc(k)}">Ver todo</button>`:''}</div><div class="fila-cat">${xs.slice(0,8).map(tarjetaCat).join('')}</div></section>`}).join('')
  :`<div class="grid">${l.map(tarjetaCat).join('')||'<div class="vacio">No hay cursos con esos filtros.</div>'}</div>`;
 return`<div class="wrap"><div class="head"><div><h1>Catálogo</h1><p>${T.length} cursos gratuitos de YouTube, Internet Archive y más, organizados en lecciones.</p></div><button class="btn" data-a="publicarSel">${ic('publicar')}Publicar un curso</button></div>
 <div class="tools"><label class="search">${ic('buscar')}<input id="q" placeholder="Buscar por tema, curso o autor" value="${esc(S.q)}" aria-label="Buscar"></label><select class="sel-n" id="fNivel" aria-label="Nivel">${['Todos',...NIVELES].map(n=>`<option value="${n}" ${S.nivel===n?'selected':''}>${n==='Todos'?'Todos los niveles':n}</option>`).join('')}</select><div class="seg" aria-label="Formato">${[['todos','Todo'],['video','Vídeo'],['texto','Lectura']].map(([k,t])=>`<button class="${(S.fmt||'todos')===k?'on':''}" data-fmt="${k}">${t}</button>`).join('')}</div><div class="seg">${[['todos','Todos'],['es','Español'],['en','English']].map(([k,t])=>`<button class="${S.idioma===k?'on':''}" data-idioma="${k}">${t}</button>`).join('')}</div></div>
 <div class="chips cats">${[...new Set(cats)].map(c=>`<button class="chip ${c===S.cat?'on':''}" data-cat="${esc(c)}">${esc(c)}<small>${cuenta(c)}</small></button>`).join('')}</div>
 ${subs.length>1?`<div class="chips subs"><button class="chip ${!S.sub?'on':''}" data-sub="">Todo ${esc(S.cat)}</button>${subs.map(x=>`<button class="chip ${x===S.sub?'on':''}" data-sub="${esc(x)}">${esc(x)}<small>${enCat.filter(c=>c.sub===x).length}</small></button>`).join('')}</div>`:''}
 ${cuerpo}</div>`};

V.ficha=()=>{const c=todos().find(x=>x.id===S.fid);const ya=MIOS.findIndex(m=>m.id===c.id),v=VAL[c.id]||0;
 return`<div class="top"><div class="in"><button class="back" data-go="catalogo" aria-label="Volver">${ic('atras')}</button><h2>Catálogo</h2></div></div>
 <div class="wrap"><div class="ficha"><div><div class="thumb" style="${portada(c)}">${durB(c)}</div>${c.imgCred?`<p class="cred-img">Imagen: ${esc(c.imgCred.autor)} · ${esc(c.imgCred.lic)} · <a href="${esc(c.imgCred.fuente)}" target="_blank" rel="noopener">Wikimedia Commons</a></p>`:''}
  <div class="panel temario" style="margin-top:18px"><span class="kicker">Temario</span>${c.fases.map((f,i)=>`<details ${i?'':'open'}><summary><span><span style="color:${fc(i)[0]}">●</span> ${esc(f.t)}</span><small>${f.lec.length} lecciones${esTxt(c)?'':' · '+hm(f.lec.reduce((a,l)=>a+l.dur,0))}</small></summary><ol>${f.lec.map(l=>`<li>${esc(l.t)}</li>`).join('')}</ol></details>`).join('')}</div></div>
 <div><span class="sello">${esc(c.cat)}${c.sub?' · '+esc(c.sub):''}</span> <span class="sello" style="background:var(--s3);color:var(--mu)">${(c.lang||'es')==='en'?'English':'Español'}</span>${c.lic?` <span class="sello" style="background:var(--s3);color:var(--mu)" title="Licencia del contenido">${esc(c.lic)}</span>`:''}${c.comunidad?' <span class="sello" style="background:var(--s3);color:var(--mu)">Comunidad</span>':''}<h1>${esc(c.t)}</h1><span style="color:var(--mu)">${creador(c)}${c.comunidad?' · publicado por '+esc(c.por):''}</span>
  <div class="datos">${esTxt(c)?`<span><b>Texto</b>con ejercicios</span>`:`<span><b>${hm(Math.round(c.dur/60))}</b>de vídeo</span>`}<span><b>${c.fases.length}</b>fases</span><span><b>${total(c)}</b>lecciones</span><span><b>${nivelDe(c)}</b>nivel</span></div>
  <p style="margin:0 0 20px;font-size:16px">${esc(c.desc)}</p>
  <h3 style="font-size:16px;margin-bottom:10px">Qué aprenderás</h3><ul class="temas">${c.temas.map(t=>`<li>${ic('check')}${esc(t)}</li>`).join('')}</ul>
  <div style="display:flex;gap:10px;margin:24px 0;flex-wrap:wrap">${ya>=0?`<button class="btn pri" data-abrir="${ya}">Ir al curso</button>`:`<button class="btn pri" data-add="${c.id}">Añadir a mis cursos</button>`}
   ${c.fuente?`<a class="btn" href="${esc(c.fuente)}" target="_blank" rel="noopener" data-ext>${ic('ext')}${c.fuenteT?'Material original: '+esc(c.fuenteT):'Ver en '+(/archive\.org/.test(c.fuente)?'Internet Archive':'PeerTube')}</a>`:c.vid?`<a class="btn" href="https://www.youtube.com/watch?v=${esc(c.vid)}" target="_blank" rel="noopener" data-ext>${ic('ext')}Ver en YouTube</a>`:''}${c.remoto&&c.mio?'<button class="btn ghost" data-a="despublicar">Quitar del catálogo</button>':''}</div>
  ${c.yt&&c.yt.vistas?`<div class="panel" style="margin-bottom:14px"><span class="kicker">En YouTube</span><div class="datos" style="margin:10px 0 6px"><span><b>${c.yt.vistas.toLocaleString('es-ES')}</b>visualizaciones</span>${c.yt.megusta?`<span><b>${esc(c.yt.megusta)}</b>Me gusta</span>`:''}</div><a class="btn sm ghost" style="padding:0" href="https://www.youtube.com/watch?v=${esc(c.vid)}" target="_blank" rel="noopener">Leer los comentarios en YouTube</a></div>`:''}
  ${panelValoracion(c,ya,v)}
 </div></div></div>`};

V.curso=()=>{const c=MIOS[S.c],f=c.fases[S.f];c.vis=Date.now();guardar();const[pc,pcd]=fc(S.f);
 return`<div class="top"><div class="in"><button class="back" data-go="cursos" aria-label="Volver">${ic('atras')}</button><h2>${esc(c.t)}</h2>
 <div class="prow" style="width:min(260px,30vw)"><div class="pbar"><i style="width:${pct(c)}%"></i></div>${pct(c)}%</div></div></div>
 <div class="curso" style="--pc:${pc};--pcd:${pcd}"><div>
  <div class="unidad"><div><small>Fase ${S.f+1} de ${c.fases.length} · ${f.lec.length} lecciones</small><h3>${esc(f.t)}</h3></div>${hechasFase(c,S.f)===f.lec.length?`<button class="btn sm" data-a="verRepaso">Repaso</button>`:''}</div>
  <div class="path" id="path"></div>
  ${S.f<c.fases.length-1?`<div style="text-align:center;margin:10px 0 40px"><button class="btn" data-fase="${S.f+1}" style="background:${fc(S.f+1)[0]};border-color:${fc(S.f+1)[1]};border-bottom-color:${fc(S.f+1)[1]};color:#fff">Siguiente fase: ${esc(c.fases[S.f+1].t)}</button></div>`:''}
 </div>
 <aside class="lado">
  ${c.autor&&!c.propio?`<div class="panel"><span class="kicker">Creado por</span><p style="margin:8px 0 0;font-size:15px">${creador(c)}</p></div>`:''}
  <div class="panel"><span class="kicker">Progreso</span><div class="prow" style="margin-top:10px"><div class="pbar"><i style="width:${pct(c)}%"></i></div>${pct(c)}%</div>
   <p style="margin:10px 0 0;color:var(--mu);font-size:14px">${hechas(c)} de ${total(c)} lecciones${esTxt(c)?(hechas(c)>=total(c)?' · terminado':''):' · '+(minRest(c)?'quedan '+hm(minRest(c)):'terminado')}</p></div>
  <div class="panel"><span class="kicker">Fases</span><div class="fases">${c.fases.map((x,i)=>{const d=hechasFase(c,i),full=d===x.lec.length;
   return`<button class="fase ${i===S.f?'on':''}" data-fase="${i}" style="--fc:${fc(i)[0]}"><span class="n ${full?'ok':''}">${full?ic('check'):i+1}</span><span><b>${esc(x.t)}</b><small>${d}/${x.lec.length} lecciones</small></span></button>`}).join('')}</div></div>
  <div class="panel" style="display:flex;flex-direction:column;gap:4px;padding:10px">
   <button class="fase" data-a="editar">${ic('lapiz')}<b>Editar curso</b></button>
   <button class="fase" data-a="pausar">${ic('pausa')}<b>${c.pausa?'Reanudar curso':'Pausar curso'}</b></button>
   ${c.propio&&!c.publicado?`<button class="fase" data-a="publicar">${ic('publicar')}<b>Publicar en el catálogo</b></button>`:''}
   <button class="fase" data-a="borrar" style="color:#e5484d">${ic('papelera')}<b>Quitar curso</b></button></div>
 </aside></div>`};
const hechasFase=(c,i)=>{const o=inicioFase(c,i);return c.fases[i].lec.filter((_,k)=>(c.prog||[])[o+k]).length};

/* ---------- lecciones de lectura (cursos en texto) ---------- */
// Markdown sencillo: títulos, párrafos, listas, código, citas, negrita y código en línea. Se escapa todo antes.
function md(t){const lin=String(t).replace(/\r/g,'').split('\n');let h='',i=0;const inl=x=>esc(x).replace(/!\[([^\]]*)\]\((https:\/\/raw\.githubusercontent\.com\/[^)\s"]+)\)/g,'<img class="tx-img" src="$2" alt="$1" loading="lazy">').replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\*([^*]+)\*/g,'<i>$1</i>');
 while(i<lin.length){const l=lin[i];
  if(/^```/.test(l)){const b=[];i++;while(i<lin.length&&!/^```/.test(lin[i]))b.push(lin[i++]);i++;h+=`<pre class="tx-cod"><code>${esc(b.join('\n'))}</code></pre>`;continue}
  if(/^#{1,3} /.test(l)){const n=l.startsWith('###')?3:2;h+=`<h${n}>${inl(l.replace(/^#+ /,''))}</h${n}>`;i++;continue}
  if(/^> /.test(l)){const b=[];while(i<lin.length&&/^> /.test(lin[i]))b.push(lin[i++].slice(2));h+=`<div class="tx-nota">${inl(b.join(' '))}</div>`;continue}
  if(/^(- |\d+\. )/.test(l)){const ol=/^\d/.test(l),b=[];while(i<lin.length&&/^(- |\d+\. )/.test(lin[i]))b.push(lin[i++].replace(/^(- |\d+\. )/,''));h+=`<${ol?'ol':'ul'}>${b.map(x=>`<li>${inl(x)}</li>`).join('')}</${ol?'ol':'ul'}>`;continue}
  if(/^!tablero\s/.test(l)){const[fen,pie]=l.replace(/^!tablero\s+/,'').split('|').map(x=>x.trim());h+=tableroFen(fen,pie);i++;continue}
  if(/^\|.*\|\s*$/.test(l)){const fs=[];while(i<lin.length&&/^\|.*\|\s*$/.test(lin[i]))fs.push(lin[i++]);const cel=f=>f.trim().slice(1,-1).split('|').map(x=>x.trim());const cab=cel(fs[0]),cuerpo=fs.slice(/^\|[\s:|-]+\|$/.test((fs[1]||'').trim())?2:1);
   h+=`<div class="tx-tabla"><table><thead><tr>${cab.map(x=>`<th>${inl(x)}</th>`).join('')}</tr></thead><tbody>${cuerpo.map(f=>`<tr>${cel(f).map(x=>`<td>${inl(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;continue}
  if(!l.trim()){i++;continue}
  const b=[];while(i<lin.length&&lin[i].trim()&&!/^(```|#{2,3} |> |- |\d+\. )/.test(lin[i]))b.push(lin[i++]);h+=`<p>${inl(b.join(' '))}</p>`}
 return h}
// diagrama de ajedrez estático para las lecciones de lectura: !tablero <FEN> | pie de foto
function tableroFen(fen,pie){const P=window.PIEZAS||{},filas=String(fen).split(' ')[0].split('/'),neg=/\sb(\s|$)/.test(fen);let h='';
 const g=[];filas.forEach(f=>{const r=[];for(const ch of f){if(/\d/.test(ch))for(let k=0;k<+ch;k++)r.push(null);else r.push(ch)}g.push(r)});
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){const p=(g[i]||[])[j],osc=(i+j)%2===1;h+=`<div class="${osc?'aj-os':'aj-cl'}">${j===0?`<span class="co co-r">${8-i}</span>`:''}${i===7?`<span class="co co-f">${'abcdefgh'[j]}</span>`:''}${p?(P[(p===p.toUpperCase()?'w':'b')+p.toLowerCase()]||''):''}</div>`}
 return`<figure class="tx-tab"><div class="aj-tab tx-tab-g">${h}</div><figcaption>${neg?'<i class="aj-turno b"></i>Juegan negras':'<i class="aj-turno w"></i>Juegan blancas'}${pie?' · '+esc(pie):''}</figcaption></figure>`}
/* ----- lecciones adaptadas de OpenStax: se descargan al abrirlas (openstax.js) ----- */
const OSD={},OSR=st.get('osr',{});
function vistaOS(c,P,L){const hecha=(c.prog||[])[S.l],k=c.id+':'+L.os,d=OSD[k],R=OSR[k]||{},repo=c.os&&c.os.repo;
 if(!d&&repo&&window.OPENSTAX){OSD[k]={carga:1};OPENSTAX.bajar(repo,L.os).then(x=>{OSD[k]=x}).catch(()=>{OSD[k]={error:1}}).then(()=>{if(S.v==='leccion'&&plano(MIOS[S.c])[S.l]===L||true){const y=$('#main')?$('#main').scrollTop:0;pintar();if($('#main'))$('#main').scrollTop=y}})}
 const T=(OPENSTAX&&OPENSTAX.ROT[c.lang==='en'?'en':'es'])||{};
 const ejs=d&&d.ejs?d.ejs.slice(0,40):[],hechos=ejs.filter((_,i)=>R[i]!=null).length,bien=ejs.filter((_,i)=>R[i]===1).length,todo=!d||d.error||d.carga?false:hechos===ejs.length;
 const cuerpo=!d||d.carga?`<div class="os-carga">${ic('libro')}Descargando la lección de OpenStax…</div>`:d.error?`<div class="os-carga">No se ha podido descargar esta lección. Comprueba tu conexión a internet: una vez abierta, queda guardada para leerla sin conexión. <button class="btn sm" data-a="osReintentar">Reintentar</button></div>`:d.html;
 return`<div class="top"><div class="in"><button class="back" data-a="volverCurso" aria-label="Volver">${ic('atras')}</button><h2>${esc(L.t)}<span style="display:block;font:600 13px 'Nunito Sans',system-ui,sans-serif;color:var(--mu)">${esc(c.t)} · ${esc(c.fases[L.fi].t)} · lección ${L.li+1} de ${c.fases[L.fi].lec.length}</span></h2></div></div>
 <div class="lec"><div>
  <article class="tx-lec os-lec" lang="${esc(c.lang||'es')}"><span class="tx-meta">${ic('libro')}Lectura</span>${cuerpo}
   <p class="os-cred">Adaptado de <a href="${esc(c.fuente||'https://openstax.org')}" target="_blank" rel="noopener">${esc(c.t)}</a> · OpenStax, Rice University · <a href="${esc(c.licUrl||'https://creativecommons.org/licenses/')}" target="_blank" rel="noopener">${esc(c.lic||'')}</a>. Acceso gratuito en openstax.org.</p></article>
  ${ejs.length?`<section class="tx-quiz os-quiz"><div class="tx-qh"><h3>Practica lo que acabas de leer</h3><span>${hechos} de ${ejs.length}${hechos?` · ${bien} bien`:''}</span></div>
   <p class="ed2-ay" style="margin:0 0 12px">Son los ejercicios de esta misma sección del libro. Resuélvelos en papel, mira la solución y marca si te ha salido.</p>
   ${ejs.map((j,i)=>{const r=R[i],ab=R['v'+i]||r!=null;return`<div class="os-p ${r===1?'ok':r===0?'mal':''}"><span class="os-n">${j.clase==='try'?esc(T.int||'Inténtalo'):i+1}</span><div class="os-pb">${j.p}
    ${ab?`<div class="os-s"><b>${esc(T.sol||'Solución')}</b>${j.s||'<p>Este ejercicio no trae solución en el libro: compruébalo con un compañero o con el profesor.</p>'}</div>
     <div class="os-auto"><button class="btn sm ${r===1?'pri':''}" data-osr="${i}" data-v="1">${ic('check')}Me ha salido</button><button class="btn sm ${r===0?'pri':''}" data-osr="${i}" data-v="0">No me ha salido</button></div>`
    :`<button class="btn sm" data-osv="${i}">${esc(T.ver||'Ver solución')}</button>`}</div></div>`}).join('')}</section>`:''}
  ${sigue(c)}
  <div class="pie-lec"><div style="display:flex;gap:6px"><button class="btn ghost" data-a="saltar">Saltar lección</button><button class="btn ghost" data-lec="${S.l-1}" ${S.l>0?'':'disabled'}>Anterior</button></div>
   <button class="btn ${hecha||todo?'pri':''} ${todo&&!hecha?'brilla':''}" id="sig" data-a="sig">${S.l+1>=P.length?'Terminar curso':'Siguiente'}</button></div>
 </div>
 <aside class="panel notas"><span class="kicker">Mis notas</span><textarea id="nota" placeholder="Apunta lo importante de esta lección…">${esc(nota(c,S.l))}</textarea></aside></div>`}
document.addEventListener('click',e=>{if(S.v!=='leccion')return;const b=e.target.closest('[data-osv],[data-osr],[data-a="osReintentar"]');if(!b)return;const c=MIOS[S.c],L=plano(c)[S.l],k=c.id+':'+L.os;
 if(b.dataset.a==='osReintentar'){delete OSD[k];return pintar()}
 const R=OSR[k]=OSR[k]||{};if(b.dataset.osv!=null)R['v'+b.dataset.osv]=1;else{R[+b.dataset.osr]=+b.dataset.v;window.SONIDO&&SONIDO.tocar(+b.dataset.v?'bien':'mal')}
 st.set('osr',OSR);const y=$('#main')?$('#main').scrollTop:0;pintar();if($('#main'))$('#main').scrollTop=y});
let RESP={};
function quizHtml(c,L){const Q=L.preguntas.filter(q=>q.p&&q.ops.filter(Boolean).length>1),k=c.id+'.'+S.l,R=RESP[k]||(RESP[k]={}),bien=Q.filter((q)=>R[L.preguntas.indexOf(q)]===q.ok).length;if(!Q.length)return'';
 return`<section class="tx-quiz"><div class="tx-qh"><h3>Comprueba lo que has aprendido</h3><span>${bien} de ${Q.length}</span></div>${Q.map(q=>{const i=L.preguntas.indexOf(q),r=R[i];return`<div class="tx-q"><p>${md(q.p).replace(/^<p>|<\/p>$/g,'')}</p><div class="tx-ops">${q.ops.map((o,j)=>o?`<button class="tx-op ${r==null?'':j===q.ok?'ok':j===r?'mal':''}" data-q="${i}" data-o="${j}" ${r===q.ok?'disabled':''}>${esc(o).replace(/`([^`]+)`/g,'<code>$1</code>')}</button>`:'').join('')}</div>${r!=null?`<p class="tx-exp ${r===q.ok?'ok':'mal'}">${r===q.ok?ci('diana'):''}${esc(r===q.ok?(q.exp||'¡Correcto!'):'Casi. Vuelve a intentarlo'+(q.pista?': '+q.pista:'.'))}</p>`:''}</div>`}).join('')}</section>`}
function vistaTexto(c,P,L){const hecha=(c.prog||[])[S.l],Q=L.preguntas||[],k=c.id+'.'+S.l,R=RESP[k]||(RESP[k]={}),bien=Q.filter((_,i)=>R[i]===Q[i].ok).length;const EJ=window.EJTX?EJTX.cuenta(L,k):{n:0,ok:0},todo=bien===Q.length&&EJ.ok===EJ.n;
 return`<div class="top"><div class="in"><button class="back" data-a="volverCurso" aria-label="Volver">${ic('atras')}</button><h2>${esc(L.t)}<span style="display:block;font:600 13px 'Nunito Sans',system-ui,sans-serif;color:var(--mu)">${esc(c.t)} · ${esc(c.fases[L.fi].t)} · lección ${L.li+1} de ${c.fases[L.fi].lec.length}</span></h2></div></div>
 <div class="lec"><div>
  <article class="tx-lec"><span class="tx-meta">${ic('libro')}Lectura</span>${md(L.texto)}</article>
  ${Q.length?`<section class="tx-quiz"><div class="tx-qh"><h3>Comprueba lo que has aprendido</h3><span>${bien} de ${Q.length}</span></div>
   ${Q.map((q,i)=>{const r=R[i];return`<div class="tx-q"><p>${md(q.p).replace(/^<p>|<\/p>$/g,'')}</p><div class="tx-ops">${q.ops.map((o,j)=>`<button class="tx-op ${r==null?'':j===q.ok?'ok':j===r?'mal':''}" data-q="${i}" data-o="${j}" ${r===q.ok?'disabled':''}>${esc(o).replace(/`([^`]+)`/g,'<code>$1</code>')}</button>`).join('')}</div>${r!=null?`<p class="tx-exp ${r===q.ok?'ok':'mal'}">${r===q.ok?ci('diana'):''}${esc(r===q.ok?q.exp:'Casi. Vuelve a intentarlo: '+(q.pista||'relee la explicación de arriba.'))}</p>`:''}</div>`}).join('')}</section>`:''}
  ${window.EJTX?EJTX.html(L,k):''}
  ${sigue(c)}
  <div class="pie-lec"><div style="display:flex;gap:6px"><button class="btn ghost" data-a="saltar">Saltar lección</button><button class="btn ghost" data-lec="${S.l-1}" ${S.l>0?'':'disabled'}>Anterior</button></div>
   <button class="btn ${hecha||todo?'pri':''} ${todo&&!hecha?'brilla':''}" id="sig" data-a="sig">${S.l+1>=P.length?'Terminar curso':'Siguiente'}</button></div>
 </div>
 <aside class="panel notas"><span class="kicker">Mis notas</span><textarea id="nota" placeholder="Apunta lo importante de esta lección…">${esc(nota(c,S.l))}</textarea></aside></div>`}
document.addEventListener('click',e=>{const b=e.target.closest('.tx-op[data-q]');if(!b||S.v!=='leccion')return;const c=MIOS[S.c],L=plano(c)[S.l],q=L.preguntas[+b.dataset.q],k=c.id+'.'+S.l;
 (RESP[k]=RESP[k]||{})[+b.dataset.q]=+b.dataset.o;window.SONIDO&&SONIDO.tocar(+b.dataset.o===q.ok?'bien':'mal');const y=$('#main')?$('#main').scrollTop:0;pintar();if($('#main'))$('#main').scrollTop=y});
V.leccion=()=>{const c=MIOS[S.c],P=plano(c),L=P[S.l];const hecha=(c.prog||[])[S.l];const vid=L.vid||c.vid;if(L.texto)return vistaTexto(c,P,L);if(L.os)return vistaOS(c,P,L);
 return`<div class="top"><div class="in"><button class="back" data-a="volverCurso" aria-label="Volver">${ic('atras')}</button><h2>${esc(L.t)}<span style="display:block;font:600 13px 'Nunito Sans',system-ui,sans-serif;color:var(--mu)">${esc(c.t)} · ${esc(c.fases[L.fi].t)} · lección ${L.li+1} de ${c.fases[L.fi].lec.length}</span></h2>
 <button class="ico-b" data-a="atajos" title="Atajos de teclado">${ic('teclado')}</button></div></div>
 <div class="lec"><div>
  <div class="video real" id="vid"><div id="yt"></div><div class="capa" id="capa"></div>
   <div class="fin"><div><div class="okc">${ic('check')}</div><h3>¡Lección terminada!</h3><p style="color:#aab3c8;margin:6px 0 12px">El vídeo se ha detenido al final de su tramo.</p><button class="btn sm" data-a="repetir" style="background:#ffffff1a;border-color:#ffffff40;color:#fff">Ver otra vez</button></div></div>
   <div class="carga" id="carga">Cargando vídeo…</div>
   <div class="barra" id="barra">
    <div class="tl" id="tl" title="Haz clic para ir a ese momento"><i id="bar" style="width:0"></i></div>
    <div class="ctr">
     <button class="ico-b" data-a="pp" title="Reproducir o pausar (espacio)" id="ppb">${NODO.play.replace('<svg','<svg style="width:20px;height:20px"')}</button>
     <button class="ico-b" data-a="m10" title="Retroceder 10 s (←)">−10</button><button class="ico-b" data-a="p10" title="Avanzar 10 s (→)">+10</button>
     <span class="t"><span id="tt">0:00</span> / ${reloj((L.b??L.dur*60)-(L.a||0))}</span>
     <span class="esp"></span>
     <span class="t pos">Lección ${L.li+1} de ${c.fases[L.fi].lec.length}</span>
     <button class="ico-b" data-lec="${S.l-1}" title="Lección anterior" ${S.l>0?'':'disabled'}>${ic('atras')}</button>
     <button class="ico-b" data-lec="${S.l+1}" title="Lección siguiente" ${S.l+1<P.length?'':'disabled'} style="transform:scaleX(-1)">${ic('atras')}</button>
     <select class="sel" id="vel" aria-label="Velocidad">${['0.75','1','1.25','1.5','2'].map(v=>`<option value="${v}" ${S.vel===v?'selected':''}>${v.replace('.',',')}×</option>`).join('')}</select>
     <button class="ico-b" data-a="full" title="Pantalla completa (F)">${ic('full')}</button></div>
    <div class="mapa" title="Lecciones de esta fase">${c.fases[L.fi].lec.map((x,k)=>{const g=inicioFase(c,L.fi)+k;return`<button class="${g===S.l?'on':''} ${(c.prog||[])[g]?'h':''}" style="flex:${Math.max(1,x.dur)}" data-lec="${g}" title="${esc(x.t)} · ${x.dur} min"></button>`}).join('')}</div>
   </div></div>
  ${L.apunte?`<article class="tx-lec tx-apunte"><span class="tx-meta">${ic('libro')}Apuntes de la lección</span>${md(L.apunte)}</article>`:''}
  ${(L.preguntas||[]).length?quizHtml(c,L):''}
  ${sigue(c)}
  <div class="pie-lec"><div style="display:flex;gap:6px"><button class="btn ghost" data-a="saltar">Saltar lección</button>${vid?`<a class="btn ghost" href="https://www.youtube.com/watch?v=${esc(vid)}&t=${L.a||0}s" target="_blank" rel="noopener">${ic('ext')}YouTube</a>`:''}</div>
   <button class="btn ${hecha?'pri':''}" id="sig" data-a="sig">${S.l+1>=P.length?'Terminar curso':'Siguiente'}</button></div>
 </div>
 <aside class="panel notas"><span class="kicker">Mis notas</span><textarea id="nota" placeholder="Apunta lo importante de esta lección…">${esc(nota(c,S.l))}</textarea>
  <button class="btn sm" data-a="marca">${ci('reloj').replace('class="ci"','class="ci" style="width:20px;height:20px"')}Marca de tiempo</button>
  <span class="kicker" style="margin-top:8px">En esta fase</span><div class="lista">${c.fases[L.fi].lec.map((x,k)=>{const g=inicioFase(c,L.fi)+k;return`<button class="${g===S.l?'on':''}" data-lec="${g}"><span class="d ${(c.prog||[])[g]?'h':''}"></span>${esc(x.t)}</button>`}).join('')}</div>
 </aside></div>`};

V.repaso=()=>{const c=MIOS[S.c],f=c.fases[S.rf],o=inicioFase(c,S.rf),p=c.prog||[];const[pc]=fc(S.rf);
 const hech=f.lec.filter((_,k)=>p[o+k]==='hecha').length,salt=f.lec.filter((_,k)=>p[o+k]==='saltada').length,min=f.lec.reduce((a,l,k)=>a+(p[o+k]==='hecha'?l.dur:0),0);
 const ns=f.lec.map((l,k)=>({l,g:o+k,n:nota(c,o+k)})).filter(x=>x.n.trim());const sig=S.rf+1<c.fases.length;
 return`<div class="repaso"><div class="cab"><div style="width:72px;height:72px;margin:0 auto;border-radius:50%;background:${pc};display:grid;place-items:center;color:#fff">${NODO.ok.replace('<svg','<svg style="width:36px;height:36px"')}</div>
 <h1>Fase ${S.rf+1} completada</h1><p>${esc(f.t)} · ${esc(c.t)}</p></div>
 <div class="res"><div><b>${hech}</b><small>lecciones vistas</small></div><div><b>${hm(min)}</b><small>de estudio</small></div><div><b>${salt}</b><small>saltadas</small></div></div>
 <div class="panel"><span class="kicker">Tus notas de esta fase</span>${ns.length?ns.map(x=>`<div class="nota-r"><b>${esc(x.l.t)}</b><p>${esc(x.n)}</p></div>`).join(''):`<p style="color:var(--mu);margin:10px 0 0">No tomaste notas en esta fase. Puedes añadirlas abriendo cualquier lección.</p>`}</div>
 ${salt?`<p style="color:var(--mu);font-size:14px;text-align:center;margin-top:16px">Tienes ${salt} ${salt===1?'lección saltada':'lecciones saltadas'}: puedes verlas cuando quieras desde el camino.</p>`:''}
 <div style="display:flex;gap:10px;justify-content:center;margin-top:22px"><button class="btn" data-fase="${S.rf}" data-irc="1">Ver el camino</button>${sig?`<button class="btn pri" data-fase="${S.rf+1}" data-irc="1">Empezar fase ${S.rf+2}: ${esc(c.fases[S.rf+1].t)}</button>`:''}</div></div>`};

V.notas=()=>{const q=S.nq.trim().toLowerCase();const r=[];MIOS.forEach((c,ci_)=>plano(c).forEach((l,g)=>{const n=nota(c,g);if(n.trim()&&(!q||(n+' '+l.t+' '+c.t).toLowerCase().includes(q)))r.push({c,ci:ci_,l,g,n})}));
 const mk=t=>{let h=esc(t);if(q){const re=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');h=h.replace(re,m=>`<mark>${m}</mark>`)}return h};
 return`<div class="wrap"><div class="head"><div><h1>Mis notas</h1><p>${r.length} ${r.length===1?'nota':'notas'}${q?' encontradas':' en todos tus cursos'}</p></div></div>
 <div class="tools"><label class="search">${ic('buscar')}<input id="nq" placeholder="Buscar en tus notas" value="${esc(S.nq)}" aria-label="Buscar en notas"></label></div>
 ${r.length?r.map(x=>`<button class="res-n" data-nota="${x.ci}.${x.g}"><small>${esc(x.c.t)} · ${esc(x.c.fases[x.l.fi].t)}</small><br><b>${mk(x.l.t)}</b><p>${mk(x.n.length>280?x.n.slice(0,280)+'…':x.n)}</p></button>`).join(''):`<div class="vacio">${q?'Ninguna nota contiene ese texto.':'Aún no tienes notas. Escribe en el panel de notas mientras ves una lección.'}</div>`}</div>`};

V.crear=()=>`<div class="wrap"><div class="head"><div><h1>${S.addTo!=null?'Añadir vídeos a '+esc(MIOS[S.addTo].t):'Crear curso'}</h1><p>Pega enlaces de YouTube o elige vídeos MP4.</p></div></div>
 <div class="pasos"><div class="panel">
  ${S.addTo==null?`<div class="campo"><label for="cn">Nombre del curso</label><input id="cn" placeholder="Ej.: Python desde cero" value="${esc(S.cn||'')}"></div>`:''}
  <div class="campo"><label for="links">Enlaces de YouTube</label><textarea id="links" rows="5" placeholder="Un enlace por línea: vídeos o listas de reproducción">${esc(S.links||'')}</textarea></div>
  <div class="enl" id="enl"></div>
  ${S.addTo==null?`<div class="campo"><label for="nf">Número de fases</label><div style="display:flex;align-items:center;gap:10px"><button class="btn sm" data-a="nf-">−</button><input id="nf" type="number" min="1" max="12" value="${S.nf||3}" style="width:80px;text-align:center"><button class="btn sm" data-a="nf+">+</button><small style="color:var(--mu)">Los vídeos se reparten en orden entre las fases</small></div></div>`:''}
  ${S.addTo==null?`<div class="campo"><label>Nivel del curso</label><div class="seg" style="align-self:flex-start">${NIVELES.map(n=>`<button class="${S.niv===n?'on':''}" data-niv="${n}">${n}</button>`).join('')}</div></div>`:''}
  <button class="drop" data-a="mp4" style="width:100%;text-align:left">${ic('subir')}<span><b style="color:var(--tx)">Añadir vídeos del ordenador</b><br><small>MP4, M4V o WebM</small></span></button>
  <div style="margin-top:18px;display:flex;gap:10px"><button class="btn pri" data-a="analizar">Comprobar y generar lecciones</button>${S.addTo!=null?`<button class="btn ghost" data-a="editar">Cancelar</button>`:''}</div></div>
  <div class="panel" id="prev"><span class="kicker">Cómo se crean las lecciones</span><ul class="reglas" style="margin-top:14px">
   <li>${ic('check')}<span><b style="color:var(--tx)">Primero se comprueba cada enlace:</b> que sea de YouTube y que el vídeo exista y se pueda ver.</span></li>
   <li>${ic('check')}<span><b style="color:var(--tx)">Lista de reproducción:</b> cada vídeo es una lección.</span></li>
   <li>${ic('check')}<span><b style="color:var(--tx)">Vídeo con capítulos:</b> cada capítulo es una lección.</span></li>
   <li>${ic('check')}<span><b style="color:var(--tx)">Vídeo largo sin capítulos:</b> tramos de unos ${CFG.tramo} minutos.</span></li>
   <li>${ic('check')}<span><b style="color:var(--tx)">Tus MP4:</b> un archivo por lección.</span></li></ul></div></div></div>`;

V.editar=()=>{const c=MIOS[S.c];
 return`<div class="top"><div class="in"><button class="back" data-a="finEditar" aria-label="Volver">${ic('atras')}</button><h2>Editar curso</h2><button class="btn pri sm" data-a="finEditar">Listo</button></div></div>
 <div class="wrap" style="max-width:860px"><div class="campo"><label for="et">Nombre del curso</label><input id="et" value="${esc(c.t)}"></div>
 <div class="campo"><label>Nivel</label><div class="seg" style="align-self:flex-start">${NIVELES.map(n=>`<button class="${nivelDe(c)===n?'on':''}" data-enivel="${n}">${n}</button>`).join('')}</div></div>
 <p class="nota" style="margin:0 0 16px">Arrastra las lecciones para moverlas entre fases. Los cambios se guardan al momento.</p>
 ${c.fases.map((f,fi)=>`<section class="ed-fase" data-dropf="${fi}"><header><span class="pt" style="background:${fc(fi)[0]}"></span><input value="${esc(f.t)}" data-rf="${fi}" aria-label="Nombre de la fase">
  <button class="ico-b" data-mf="${fi}.-1" title="Subir fase" ${fi?'':'disabled'}>${ic('arriba')}</button><button class="ico-b" data-mf="${fi}.1" title="Bajar fase" ${fi<c.fases.length-1?'':'disabled'}>${ic('abajo')}</button><button class="ico-b" data-df="${fi}" title="Borrar fase">${ic('papelera')}</button></header>
  ${f.lec.length?f.lec.map((l,li)=>`<div class="ed-l" draggable="true" data-drag="${fi}.${li}"><span class="asa" title="Arrastrar">⠿</span><input value="${esc(l.t)}" data-rl="${fi}.${li}" aria-label="Nombre de la lección"><small>${l.dur} min</small>
   <button class="ico-b" data-cut="${fi}.${li}" title="Partir en dos" ${l.dur<2?'disabled':''}>${ic('tijera')}</button><button class="ico-b" data-join="${fi}.${li}" title="Unir con la siguiente" ${li<f.lec.length-1?'':'disabled'}>${ic('unir')}</button><button class="ico-b" data-dl="${fi}.${li}" title="Quitar lección">${ic('papelera')}</button></div>`).join(''):`<div class="vacia">Fase vacía: arrastra lecciones aquí.</div>`}</section>`).join('')}
 <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-a="nuevaFase">${ic('mas')}Añadir fase</button><button class="btn" data-a="addLinks">${ic('subir')}Añadir vídeos</button></div></div>`};

V.ajustes=()=>{const seg=(k,ops)=>`<div class="seg">${ops.map(([v,t])=>`<button class="${String(CFG[k])===String(v)?'on':''}" data-cfg="${k}" data-v="${v}">${t}</button>`).join('')}</div>`;
 const sw=k=>`<button class="sw ${CFG[k]?'on':''}" data-sw="${k}" role="switch" aria-checked="${!!CFG[k]}"></button>`;
 const fila=(t,d,c)=>`<div class="fila"><span><b>${t}</b><small>${d}</small></span>${c}</div>`;
 return`<div class="wrap"><div class="head"><div><h1>Configuración</h1></div></div><div class="cfg">
 ${panelCuenta()}
 <div class="panel"><h3>Perfil</h3>${fila('Nombre','Aparece en el saludo del inicio',`<input class="inp" id="cfgNom" value="${esc(st.get('nombre',''))}" placeholder="Tu nombre">`)}${fila('Mostrar la hora','Hora y fecha en el inicio',sw('hora'))}</div>
 <div class="panel"><h3>Objetivo diario</h3>${fila('Lecciones al día','Cumplirlo cada día mantiene tu racha. Las lecciones saltadas no cuentan.',seg('meta',[[1,'1'],[2,'2'],[3,'3'],[5,'5']]))}</div>
 <div class="panel"><h3>Apariencia</h3>${fila('Tema','',seg('tema',[['oscuro','Oscuro'],['claro','Claro']]))}${fila('Tamaño del texto','',seg('texto',[['pequeño','Pequeño'],['normal','Normal'],['grande','Grande']]))}${fila('Animaciones','Cartel que bota, brillo al terminar',sw('mov'))}</div>
 <div class="panel"><h3>Lecciones</h3>${fila('Velocidad inicial','Puedes cambiarla también dentro de cada lección',seg('vel',[['0.75','0,75×'],['1','1×'],['1.25','1,25×'],['1.5','1,5×'],['2','2×']]))}${fila('Pasar sola a la siguiente','Al terminar el tramo, abre la siguiente lección',sw('auto'))}${fila('Sonidos','Movimientos de ajedrez, aciertos, fallos y fin de lección',sw('sonidos'))}${fila('Cartel Siguiente','Sobre la lección actual del camino',sw('cartel'))}</div>
 <div class="panel"><h3>Crear cursos</h3>${fila('Duración de cada tramo','Para vídeos largos sin capítulos',seg('tramo',[[5,'5 min'],[10,'10 min'],[15,'15 min'],[20,'20 min']]))}</div>
 <div class="panel"><h3>Datos</h3>${fila('Copia de seguridad','Guarda tus cursos, progreso, notas y racha en un archivo',`<div style="display:flex;gap:8px"><button class="btn sm" data-a="exportar">Exportar</button><button class="btn sm" data-a="importar">Importar</button></div>`)}${fila('Restablecer progreso','Todas las lecciones vuelven a estar sin hacer',`<button class="btn sm" data-a="reset" style="color:#e5484d">Restablecer</button>`)}${fila('Volver a ver la bienvenida','',`<button class="btn sm" data-a="bienvenida">Ver</button>`)}</div>
 <div class="panel" id="actuPanel"></div><p class="nota" id="ver">NextStep</p><p class="nota"><button class="enlace" data-a="terminos">Términos de uso</button> · <button class="enlace" data-a="privacidad">Política de privacidad</button></p><p class="nota">Piezas de ajedrez: «rhosGFX» de RhosGFX (CC0), vía lichess.</p></div></div>`};

function tarjetaCat(c){const ya=MIOS.some(m=>m.id===c.id);
 return`<button class="card" data-ficha="${c.id}"><div class="thumb" style="${portada(c)}">${durB(c)}</div><div class="bd"><span class="tag">${c.tipo==='texto'?'Lectura · ':''}${esc(c.cat)} · ${(c.lang||'es')==='en'?'English':'Español'}${c.comunidad?' · Comunidad':''}</span><h4>${esc(c.t)}</h4><span class="autor">${esc(c.autor)}</span>
 <span class="meta" style="margin-top:auto;padding-top:6px">${etqNivel(c)} ${c.fases.length} fases · ${total(c)} lecciones${c.votos?` · ★ ${c.media}`:''}${ya?' · <b style="color:var(--ok)">En tus cursos</b>':''}</span></div></button>`}
function tarjetaMia(c){const i=MIOS.indexOf(c),P=plano(c),n=P.length,h=hechas(c),fin=terminado(c),g=Math.min(actual(c),n-1),sig=P[g];
 const cat=c.cat==='Mío'||!c.cat?'Curso propio':c.cat;
 return`<button class="card mio" data-abrir="${i}"><div class="thumb" style="${portada(c)}">${fin?'<span class="hecho">Completado</span>':''}<span class="dur">${esTxt(c)?'Lectura':hm(minTot(c))}</span></div>
 <div class="bd"><span class="tag">${esc(cat)}${c.pausa?' · Pausado':''}</span><h4>${esc(c.t)}</h4>
  <p class="mio-sig">${fin?'Has terminado el curso':sig?`<span>${h?'Sigue con':'Empieza con'}</span> ${esc(sig.t)}`:''}</p>
  <div class="mio-pie"><div class="pbar"><i style="width:${pct(c)}%"></i></div><small>${h}/${n} lecciones</small></div></div></button>`}

/* ---------- camino ---------- */
function camino(){const el=$('#path');if(!el)return;const c=MIOS[S.c],f=c.fases[S.f],off=inicioFase(c,S.f),act=actual(c),p=c.prog||[];
 const W=el.clientWidth||500,amp=Math.max(40,Math.min(120,W/2-100)),gap=140;let h='',y=60,ult=0;const X=[0,.55,1,.55,0,-.55,-1,-.55];
 f.lec.forEach((L,i)=>{const g=off+i,s=p[g]||(g===act&&!terminado(c)?'actual':'bloq'),x=W/2+amp*X[i%8];
  if(s==='actual'&&i)y+=70;
  const ico=s==='hecha'?NODO.ok:s==='saltada'?NODO.skip:s==='actual'?NODO.play:NODO.lock;
  if(s==='actual'){if(CFG.cartel)h+=`<div class="globo" style="left:${x}px;top:${y-66}px">${p.some(Boolean)?'SIGUIENTE':'EMPEZAR'}</div>`;h+=`<div class="anillo" style="left:${x}px;top:${y-14}px"></div>`}
  h+=`<button class="nodo ${s}" style="left:${x}px;top:${y}px" data-lec="${g}" aria-label="${esc(L.t)}">${ico}</button><div class="etq ${s==='actual'?'on':''}" style="left:${x}px;top:${y+(s==='actual'?92:78)}px"><b>${esc(L.t)}</b><small>${L.dur} min</small></div>`;
  ult=y;y+=gap+(s==='actual'?30:0)});
 el.style.height=(ult+140)+'px';el.innerHTML=h;const cur=el.querySelector('.nodo.actual');if(cur&&S.scroll){S.scroll=0;cur.scrollIntoView({block:'center'})}}
const ro=new ResizeObserver(()=>camino());

/* ---------- cuenta y valoraciones ---------- */
const LOGO_G='<svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9h-4v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.4 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.9z"/><path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8z"/></svg>';
const LOGO_GH='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>';
function panelCuenta(){const c=CUENTA;
 if(!NS)return`<div class="panel"><h3>Cuenta</h3><p class="nota" style="margin:6px 0 0">Las cuentas funcionan en la app de escritorio.</p></div>`;
 if(!c.activo)return`<div class="panel"><h3>Cuenta</h3><p style="color:var(--mu);margin:6px 0 0;font-size:14px">Las cuentas de NextStep todavía no están activadas en esta versión. Tus cursos y tu progreso se guardan en este ordenador.</p></div>`;
 if(c.dentro)return`<div class="panel"><h3>Cuenta</h3><div class="fila"><span><b>${esc(c.correo||c.nombre)}</b><small>Has entrado con ${{google:'Google',github:'GitHub',email:'tu correo'}[c.proveedor]||esc(c.proveedor)}. Puedes publicar cursos y valorar los de la comunidad.</small></span><button class="btn sm" data-a="cSalir">Cerrar sesión</button></div></div>`;
 return`<div class="panel cuenta"><h3>Cuenta</h3><p style="color:var(--mu);margin:4px 0 14px;font-size:14px">Entra para publicar cursos y valorar los de la comunidad. No es obligatorio: sin cuenta todo lo demás funciona igual.</p>
  <div class="provs"><button class="btn prov" data-a="cGoogle">${LOGO_G}Continuar con Google</button><button class="btn prov" data-a="cGithub">${LOGO_GH}Continuar con GitHub</button></div>
  <div class="o"><span>o con tu correo</span></div>
  ${S.codigoPara?`<p style="margin:0 0 8px;font-size:14px">Te hemos enviado un código de 6 cifras a <b>${esc(S.codigoPara)}</b>.</p><div class="fila-c"><input class="inp" id="cCod" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="123456"><button class="btn pri sm" data-a="cVerificar">Entrar</button><button class="btn ghost sm" data-a="cOtro">Usar otro correo</button></div>`
  :`<div class="fila-c"><input class="inp" id="cMail" type="email" autocomplete="email" placeholder="tu@correo.com" value="${esc(S.correo||'')}"><button class="btn sm" data-a="cCodigo">Enviarme un código</button></div>`}
  <p class="nota" style="margin:12px 0 0">Sin contraseñas: Google y GitHub se abren en tu navegador y por correo recibes un código de un solo uso. Tu sesión se guarda cifrada en este ordenador.</p></div>`}
function panelValoracion(c,ya,v){
 if(c.remoto){const puede=CUENTA.dentro&&!c.mio,mv=S.miVal&&S.miVal.id===c.id?S.miVal.n:0;
  return`<div class="panel"><span class="kicker">Valoraciones de la comunidad</span><p style="margin:6px 0 10px;font-size:15px">${c.votos?`<b style="font-size:20px">★ ${c.media}</b> <span style="color:var(--mu)">· ${c.votos} ${c.votos==1?'valoración':'valoraciones'}</span>`:'<span style="color:var(--mu)">Aún nadie lo ha valorado.</span>'}</p>
  ${c.mio?'<small style="color:var(--mu)">Es tu curso: no puedes valorarlo.</small>':puede?`<div class="estrellas">${[1,2,3,4,5].map(i=>`<button class="${i<=mv?'on':''}" data-val="${i}" aria-label="${i} estrellas">★</button>`).join('')}</div>${mv?`<small style="color:var(--mu);margin-left:8px">Tu valoración: ${mv} de 5</small>`:''}`:`<small style="color:var(--mu)">${CUENTA.activo?'<button class="btn sm ghost" style="padding:0" data-go="ajustes">Entra en tu cuenta</button> para valorarlo.':'Las valoraciones llegarán con las cuentas.'}</small>`}</div>`}
 return`<div class="panel"><span class="kicker">Tu valoración</span><p style="margin:6px 0 10px;color:var(--mu);font-size:14px">${ya>=0?'¿Qué te parece este curso?':'Añádelo para poder valorarlo.'} Las valoraciones públicas son para los cursos de la comunidad.</p>
   ${ya>=0?`<div class="estrellas">${[1,2,3,4,5].map(i=>`<button class="${i<=v?'on':''}" data-val="${i}" aria-label="${i} estrellas">★</button>`).join('')}</div>${v?`<small style="color:var(--mu);margin-left:8px">Tu valoración: ${v} de 5</small>`:''}`:''}</div>`}
// Cursos de la comunidad que llegan de Supabase, con el formato de la app
function desdeComunidad(r){const fases=(r.fases||[]).map(f=>({t:String(f.t||'Fase'),lec:(f.lec||[]).filter(l=>/^[\w-]{11}$/.test(l.vid)).map(l=>({t:String(l.t||'Lección'),vid:l.vid,a:+l.a||0,b:+l.b||60}))})).filter(f=>f.lec.length);
 if(!fases.length)return null;const c={id:r.id,remoto:true,comunidad:true,t:String(r.titulo),desc:String(r.descripcion),cat:String(r.categoria),nivel:r.nivel,lang:r.lang==='en'?'en':'es',temas:(r.temas||[]).map(String),fases,vid:fases[0].lec[0].vid,autor:String(r.publicado_por||'Anónimo'),por:String(r.publicado_por||'Anónimo'),media:+r.media||0,votos:+r.votos||0,mio:!!r.mio};
 normalizar(c);c.dur=c.fases.reduce((a,f)=>a+f.lec.reduce((x,l)=>x+(l.b-l.a),0),0);return c}
async function cargarComunidad(){if(!NS||!NS.comunidad||!CUENTA.activo)return;const r=await NS.comunidad.listar();if(!r.ok)return;COMUNIDAD=r.datos.map(desdeComunidad).filter(Boolean);
 MIOS.forEach(m=>{const k=COMUNIDAD.find(x=>x.id===m.id);if(k){m.media=k.media;m.votos=k.votos}});if(['catalogo','inicio','ficha'].includes(S.v))pintar()}
