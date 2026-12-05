/* ---------- Calendario de racha ----------
   Al pulsar la racha del menú se abre un calendario: vista por mes (con navegación) y vista del año
   en puntos. Naranja = objetivo cumplido, azul hielo = día salvado por un protector. */
(()=>{
const MES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const iso=d=>hoyISO(d);
const R={vista:'mes',y:0,m:0};
function estado(d){const k=iso(d),hoy=iso(new Date());if(k>hoy)return'fut';if(congelado(k))return'hielo';if(cumplido(k))return'ok';return k===hoy?'hoy':'no'}
function mejor(){const ks=Object.keys(DIAS).concat(Object.keys(OBJ),Object.keys(HIELO.usados||{})).sort();if(!ks.length)return racha();
 const d=new Date(ks[0]+'T12:00'),fin=new Date();let b=0,n=0;while(d<=fin){if(cumplido(iso(d))){n++;b=Math.max(b,n)}else if(iso(d)!==iso(fin))n=0;d.setDate(d.getDate()+1)}return Math.max(b,racha())}
function mes(y,m,peq){const p=new Date(y,m,1),hueco=(p.getDay()+6)%7,dias=new Date(y,m+1,0).getDate(),hoy=iso(new Date());let h='';
 for(let i=0;i<hueco;i++)h+='<i class="rk-v"></i>';
 for(let d=1;d<=dias;d++){const f=new Date(y,m,d,12),e=estado(f),k=iso(f),n=DIAS[k]||0;
  h+=peq?`<i class="rk-p ${e} ${k===hoy?'act':''}" title="${d} ${MES[m].toLowerCase()}${n?` · ${n} ${n===1?'lección':'lecciones'}`:''}"></i>`
   :`<div class="rk-d ${e} ${k===hoy?'act':''}" title="${n?n+(n===1?' lección':' lecciones'):''}"><span>${d}</span>${e==='ok'?ci('llama'):e==='hielo'?ci('hielo'):''}${n&&e!=='fut'?`<em>${n}</em>`:''}</div>`}
 return h}
function resumenMes(y,m){const dias=new Date(y,m+1,0).getDate();let ok=0,hi=0,lec=0;for(let d=1;d<=dias;d++){const f=new Date(y,m,d,12),e=estado(f);if(e==='ok')ok++;if(e==='hielo')hi++;lec+=DIAS[iso(f)]||0}return{ok,hi,lec}}
function html(){const r=racha(),b=mejor(),ahora=new Date();
 const cab=`<div class="rk-cab"><div class="rk-big ${r?'':'off'}">${ci('llama')}<div><b>${r}</b><small>${r===1?'día de racha':'días de racha'}</small></div></div>
  <div class="rk-st"><div><b>${b}</b><small>Mejor racha</small></div><div><b>${HIELO.n||0}<span>/2</span></b><small>Protectores</small></div></div>
  <button class="ico-b rk-x" data-rk="x" aria-label="Cerrar">${ic('x')}</button></div>`;
 const tabs=`<div class="seg rk-tabs"><button class="${R.vista==='mes'?'on':''}" data-rk="mes">Mes</button><button class="${R.vista==='ano'?'on':''}" data-rk="ano">Año</button></div>`;
 let cuerpo;
 if(R.vista==='mes'){const s=resumenMes(R.y,R.m),esHoy=R.y===ahora.getFullYear()&&R.m===ahora.getMonth();
  cuerpo=`<div class="rk-nav"><button class="ico-b" data-rk="ant" aria-label="Mes anterior">${ic('atras')}</button><h3>${MES[R.m]} <span>${R.y}</span></h3><button class="ico-b" data-rk="sig" ${esHoy?'disabled':''} aria-label="Mes siguiente">${ic('flecha')}</button></div>
   <div class="rk-sem">${['L','M','X','J','V','S','D'].map(x=>`<span>${x}</span>`).join('')}</div><div class="rk-grid">${mes(R.y,R.m)}</div>
   <div class="rk-res"><div><b>${s.ok}</b><small>días cumplidos</small></div><div><b>${s.lec}</b><small>lecciones</small></div><div><b>${s.hi}</b><small>días salvados</small></div></div>`}
 else{cuerpo=`<div class="rk-nav"><button class="ico-b" data-rk="antA" aria-label="Año anterior">${ic('atras')}</button><h3>${R.y}</h3><button class="ico-b" data-rk="sigA" ${R.y>=ahora.getFullYear()?'disabled':''} aria-label="Año siguiente">${ic('flecha')}</button></div>
   <div class="rk-ano">${MES.map((n,m)=>`<button class="rk-mini" data-rk="ir" data-m="${m}"><small>${n.slice(0,3)}</small><div class="rk-pgrid">${mes(R.y,m,true)}</div></button>`).join('')}</div>`}
 const ley=`<div class="rk-ley"><span><i class="ok"></i>Objetivo cumplido</span><span><i class="hielo"></i>Salvado por un protector</span><span><i class="no"></i>Sin estudiar</span></div>`;
 return`<div class="rk">${cab}${tabs}${cuerpo}${ley}</div>`}
function pintar(){$('#mbox').innerHTML=html()}
function abrir(){const d=new Date();Object.assign(R,{vista:R.vista||'mes',y:d.getFullYear(),m:d.getMonth()});$('#mbox').classList.add('ancho');modal(html())}
document.addEventListener('click',e=>{const c=e.target.closest('[data-racha]');if(c)return abrir();
 const b=e.target.closest('[data-rk]');if(!b||b.disabled)return;const k=b.dataset.rk;
 if(k==='x')return cerrar();
 if(k==='mes'||k==='ano')R.vista=k;
 if(k==='ant'){R.m--;if(R.m<0){R.m=11;R.y--}}
 if(k==='sig'){R.m++;if(R.m>11){R.m=0;R.y++}}
 if(k==='antA')R.y--;if(k==='sigA')R.y++;
 if(k==='ir'){R.m=+b.dataset.m;R.vista='mes'}
 pintar()});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.closest&&e.target.closest('[data-racha]'))abrir()});
// el cuadro de diálogo vuelve a su ancho normal al cerrarse
new MutationObserver(()=>{const m=$('#modal');if(m&&!m.classList.contains('on'))$('#mbox').classList.remove('ancho')}).observe(document.getElementById('modal'),{attributes:true,attributeFilter:['class']});
window.RACHA={abrir};
})();
