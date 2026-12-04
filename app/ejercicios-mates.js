/* Ejercicios de matemáticas generados al momento (siempre distintos), sin IA.
   Cada generador devuelve el enunciado, la solución y una pista. */
(()=>{
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),Rn=(a,b)=>{let x=0;while(!x)x=R(a,b);return x},elige=a=>a[Math.floor(Math.random()*a.length)];
const mcd=(a,b)=>b?mcd(b,a%b):Math.abs(a),fr=(n,d)=>{const g=mcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return d===1?String(n):n+'/'+d};
const sg=n=>n<0?'− '+(-n):'+ '+n,cf=(a,x)=>a===1?x:a===-1?'−'+x:a+x;
const G={
 fracciones:[()=>{const b=R(2,9),d=R(2,9),a=R(1,b*2),c=R(1,d*2);return{e:`Calcula ${a}/${b} + ${c}/${d}. Da el resultado como fracción simplificada o decimal.`,s:[(a*d+c*b)/(b*d)],m:fr(a*d+c*b,b*d),p:'Pon las dos fracciones con el mismo denominador: multiplica en cruz.'}},
  ()=>{const b=R(2,9),d=R(2,9),a=R(1,9),c=R(1,9);return{e:`Calcula (${a}/${b}) · (${c}/${d}).`,s:[(a*c)/(b*d)],m:fr(a*c,b*d),p:'Multiplica numeradores entre sí y denominadores entre sí.'}},
  ()=>{const b=R(2,9),d=R(2,9),a=R(1,9),c=R(1,9);return{e:`Calcula (${a}/${b}) : (${c}/${d}).`,s:[(a*d)/(b*c)],m:fr(a*d,b*c),p:'Dividir es multiplicar por la fracción dada la vuelta.'}}],
 porcentajes:[()=>{const p=elige([5,10,12,15,20,25,30,40,75]),n=R(2,40)*10;return{e:`¿Cuánto es el ${p} % de ${n}?`,s:[p*n/100],p:`Multiplica ${n} por ${p} y divide entre 100.`}},
  ()=>{const p=elige([10,15,20,25,30]),n=R(2,30)*10;return{e:`Un artículo cuesta ${n} € y tiene un ${p} % de descuento. ¿Cuánto pagas?`,s:[n*(100-p)/100],p:`Pagas el ${100-p} % del precio.`}},
  ()=>{const t=R(2,20)*10,p=elige([10,20,25,50]),x=t*p/100;return{e:`${x} es el ${p} % de un número. ¿Qué número es?`,s:[t],p:`Divide ${x} entre ${p} y multiplica por 100.`}}],
 potencias:[()=>{const a=R(2,6),n=R(2,5);return{e:`Calcula ${a}^${n}.`,s:[a**n],p:`Multiplica ${a} por sí mismo ${n} veces.`}},
  ()=>{const a=R(2,15);return{e:`Calcula √${a*a}.`,s:[a],p:'Busca el número que multiplicado por sí mismo da ese resultado.'}},
  ()=>{const a=R(2,5),m=R(2,4),n=R(2,4);return{e:`Expresa como una sola potencia y calcula: ${a}^${m} · ${a}^${n}.`,s:[a**(m+n)],p:'Con la misma base, los exponentes se suman.'}},
  ()=>{const a=R(2,10);return{e:`Calcula ${a}^0 + ${a}^1.`,s:[1+a],p:'Todo número elevado a 0 vale 1.'}}],
 ecuaciones:[()=>{const x=Rn(-9,9),a=Rn(-6,6),b=R(-15,15),c=a*x+b;return{e:`Resuelve: ${cf(a,'x')} ${sg(b)} = ${c}`,s:[x],p:'Pasa el número al otro lado y divide entre el coeficiente de x.',g:`y = ${a}x ${sg(b)}`}},
  ()=>{const x=Rn(-8,8),a=R(3,8),b=R(1,a-1),c=R(-10,10),d=a*x-b*x+c;return{e:`Resuelve: ${a}x ${sg(c)} = ${cf(b,'x')} ${sg(d)}`,s:[x],p:'Agrupa las x a un lado y los números al otro.'}},
  ()=>{const x=Rn(-6,6),a=R(2,5),b=R(1,9);return{e:`Resuelve: ${a}(x ${sg(b)}) = ${a*(x+b)}`,s:[x],p:`Divide los dos lados entre ${a} o aplica la propiedad distributiva.`}}],
 sistemas:[()=>{const x=Rn(-6,6),y=Rn(-6,6);return{e:`Resuelve el sistema:  x + y = ${x+y}   ·   x − y = ${x-y}.  Escribe x; y`,s:[x,y],orden:true,p:'Suma las dos ecuaciones para eliminar la y.'}},
  ()=>{const x=R(1,6),y=R(1,6),a=R(2,4),b=R(2,4);return{e:`Resuelve:  ${a}x + y = ${a*x+y}   ·   x + ${b}y = ${x+b*y}.  Escribe x; y`,s:[x,y],orden:true,p:'Despeja y en la primera y sustitúyela en la segunda.'}}],
 segundo:[()=>{const r1=Rn(-7,7),r2=Rn(-7,7),b=-(r1+r2),c=r1*r2;return{e:`Resuelve: x² ${sg(b)}x ${sg(c)} = 0. Si hay dos soluciones sepáralas con ;`,s:r1===r2?[r1]:[r1,r2],p:'Usa x = (−b ± √(b² − 4ac)) / 2a o busca dos números que sumen −b y multipliquen c.',g:`y = x^2 ${sg(b)}x ${sg(c)}`}},
  ()=>{const r=R(1,9);return{e:`Resuelve: x² − ${r*r} = 0. Separa las soluciones con ;`,s:[r,-r],p:'Despeja x²  y haz la raíz: hay dos signos.',g:`y = x^2 - ${r*r}`}}],
 funciones:[()=>{const m=Rn(-5,5),n=R(-9,9),k=R(-5,5);return{e:`Si f(x) = ${cf(m,'x')} ${sg(n)}, ¿cuánto vale f(${k})?`,s:[m*k+n],p:`Sustituye x por ${k}.`,g:`y = ${m}x ${sg(n)}`}},
  ()=>{const x1=R(-5,2),x2=x1+R(1,5),m=Rn(-4,4),n=R(-5,5);return{e:`¿Cuál es la pendiente de la recta que pasa por (${x1}, ${m*x1+n}) y (${x2}, ${m*x2+n})?`,s:[m],p:'Pendiente = (y₂ − y₁) / (x₂ − x₁).'}},
  ()=>{const m=Rn(-4,4),n=Rn(-9,9);return{e:`¿En qué punto corta al eje X la recta y = ${cf(m,'x')} ${sg(n)}? Da el valor de x.`,s:[-n/m],m:fr(-n,m),p:'Corta al eje X cuando y = 0.',g:`y = ${m}x ${sg(n)}`}}],
 derivadas:[()=>{const a=Rn(-5,5),n=R(2,4),k=R(-3,3);return{e:`Si f(x) = ${cf(a,'x^'+n)}, ¿cuánto vale f′(${k})?`,s:[a*n*k**(n-1)],p:'La derivada de a·xⁿ es a·n·xⁿ⁻¹.'}},
  ()=>{const a=Rn(-4,4),b=Rn(-6,6),c=R(-5,5),k=R(-3,3);return{e:`Si f(x) = ${cf(a,'x²')} ${sg(b)}x ${sg(c)}, ¿cuánto vale la pendiente de la tangente en x = ${k}?`,s:[2*a*k+b],p:'Deriva: f′(x) = 2ax + b, y sustituye.'}},
  ()=>{const a=Rn(-4,4),b=Rn(-8,8);return{e:`¿En qué x tiene su vértice (máximo o mínimo) f(x) = ${cf(a,'x²')} ${sg(b)}x?`,s:[-b/(2*a)],m:fr(-b,2*a),p:'En el vértice la derivada vale 0: 2ax + b = 0.',g:`y = ${a}x^2 ${sg(b)}x`}}],
 integrales:[()=>{const a=R(1,6),k=R(1,5);return{e:`Calcula ∫ de 0 a ${k} de ${a}x dx.`,s:[a*k*k/2],p:'La primitiva de a·x es a·x²/2.'}},
  ()=>{const k=R(1,4);return{e:`Calcula ∫ de 0 a ${k} de 3x² dx.`,s:[k**3],p:'La primitiva de 3x² es x³.'}}],
 geometria:[()=>{const b=R(2,20),h=R(2,20);return{e:`¿Cuál es el área de un triángulo de base ${b} y altura ${h}?`,s:[b*h/2],p:'Área = base · altura / 2.'}},
  ()=>{const t=elige([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15]]);return{e:`Los catetos de un triángulo rectángulo miden ${t[0]} y ${t[1]}. ¿Cuánto mide la hipotenusa?`,s:[t[2]],p:'Teorema de Pitágoras: h² = a² + b².'}},
  ()=>{const r=R(1,10);return{e:`¿Cuál es el área de un círculo de radio ${r}? Usa π ≈ 3,14 y redondea a dos decimales.`,s:[Math.round(3.14*r*r*100)/100],tol:.05,p:'Área = π · r².'}},
  ()=>{const a=R(2,12),b=R(2,12);return{e:`¿Cuál es el perímetro de un rectángulo de ${a} por ${b}?`,s:[2*(a+b)],p:'Suma los cuatro lados.'}},
  ()=>{const n=elige([5,6,8,10]);return{e:`¿Cuánto suman los ángulos interiores de un polígono de ${n} lados?`,s:[(n-2)*180],p:'Suma = (n − 2) · 180°.'}}],
 trigonometria:[()=>{const[a,v]=elige([[30,.5],[90,1],[0,0],[60,.866],[45,.707]]);return{e:`¿Cuánto vale sen(${a}°)? Redondea a tres decimales.`,s:[v],tol:.002,p:'Recuerda los valores de 0°, 30°, 45°, 60° y 90°.'}},
  ()=>{const[a,v]=elige([[60,.5],[0,1],[90,0],[30,.866],[45,.707]]);return{e:`¿Cuánto vale cos(${a}°)? Redondea a tres decimales.`,s:[v],tol:.002,p:'cos(60°) = sen(30°).'}},
  ()=>{const h=R(2,20)*2;return{e:`La hipotenusa de un triángulo rectángulo mide ${h} y un ángulo es de 30°. ¿Cuánto mide el cateto opuesto a ese ángulo?`,s:[h/2],p:'Cateto opuesto = hipotenusa · sen(30°).'}}],
 estadistica:[()=>{const n=Array.from({length:R(4,7)},()=>R(1,10));return{e:`Calcula la media de: ${n.join(', ')}. Redondea a dos decimales.`,s:[Math.round(n.reduce((a,b)=>a+b)/n.length*100)/100],tol:.011,p:'Suma todos y divide entre cuántos hay.'}},
  ()=>{const n=Array.from({length:elige([5,7])},()=>R(1,20));const o=[...n].sort((a,b)=>a-b);return{e:`¿Cuál es la mediana de: ${n.join(', ')}?`,s:[o[(o.length-1)/2]],p:'Ordénalos y quédate con el del centro.'}},
  ()=>{const m=R(1,9),n=[m,m,R(1,9),R(1,9),m].sort(()=>Math.random()-.5);return{e:`¿Cuál es la moda de: ${n.join(', ')}?`,s:[m],p:'Es el valor que más se repite.'}}],
 probabilidad:[()=>{const k=R(1,5);return{e:`Lanzas un dado de 6 caras. ¿Qué probabilidad hay de sacar un número mayor que ${k}? Da una fracción o decimal.`,s:[(6-k)/6],m:fr(6-k,6),p:'Casos favorables / casos posibles.'}},
  ()=>{const r=R(1,8),a=R(1,8);return{e:`En una bolsa hay ${r} bolas rojas y ${a} azules. ¿Qué probabilidad hay de sacar una roja?`,s:[r/(r+a)],m:fr(r,r+a),p:'Bolas rojas / total de bolas.'}},
  ()=>({e:'Lanzas dos monedas. ¿Qué probabilidad hay de sacar dos caras?',s:[.25],m:'1/4',p:'Hay 4 resultados posibles y solo uno es cara-cara.'})],
 logaritmos:[()=>{const b=elige([2,3,5,10]),k=R(1,b===10?4:5);return{e:`Calcula log en base ${b} de ${b**k}.`,s:[k],p:`¿A qué número hay que elevar ${b} para obtener ${b**k}?`}},
  ()=>{const k=R(2,5);return{e:`Resuelve 2^x = ${2**k}.`,s:[k],p:'Escribe el número como potencia de 2.'}}],
 divisibilidad:[()=>{const g=R(2,12),a=g*R(1,9),b=g*R(1,9);return{e:`Calcula el máximo común divisor de ${a} y ${b}.`,s:[mcd(a,b)],p:'Descompón en factores primos y toma los comunes con el menor exponente.'}},
  ()=>{const a=R(2,12),b=R(2,12);return{e:`Calcula el mínimo común múltiplo de ${a} y ${b}.`,s:[a*b/mcd(a,b)],p:'mcm(a, b) = a · b / mcd(a, b).'}}],
 operaciones:[()=>{const a=R(2,9),b=R(2,9),c=R(2,9);return{e:`Calcula ${a} + ${b} · ${c}.`,s:[a+b*c],p:'Primero multiplicaciones, luego sumas.'}},
  ()=>{const a=R(2,9),b=R(2,9),c=R(2,9);return{e:`Calcula (${a} + ${b}) · ${c} − ${a}.`,s:[(a+b)*c-a],p:'Primero lo de dentro del paréntesis.'}},
  ()=>{const a=R(-9,-1),b=R(-9,9);return{e:`Calcula (${a}) · (${b}) + ${Math.abs(a)}.`,s:[a*b+Math.abs(a)],p:'Menos por menos es más.'}}]};
const TEMAS=[['derivadas','Derivadas',/derivad|tangente|deriv/],['integrales','Integrales',/integral|primitiva|area bajo/],['logaritmos','Logaritmos y exponenciales',/logaritm|exponencial|\blog\b/],['segundo','Ecuaciones de segundo grado',/segundo grado|cuadratica|bhaskara|discriminante/],['sistemas','Sistemas de ecuaciones',/sistema/],['ecuaciones','Ecuaciones de primer grado',/ecuacion|despejar|incognita|algebra/],['funciones','Funciones',/funcion|recta|pendiente|lineal|grafica/],['trigonometria','Trigonometría',/trigonometr|seno|coseno|tangente de|angulo/],['geometria','Geometría',/geometr|area|perimetro|pitagoras|triangulo|circulo|poligono/],['estadistica','Estadística',/estadistic|media|mediana|moda/],['probabilidad','Probabilidad',/probabilidad|azar/],['fracciones','Fracciones',/fraccion|racional/],['porcentajes','Porcentajes',/porcentaje|por ciento|%|descuento/],['potencias','Potencias y raíces',/potencia|raiz|exponente|radical/],['divisibilidad','Divisibilidad',/divisib|mcd|mcm|primo|multiplo|divisor/],['operaciones','Operaciones básicas',/operacion|suma|resta|multiplic|division|jerarquia|aritmet|numeros enteros/]];
window.EJ_MATES={temas:TEMAS.map(([k,n,re])=>({k,n,re})),gen(k){const L=G[k]||G[elige(Object.keys(G))];return{...elige(L)(),tema:k}},claves:Object.keys(G),
 // admite «3/4», «0,75», «-2; 5» (varias soluciones con punto y coma)
 comprobar(ej,txt){const v=String(txt).split(';').map(x=>x.trim()).filter(Boolean).map(x=>{x=x.replace(',', '.').replace(/\s/g,'').replace('−','-');if(/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(x)){const[a,b]=x.split('/').map(Number);return a/b}return Number(x)});
  if(!v.length||v.some(isNaN))return null;const tol=ej.tol||.011,s=ej.s;if(v.length!==s.length)return false;
  if(ej.orden)return s.every((x,i)=>Math.abs(x-v[i])<=tol);const q=[...v];return s.every(x=>{const i=q.findIndex(y=>Math.abs(x-y)<=tol);if(i<0)return false;q.splice(i,1);return true})},
 texto(ej){return ej.m||ej.s.map(x=>Math.round(x*1000)/1000).join(' ; ')}};
})();
