/* ---------- Editor de código para los cursos de programación ----------
   Un editor por lenguaje, cada uno con su estilo: JavaScript, Python, SQL y HTML/CSS.
   El código se ejecuta en hilos aislados (sin acceso a la app, a tus datos ni a internet)
   y se guarda solo en este ordenador, por curso. */
(()=>{
const T=()=>window.TERCEROS;
const SV=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICO={play:'<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',stop:'<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/></svg>',
 reset:SV('<path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/>'),borrar:SV('<path d="M5 12h14"/>'),libro:SV('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>'),
 tabla:SV('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M9 9.5v10"/>'),llave:SV('<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2"/>'),
 entrada:SV('<path d="M4 6h16M4 12h10M4 18h7"/>'),exp:SV('<path d="m7 10 5 5 5-5"/>')};
const LANG={
 js:{n:'JavaScript',arch:'main.js',worker:'trabajador-js.js',tiempo:6000,
  inicio:`// Escribe tu código y pulsa Ejecutar (Ctrl + Enter)\nconst nombre = "NextStep";\nconsole.log("Hola, " + nombre);\n\nconst cuadrados = [1, 2, 3, 4].map(n => n * n);\nconsole.log(cuadrados);\n`,
  ejemplos:[['Bucles y condiciones','for (let i = 1; i <= 15; i++) {\n  if (i % 15 === 0) console.log("FizzBuzz");\n  else if (i % 3 === 0) console.log("Fizz");\n  else if (i % 5 === 0) console.log("Buzz");\n  else console.log(i);\n}\n'],
   ['Funciones','function area(base, altura) {\n  return base * altura / 2;\n}\n\nconsole.log("Área del triángulo:", area(6, 4));\n\nconst saludar = (nombre = "mundo") => `Hola, ${nombre}`;\nconsole.log(saludar());\nconsole.log(saludar("Ana"));\n'],
   ['Objetos y tablas','const alumnos = [\n  { nombre: "Ana", nota: 8.5 },\n  { nombre: "Luis", nota: 6 },\n  { nombre: "Marta", nota: 9.2 },\n];\n\nconsole.table(alumnos);\nconst media = alumnos.reduce((s, a) => s + a.nota, 0) / alumnos.length;\nconsole.log("Media:", media.toFixed(2));\n'],
   ['Promesas y async','const esperar = ms => new Promise(r => setTimeout(r, ms));\n\nconsole.log("Empiezo…");\nawait esperar(500);\nconsole.log("…medio segundo después");\n'],
   ['Leer datos (prompt)','// Escribe una línea por respuesta en "Entrada"\nconst edad = Number(prompt("¿Cuántos años tienes? "));\nconsole.log(edad >= 18 ? "Mayor de edad" : "Menor de edad");\n']]},
 py:{n:'Python',arch:'main.py',worker:'trabajador-py.js',modulo:true,tiempo:15000,
  inicio:`# Escribe tu código y pulsa Ejecutar (Ctrl + Enter)\nnombre = "NextStep"\nprint(f"Hola, {nombre}")\n\ncuadrados = [n * n for n in range(1, 6)]\nprint(cuadrados)\n`,
  ejemplos:[['Condiciones y bucles','for i in range(1, 16):\n    if i % 15 == 0:\n        print("FizzBuzz")\n    elif i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)\n'],
   ['Funciones','def area(base, altura):\n    """Área de un triángulo."""\n    return base * altura / 2\n\nprint("Área:", area(6, 4))\n\ndef saludar(nombre="mundo"):\n    return f"Hola, {nombre}"\n\nprint(saludar())\nprint(saludar("Ana"))\n'],
   ['Listas y diccionarios','notas = {"Ana": 8.5, "Luis": 6, "Marta": 9.2}\n\nfor nombre, nota in sorted(notas.items(), key=lambda x: -x[1]):\n    print(f"{nombre:<6} {nota:>4}")\n\nmedia = sum(notas.values()) / len(notas)\nprint(f"Media: {media:.2f}")\n'],
   ['Clases','class Cuenta:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular\n        self.saldo = saldo\n\n    def ingresar(self, cantidad):\n        self.saldo += cantidad\n        return self.saldo\n\nc = Cuenta("Ana")\nc.ingresar(100)\nprint(c.titular, "tiene", c.saldo, "€")\n'],
   ['Leer datos (input)','# Escribe una línea por respuesta en "Entrada"\nnombre = input("¿Cómo te llamas? ")\nedad = int(input("¿Cuántos años tienes? "))\nprint(f"{nombre}, dentro de 10 años tendrás {edad + 10}")\n']]},
 sql:{n:'SQL',arch:'consulta.sql',worker:'trabajador-js.js',tiempo:6000,
  inicio:`-- Base de datos de práctica: una tienda (mira las tablas a la izquierda)\n-- Pulsa Ejecutar (Ctrl + Enter)\nSELECT nombre, ciudad\nFROM clientes\nWHERE ciudad = 'Madrid'\nORDER BY nombre;\n`,
  ejemplos:[['Filtrar y ordenar',"SELECT nombre, precio\nFROM productos\nWHERE precio < 50\nORDER BY precio DESC;\n"],
   ['Agrupar','SELECT categoria, COUNT(*) AS productos, ROUND(AVG(precio), 2) AS precio_medio\nFROM productos\nGROUP BY categoria\nORDER BY productos DESC;\n'],
   ['Unir tablas (JOIN)','SELECT c.nombre AS cliente, p.fecha, p.id AS pedido\nFROM pedidos p\nJOIN clientes c ON c.id = p.cliente_id\nORDER BY p.fecha;\n'],
   ['Total por cliente','SELECT c.nombre, SUM(l.cantidad * pr.precio) AS total\nFROM clientes c\nJOIN pedidos p ON p.cliente_id = c.id\nJOIN lineas l ON l.pedido_id = p.id\nJOIN productos pr ON pr.id = l.producto_id\nGROUP BY c.id\nORDER BY total DESC;\n'],
   ['Insertar y actualizar',"INSERT INTO clientes (nombre, ciudad, alta) VALUES ('Tu nombre', 'Toledo', DATE('now'));\nUPDATE productos SET precio = precio * 0.9 WHERE categoria = 'Libros';\nSELECT * FROM clientes ORDER BY id DESC LIMIT 3;\n"]]},
 web:{n:'HTML y CSS',arch:'index.html',tiempo:0,
  inicio:{html:`<main class="tarjeta">\n  <h1>Hola, NextStep</h1>\n  <p>Edita el HTML, el CSS o el JavaScript y mira el resultado al momento.</p>\n  <button id="boton">Púlsame</button>\n</main>\n`,
   css:`body {\n  font-family: system-ui, sans-serif;\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n  margin: 0;\n  background: #f4f3ff;\n}\n\n.tarjeta {\n  background: white;\n  padding: 32px;\n  border-radius: 16px;\n  box-shadow: 0 10px 30px #0001;\n  max-width: 360px;\n}\n\nbutton {\n  background: #7b6cf6;\n  color: white;\n  border: 0;\n  padding: 10px 18px;\n  border-radius: 10px;\n  font-weight: 700;\n  cursor: pointer;\n}\n`,
   js:`const boton = document.getElementById("boton");\nlet veces = 0;\nboton.addEventListener("click", () => {\n  veces++;\n  boton.textContent = "Pulsado " + veces + (veces === 1 ? " vez" : " veces");\n  console.log("Clic número", veces);\n});\n`}}};
const SEMILLA=`CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, ciudad TEXT, alta DATE);
CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, categoria TEXT, precio REAL, stock INTEGER);
CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER REFERENCES clientes(id), fecha DATE);
CREATE TABLE lineas (pedido_id INTEGER REFERENCES pedidos(id), producto_id INTEGER REFERENCES productos(id), cantidad INTEGER);
INSERT INTO clientes (nombre,ciudad,alta) VALUES ('Ana García','Madrid','2023-01-14'),('Luis Pérez','Sevilla','2023-02-03'),('Marta López','Valencia','2023-03-21'),('Jorge Ruiz','Madrid','2023-05-09'),('Lucía Martín','Bilbao','2023-06-30'),('Pablo Sánchez','Barcelona','2023-08-12'),('Elena Díaz','Madrid','2023-09-02'),('Sergio Torres','Zaragoza','2023-11-18'),('Carmen Gil','Valencia','2024-01-07'),('David Romero','Sevilla','2024-02-25');
INSERT INTO productos (nombre,categoria,precio,stock) VALUES ('Teclado mecánico','Informática',79.9,25),('Ratón inalámbrico','Informática',24.5,60),('Monitor 27"','Informática',219,12),('Auriculares','Sonido',59.99,40),('Altavoz bluetooth','Sonido',35,33),('Python para todos','Libros',29.9,18),('SQL práctico','Libros',24.9,22),('Cuaderno','Papelería',3.5,200),('Bolígrafos (10)','Papelería',4.99,150),('Lámpara LED','Hogar',18.75,45),('Silla de oficina','Hogar',149,8),('Webcam HD','Informática',39.9,30);
INSERT INTO pedidos (cliente_id,fecha) VALUES (1,'2024-03-01'),(2,'2024-03-03'),(1,'2024-03-10'),(3,'2024-03-11'),(5,'2024-03-15'),(4,'2024-03-18'),(7,'2024-03-22'),(6,'2024-03-25'),(9,'2024-04-02'),(10,'2024-04-05'),(3,'2024-04-09'),(8,'2024-04-12');
INSERT INTO lineas VALUES (1,1,1),(1,2,1),(2,6,2),(3,4,1),(4,3,1),(4,2,2),(5,8,10),(5,9,3),(6,11,1),(7,7,1),(7,6,1),(8,5,2),(9,10,2),(9,8,5),(10,12,1),(11,4,1),(11,5,1),(12,1,1);`;

/* ----- hilos de ejecución (uno por lenguaje, se reinician si se cuelgan) ----- */
const HILOS={};
function hilo(lang){const L=LANG[lang];if(HILOS[lang])return HILOS[lang];
 const w=new Worker(L.worker,L.modulo?{type:'module'}:undefined);const h={w,listo:!L.modulo,oyente:null};
 w.onmessage=e=>{const m=e.data;if(m.t==='estado'){if(!m.x)h.listo=true}h.oyente&&h.oyente(m)};
 w.onerror=e=>{h.oyente&&h.oyente({t:'error',x:e.message||'Error al preparar el entorno'});h.oyente&&h.oyente({t:'fin',error:true})};
 return HILOS[lang]=h}
function matar(lang){const h=HILOS[lang];if(h){h.w.terminate();delete HILOS[lang]}}

/* ----- tema del editor: colores con variables CSS, así cambia solo entre claro y oscuro ----- */
let TEMA=null;
function tema(){if(TEMA)return TEMA;const{EditorView,HighlightStyle,syntaxHighlighting,tags:t}=T();
 const hs=HighlightStyle.define([
  {tag:[t.keyword,t.controlKeyword,t.moduleKeyword,t.operatorKeyword,t.definitionKeyword],color:'var(--sx-kw)',fontWeight:'600'},
  {tag:[t.string,t.special(t.string),t.regexp],color:'var(--sx-str)'},
  {tag:[t.number,t.bool,t.null,t.atom],color:'var(--sx-num)'},
  {tag:[t.comment,t.lineComment,t.blockComment],color:'var(--sx-com)',fontStyle:'italic'},
  {tag:[t.function(t.variableName),t.function(t.propertyName),t.macroName],color:'var(--sx-fn)'},
  {tag:[t.definition(t.variableName),t.className,t.typeName,t.definition(t.typeName)],color:'var(--sx-def)'},
  {tag:[t.propertyName,t.attributeName],color:'var(--sx-prop)'},
  {tag:[t.tagName,t.angleBracket],color:'var(--sx-tag)'},
  {tag:[t.operator,t.punctuation,t.separator,t.bracket],color:'var(--sx-op)'},
  {tag:t.invalid,color:'#ff5c5c'}]);
 const th=EditorView.theme({'&':{height:'100%',fontSize:'13.5px',backgroundColor:'var(--ide-ed)',color:'var(--ide-tx)'},
  '.cm-scroller':{fontFamily:"'JetBrains Mono','Cascadia Code',Consolas,ui-monospace,monospace",lineHeight:'1.6'},
  '.cm-content':{caretColor:'var(--ide-ac)',padding:'10px 0'},'.cm-cursor':{borderLeftColor:'var(--ide-ac)',borderLeftWidth:'2px'},
  '.cm-gutters':{backgroundColor:'var(--ide-ed)',color:'var(--ide-gt)',border:'none',paddingLeft:'6px'},
  '.cm-activeLine':{backgroundColor:'var(--ide-al)'},'.cm-activeLineGutter':{backgroundColor:'transparent',color:'var(--ide-tx)'},
  '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, ::selection':{backgroundColor:'var(--ide-sel) !important'},
  '.cm-matchingBracket':{backgroundColor:'var(--ide-sel)',outline:'1px solid var(--ide-ac)'},
  '&.cm-focused':{outline:'none'},'.cm-tooltip':{background:'var(--s1)',border:'1px solid var(--bd2)',borderRadius:'8px'},
  '.cm-tooltip-autocomplete ul li[aria-selected]':{background:'var(--ide-ac)',color:'#fff'},
  '.cm-placeholder':{color:'var(--ide-gt)'}});
 return TEMA=[th,syntaxHighlighting(hs)]}
function editor(padre,doc,lang,alCambiar,alEjecutar){const X=T();
 const ext=[X.lineNumbers(),X.highlightActiveLine(),X.highlightActiveLineGutter(),X.history(),X.drawSelection(),X.indentOnInput(),X.bracketMatching(),X.closeBrackets(),X.autocompletion(),
  X.EditorView.lineWrapping,X.indentUnit.of(lang==='py'?'    ':'  '),X.EditorState.tabSize.of(lang==='py'?4:2),
  X.keymap.of([{key:'Mod-Enter',run:()=>{alEjecutar();return true}},{key:'Mod-s',run:()=>{alEjecutar();return true}},...X.closeBracketsKeymap,...X.defaultKeymap,...X.historyKeymap,...X.completionKeymap,X.indentWithTab]),
  {js:()=>X.javascript(),py:()=>X.python(),sql:()=>X.sql({dialect:X.SQLite,upperCaseKeywords:true}),html:()=>X.html({autoCloseTags:true}),css:()=>X.css()}[lang](),
  ...tema(),X.EditorView.updateListener.of(u=>{if(u.docChanged)alCambiar(u.state.doc.toString())})];
 return new X.EditorView({doc,extensions:ext,parent:padre})}
function irALinea(v,n){if(!v||!n)return;const l=v.state.doc.line(Math.max(1,Math.min(n,v.state.doc.lines)));v.dispatch({selection:{anchor:l.from,head:l.to},scrollIntoView:true});v.focus()}


/* ----- ejercicios por tema (comprobados al instante comparando con la solución) ----- */
let BANCO=null;const banco=()=>BANCO||(BANCO=fetch('ejercicios-codigo.json').then(r=>r.json()).catch(()=>[]));
const TC={
 py:[['variables','Variables',/variable|asignac|constante/],['operadores','Tipos y operadores',/operador|aritmet|tipos? de datos|numeros|enteros|float|booleano|conversion/],['cadenas','Cadenas de texto',/cadena|string|texto|f-?string|format/],['entrada','Entrada y salida',/input|entrada|salida|print/],['condicionales','Condicionales',/condicion|\bif\b|\belse\b|elif|decision/],['bucles','Bucles',/bucle|\bfor\b|while|loop|iterac|range/],['listas','Listas',/lista|\blist\b|array|arreglo|indice/],['diccionarios','Diccionarios',/diccionario|\bdict/],['funciones','Funciones',/funcion|function|\bdef\b|return|parametro|argumento/],['comprensiones','Comprensiones',/comprension|comprehension/],['conjuntos','Tuplas y conjuntos',/tupla|conjunto|\bset\b|tuple/],['clases','Clases y objetos',/clase|class|objeto|\bpoo\b|\boop\b|herencia|metodo/],['excepciones','Errores y excepciones',/excepcion|exception|\btry\b|errores/],['recursion','Recursividad',/recursi/]],
 js:[['variables','Variables',/variable|\blet\b|\bconst\b|\bvar\b/],['operadores','Tipos y operadores',/operador|tipos? de datos|numero|boolean|conversion/],['cadenas','Cadenas de texto',/cadena|string|texto|template/],['condicionales','Condicionales',/condicion|\bif\b|\belse\b|switch|ternari/],['bucles','Bucles',/bucle|\bfor\b|while|loop|iterac/],['arrays','Arrays',/array|arreglo|lista|\bmap\b|filter|reduce/],['objetos','Objetos',/objeto|object|json|desestruct/],['funciones','Funciones',/funcion|function|flecha|arrow|callback|return/],['clases','Clases',/clase|class|herencia|poo|oop/],['errores','Errores',/error|excepcion|try|catch/],['asincronia','Asincronía',/async|await|promesa|promise|asincron|fetch/],['recursion','Recursividad',/recursi/]],
 sql:[['select','SELECT',/select|consulta|columna/],['where','Filtrar con WHERE',/where|filtr|like|between|\bin\b/],['orden','Ordenar y limitar',/order by|orden|limit|distinct/],['agregacion','Funciones de agregación',/agregac|count|sum|avg|max|min/],['agrupar','Agrupar (GROUP BY)',/group by|agrup|having/],['join','JOIN',/join|unir tablas|relacion/],['subconsultas','Subconsultas',/subconsulta|subquer/],['modificar','Insertar y modificar',/insert|update|delete|modificar|borrar|insertar/],['tablas','Crear tablas',/create table|crear tabla|tipos? de datos|clave primaria|primary key/]],
 web:[['html','Estructura HTML',/html|etiqueta|encabezado|parrafo|estructura/],['enlaces','Enlaces e imágenes',/enlace|link|imagen|image|\bimg\b/],['listas','Listas',/lista|\bul\b|\bol\b/],['tablas','Tablas',/tabla|table/],['formularios','Formularios',/formulario|form|input/],['css','CSS básico',/\bcss\b|estilo|color|selector|fuente|font/],['caja','Modelo de caja',/modelo de caja|box model|margin|padding|borde|border/],['flexbox','Flexbox',/flex/],['grid','CSS Grid',/\bgrid\b|rejilla/],['dom','JavaScript y DOM',/\bdom\b|evento|event|javascript|script/]]};
// al buscar el tema, primero los más concretos (así «Consultas con JOIN» es JOIN y no SELECT)
const PRIO={py:['recursion','comprensiones','excepciones','clases','diccionarios','conjuntos','listas','funciones','bucles','condicionales','cadenas','entrada','operadores','variables'],js:['asincronia','recursion','clases','errores','objetos','arrays','funciones','bucles','condicionales','cadenas','operadores','variables'],sql:['join','subconsultas','agrupar','agregacion','orden','where','modificar','tablas','select'],web:['dom','grid','flexbox','caja','formularios','tablas','listas','enlaces','css','html']};
const TEMAS_C={};for(const l in TC)TEMAS_C[l]=PRIO[l].map(k=>TC[l].find(x=>x[0]===k)).map(([k,n,re])=>({k,n,re}));
const META_C=5;

/* ----- montaje ----- */
function montarCodigo(lang){return(el,ctx)=>{
 if(!T()){el.innerHTML='<p class="prac-vacio">No se pudo cargar el editor.</p>';return}
 const L=LANG[lang],clave='px.'+ctx.c.id+'.'+lang,guard=st.get(clave,null);
 const web=lang==='web';const D=web?{...L.inicio,...(guard||{})}:{codigo:guard??L.inicio};
 let arch=web?'html':lang,corriendo=null,vista=null,vistaLista=false,entradaAbierta=false;
 let tema=INTEGRACIONES.temaLeccion(lang,ctx);const X2={modo:tema?'leccion':(st.get('px.modo','ej')==='libre'?'libre':'ej'),ej:null,n:0,res:null};
 el.innerHTML=`<div class="ide-ejw" id="ideEj"></div><div class="ide ide-${lang}">
  <div class="ide-bar">
   <div class="ide-tabs">${web?['html','css','js'].map(k=>`<button class="ide-tab ${k==='html'?'on':''}" data-ide-arch="${k}"><i class="dot-${k}"></i>${{html:'index.html',css:'style.css',js:'script.js'}[k]}</button>`).join(''):`<span class="ide-tab on"><i class="dot-${lang}"></i>${L.arch}</span>`}</div>
   <span class="ide-esp"></span>
   ${L.ejemplos?`<label class="ide-sel">${ICO.libro}<select data-ide="ejemplo" aria-label="Ejemplos"><option value="">Ejemplos</option>${L.ejemplos.map(([n],i)=>`<option value="${i}">${esc(n)}</option>`).join('')}</select></label>`:''}
   <button class="ide-ib" data-ide="reset" title="Volver al código inicial">${ICO.reset}</button>
   ${web?'':`<button class="ide-run" data-ide="run" title="Ejecutar (Ctrl + Enter)">${ICO.play}<span>Ejecutar</span></button>`}
  </div>
  <div class="ide-cuerpo ${lang==='sql'?'con-esq':''}">
   ${lang==='sql'?`<aside class="ide-esq"><div class="ide-esq-h">${ICO.tabla}Tablas<button class="ide-ib" data-ide="resetdb" title="Restaurar la base de datos original">${ICO.reset}</button></div><div class="ide-esq-l" id="ideEsq"><small>Cargando…</small></div></aside>`:''}
   <div class="ide-ed" id="ideEd"></div>
   <div class="ide-sal">
    ${web?`<div class="ide-prev"><div class="ide-url"><i></i><i></i><i></i><span>Vista previa</span></div><iframe class="ide-frame" src="vista-web.html" sandbox="allow-scripts" title="Vista previa"></iframe></div>`:''}
    <div class="ide-con"><div class="ide-con-h"><b>${web?'Consola':lang==='sql'?'Resultado':'Salida'}</b><span class="ide-est" id="ideEst"></span><button class="ide-ib" data-ide="limpiar" title="Limpiar">${ICO.borrar}</button></div>
     <div class="ide-out" id="ideOut" aria-live="polite">${web?'':`<p class="ide-pista">Pulsa <kbd>Ctrl</kbd> + <kbd>Enter</kbd> para ejecutar.</p>`}</div>
     ${lang==='py'||lang==='js'?`<div class="ide-in"><button class="ide-in-h" data-ide="entrada">${ICO.entrada}Entrada <small>para ${lang==='py'?'input()':'prompt()'}</small>${ICO.exp}</button><textarea id="ideIn" rows="3" spellcheck="false" placeholder="Una línea por cada respuesta"></textarea></div>`:''}
    </div>
   </div>
  </div></div>`;
 const root=el.querySelector('.ide'),out=el.querySelector('#ideOut'),est=el.querySelector('#ideEst'),runB=el.querySelector('[data-ide=run]');
 const guardar=()=>{const v=web?{html:D.html,css:D.css,js:D.js}:D.codigo;if(X2.modo!=='libre'&&X2.ej)st.set('px.ej.'+X2.ej.id,v);else st.set(clave,v)};
 let tWeb=null;const ejecutarWeb=()=>{if(!vista||!vistaLista)return;out.innerHTML='';vista.postMessage({ns:'web-cargar',html:D.html,css:D.css,js:D.js},'*')};
 const edBox=el.querySelector('#ideEd'),eds={};
 if(web)['html','css','js'].forEach(k=>{const d=document.createElement('div');d.className='ide-pane';d.hidden=k!=='html';edBox.append(d);
  eds[k]=editor(d,D[k],k,x=>{D[k]=x;guardar();clearTimeout(tWeb);tWeb=setTimeout(ejecutarWeb,450)},ejecutarWeb)});
 else eds.main=editor(edBox,D.codigo,lang,x=>{D.codigo=x;guardar()},()=>ejecutar());
 const ed=()=>web?eds[arch]:eds.main;
 function linea(tipo,txt){const p=document.createElement('pre');p.className='ide-l ide-'+tipo;p.textContent=txt;out.append(p);out.scrollTop=out.scrollHeight;return p}
 function tabla(cols,filas,mas){const w=document.createElement('div');w.className='ide-tw';w.innerHTML=`<table class="ide-t"><thead><tr>${cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${filas.map(f=>`<tr>${f.map(x=>`<td class="${x==='NULL'?'nulo':/^-?\d+(\.\d+)?$/.test(x)?'num':''}">${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table><small>${filas.length} ${filas.length===1?'fila':'filas'}${mas?` (y ${mas} más)`:''}</small>`;out.append(w);out.scrollTop=out.scrollHeight}
 function esquema(x){const e=el.querySelector('#ideEsq');if(!e)return;e.innerHTML=x.map(t=>`<details open><summary><b>${esc(t.n)}</b><small>${t.filas}</small></summary>${t.cols.map(c=>`<div class="ide-col">${c.pk?ICO.llave:'<i></i>'}<span>${esc(c.n)}</span><small>${esc(c.t||'')}</small></div>`).join('')}</details>`).join('')||'<small>No hay tablas</small>'}
 function estado(t,clase=''){est.textContent=t;est.className='ide-est '+clase}
 function fin(m){if(!corriendo)return;clearTimeout(corriendo.t);corriendo=null;root.classList.remove('corre');if(runB)runB.innerHTML=ICO.play+'<span>Ejecutar</span>';if(!m.silencio)estado(m.error?'Con errores':m.ms!=null?`Listo · ${m.ms} ms`:'Detenido',m.error?'mal':'ok')}
 function oyente(m){
  if(m.t==='sal'){if(m.tipo==='ret'&&lang==='js')linea('ret','← '+m.x);else if(m.tipo==='ret')linea('ret',m.x);else linea(m.tipo,m.x)}
  else if(m.t==='tabla')tabla(m.cols,m.filas,m.mas);
  else if(m.t==='esquema')esquema(m.x);
  else if(m.t==='limpiar')out.innerHTML='';
  else if(m.t==='estado'){if(m.x)estado(m.x,'carga');else if(corriendo){estado('Ejecutando…','carga');corriendo.armar()}}
  else if(m.t==='error'){const p=linea('error',m.x);if(m.linea){const a=document.createElement('button');a.className='ide-lin';a.textContent='Ir a la línea '+m.linea;a.onclick=()=>irALinea(ed(),m.linea);p.append(a)}}
  else if(m.t==='fin')fin(m)}
 function ejecutar(){if(corriendo)return detener();out.innerHTML='';const h=hilo(lang);h.oyente=oyente;root.classList.add('corre');
  if(runB)runB.innerHTML=ICO.stop+'<span>Detener</span>';
  corriendo={armar(){clearTimeout(this.t);this.t=setTimeout(()=>{if(!corriendo)return;matar(lang);linea('error','Se ha detenido: tardaba más de '+L.tiempo/1000+' s. ¿Hay un bucle que no termina?');fin({error:true})},L.tiempo)}};
  if(h.listo){estado('Ejecutando…','carga');corriendo.armar()}else estado('Preparando '+L.n+'… (solo la primera vez)','carga');
  h.w.postMessage({lang,codigo:D.codigo,entrada:(el.querySelector('#ideIn')||{}).value||'',semilla:SEMILLA})}
 function detener(){matar(lang);linea('warn','Ejecución detenida');fin({})}
 // la base de datos de SQL se prepara al abrir para enseñar las tablas
 if(lang==='sql'){const h=hilo('sql');h.oyente=oyente;h.w.postMessage({lang:'sql',reiniciar:true,semilla:SEMILLA})}
 if(lang==='py'){const h=hilo('py');if(!h.listo){h.oyente=oyente;estado('Preparando Python…','carga');const o=h.oyente;h.oyente=m=>{if(m.t==='estado'&&!m.x&&!corriendo)estado('Python listo','ok');o(m)}}}
 if(web){vista=el.querySelector('.ide-frame').contentWindow;window.addEventListener('message',alMensaje)}
 function alMensaje(e){if(!vista||e.source!==vista||!e.data||e.data.ns!=='web')return;if(e.data.t==='listo'){vistaLista=true;return ejecutarWeb()}linea(e.data.t==='error'?'error':e.data.t==='warn'?'warn':'log',e.data.x)}
 el.addEventListener('click',e=>{const b=e.target.closest('[data-ide],[data-ide-arch]');if(!b)return;const a=b.dataset.ide;
  if(b.dataset.ideArch){const k=b.dataset.ideArch;if(k===arch)return;arch=k;edBox.querySelectorAll('.ide-pane').forEach((p,i)=>p.hidden=['html','css','js'][i]!==k);
   el.querySelectorAll('[data-ide-arch]').forEach(x=>x.classList.toggle('on',x===b));ed().focus();return}
  if(a==='run')ejecutar();
  else if(a==='limpiar'){out.innerHTML='';estado('')}
  else if(a==='entrada'){entradaAbierta=!entradaAbierta;root.classList.toggle('con-in',entradaAbierta);if(entradaAbierta)el.querySelector('#ideIn').focus()}
  else if(a==='reset')modal(`<h3>¿Volver al código inicial?</h3><p>Se borrará lo que has escrito en ${web?'los tres archivos':'este editor'}.</p><div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button><button class="btn pri" data-ide-ok="reset">Volver al inicial</button></div>`);
  else if(a==='resetdb'){const h=hilo('sql');h.oyente=oyente;h.w.postMessage({lang:'sql',reiniciar:true,semilla:SEMILLA});linea('info','Base de datos restaurada')}});
 el.querySelector('[data-ide=ejemplo]')?.addEventListener('change',e=>{const i=e.target.value;if(i==='')return;const[,cod]=L.ejemplos[+i],v=ed();v.dispatch({changes:{from:0,to:v.state.doc.length,insert:cod}});e.target.value='';v.focus();ejecutar()});
 const okReset=e=>{const b=e.target.closest('[data-ide-ok=reset]');if(!b)return;cerrar();const pon=(v,t)=>v.dispatch({changes:{from:0,to:v.state.doc.length,insert:t}});if(web){Object.assign(D,L.inicio);for(const k of['html','css','js'])pon(eds[k],D[k]);ejecutarWeb()}else pon(eds.main,L.inicio);guardar()};
 document.addEventListener('click',okReset);
 /* ---- ejercicios ---- */
 const ejBox=el.querySelector('#ideEj');
 const poner=v=>{if(web){for(const k of['html','css','js']){D[k]=v[k]||'';eds[k].dispatch({changes:{from:0,to:eds[k].state.doc.length,insert:D[k]}})}ejecutarWeb()}else{D.codigo=v;eds.main.dispatch({changes:{from:0,to:eds.main.state.doc.length,insert:v}})}};
 const hechos=()=>st.get('px.hechos',{});
 async function nuevoEjC(){const B=(await banco()).filter(x=>x.l===lang);if(!B.length){X2.modo='libre';return pintarEj()}
  const H=hechos(),lec=X2.modo==='leccion'&&tema,pool=lec?B.filter(x=>x.tema===tema.k):B;
  if(lec){X2.req=INTEGRACIONES.metaLeccion(ctx,pool.length);X2.n=INTEGRACIONES.hechosL(ctx).length}
  const yaL=lec?INTEGRACIONES.hechosL(ctx):[];// en la lección nunca se repite un ejercicio ya resuelto en ella
  const libres=pool.filter(x=>!yaL.includes(x.id)&&x!==X2.ej),pend=libres.filter(x=>!H[x.id]);
  const lista=pend.length?pend:libres.length?libres:pool.filter(x=>x!==X2.ej);const sig=lec?lista[0]:lista[Math.floor(Math.random()*lista.length)];
  X2.ej=sig||pool[0];X2.res=null;X2.pista=false;const g=st.get('px.ej.'+X2.ej.id,null);poner(g??X2.ej.ini);out.innerHTML='';estado('');pintarEj()}
 function capturar(codigo,cb){const h=hilo(lang),res=[];let err=null;const corre=()=>{h.oyente=m=>{if(m.t==='sal'&&m.tipo!=='info')res.push(m.tipo+':'+m.x);else if(m.t==='tabla')res.push(JSON.stringify([m.cols,m.filas]));else if(m.t==='error')err=m.x;else if(m.t==='fin')cb(err,res)};h.w.postMessage({lang,codigo,entrada:X2.ej.entrada||'',semilla:SEMILLA})};
  if(lang==='sql'){h.oyente=m=>{if(m.t==='fin')corre()};h.w.postMessage({lang:'sql',reiniciar:true,semilla:SEMILLA})}else corre()}
 function comprobar(){const e=X2.ej;if(!e)return;
  if(web){const mal=(e.checks||[]).find(([f,re])=>!new RegExp(re,'i').test(D[f]||''));return veredicto(!mal,mal?mal[2]:'')}
  X2.res={t:'carga',x:'Comprobando…'};pintarEj();
  capturar(D.codigo,(err,a)=>{if(err){X2.res=null;veredicto(false,'Tu código da un error: '+String(err).split('\n').slice(-1)[0]);return}
   capturar(e.sol,(e2,b)=>{const norm=x=>x.map(y=>y.replace(/\s+$/,'')).join('\n').trim();const ok=norm(a)===norm(b);
    veredicto(ok,ok?'':(a.length?'La salida no es la esperada. Revisa el enunciado.':'Tu código no muestra nada todavía.'));if(lang==='sql'){const h=hilo('sql');h.oyente=oyente;h.w.postMessage({lang:'sql',reiniciar:true,semilla:SEMILLA})}})})}
 function veredicto(ok,msg){const H=hechos();if(ok&&!H[X2.ej.id]){H[X2.ej.id]=1;st.set('px.hechos',H)}if(ok&&X2.modo==='leccion'&&tema&&!X2.contado){X2.n=INTEGRACIONES.anotar(ctx,X2.ej.id);X2.contado=true}
  X2.res=ok?{t:'bien',x:'¡Correcto! Ejercicio resuelto.'}:{t:'mal',x:msg};window.SONIDO&&SONIDO.tocar(ok?'bien':'mal');pintarEj();if(!web)ejecutar()}
 function pintarEj(){const e=X2.ej,H=hechos();
  const tabs=`<div class="seg ide-modos">${tema?`<button class="${X2.modo==='leccion'?'on':''}" data-ej="modo" data-m="leccion">Esta lección</button>`:''}<button class="${X2.modo==='ej'?'on':''}" data-ej="modo" data-m="ej">${tema?'Otros ejercicios':'Ejercicios'}</button><button class="${X2.modo==='libre'?'on':''}" data-ej="modo" data-m="libre">Práctica libre</button></div>`;
  if(X2.modo==='libre'||!e){ejBox.innerHTML=`<div class="ide-ej libre">${tabs}${X2.modo==='libre'?'<p>Escribe y ejecuta lo que quieras. Tu código se guarda solo.</p>':'<p>Preparando ejercicios…</p>'}</div>`;return}
  const META_L=X2.req||META_C,fin=X2.modo==='leccion'&&X2.n>=META_L&&X2.res&&X2.res.t==='bien';
  ejBox.innerHTML=`<div class="ide-ej">${tabs}
   <div class="ide-ej-cab">${X2.modo==='leccion'&&tema?`<span class="ide-ej-tema">${esc(tema.n)}</span><span class="aj-pasos">${Array.from({length:META_L},(_,i)=>`<i class="${i<X2.n?'ok':''}"></i>`).join('')}</span>`:`<span class="ide-ej-tema">${esc((TEMAS_C[lang].find(x=>x.k===e.tema)||{}).n||'')}</span>`}${H[e.id]?'<span class="ide-ej-hecho">Resuelto</span>':''}</div>
   <h4>${esc(e.t)}</h4><p class="ide-ej-en">${esc(e.enun).replace(/`([^`]+)`/g,'<code>$1</code>')}</p>
   ${X2.pista?`<p class="ide-ej-pista"><b>Pista:</b> ${esc(e.pista)}</p>`:''}
   ${X2.res?`<div class="ide-ej-res ${X2.res.t}">${X2.res.t==='bien'&&typeof ci==='function'?ci('diana'):''}${esc(X2.res.x)}</div>`:''}
   ${fin?`<div class="aj-fin-ses"><b>Has practicado esta lección</b><span>Sigue con más ejercicios del tema o prueba otros.</span></div>`:''}
   <div class="ide-ej-bot">${X2.res&&X2.res.t==='bien'?`<button class="btn pri sm" data-ej="sig">${fin?'Más de este tema':'Siguiente ejercicio'}</button>${fin?'<button class="btn sm" data-ej="modo" data-m="ej">Otros ejercicios</button>':''}`:`<button class="btn pri sm" data-ej="comprobar">Comprobar</button>${X2.pista?'':'<button class="btn sm" data-ej="pista">Pista</button>'}<button class="btn sm" data-ej="sol">Ver solución</button><button class="btn sm ghost" data-ej="sig">Saltar</button>`}</div></div>`}
 ejBox.addEventListener('click',ev=>{const b=ev.target.closest('[data-ej]');if(!b)return;const k=b.dataset.ej;
  if(k==='modo'){const m=b.dataset.m;if(m===X2.modo)return;const antes=X2.modo;X2.modo=m;if(m!=='leccion')st.set('px.modo',m);X2.n=0;X2.contado=false;
   if(m==='libre'){X2.ej=null;const g=st.get(clave,null);poner(web?{...L.inicio,...(g||{})}:(g??L.inicio));pintarEj()}else{X2.ej=null;nuevoEjC()}return}
  if(k==='comprobar')return comprobar();
  if(k==='pista'){X2.pista=true;return pintarEj()}
  if(k==='sol'){poner(X2.ej.sol);X2.res={t:'',x:'Esta es una solución posible. Léela, cámbiala y vuelve a comprobar.'};return pintarEj()}
  if(k==='sig'){X2.contado=false;return nuevoEjC()}});
 if(X2.modo!=='libre')nuevoEjC();else pintarEj();
 return{destruir(){document.removeEventListener('click',okReset);window.removeEventListener('message',alMensaje);clearTimeout(tWeb);if(corriendo)detener();Object.values(eds).forEach(x=>x.destroy());if(lang!=='py')matar(lang)},
  leccion(c2){const k0=INTEGRACIONES.claveL(ctx);ctx=Object.assign({},ctx,c2);const t2=INTEGRACIONES.temaLeccion(lang,ctx);if((t2&&t2.k)===(tema&&tema.k)&&k0===INTEGRACIONES.claveL(ctx))return;tema=t2;X2.n=0;X2.req=0;if(tema){X2.modo='leccion';X2.ej=null;nuevoEjC()}else{if(X2.modo==='leccion'){X2.modo='ej';nuevoEjC()}else pintarEj()}}}}}
['js','py','sql','web'].forEach(l=>INTEGRACIONES.registrar(l,montarCodigo(l),TEMAS_C[l]));
})();
