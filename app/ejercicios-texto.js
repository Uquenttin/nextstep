/* ---------- Ejercicios de las lecciones de lectura ----------
   Cada lección de un curso sin vídeo trae sus propios ejercicios, hechos para esa lección (sin IA):
   - huecos:  completa las palabras que faltan (admite variantes y no tiene en cuenta tildes ni mayúsculas)
   - ordenar: pon los pasos en el orden correcto
   - unir:    relaciona cada elemento con su pareja
   - vf:      verdadero o falso, con la explicación
   Las respuestas se guardan en el ordenador para que la lección se quede hecha. */
window.EJTX=(()=>{
const D=st.get('ejtx',{});const guardar=()=>st.set('ejtx',D);
const n=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/\s+/g,' ').trim();
const inl=x=>esc(x).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
// barajado fijo por ejercicio (siempre igual al volver), nunca en el orden correcto
function barajar(a,sem){const r=a.map((x,i)=>i);let s=sem*9301+49297;const az=()=>(s=(s*9301+49297)%233280)/233280;for(let i=r.length-1;i>0;i--){const j=Math.floor(az()*(i+1));[r[i],r[j]]=[r[j],r[i]]}
 if(r.length>1&&r.every((x,i)=>x===i))r.push(r.shift());return r}
const sem=k=>[...k].reduce((a,c)=>(a*31+c.charCodeAt(0))%100000,7);
const est=(k,i)=>(D[k]=D[k]||{})[i]||(D[k][i]={});
const hecho=(e,s)=>!!s.ok;
function cuenta(L,k){const E=L.ej||[];return{n:E.length,ok:E.filter((e,i)=>hecho(e,est(k,i))).length}}
const ICOK=()=>typeof ci==='function'?ci('diana'):'';
const TIT={huecos:'Completa',ordenar:'Ordena',unir:'Relaciona',vf:'¿Verdadero o falso?'};
function uno(e,i,k){const s=est(k,i),id=`${i}`;let cuerpo='';
 if(e.tipo==='huecos'){let j=0;const h=esc(e.txt).replace(/\[\[([^\]]+)\]\]/g,(_,sol)=>{const q=j++,v=(s.v||[])[q]||'',bien=s.r&&s.r[q];const w=Math.max(4,Math.min(22,sol.split('|')[0].length+2));
   return`<input class="ejt-h ${s.r?(bien?'ok':'mal'):''}" data-ejh="${id}" data-n="${q}" value="${esc(v)}" style="width:${w}ch" spellcheck="false" autocomplete="off" ${s.ok?'disabled':''} aria-label="Hueco ${q+1}">`}).replace(/`([^`]+)`/g,'<code>$1</code>');
  cuerpo=`<p class="ejt-txt ${e.cod?'cod':''}">${e.cod?h:h.replace(/\n/g,'<br>')}</p>${s.ok?'':`<div class="ejt-acc"><button class="btn sm pri" data-ej="comp" data-i="${id}">Comprobar</button>${(s.f||0)>=2?`<button class="btn sm ghost" data-ej="sol" data-i="${id}">Ver solución</button>`:''}</div>`}`}
 else if(e.tipo==='ordenar'){const ord=barajar(e.items,sem(k+i)),sel=s.sel||[];
  cuerpo=`<div class="ejt-ord-r" aria-label="Tu orden">${sel.length?sel.map((x,p)=>`<button class="ejt-ch on ${s.ok?'ok':s.mal?'mal':''}" data-ej="quitar" data-i="${id}" data-p="${p}" ${s.ok?'disabled':''}><b>${p+1}</b>${inl(e.items[x])}</button>`).join(''):'<span class="ejt-vac">Toca los elementos en el orden correcto</span>'}</div>
   ${s.ok?'':`<div class="ejt-ord">${ord.filter(x=>!sel.includes(x)).map(x=>`<button class="ejt-ch" data-ej="poner" data-i="${id}" data-x="${x}">${inl(e.items[x])}</button>`).join('')}</div>
   <div class="ejt-acc"><button class="btn sm pri" data-ej="compO" data-i="${id}" ${sel.length===e.items.length?'':'disabled'}>Comprobar</button>${sel.length?`<button class="btn sm ghost" data-ej="limpiar" data-i="${id}">Empezar de nuevo</button>`:''}${(s.f||0)>=2?`<button class="btn sm ghost" data-ej="solO" data-i="${id}">Ver solución</button>`:''}</div>`}`}
 else if(e.tipo==='unir'){const der=barajar(e.pares,sem(k+i)+3),hech=s.hech||[];
  cuerpo=`<div class="ejt-unir"><div>${e.pares.map((p,x)=>`<button class="ejt-ch ${hech.includes(x)?'ok':''} ${s.izq===x?'on':''} ${s.malI===x?'mal':''}" data-ej="izq" data-i="${id}" data-x="${x}" ${hech.includes(x)?'disabled':''}>${inl(p[0])}</button>`).join('')}</div>
   <div>${der.map(x=>`<button class="ejt-ch ${hech.includes(x)?'ok':''} ${s.malD===x?'mal':''}" data-ej="der" data-i="${id}" data-x="${x}" ${hech.includes(x)?'disabled':''}>${inl(e.pares[x][1])}</button>`).join('')}</div></div>`}
 else if(e.tipo==='vf'){const r=s.r||{};
  cuerpo=`<div class="ejt-vf">${e.items.map((it,x)=>{const v=r[x];const ok=v!=null&&v===it[1];return`<div class="ejt-vfi ${v==null?'':ok?'ok':'mal'}"><p>${inl(it[0])}</p><div class="ejt-vfb"><button class="tx-op ${v===true?(ok?'ok':'mal'):''}" data-ej="vf" data-i="${id}" data-x="${x}" data-v="1" ${ok?'disabled':''}>Verdadero</button><button class="tx-op ${v===false?(ok?'ok':'mal'):''}" data-ej="vf" data-i="${id}" data-x="${x}" data-v="0" ${ok?'disabled':''}>Falso</button></div>${v!=null?`<small class="ejt-exp ${ok?'ok':'mal'}">${ok?esc(it[2]||'¡Correcto!'):'No es así. Piénsalo otra vez.'}</small>`:''}</div>`}).join('')}</div>`}
 return`<div class="ejt ${s.ok?'hecho':''}" id="ejt${id}"><div class="ejt-cab"><span class="ejt-tipo">${TIT[e.tipo]||'Ejercicio'}</span>${s.ok?`<span class="ejt-ok">${ICOK()}Hecho</span>`:''}</div>${e.p?`<h4>${inl(e.p)}</h4>`:''}${cuerpo}${s.ok&&e.exp?`<p class="ejt-exp ok">${inl(e.exp)}</p>`:''}${s.aviso&&!s.ok?`<p class="ejt-exp mal">${esc(s.aviso)}</p>`:''}</div>`}
function html(L,k){const E=L.ej||[];if(!E.length)return'';const c=cuenta(L,k);
 return`<section class="tx-quiz ejts"><div class="tx-qh"><h3>Ejercicios de la lección</h3><span>${c.ok} de ${c.n}</span></div>${E.map((e,i)=>uno(e,i,k)).join('')}</section>`}
function ctx(){const c=MIOS[S.c],L=plano(c)[S.l];return{L,k:c.id+'.'+S.l}}
function re(){const y=$('#main')?$('#main').scrollTop:0;pintar();if($('#main'))$('#main').scrollTop=y}
const so=b=>window.SONIDO&&SONIDO.tocar(b?'bien':'mal');
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-ej]');if(!b||S.v!=='leccion'||b.disabled)return;const{L,k}=ctx();const i=+b.dataset.i,e=L.ej[i],s=est(k,i),a=b.dataset.ej;
 if(a==='comp'){const sols=[...e.txt.matchAll(/\[\[([^\]]+)\]\]/g)].map(m=>m[1].split('|'));const ins=[...document.querySelectorAll(`[data-ejh="${i}"]`)];s.v=ins.map(x=>x.value);
  s.r=sols.map((op,q)=>op.some(o=>n(o)===n(s.v[q])));s.ok=s.r.every(Boolean);if(!s.ok){s.f=(s.f||0)+1;s.aviso='Revisa las casillas en rojo.'}else s.aviso='';so(s.ok)}
 if(a==='sol'){s.v=[...e.txt.matchAll(/\[\[([^\]]+)\]\]/g)].map(m=>m[1].split('|')[0]);s.r=s.v.map(()=>true);s.ok=true;s.vista=1}
 if(a==='poner'){(s.sel=s.sel||[]).push(+b.dataset.x);s.mal=false;s.aviso=''}
 if(a==='quitar'){s.sel.splice(+b.dataset.p,1);s.mal=false}
 if(a==='limpiar'){s.sel=[];s.mal=false;s.aviso=''}
 if(a==='compO'){s.ok=s.sel.every((x,p)=>x===p);if(!s.ok){s.mal=true;s.f=(s.f||0)+1;const pr=s.sel.findIndex((x,p)=>x!==p);s.aviso=`Los ${pr} primeros están bien; a partir del ${pr+1}.º, no.`;if(!pr)s.aviso='El primero ya no está en su sitio. Vuelve a intentarlo.'}else s.aviso='';so(s.ok)}
 if(a==='solO'){s.sel=e.items.map((_,x)=>x);s.ok=true;s.vista=1}
 if(a==='izq'){s.izq=+b.dataset.x;s.malI=s.malD=null}
 if(a==='der'){if(s.izq==null){s.aviso='Primero elige un elemento de la izquierda.'}else{const x=+b.dataset.x;if(x===s.izq){(s.hech=s.hech||[]).push(x);s.aviso='';so(true)}else{s.malI=s.izq;s.malD=x;so(false);setTimeout(()=>{s.malI=s.malD=null;re()},650)}s.izq=null;s.ok=(s.hech||[]).length===e.pares.length}}
 if(a==='vf'){const x=+b.dataset.x,v=b.dataset.v==='1';(s.r=s.r||{})[x]=v;so(v===e.items[x][1]);s.ok=e.items.every((it,j)=>s.r[j]===it[1])}
 guardar();re()});
// Enter en un hueco = comprobar
document.addEventListener('keydown',ev=>{const t=ev.target;if(ev.key==='Enter'&&t.dataset&&t.dataset.ejh!=null){const b=document.querySelector(`[data-ej="comp"][data-i="${t.dataset.ejh}"]`);b&&b.click()}});
return{html,cuenta}})();
