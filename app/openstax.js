/* Lecciones adaptadas de los libros libres de OpenStax (Rice University).
   El catálogo solo guarda la estructura del libro; al abrir una lección se descarga su sección (CNXML) del repositorio
   público de OpenStax, se convierte a HTML seguro (texto, fórmulas MathML, figuras, ejemplos resueltos) y se sacan sus
   ejercicios con solución para practicar en la propia lección. Lo descargado queda guardado para usarlo sin internet. */
(()=>{
const RAW=(repo,p)=>`https://raw.githubusercontent.com/openstax/${repo}/main/${p}`;
const CACHE='openstax-v1',MEM=new Map();
const MATH=new Set('math mi mn mo ms mtext mspace mrow mfrac msqrt mroot msup msub msubsup munder mover munderover mtable mtr mtd mlabeledtr mstyle mpadded mphantom menclose mmultiscripts mprescripts none merror semantics'.split(' '));
const MATTR=new Set('mathvariant display stretchy fence separator lspace rspace linethickness columnalign rowalign accent accentunder width height depth notation open close displaystyle scriptlevel movablelimits largeop symmetric minsize maxsize'.split(' '));
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ROT={es:{ej:'Ejemplo',sol:'Solución',ver:'Ver solución',int:'Inténtalo',fig:'Figura'},en:{ej:'Example',sol:'Solution',ver:'Show solution',int:'Try it',fig:'Figure'}};

async function bajar(repo,mod){const k=repo+'/'+mod;if(MEM.has(k))return MEM.get(k);const url=RAW(repo,`modules/${mod}/index.cnxml`);let txt=null;
 try{const ca=await caches.open(CACHE);const r=await ca.match(url);if(r)txt=await r.text();if(!txt){const n=await fetch(url);if(!n.ok)throw new Error(n.status);txt=await n.clone().text();ca.put(url,n).catch(()=>{})}}
 catch(err){if(!txt){const n=await fetch(url);if(!n.ok)throw err;txt=await n.text()}}
 const d=convertir(txt,repo);MEM.set(k,d);return d}

function convertir(xml,repo){const doc=new DOMParser().parseFromString(xml,'application/xml');if(doc.querySelector('parsererror'))throw new Error('XML');
 const lang=(doc.documentElement.getAttribute('xml:lang')||'en').slice(0,2),R=ROT[lang]||ROT.en;const ejs=[];
 const cont=[...doc.documentElement.children].find(n=>n.localName==='content');
 const hijos=n=>[...n.childNodes].map(x=>nodo(x,0)).join('');
 const media=src=>/^\.\.\/\.\.\/media\//.test(src)?RAW(repo,'media/'+encodeURIComponent(src.replace('../../media/',''))):null;
 function mathml(n){if(n.nodeType===3)return e(n.nodeValue);if(n.nodeType!==1)return'';const t=n.localName;if(t==='annotation'||t==='annotation-xml')return'';if(!MATH.has(t))return[...n.childNodes].map(mathml).join('');
  const at=[...n.attributes].filter(a=>MATTR.has(a.localName)).map(a=>` ${a.localName}="${e(a.value)}"`).join('');return`<${t}${t==='math'?' xmlns="http://www.w3.org/1998/Math/MathML"':''}${at}>${[...n.childNodes].map(mathml).join('')}</${t}>`}
 function ejercicio(x,clase){const p=x.querySelector(':scope > problem'),s=x.querySelector(':scope > solution');if(!p)return null;return{p:hijos(p),s:s?hijos(s):'',clase}}
 function nodo(n,niv){if(n.nodeType===3)return e(n.nodeValue);if(n.nodeType!==1)return'';const t=n.localName,cl=n.getAttribute('class')||'';
  switch(t){
   case'math':return mathml(n);
   case'para':return`<p>${hijos(n)}</p>`;
   case'title':return'';
   case'section':{const ti=n.querySelector(':scope > title');
    if(/section-exercises|review-questions|critical-thinking|practice|exercises|everyday|writing|self-check|key-concepts|key-terms|glossary|summary|chapter-review/.test(cl)&&!/key-concepts|summary/.test(cl)){[...n.querySelectorAll('exercise')].forEach(x=>{const j=ejercicio(x,'sec');if(j&&j.s)ejs.push(j)});return''}
    return`${ti?`<h${niv?4:3}>${hijos(ti)}</h${niv?4:3}>`:''}${[...n.childNodes].filter(x=>x!==ti).map(x=>nodo(x,niv+1)).join('')}`}
   case'list':{const lab=/labeled-item/.test(n.getAttribute('list-type')||'')||/circled/.test(cl)||!!n.querySelector(':scope > item > span.token, :scope > item > span[class="token"]');const ord=!lab&&n.getAttribute('list-type')==='enumerated';const ti=n.querySelector(':scope > title');return`${ti?`<p><b>${hijos(ti)}</b></p>`:''}<${ord?'ol':'ul'}${lab?' class="os-lab"':''}>${[...n.children].filter(x=>x.localName==='item').map(x=>`<li>${hijos(x)}</li>`).join('')}</${ord?'ol':'ul'}>`}
   case'emphasis':{const ef=n.getAttribute('effect')||'bold';return ef==='italics'?`<i>${hijos(n)}</i>`:ef==='underline'?`<u>${hijos(n)}</u>`:`<b>${hijos(n)}</b>`}
   case'term':return`<b class="os-term">${hijos(n)}</b>`;
   case'sub':return`<sub>${hijos(n)}</sub>`;case'sup':return`<sup>${hijos(n)}</sup>`;
   case'newline':return'<br>';case'space':return' ';
   case'quote':return n.getAttribute('display')==='block'?`<blockquote>${hijos(n)}</blockquote>`:`“${hijos(n)}”`;
   case'code':return n.getAttribute('display')==='block'||n.parentNode.localName==='content'||n.parentNode.localName==='section'?`<pre><code>${e(n.textContent)}</code></pre>`:`<code>${e(n.textContent)}</code>`;
   case'preformat':return`<pre>${e(n.textContent)}</pre>`;
   case'link':{const u=n.getAttribute('url');const txt=hijos(n)||e(u||'');return u&&/^https?:\/\//.test(u)?`<a href="${e(u)}" target="_blank" rel="noopener">${txt}</a>`:txt}
   case'footnote':return`<small class="os-nota-pie">(${hijos(n)})</small>`;
   case'equation':return`<div class="os-eq">${hijos(n)}</div>`;
   case'figure':{const cap=n.querySelector(':scope > caption');return`<figure class="os-fig">${[...n.childNodes].filter(x=>x!==cap).map(x=>nodo(x,niv)).join('')}${cap?`<figcaption>${hijos(cap)}</figcaption>`:''}</figure>`}
   case'subfigure':return`<div class="os-sub">${hijos(n)}</div>`;
   case'media':{const im=[...n.children].find(x=>x.localName==='image'&&!/print/.test(x.getAttribute('for')||''))||n.querySelector('image');const u=im&&media(im.getAttribute('src')||'');return u?`<img loading="lazy" src="${e(u)}" alt="${e(n.getAttribute('alt')||'')}">`:''}
   case'image':return'';case'caption':return'';
   case'table':{const ti=n.querySelector(':scope > title');const filas=g=>[...n.querySelectorAll(g+' > row')].map(r=>`<tr>${[...r.children].filter(c=>c.localName==='entry').map(c=>g==='thead'?`<th>${hijos(c)}</th>`:`<td>${hijos(c)}</td>`).join('')}</tr>`).join('');
    return`<div class="os-tab">${ti?`<p><b>${hijos(ti)}</b></p>`:''}<table>${filas('thead')?`<thead>${filas('thead')}</thead>`:''}<tbody>${filas('tbody')}</tbody></table></div>`}
   case'note':{if(/try/.test(cl)){[...n.querySelectorAll('exercise')].forEach(x=>{const j=ejercicio(x,'try');if(j)ejs.push(j)});return''}
    if(/media-2|interactive|link-to-learning|manipulative|be-prepared|readiness/.test(cl)||n.querySelector('exercise'))return'';
    const ti=n.querySelector(':scope > title'),cu=[...n.childNodes].filter(x=>x!==ti).map(x=>nodo(x,niv+1)).join('');if(!cu.replace(/<[^>]+>/g,'').trim()&&!/<img|<math/.test(cu))return'';return`<aside class="os-nota">${ti?`<b>${hijos(ti)}</b>`:''}${cu}</aside>`}
   case'example':{const ti=n.querySelector(':scope > title');const ex=[...n.querySelectorAll('exercise')];
    const cuerpo=[...n.childNodes].filter(x=>x!==ti&&x.localName!=='exercise').map(x=>nodo(x,niv+1)).join('');
    const pr=ex.map(x=>{const p=x.querySelector(':scope > problem'),s=x.querySelector(':scope > solution');return`${p?hijos(p):''}${s?`<details class="os-sol"><summary>${R.sol}</summary>${hijos(s)}</details>`:''}`}).join('');
    return`<div class="os-ej"><span class="os-k">${R.ej}</span>${ti?`<b>${hijos(ti)}</b>`:''}${cuerpo}${pr}</div>`}
   case'exercise':{const j=ejercicio(n,'sec');if(j&&j.s)ejs.push(j);return''}
   case'definition':{const te=n.querySelector('term'),me=n.querySelector('meaning');return`<p><b>${te?hijos(te):''}</b>: ${me?hijos(me):''}</p>`}
   case'glossary':return'';
   case'span':return hijos(n);
   case'problem':case'solution':case'item':case'entry':case'meaning':return hijos(n);
   default:return hijos(n)}}
 const intro=doc.querySelector('metadata abstract');
 const html=cont?[...cont.childNodes].map(x=>nodo(x,0)).join(''):'';
 return{html,ejs,lang,R}}

window.OPENSTAX={bajar,ROT};
})();
