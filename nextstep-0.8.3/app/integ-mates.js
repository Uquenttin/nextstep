/* ---------- Calculadora gráfica para los cursos de matemáticas y física ----------
   Dibuja varias funciones a la vez, con deslizadores para los parámetros (y = a·x² + b),
   se mueve arrastrando y se acerca con la rueda. Incluye una calculadora.
   Las expresiones se interpretan con un analizador propio (no se ejecuta código). */
(()=>{
const FN={sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,sen:Math.sin,tg:Math.tan,
 sinh:Math.sinh,cosh:Math.cosh,tanh:Math.tanh,sqrt:Math.sqrt,raiz:Math.sqrt,abs:Math.abs,ln:Math.log,log:Math.log10,log2:Math.log2,exp:Math.exp,
 floor:Math.floor,ceil:Math.ceil,round:Math.round,sign:Math.sign,min:Math.min,max:Math.max,cbrt:Math.cbrt};
const CONST={pi:Math.PI,'π':Math.PI,e:Math.E,tau:2*Math.PI};
// ----- analizador: texto → árbol → función -----
function tokens(s){const t=[];let i=0;s=s.replace(/·|×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/²/g,'^2').replace(/³/g,'^3').replace(/√/g,'sqrt');
 while(i<s.length){const c=s[i];if(/\s/.test(c)){i++;continue}
  if(/[0-9.]/.test(c)){let j=i;while(j<s.length&&/[0-9.]/.test(s[j]))j++;if(s[j]==='e'&&/[-+0-9]/.test(s[j+1]||'')&&!/[a-z]/i.test(s[j+2]||'')){j++;if(/[-+]/.test(s[j]))j++;while(/[0-9]/.test(s[j]||''))j++}const v=+s.slice(i,j);if(isNaN(v))throw Error('Número no válido');t.push({k:'n',v});i=j;continue}
  if(/[a-zπ]/i.test(c)){let j=i;while(j<s.length&&/[a-z0-9π]/i.test(s[j]))j++;let w=s.slice(i,j).toLowerCase();
   // palabras pegadas: "2xsin" o "ax" → se separan en identificadores conocidos y letras sueltas
   while(w){const f=Object.keys(FN).concat(Object.keys(CONST),['ans']).filter(k=>w.startsWith(k)).sort((a,b)=>b.length-a.length)[0];if(f){t.push({k:'id',v:f});w=w.slice(f.length)}else{t.push({k:'id',v:w[0]});w=w.slice(1)}}
   i=j;continue}
  if('+-*/^(),!'.includes(c)){t.push({k:c});i++;continue}
  throw Error('No entiendo «'+c+'»')}
 // multiplicación implícita: 2x, 3(x+1), (x+1)(x-1), x sin(x)
 const r=[];for(let k=0;k<t.length;k++){const a=t[k],b=t[k+1];r.push(a);if(!b)continue;
  const finA=a.k==='n'||a.k===')'||a.k==='!'||(a.k==='id'&&!FN[a.v]);const iniB=b.k==='n'||b.k==='('||b.k==='id';if(finA&&iniB)r.push({k:'*'})}
 return r}
function parse(src){const t=tokens(src);let p=0;const ver=()=>t[p],tomar=k=>{if(!t[p]||t[p].k!==k)throw Error(k===')'?'Falta cerrar un paréntesis':'Expresión incompleta');return t[p++]};
 function suma(){let a=prod();while(ver()&&(ver().k==='+'||ver().k==='-')){const o=t[p++].k,b=prod();a={o,a,b}}return a}
 function prod(){let a=unario();while(ver()&&(ver().k==='*'||ver().k==='/')){const o=t[p++].k,b=unario();a={o,a,b}}return a}
 function unario(){if(ver()&&ver().k==='-'){p++;return{o:'neg',a:unario()}}if(ver()&&ver().k==='+'){p++;return unario()}return pot()}
 function pot(){let a=fact();if(ver()&&ver().k==='^'){p++;return{o:'^',a,b:unario()}}return a}
 function fact(){let a=atomo();while(ver()&&ver().k==='!'){p++;a={o:'!',a}}return a}
 function atomo(){const x=t[p++];if(!x)throw Error('Expresión incompleta');
  if(x.k==='n')return{n:x.v};
  if(x.k==='('){const e=suma();tomar(')');return e}
  if(x.k==='id'){if(FN[x.v]){let args=[];if(ver()&&ver().k==='('){p++;args.push(suma());while(ver()&&ver().k===','){p++;args.push(suma())}tomar(')')}else args=[pot()];return{f:x.v,args}}
   if(x.v in CONST)return{n:CONST[x.v]};return{v:x.v}}
  throw Error('Sobra «'+x.k+'»')}
 const e=suma();if(p<t.length)throw Error('Sobra algo al final');return e}
const fac=n=>{if(n<0||n%1)return NaN;let r=1;for(let i=2;i<=n&&i<171;i++)r*=i;return n>170?Infinity:r};
function evalua(e,V){if('n'in e)return e.n;if('v'in e){if(!(e.v in V))throw Error('No sé qué es «'+e.v+'»');return V[e.v]}
 if(e.f){const a=e.args.map(x=>evalua(x,V));return FN[e.f](...a)}
 const a=evalua(e.a,V);switch(e.o){case'neg':return-a;case'!':return fac(a)}const b=evalua(e.b,V);
 switch(e.o){case'+':return a+b;case'-':return a-b;case'*':return a*b;case'/':return a/b;case'^':return Math.pow(a,b)}}
function vars(e,s=new Set()){if('v'in e)s.add(e.v);if(e.a)vars(e.a,s);if(e.b)vars(e.b,s);if(e.args)e.args.forEach(x=>vars(x,s));return s}
function fmt(v){if(!isFinite(v))return isNaN(v)?'no definido':v>0?'∞':'−∞';if(Math.abs(v)>=1e10||(Math.abs(v)<1e-6&&v!==0))return v.toExponential(6).replace(/\.?0+e/,'e');return String(+v.toPrecision(12)).replace('.',',')}
const COLORES=['#7b6cf6','#e5484d','#18a36b','#f59e0b','#0ea5e9','#d946ef'];

function montar(el,ctx){const clave='mt.'+ctx.c.id;const D=st.get(clave,null)||{ex:[{t:'y = x^2'},{t:'y = a·sin(x) + b'}],par:{a:1,b:0},calc:[]};
 let vista={cx:0,cy:0,esc:40};let hover=null;
 el.innerHTML=`<div class="mt"><div class="mt-izq"><div class="mt-lista" id="mtL"></div><button class="btn sm mt-add" data-mt="add">+ Añadir función</button>
  <div class="mt-par" id="mtP"></div>
  <div class="mt-calc"><div class="mt-calc-h"><b>Calculadora</b><small>Pulsa Enter</small></div><div class="mt-hist" id="mtH"></div><input id="mtC" placeholder="Ej.: sqrt(2)·3^2 o sin(pi/6)" spellcheck="false" autocomplete="off"></div></div>
  <div class="mt-graf"><canvas id="mtCv"></canvas><div class="mt-coord" id="mtXY"></div><div class="mt-zoom"><button data-mt="mas" aria-label="Acercar">+</button><button data-mt="menos" aria-label="Alejar">−</button><button data-mt="centro" aria-label="Centrar" title="Centrar">⌂</button></div></div></div>`;
 const cv=el.querySelector('#mtCv'),ctx2=cv.getContext('2d');const guardar=()=>st.set(clave,D);
 function compilar(){D.ex.forEach(x=>{try{const s=x.t.replace(/^\s*(y|f\s*\(\s*x\s*\))\s*=/i,'');if(!s.trim())throw Error('');x.arb=parse(s);x.err='';x.vs=[...vars(x.arb)].filter(v=>v!=='x'&&v!=='ans')}catch(e){x.arb=null;x.err=e.message;x.vs=[]}});
  const usados=new Set(D.ex.flatMap(x=>x.vs||[]));usados.forEach(v=>{if(!(v in D.par))D.par[v]=1})}
 function lista(){el.querySelector('#mtL').innerHTML=D.ex.map((x,i)=>`<div class="mt-ex ${x.oculta?'off':''}"><button class="mt-col" data-mt="ver" data-i="${i}" style="--c:${COLORES[i%COLORES.length]}" title="${x.oculta?'Mostrar':'Ocultar'}"></button><input value="${esc(x.t)}" data-mti="${i}" spellcheck="false" aria-label="Función ${i+1}"><button class="ico-b" data-mt="quitar" data-i="${i}" aria-label="Quitar">×</button>${x.err&&x.t.trim()?`<small>${esc(x.err)}</small>`:''}</div>`).join('');pars()}
 function pars(){const usados=[...new Set(D.ex.flatMap(x=>x.vs||[]))];el.querySelector('#mtP').innerHTML=usados.length?usados.map(v=>`<label class="mt-sl"><b>${esc(v)} = <span>${fmt(D.par[v])}</span></b><input type="range" min="-10" max="10" step="0.1" value="${D.par[v]}" data-mtp="${esc(v)}"></label>`).join(''):''}
 function dibujar(){const R=cv.getBoundingClientRect(),dpr=devicePixelRatio||1;if(!R.width)return;cv.width=R.width*dpr;cv.height=R.height*dpr;const g=ctx2;g.setTransform(dpr,0,0,dpr,0,0);
  const W=R.width,H=R.height,cs=getComputedStyle(el.querySelector('.mt')),col=n=>cs.getPropertyValue(n).trim();const X=x=>W/2+(x-vista.cx)*vista.esc,Y=y=>H/2-(y-vista.cy)*vista.esc,ux=px=>(px-W/2)/vista.esc+vista.cx;
  g.fillStyle=col('--mt-fondo');g.fillRect(0,0,W,H);
  // cuadrícula con paso "bonito" (1, 2, 5 ×10ⁿ)
  const raw=80/vista.esc,pot=Math.pow(10,Math.floor(Math.log10(raw))),paso=[1,2,5,10].map(m=>m*pot).find(p=>p>=raw);
  g.lineWidth=1;const x0=Math.floor(ux(0)/paso)*paso,y0=Math.floor((vista.cy-H/2/vista.esc)/paso)*paso;
  g.strokeStyle=col('--mt-sub');for(let x=x0;X(x)<W;x+=paso/5){g.beginPath();g.moveTo(Math.round(X(x))+.5,0);g.lineTo(Math.round(X(x))+.5,H);g.stroke()}
  for(let y=y0;Y(y)>0;y+=paso/5){g.beginPath();g.moveTo(0,Math.round(Y(y))+.5);g.lineTo(W,Math.round(Y(y))+.5);g.stroke()}
  g.strokeStyle=col('--mt-red');for(let x=x0;X(x)<W;x+=paso){g.beginPath();g.moveTo(Math.round(X(x))+.5,0);g.lineTo(Math.round(X(x))+.5,H);g.stroke()}
  for(let y=y0;Y(y)>0;y+=paso){g.beginPath();g.moveTo(0,Math.round(Y(y))+.5);g.lineTo(W,Math.round(Y(y))+.5);g.stroke()}
  g.strokeStyle=col('--mt-eje');g.lineWidth=1.5;g.beginPath();g.moveTo(X(0),0);g.lineTo(X(0),H);g.moveTo(0,Y(0));g.lineTo(W,Y(0));g.stroke();
  g.fillStyle=col('--mt-num');g.font='600 11px Nunito, system-ui, sans-serif';const ey=Math.min(H-14,Math.max(4,Y(0)+4)),ex=Math.min(W-6,Math.max(30,X(0)-6));
  g.textAlign='center';g.textBaseline='top';for(let x=x0;X(x)<W;x+=paso)if(Math.abs(x)>paso/2)g.fillText(fmt(+x.toPrecision(10)),X(x),ey);
  g.textAlign='right';g.textBaseline='middle';for(let y=y0;Y(y)>0;y+=paso)if(Math.abs(y)>paso/2)g.fillText(fmt(+y.toPrecision(10)),ex,Y(y));
  D.ex.forEach((x,i)=>{if(!x.arb||x.oculta)return;g.strokeStyle=COLORES[i%COLORES.length];g.lineWidth=2.5;g.lineJoin='round';g.beginPath();let pen=false,py=null;
   const V={...D.par};for(let px=0;px<=W;px+=1){V.x=ux(px);let y;try{y=evalua(x.arb,V)}catch(e){y=NaN}const sy=Y(y);
    if(!isFinite(y)||Math.abs(sy)>H*20||(py!=null&&Math.abs(sy-py)>H*1.5)){pen=false;py=null;continue}if(pen)g.lineTo(px,sy);else{g.moveTo(px,sy);pen=true}py=sy}g.stroke()});
  if(hover){const{px,i,y}=hover;g.fillStyle=COLORES[i%COLORES.length];g.beginPath();g.arc(px,Y(y),5,0,7);g.fill();g.strokeStyle=col('--mt-fondo');g.lineWidth=2;g.stroke()}}
 function refrescar(){compilar();lista();dibujar();guardar()}
 // eventos
 el.addEventListener('input',e=>{const t=e.target;if(t.dataset.mti){D.ex[+t.dataset.mti].t=t.value;compilar();const x=D.ex[+t.dataset.mti];const box=t.parentElement;box.querySelector('small')?.remove();if(x.err&&x.t.trim())box.insertAdjacentHTML('beforeend',`<small>${esc(x.err)}</small>`);pars();dibujar();guardar()}
  if(t.dataset.mtp){D.par[t.dataset.mtp]=+t.value;t.previousElementSibling.querySelector('span').textContent=fmt(+t.value);dibujar();guardar()}});
 el.addEventListener('click',e=>{const b=e.target.closest('[data-mt]');if(!b)return;const k=b.dataset.mt,i=+b.dataset.i;
  if(k==='add'){if(D.ex.length>=6)return toast('Como mucho 6 funciones a la vez');D.ex.push({t:'y = '});refrescar();const ins=el.querySelectorAll('[data-mti]');const u=ins[ins.length-1];u.focus();u.setSelectionRange(u.value.length,u.value.length)}
  else if(k==='quitar'){D.ex.splice(i,1);refrescar()}else if(k==='ver'){D.ex[i].oculta=!D.ex[i].oculta;refrescar()}
  else if(k==='mas'){vista.esc=Math.min(4000,vista.esc*1.4);dibujar()}else if(k==='menos'){vista.esc=Math.max(2,vista.esc/1.4);dibujar()}else if(k==='centro'){vista={cx:0,cy:0,esc:40};dibujar()}});
 cv.addEventListener('wheel',e=>{e.preventDefault();const R=cv.getBoundingClientRect(),mx=(e.clientX-R.left-R.width/2)/vista.esc+vista.cx,my=-(e.clientY-R.top-R.height/2)/vista.esc+vista.cy;
  const f=e.deltaY<0?1.15:1/1.15;vista.esc=Math.max(2,Math.min(4000,vista.esc*f));vista.cx=mx-(e.clientX-R.left-R.width/2)/vista.esc;vista.cy=my+(e.clientY-R.top-R.height/2)/vista.esc;dibujar()},{passive:false});
 let arr=null;cv.addEventListener('pointerdown',e=>{arr={x:e.clientX,y:e.clientY,cx:vista.cx,cy:vista.cy};cv.setPointerCapture(e.pointerId);cv.classList.add('arr')});
 cv.addEventListener('pointerup',()=>{arr=null;cv.classList.remove('arr')});
 cv.addEventListener('pointermove',e=>{const R=cv.getBoundingClientRect(),px=e.clientX-R.left,py=e.clientY-R.top;
  if(arr){vista.cx=arr.cx-(e.clientX-arr.x)/vista.esc;vista.cy=arr.cy+(e.clientY-arr.y)/vista.esc;hover=null;el.querySelector('#mtXY').textContent='';return dibujar()}
  const x=(px-R.width/2)/vista.esc+vista.cx,ym=-(py-R.height/2)/vista.esc+vista.cy;let mejor=null;
  D.ex.forEach((f,i)=>{if(!f.arb||f.oculta)return;try{const y=evalua(f.arb,{...D.par,x});const d=Math.abs(y-ym)*vista.esc;if(isFinite(y)&&d<24&&(!mejor||d<mejor.d))mejor={d,i,y,px}}catch(_){}});
  hover=mejor;el.querySelector('#mtXY').textContent=mejor?`x = ${fmt(+x.toPrecision(4))}   y = ${fmt(+mejor.y.toPrecision(5))}`:`(${fmt(+x.toPrecision(3))}, ${fmt(+ym.toPrecision(3))})`;dibujar()});
 cv.addEventListener('pointerleave',()=>{hover=null;el.querySelector('#mtXY').textContent='';dibujar()});
 const hist=()=>{el.querySelector('#mtH').innerHTML=D.calc.slice(-6).map(c=>`<div><span>${esc(c.e)}</span><b class="${c.err?'err':''}">${c.err?esc(c.r):'= '+esc(c.r)}</b></div>`).join('')};
 el.querySelector('#mtC').addEventListener('keydown',e=>{if(e.key!=='Enter')return;const v=e.target.value.trim();if(!v)return;let r,err=false;
  try{const a=parse(v);const V={...D.par};const ans=D.calc.length&&!D.calc[D.calc.length-1].err?D.calc[D.calc.length-1].v:0;V.ans=ans;r=evalua(a,V);D.calc.push({e:v,r:fmt(r),v:r})}catch(x){err=true;D.calc.push({e:v,r:x.message,err:true})}
  D.calc=D.calc.slice(-20);e.target.value='';hist();guardar()});
 const ro=new ResizeObserver(()=>dibujar());ro.observe(cv);
 compilar();lista();hist();requestAnimationFrame(dibujar);
 const tema=new MutationObserver(()=>dibujar());tema.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 return{destruir(){ro.disconnect();tema.disconnect()}}}
window.MATES={parse,evalua,fmt};
/* ---- ejercicios por tema encima de la calculadora ---- */
function conEjercicios(el,ctx){const M=window.EJ_MATES;if(!M)return montar(el,ctx);
 el.innerHTML='<div class="ide-ejw" id="mtEj"></div><div id="mtCalc"></div>';const box=el.querySelector('#mtEj'),api=montar(el.querySelector('#mtCalc'),ctx)||{};
 let tema=INTEGRACIONES.temaLeccion('mates',ctx);const Z={modo:tema?'leccion':(st.get('mt.modo','ej')==='libre'?'libre':'ej'),ej:null,n:0,res:null,pista:false,contado:false};
 const nuevo=()=>{const lec=Z.modo==='leccion'&&tema;if(lec){Z.req=INTEGRACIONES.metaLeccion(ctx,10);Z.n=INTEGRACIONES.hechosL(ctx).length}
  // los enunciados se generan con números distintos: en la lección no se repite ninguno ya resuelto
  const ya=lec?INTEGRACIONES.hechosL(ctx):[];let e,n=0;do{e=M.gen(lec?tema.k:(tema&&Math.random()<.3?tema.k:M.claves[Math.floor(Math.random()*M.claves.length)]))}while(ya.includes(e.e)&&n++<40);Z.ej=e;Z.res=null;Z.pista=false;Z.contado=false;pintar2();const i=box.querySelector('#mtR');i&&i.focus()};
 function pintar2(){const e=Z.ej,fin=Z.modo==='leccion'&&Z.n>=(Z.req||5)&&Z.res&&Z.res.t==='bien';
  const tabs=`<div class="seg ide-modos">${tema?`<button class="${Z.modo==='leccion'?'on':''}" data-mz="modo" data-m="leccion">Esta lección</button>`:''}<button class="${Z.modo==='ej'?'on':''}" data-mz="modo" data-m="ej">${tema?'Otros ejercicios':'Ejercicios'}</button><button class="${Z.modo==='libre'?'on':''}" data-mz="modo" data-m="libre">Práctica libre</button></div>`;
  if(Z.modo==='libre'||!e){box.innerHTML=`<div class="ide-ej libre">${tabs}<p>Dibuja funciones y usa la calculadora como quieras.</p></div>`;return}
  const nt=(M.temas.find(x=>x.k===e.tema)||{}).n||'';
  box.innerHTML=`<div class="ide-ej">${tabs}<div class="ide-ej-cab"><span class="ide-ej-tema">${esc(nt)}</span>${Z.modo==='leccion'?`<span class="aj-pasos">${Array.from({length:Z.req||5},(_,i)=>`<i class="${i<Z.n?'ok':''}"></i>`).join('')}</span>`:''}</div>
   <p class="ide-ej-en mt-en">${esc(e.e)}</p>${e.g?`<p class="ide-ej-pista">Puedes dibujar <b>${esc(e.g)}</b> abajo para verlo.</p>`:''}
   <div class="mt-resp"><input id="mtR" placeholder="Tu respuesta" autocomplete="off" spellcheck="false" ${Z.res&&Z.res.t==='bien'?'disabled':''}></div>
   ${Z.pista?`<p class="ide-ej-pista"><b>Pista:</b> ${esc(e.p)}</p>`:''}${Z.res?`<div class="ide-ej-res ${Z.res.t}">${Z.res.t==='bien'&&typeof ci==='function'?ci('diana'):''}${esc(Z.res.x)}</div>`:''}
   ${fin?`<div class="aj-fin-ses"><b>Has practicado esta lección</b><span>Sigue con más ejercicios del tema o prueba otros.</span></div>`:''}
   <div class="ide-ej-bot">${Z.res&&Z.res.t==='bien'?`<button class="btn pri sm" data-mz="sig">${fin?'Más de este tema':'Siguiente ejercicio'}</button>${fin?'<button class="btn sm" data-mz="modo" data-m="ej">Otros ejercicios</button>':''}`:`<button class="btn pri sm" data-mz="comp">Comprobar</button>${Z.pista?'':'<button class="btn sm" data-mz="pista">Pista</button>'}<button class="btn sm" data-mz="sol">Ver solución</button><button class="btn sm ghost" data-mz="sig">Saltar</button>`}</div></div>`}
 const comp=()=>{const v=box.querySelector('#mtR').value,r=M.comprobar(Z.ej,v);if(r===null){Z.res={t:'mal',x:'Escribe un número, una fracción como 3/4 o varias soluciones separadas por ;'};return pintar2()}
  if(r&&Z.modo==='leccion'&&tema&&!Z.contado){Z.n=INTEGRACIONES.anotar(ctx,Z.ej.e);Z.contado=true}if(r)st.set('mt.hechos',(st.get('mt.hechos',0)||0)+1);
  Z.res=r?{t:'bien',x:'¡Correcto!'}:{t:'mal',x:'No es correcto. Revísalo o pide una pista.'};window.SONIDO&&SONIDO.tocar(r?'bien':'mal');const vv=v;pintar2();const i=box.querySelector('#mtR');if(i){i.value=vv}};
 box.addEventListener('click',ev=>{const b=ev.target.closest('[data-mz]');if(!b)return;const k=b.dataset.mz;
  if(k==='modo'){Z.modo=b.dataset.m;if(Z.modo!=='leccion')st.set('mt.modo',Z.modo);Z.n=0;return Z.modo==='libre'?pintar2():nuevo()}
  if(k==='comp')return comp();if(k==='pista'){Z.pista=true;const v=box.querySelector('#mtR').value;pintar2();box.querySelector('#mtR').value=v;return}
  if(k==='sol'){Z.res={t:'',x:'Solución: '+M.texto(Z.ej)};return pintar2()}if(k==='sig')return nuevo()});
 box.addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.id==='mtR'){ev.preventDefault();Z.res&&Z.res.t==='bien'?nuevo():comp()}});
 Z.modo==='libre'?pintar2():nuevo();
 return{destruir(){api.destruir&&api.destruir()},leccion(c2){const k0=INTEGRACIONES.claveL(ctx);ctx=Object.assign({},ctx,c2);const t2=INTEGRACIONES.temaLeccion('mates',ctx);if((t2&&t2.k)===(tema&&tema.k)&&k0===INTEGRACIONES.claveL(ctx))return;tema=t2;Z.n=0;if(tema){Z.modo='leccion';nuevo()}else{if(Z.modo==='leccion')Z.modo='ej';Z.modo==='libre'?pintar2():nuevo()}}}}
INTEGRACIONES.registrar('mates',conEjercicios,window.EJ_MATES?window.EJ_MATES.temas:[]);
})();
