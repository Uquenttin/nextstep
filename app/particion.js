/* ---------- Partición inteligente de lecciones (sin IA) ----------
   1. Respeta los capítulos del autor como cortes fijos (une los muy cortos).
   2. Dentro de cada tramo largo busca los cambios de escena: compara fotogramas
      pequeños del vídeo (miniaturas de la barra de YouTube o fotogramas del MP4).
      Un cambio de diapositiva, de pantalla o de plano suele marcar un tema nuevo.
   3. Elige los cortes con programación dinámica: lecciones cerca de la duración
      deseada y cortes en los cambios más claros, nunca en mitad de una escena estable. */
(function(raiz){
const P={};

// Rasgos de un fotograma RGBA de ancho w y alto h: gris 16x9 + histograma de color 4x4x4
P.rasgos=function(px,w,h,paso=4){const G=new Float32Array(144),N=new Float32Array(144),H=new Float32Array(64);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*paso,r=px[i],g=px[i+1],b=px[i+2];
  const c=Math.min(8,(y*9/h)|0)*16+Math.min(15,(x*16/w)|0);G[c]+=.299*r+.587*g+.114*b;N[c]++;H[(r>>6)*16+(g>>6)*4+(b>>6)]++}
 for(let i=0;i<144;i++)G[i]=N[i]?G[i]/N[i]:0;const t=w*h;for(let i=0;i<64;i++)H[i]/=t;return{G,H}};

// Diferencia entre dos fotogramas (0 = iguales, ~1 = totalmente distintos)
P.dif=function(a,b){if(!a||!b)return 0;let g=0,hh=0;for(let i=0;i<144;i++)g+=Math.abs(a.G[i]-b.G[i]);for(let i=0;i<64;i++)hh+=Math.abs(a.H[i]-b.H[i]);
 return Math.min(1,.6*g/144/64+.4*hh/2)};

// Puntuación de cambio en cada fotograma, de 0 a 2. Se usa el rango (percentil) de la diferencia
// con el fotograma anterior: así funciona igual en vídeos de diapositivas que en vídeos con cámara.
P.puntuar=function(fr){const n=fr.length,d=new Float32Array(n);for(let i=1;i<n;i++)d[i]=P.dif(fr[i-1],fr[i]);
 const ord=[...d].sort((x,y)=>x-y),pr=v=>{let lo=0,hi=n;while(lo<hi){const m=(lo+hi)>>1;if(ord[m]<v)lo=m+1;else hi=m}return lo/n};
 // rango (relativo al vídeo) o tamaño absoluto del cambio (un corte de plano o de diapositiva claro)
 return [...d].map(v=>v<=1e-4?0:Math.max(2*Math.pow(Math.max(0,(pr(v)-.85)/.15),2),Math.min(2,v/.15)))};

// Corta [a,b] en lecciones. sc: puntuaciones por fotograma, iv: segundos entre fotogramas
P.cortar=function(a,b,sc,iv,o){const T=o.objetivo,mn=o.min,mx=o.max,L=b-a;if(L<=mx)return[[a,b]];
 // el cambio del fotograma i ocurrió entre i-1 e i: se corta en el punto medio
 const cand=[a];for(let i=1;i<sc.length;i++){const t=(i-.5)*iv;if(t>a+mn*.8&&t<b-mn*.8)cand.push(t)}cand.push(b);
 const n=cand.length,best=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1);best[0]=0;
 const pt=t=>sc[Math.round(t/iv+.5)]||0;
 for(let j=1;j<n;j++){const rj=j===n-1?0:pt(cand[j]);
  for(let i=j-1;i>=0;i--){const len=cand[j]-cand[i];if(len>mx*1.15)break;if(len<mn&&!(i===0&&j===n-1))continue;
   const c=best[i]+Math.pow((len-T)/T,2)*1.6-rj*.5+.3;if(c<best[j]){best[j]=c;prev[j]=i}}}
 if(!isFinite(best[n-1])){const k=Math.max(1,Math.round(L/T)),s=L/k;return[...Array(k)].map((_,i)=>[Math.round(a+i*s),Math.round(a+(i+1)*s)])}
 const out=[];let j=n-1;while(j>0){out.unshift([Math.round(cand[prev[j]]),Math.round(cand[j])]);j=prev[j]}return out};

// Segundos que se repiten al empezar una lección cortada automáticamente, para no entrar a mitad de frase
P.REPASO=3;

/* Construye las lecciones de un vídeo.
   v: {dur, caps:[{a,t}], escenas:{iv, sc}|null}  o: {objetivo(min), titulo, parte:'Parte'} */
P.lecciones=function(v,o={}){const T=(o.objetivo||10)*60,op={objetivo:T,min:Math.max(120,T*.4),max:Math.max(T*1.7,T+240)};
 const dur=v.dur,parte=o.parte||'Parte';let caps=(v.caps||[]).filter(c=>c.a>=0&&c.a<dur-5).sort((x,y)=>x.a-y.a);
 if(caps.length&&caps[0].a>0)caps.unshift({a:0,t:o.intro||'Introducción'});
 // une capítulos de menos de 75 s con el siguiente; si el último es corto, con el anterior
 const m=[];for(const c of caps){const u=m[m.length-1];if(u&&c.a-u.a<75){u.t=c.t;continue}m.push({a:c.a,t:c.t})}
 if(m.length>1&&dur-m[m.length-1].a<75)m.pop();
 const tramos=m.length?m.map((c,i)=>({a:c.a,b:i+1<m.length?m[i+1].a:dur,t:c.t})):[{a:0,b:dur,t:''}];
 const sc=v.escenas&&v.escenas.sc||[],iv=v.escenas&&v.escenas.iv||10,out=[];let np=0;
 for(const tr of tramos){const u=out[out.length-1];
  // capítulos cortos seguidos se agrupan en una lección (p. ej. varios de 1-2 min)
  if(m.length&&u&&tr.b-tr.a<op.min&&u.b-u.a<op.min&&u.b-u.a+tr.b-tr.a<=T*1.2&&!u.partido){u.b=tr.b;u.t=u.t+' · '+tr.t;continue}
  const piezas=sc.length?P.cortar(tr.a,tr.b,sc,iv,op):P.cortarSinEscenas(tr.a,tr.b,op);
  piezas.forEach(([a,b],k)=>out.push({t:!m.length?`${parte} ${++np}`:piezas.length>1?`${tr.t} (${k+1}/${piezas.length})`:tr.t,a,b,partido:piezas.length>1,...(k>0?{auto:1}:{})}))}
 out.forEach(l=>{if(l.t.length>90)l.t=l.t.slice(0,88)+'…';delete l.partido});return out};

// Sin escenas: partes iguales cerca del objetivo
P.cortarSinEscenas=function(a,b,o){const L=b-a;if(L<=o.max)return[[a,b]];const k=Math.max(2,Math.round(L/o.objetivo)),s=L/k;return[...Array(k)].map((_,i)=>[Math.round(a+i*s),Math.round(a+(i+1)*s)])};

// Fotogramas de un vídeo propio (MP4 local o de Internet Archive) saltando por el vídeo
P.escenasVideo=async function(src,dur,alProgreso){const iv=dur>7200?20:dur>3600?12:8,n=Math.floor(dur/iv);
 const v=document.createElement('video');v.muted=true;v.preload='auto';v.crossOrigin='anonymous';v.src=src;
 await new Promise((ok,ko)=>{v.onloadeddata=ok;v.onerror=()=>ko(new Error('No se pudo leer el vídeo'));setTimeout(()=>ko(new Error('El vídeo tarda demasiado')),20000)});
 const cv=document.createElement('canvas');cv.width=64;cv.height=36;const cx=cv.getContext('2d',{willReadFrequently:true}),fr=[];
 const listo=()=>new Promise(r=>{const t=setTimeout(r,4000);v.onseeked=()=>{clearTimeout(t);setTimeout(r,30)}});
 for(let i=0;i<n;i++){const w=listo();v.currentTime=i*iv+1;await w;
  try{cx.drawImage(v,0,0,64,36);fr.push(P.rasgos(cx.getImageData(0,0,64,36).data,64,36))}catch(e){return null}
  if(alProgreso&&i%10===0)alProgreso(i/n)}
 v.removeAttribute('src');v.load();return{iv,sc:P.puntuar(fr)}};

// Ajusta cada corte al silencio más cercano (±12 s) escuchando el audio a 4x sin sonido.
// Solo para vídeos propios o de archivos abiertos; en YouTube el audio no es accesible.
P.afinarAudio=async function(src,cortes,alProgreso){if(!cortes.length)return cortes;
 const v=document.createElement('video');v.crossOrigin='anonymous';v.preload='auto';v.src=src;
 try{await new Promise((ok,ko)=>{v.onloadedmetadata=ok;v.onerror=ko;setTimeout(ko,15000)})}catch(e){return cortes}
 const ac=new AudioContext(),fu=ac.createMediaElementSource(v),an=ac.createAnalyser(),g=ac.createGain();g.gain.value=0;an.fftSize=1024;fu.connect(an);an.connect(g);g.connect(ac.destination);
 const buf=new Float32Array(an.fftSize),out=[];
 for(let k=0;k<cortes.length;k++){const t=cortes[k],ini=Math.max(0,t-12),fin=Math.min(v.duration||t+12,t+12),m=[];
  v.currentTime=ini;await new Promise(r=>{v.onseeked=r;setTimeout(r,3000)});v.playbackRate=4;try{await v.play()}catch(e){out.push(t);continue}
  await new Promise(r=>{const id=setInterval(()=>{an.getFloatTimeDomainData(buf);let e=0;for(const x of buf)e+=x*x;m.push([v.currentTime,Math.sqrt(e/buf.length)]);if(v.currentTime>=fin||v.ended){clearInterval(id);r()}},40)});
  v.pause();
  if(!m.length||m.every(x=>x[1]<1e-6)){out.push(t);continue}
  // ventana de 0,6 s más silenciosa, penalizando alejarse del corte original
  const ord=m.map(x=>x[1]).sort((a,b)=>a-b),ref=ord[Math.floor(ord.length*.5)]||1e-6;let mejor=t,coste=Infinity;
  for(let i=0;i<m.length;i++){let e=0,n=0;for(let j=i;j<m.length&&m[j][0]-m[i][0]<.6;j++){e+=m[j][1];n++}if(n<3)continue;
   const c=e/n/ref+Math.abs(m[i][0]-t)/40;if(c<coste){coste=c;mejor=m[i][0]+.3}}
  out.push(Math.round(mejor*10)/10);if(alProgreso)alProgreso((k+1)/cortes.length)}
 try{ac.close()}catch(e){}v.removeAttribute('src');v.load();return out};

if(typeof module!=='undefined'&&module.exports)module.exports=P;else raiz.PARTICION=P;
})(typeof window!=='undefined'?window:globalThis);
