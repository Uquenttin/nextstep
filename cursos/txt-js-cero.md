---
img: https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Desk-laptop-working-technology_%2824299511976%29.jpg/960px-Desk-laptop-working-technology_%2824299511976%29.jpg
imgAutor: Pixel.la
imgLic: CC0
imgFuente: https://commons.wikimedia.org/wiki/File:Desk-laptop-working-technology_%2824299511976%29.jpg
id: txt-js-cero
t: JavaScript desde cero
cat: Programación
sub: JavaScript y TypeScript
nivel: Principiante
desc: Aprende JavaScript, el lenguaje de la web, leyendo lecciones con ejemplos y practicando en el editor: variables, decisiones, bucles, arrays, objetos, funciones, la página web (DOM) y código asíncrono.
temas: Variables; Operadores; Cadenas; Condicionales; Bucles; Arrays; Objetos; Funciones; DOM; Errores; Asincronía
---
# Fase: Fundamentos
## Lección: Qué es JavaScript {tema=variables}
JavaScript es el lenguaje que hace que las páginas web **reaccionen**: menús que se abren, formularios que avisan de un error, juegos en el navegador o mapas que se mueven. Todos los navegadores lo entienden sin instalar nada, y además se usa fuera de ellos (con Node.js) para crear servidores, aplicaciones de escritorio y herramientas.

### Mostrar resultados
La forma de ver qué hace tu código es `console.log()`:

```
console.log("Hola, mundo");
console.log(2 + 3);
```

En el navegador, la consola se abre con F12. En la práctica de esta lección verás la salida directamente debajo del editor.

### Instrucciones y punto y coma
Cada instrucción suele terminar en `;`. JavaScript a veces lo añade por ti, pero es buena costumbre escribirlo. Los comentarios se escriben con `//` para una línea o `/* … */` para varias.

### Variables: let y const
```
let edad = 15;
const nombre = "Lucía";
edad = 16;          // se puede cambiar
// nombre = "Ana";  // error: const no se puede reasignar
```

- `const` para valores que no vas a reasignar (la mayoría).
- `let` para valores que cambian, como un contador.
- Verás también `var` en código antiguo: hoy se evita porque tiene reglas confusas.

Regla práctica: **usa `const` por defecto y cambia a `let` solo si necesitas reasignar**.

### Nombres
En JavaScript se usa el estilo «camello»: `notaFinal`, `precioConIva`. Pueden llevar letras, números, `_` y `$`, pero no empezar por número. Distingue mayúsculas: `edad` y `Edad` son distintas.

### Tipos de datos
| Tipo | Ejemplo |
|---|---|
| number | `42`, `3.14` (enteros y decimales son el mismo tipo) |
| string | `"hola"`, `'hola'`, `` `hola` `` |
| boolean | `true`, `false` |
| undefined | variable declarada sin valor |
| null | «vacío» puesto a propósito |

`typeof` te dice el tipo: `typeof 42` es `"number"`.
?? ¿Qué palabra usarías para guardar un valor que nunca vas a reasignar?
- let
+ const
- var
= Correcto: const impide reasignar la variable.
?? ¿Qué muestra `console.log(typeof "5")`?
- number
+ string
- boolean
= Bien: entre comillas es un string.
?? ¿Cuál de estos nombres sigue el estilo habitual de JavaScript?
- nota_final
+ notaFinal
- Nota-final
= Exacto: el estilo camello (camelCase).
[huecos] Completa la declaración de un contador que va a cambiar.
[[let]] contador = 0;
contador = contador + 1;
[unir] Relaciona cada valor con su tipo.
`42` => number
`"42"` => string
`true` => boolean
`undefined` => undefined
[vf]
V: Enteros y decimales son el mismo tipo en JavaScript. // Los dos son number.
F: Una variable const se puede reasignar sin problema. // Reasignar una const da error.

## Lección: Operadores y comparaciones {tema=operadores}
Los operadores aritméticos son los de siempre: `+`, `-`, `*`, `/`, `%` (resto) y `**` (potencia). La división da decimales: `7 / 2` es `3.5`. Para quedarte con la parte entera usa `Math.floor(7 / 2)`.

```
let puntos = 10;
puntos += 5;   // 15
puntos++;      // 16  (suma 1)
puntos--;      // 15  (resta 1)
```

### Cuidado con el +
Con textos, `+` **une** en lugar de sumar. Y si mezclas texto y número, gana el texto:

```
console.log("3" + 4);   // "34"
console.log(3 + 4);     // 7
console.log("3" * 4);   // 12  (* sí convierte a número)
```

Para convertir texto en número usa `Number("3")` o `parseInt("3")`. Si la conversión no es posible obtienes `NaN` («no es un número»).

### Igualdad estricta: siempre ===
JavaScript tiene dos igualdades:
- `==` convierte los tipos antes de comparar: `"5" == 5` es `true`.
- `===` compara valor **y** tipo: `"5" === 5` es `false`.

Usa **siempre `===` y `!==`**: evitan sorpresas difíciles de encontrar.

### Comparaciones y lógica
`>`, `<`, `>=`, `<=` comparan. Para combinar condiciones:
- `&&` (y): verdadero si las dos lo son.
- `||` (o): verdadero si al menos una lo es.
- `!` (no): le da la vuelta.

```
const edad = 16;
console.log(edad >= 12 && edad < 18);  // true
```

### Valores «falsos»
En una condición cuentan como falso: `false`, `0`, `""`, `null`, `undefined` y `NaN`. Todo lo demás cuenta como verdadero, incluso `"0"` y `[]`.

### El objeto Math
- `Math.round(2.5)` → 3
- `Math.max(3, 9, 4)` → 9
- `Math.sqrt(16)` → 4
- `Math.random()` → un decimal entre 0 y 1

Un número al azar del 1 al 6: `Math.floor(Math.random() * 6) + 1`.
?? ¿Qué muestra `console.log("2" + 2)`?
- 4
+ 22
- NaN
= Correcto: con un texto, + une en lugar de sumar.
?? ¿Qué devuelve `"5" === 5`?
- true
+ false
= Exacto: === también compara el tipo.
?? ¿Cuál de estos valores cuenta como verdadero?
- 0
- ""
+ "0"
= Bien: cualquier texto no vacío es verdadero, aunque sea "0".
[unir] Relaciona cada expresión con su resultado.
`7 % 3` => 1
`2 ** 3` => 8
`"3" * 2` => 6
`Number("hola")` => NaN
[huecos] Completa para obtener un dado de 6 caras.
const dado = Math.[[floor]](Math.random() * 6) + [[1]];
[vf]
V: `x++` suma 1 a x. // Es lo mismo que x += 1.
F: `==` y `===` son exactamente iguales. // == convierte tipos; === no.

## Lección: Textos {tema=cadenas}
Los textos (strings) pueden ir entre comillas dobles, simples o **comillas invertidas**. Las invertidas permiten las *plantillas*, la forma más cómoda de mezclar texto y variables:

```
const nombre = "Ana";
const edad = 15;
console.log(`${nombre} tiene ${edad} años`);
console.log(`El año que viene: ${edad + 1}`);
```

Dentro de `${ }` puedes poner cualquier expresión. Además, las plantillas pueden ocupar varias líneas.

### Longitud y posiciones
```
const p = "JavaScript";
p.length     // 10
p[0]         // "J"
p.at(-1)     // "t" (el último)
```

### Métodos útiles
| Método | Ejemplo | Resultado |
|---|---|---|
| `toUpperCase()` | `"hola".toUpperCase()` | `"HOLA"` |
| `toLowerCase()` | `"HOLA".toLowerCase()` | `"hola"` |
| `trim()` | `"  hi ".trim()` | `"hi"` |
| `includes(x)` | `"hola".includes("ol")` | `true` |
| `startsWith(x)` | `"hola".startsWith("ho")` | `true` |
| `slice(a, b)` | `"hola".slice(1, 3)` | `"ol"` |
| `replaceAll(a, b)` | `"a-b-c".replaceAll("-", " ")` | `"a b c"` |
| `split(x)` | `"a,b,c".split(",")` | `["a","b","c"]` |
| `repeat(n)` | `"ab".repeat(3)` | `"ababab"` |
| `padStart(n, c)` | `"7".padStart(2, "0")` | `"07"` |

Como en otros lenguajes, los textos son **inmutables**: los métodos devuelven un texto nuevo y no cambian el original.

### Recorrer un texto
```
for (const letra of "hola") {
  console.log(letra);
}
```

### Un ejemplo completo
Contar las vocales de una frase:

```
const frase = "Me gusta programar";
let vocales = 0;
for (const c of frase.toLowerCase()) {
  if ("aeiou".includes(c)) vocales++;
}
console.log(vocales);   // 7
```

### Dar la vuelta a un texto
No hay un método directo, pero se puede encadenar: `"hola".split("").reverse().join("")` da `"aloh"`. Encadenar métodos es muy típico en JavaScript.
?? ¿Qué comillas permiten escribir `${x}` dentro de un texto para mostrar la variable?
- Las dobles: "…"
+ Las invertidas (acento grave)
- Las simples: '…'
= Correcto: solo las comillas invertidas permiten ${ }.
?? ¿Qué devuelve `"programar".slice(0, 3)`?
+ "pro"
- "prog"
- "ram"
= Exacto: de la posición 0 a la 2.
?? ¿Qué devuelve `"5".padStart(3, "0")`?
- "500"
+ "005"
- "5"
= Bien: rellena por la izquierda hasta 3 caracteres.
[huecos] Completa para saludar con una plantilla.
console.log([[`]]Hola, [[${]]nombre}!`);
[unir] Relaciona cada método con lo que hace.
`trim()` => quita espacios de los extremos
`includes()` => comprueba si contiene un texto
`split()` => trocea el texto en un array
`toUpperCase()` => pasa a mayúsculas
[vf]
V: `"hola".length` vale 4. // Tiene cuatro caracteres.
F: `toUpperCase()` cambia el texto original. // Devuelve uno nuevo: los textos son inmutables.

# Fase: Control del programa
## Lección: Condicionales {tema=condicionales}
`if` ejecuta un bloque solo si se cumple una condición. En JavaScript la condición va **entre paréntesis** y el bloque **entre llaves**:

```
const nota = 7.5;
if (nota >= 9) {
  console.log("Sobresaliente");
} else if (nota >= 7) {
  console.log("Notable");
} else if (nota >= 5) {
  console.log("Aprobado");
} else {
  console.log("Suspenso");
}
```

Se comprueba en orden y se ejecuta **solo la primera** rama que se cumpla. Aunque JavaScript no lo exige, sangrar el código hace que se lea mucho mejor.

### Operador ternario
Para elegir entre dos valores en una línea:

```
const estado = nota >= 5 ? "aprobado" : "suspenso";
```

Se lee: «¿nota ≥ 5? entonces "aprobado"; si no, "suspenso"». Úsalo para casos sencillos; para lógica compleja, mejor un `if`.

### switch
Cuando comparas una misma variable con muchos valores concretos, `switch` queda más limpio:

```
switch (dia) {
  case "sábado":
  case "domingo":
    console.log("Fin de semana");
    break;
  case "viernes":
    console.log("¡Casi!");
    break;
  default:
    console.log("Día de diario");
}
```

El `break` es importante: sin él, la ejecución «cae» al siguiente `case`. A veces se aprovecha a propósito, como con sábado y domingo.

### Valores por defecto con || y ??
```
const nombre = entrada || "Anónimo";
const cantidad = valor ?? 1;
```

- `a || b` devuelve `b` si `a` es cualquier valor falso (incluido `0` y `""`).
- `a ?? b` devuelve `b` solo si `a` es `null` o `undefined`. Es mejor cuando `0` es un valor válido.

### Encadenamiento opcional
`usuario?.direccion?.ciudad` lee la ciudad si existe y devuelve `undefined` (en lugar de un error) si falta algún paso. Muy útil con datos que vienen de internet.
?? ¿Qué falta en `if nota >= 5 { … }` para que sea JavaScript válido?
+ Los paréntesis alrededor de la condición
- Los dos puntos
- Un punto y coma
= Correcto: if (nota >= 5) { … }
?? ¿Qué vale `x` tras `const x = 0 ?? 10;`?
+ 0
- 10
- null
= Exacto: ?? solo cambia null y undefined; 0 se queda.
?? En un switch, ¿qué pasa si olvidas el `break`?
- Da error
+ Se ejecuta también el siguiente case
- No pasa nada
= Bien: la ejecución «cae» al siguiente case.
[huecos] Completa el operador ternario.
const tipo = edad >= 18 [[?]] "adulto" [[:]] "menor";
[ordenar] Ordena las ramas para clasificar la temperatura.
1) `if (t >= 30) { "calor" }`
2) `else if (t >= 18) { "templado" }`
3) `else if (t >= 5) { "fresco" }`
4) `else { "frío" }`
[vf]
F: `0 || 5` da 0. // || descarta los valores falsos, así que da 5.
V: `?.` evita un error si falta una propiedad intermedia. // Devuelve undefined en su lugar.

## Lección: Bucles {tema=bucles}
Los bucles repiten código. El clásico `for` tiene tres partes separadas por `;`:

```
for (let i = 0; i < 5; i++) {
  console.log(i);   // 0, 1, 2, 3, 4
}
```

1. **Inicio**: `let i = 0` se ejecuta una vez.
2. **Condición**: mientras `i < 5` sea verdadero, se repite.
3. **Paso**: `i++` se ejecuta al final de cada vuelta.

Para contar hacia atrás: `for (let i = 10; i > 0; i--)`. De dos en dos: `i += 2`.

### for…of: recorrer elementos
Para recorrer los elementos de un array o las letras de un texto, `for…of` es más claro:

```
const frutas = ["manzana", "pera", "uva"];
for (const f of frutas) {
  console.log(f);
}
```

### while
Repite mientras se cumpla la condición. Útil cuando no sabes cuántas vueltas habrá:

```
let n = 1;
while (n < 1000) {
  n *= 2;
}
console.log(n);   // 1024
```

Comprueba siempre que algo dentro del bucle acerca el final, o tendrás un **bucle infinito** que bloquea la página.

### break y continue
- `break` sale del bucle.
- `continue` salta a la siguiente vuelta.

### Acumular
```
let suma = 0;
for (let i = 1; i <= 100; i++) {
  suma += i;
}
console.log(suma);   // 5050
```

### Bucles anidados
```
for (let fila = 1; fila <= 3; fila++) {
  let linea = "";
  for (let col = 1; col <= 3; col++) {
    linea += fila * col + " ";
  }
  console.log(linea);
}
```

### FizzBuzz, el clásico
Un ejercicio que se usa en entrevistas: del 1 al 15, muestra «Fizz» si el número es múltiplo de 3, «Buzz» si es de 5, «FizzBuzz» si es de los dos y el número en otro caso. La clave es comprobar **primero** el caso de los dos (múltiplo de 15).
?? ¿Cuántas veces se ejecuta `for (let i = 0; i < 4; i++)`?
- 3
+ 4
- 5
= Correcto: i vale 0, 1, 2 y 3.
?? ¿Qué bucle es más claro para recorrer los elementos de un array?
- for clásico con i
+ for…of
- while
= Exacto: for (const x of lista) recorre directamente los elementos.
?? En FizzBuzz, ¿qué condición se debe comprobar primero?
+ Múltiplo de 15
- Múltiplo de 3
- Múltiplo de 5
= Bien: si compruebas antes el 3, nunca llegarías a «FizzBuzz».
[huecos] Completa el bucle que cuenta de 10 a 1.
for (let i = [[10]]; i > 0; [[i--]]) {
  console.log(i);
}
[ordenar] Ordena las partes de un for clásico.
1) Inicio: `let i = 0`
2) Condición: `i < 10`
3) Paso: `i++`
[vf]
V: Un while cuya condición nunca cambia bloquea la página. // Es un bucle infinito.
F: break salta a la siguiente vuelta. // break sale del bucle; continue salta a la siguiente vuelta.

# Fase: Datos y funciones
## Lección: Arrays {tema=arrays}
Un **array** guarda una lista ordenada de valores:

```
const notas = [7, 5, 9, 10];
notas[0];          // 7
notas.length;      // 4
notas.at(-1);      // 10
```

Aunque el array sea `const`, **su contenido sí se puede cambiar**: `const` solo impide reasignar la variable entera.

### Añadir y quitar
| Método | Qué hace |
|---|---|
| `push(x)` | añade al final |
| `pop()` | quita el último |
| `unshift(x)` | añade al principio |
| `shift()` | quita el primero |
| `splice(i, n)` | quita n elementos desde la posición i |
| `includes(x)` | ¿contiene x? |
| `indexOf(x)` | posición de x (o -1) |

### Los métodos estrella: map, filter, reduce
Reciben una **función** que se aplica a cada elemento y devuelven un resultado nuevo:

```
const precios = [10, 25, 4, 60];
const conIva = precios.map(p => p * 1.21);       // transforma cada uno
const caros = precios.filter(p => p > 20);        // se queda con algunos
const total = precios.reduce((acc, p) => acc + p, 0);  // los combina en uno
```

- `map` devuelve un array **del mismo tamaño** con cada elemento transformado.
- `filter` devuelve un array **con los que cumplen** la condición.
- `reduce` lo resume todo en **un solo valor**: empieza con 0 y va sumando.

Otros muy útiles: `find` (el primero que cumple), `some` (¿alguno cumple?), `every` (¿todos cumplen?), `forEach` (recorrer sin crear nada).

### Ordenar
`sort()` ordena **como texto** por defecto: `[10, 9, 1].sort()` da `[1, 10, 9]`. Para números pasa una función de comparación:

```
[10, 9, 1].sort((a, b) => a - b);   // [1, 9, 10]
```

### Unir y copiar
- `join(", ")` convierte el array en texto.
- `[...a, ...b]` une dos arrays (operador de propagación).
- `[...a]` hace una copia: `b = a` no copia, solo crea otro nombre para el mismo array.
?? ¿Qué devuelve `[1, 2, 3].map(x => x * 10)`?
+ [10, 20, 30]
- 60
- [1, 2, 3, 10]
= Correcto: map transforma cada elemento.
?? ¿Qué método se queda solo con los elementos que cumplen una condición?
- map
+ filter
- reduce
= Exacto: filter filtra.
?? ¿Qué devuelve `["a","b"].indexOf("z")`?
- 0
- undefined
+ -1
= Bien: -1 significa que no está.
[unir] Relaciona cada método con su resultado.
`map` => un array del mismo tamaño transformado
`filter` => un array con los que cumplen
`reduce` => un único valor
`find` => el primer elemento que cumple
[huecos] Completa para sumar todos los números del array.
const total = nums.[[reduce]]((acc, n) => acc + n, [[0]]);
[vf]
V: Se puede hacer push en un array declarado con const. // const impide reasignar, no modificar el contenido.
F: `[10, 9, 1].sort()` ordena los números de menor a mayor correctamente. // Sin función de comparación los ordena como texto.

## Lección: Objetos {tema=objetos}
Un **objeto** agrupa datos con nombre (propiedades):

```
const alumno = {
  nombre: "Ana",
  edad: 15,
  aficiones: ["ajedrez", "música"],
};
console.log(alumno.nombre);        // Ana
console.log(alumno["edad"]);       // 15
```

Se accede con punto (`alumno.nombre`) o con corchetes (`alumno["nombre"]`). Los corchetes sirven cuando el nombre de la propiedad está en una variable: `alumno[campo]`.

### Añadir, cambiar y borrar
```
alumno.edad = 16;
alumno.ciudad = "Toledo";
delete alumno.aficiones;
```

Leer una propiedad que no existe no da error: devuelve `undefined`.

### Métodos
Una propiedad puede ser una función:

```
const contador = {
  valor: 0,
  sumar() {
    this.valor++;
  },
};
contador.sumar();
```

`this` es el propio objeto.

### Recorrer un objeto
```
for (const clave in alumno) {
  console.log(clave, alumno[clave]);
}
Object.keys(alumno);     // ["nombre", "edad", "ciudad"]
Object.values(alumno);   // ["Ana", 16, "Toledo"]
Object.entries(alumno);  // [["nombre","Ana"], ...]
```

### Desestructuración
Sacar propiedades a variables en una línea:

```
const { nombre, edad } = alumno;
```

Y lo mismo con arrays: `const [primero, segundo] = notas;`.

### Arrays de objetos
La forma más habitual de los datos reales:

```
const clase = [
  { nombre: "Ana", nota: 8 },
  { nombre: "Luis", nota: 4 },
  { nombre: "Eva", nota: 6 },
];
const aprobados = clase.filter(a => a.nota >= 5).map(a => a.nombre);
// ["Ana", "Eva"]
```

### JSON
JSON es un formato de texto que se parece mucho a los objetos de JavaScript y es el idioma en el que se comunican casi todas las webs. `JSON.stringify(obj)` convierte un objeto en texto y `JSON.parse(texto)` hace lo contrario.
?? ¿Cómo se lee la propiedad `precio` del objeto `p`?
+ `p.precio`
- `p->precio`
- `p(precio)`
= Correcto: con un punto (o p["precio"]).
?? ¿Qué devuelve leer una propiedad que no existe?
- Un error
+ undefined
- null
= Exacto: devuelve undefined.
?? ¿Qué hace `const { x } = punto;`?
+ Crea la variable x con el valor de punto.x
- Borra x de punto
- Crea un objeto nuevo
= Bien: es desestructuración.
[huecos] Completa para obtener los nombres de los aprobados.
const nombres = clase.[[filter]](a => a.nota >= 5).[[map]](a => a.nombre);
[unir] Relaciona cada función con lo que devuelve.
`Object.keys(o)` => las claves
`Object.values(o)` => los valores
`JSON.stringify(o)` => el objeto convertido en texto
`JSON.parse(t)` => el texto convertido en objeto
[vf]
V: Dentro de un método, this es el propio objeto. // Por eso this.valor accede a su propiedad.
F: La notación con corchetes no permite usar variables. // Precisamente sirve para eso: o[campo].

## Lección: Funciones {tema=funciones}
Una función es un bloque de código reutilizable. Hay varias formas de escribirla:

```
// declaración
function area(base, altura) {
  return base * altura;
}

// función flecha
const doble = n => n * 2;
const suma = (a, b) => a + b;
const saludo = () => console.log("Hola");
```

Las **funciones flecha** son cortas y muy usadas, sobre todo como argumento de `map`, `filter` o eventos. Si el cuerpo es una sola expresión, se devuelve automáticamente sin escribir `return`. Si necesitas varias líneas, usa llaves y `return`:

```
const media = (a, b) => {
  const total = a + b;
  return total / 2;
};
```

### Parámetros
- Por defecto: `function potencia(b, e = 2) { return b ** e; }`
- Resto: `function sumarTodo(...nums) { return nums.reduce((a, n) => a + n, 0); }` recibe cualquier número de argumentos como un array.

### return
`return` devuelve un valor y **termina** la función. Sin `return`, la función devuelve `undefined`. Recuerda la diferencia: `console.log` muestra; `return` entrega el resultado a quien llamó.

### Ámbito
Las variables declaradas con `let` o `const` dentro de una función (o de cualquier bloque `{ }`) solo existen ahí dentro.

### Funciones como valores
En JavaScript las funciones son valores: se guardan en variables, se pasan a otras funciones y se devuelven. Eso permite cosas muy potentes:

```
function repetir(n, accion) {
  for (let i = 0; i < n; i++) accion(i);
}
repetir(3, i => console.log("vuelta", i));
```

Una función que se pasa a otra para que la llame se llama **callback**. Las verás constantemente: en `map`, en los eventos de la web y en el código asíncrono.

### Clausuras
Una función recuerda las variables del lugar donde se creó:

```
function crearContador() {
  let n = 0;
  return () => ++n;
}
const siguiente = crearContador();
siguiente(); // 1
siguiente(); // 2
```

`n` sigue viva dentro de la función devuelta aunque `crearContador` ya terminó.
?? ¿Qué devuelve `const f = x => x + 1; f(4)`?
- 4
+ 5
- undefined
= Correcto: la flecha de una sola expresión devuelve el resultado.
?? ¿Qué devuelve una función sin `return`?
- null
- 0
+ undefined
= Exacto.
?? ¿Qué es un callback?
+ Una función que se pasa a otra para que la llame
- Una función que se llama a sí misma
- Un error de las funciones
= Bien: como la función que recibe map.
[huecos] Completa la función flecha que devuelve el cuadrado.
const cuadrado = n [[=>]] n [[*]] n;
[unir] Relaciona cada forma con su nombre.
`function f() {}` => declaración
`const f = () => {}` => función flecha
`(...nums)` => parámetro resto
`(b, e = 2)` => valor por defecto
[vf]
V: Una función puede recibir otra función como argumento. // En JavaScript las funciones son valores.
F: Una variable declarada con let dentro de una función se puede usar fuera. // Solo existe dentro de su bloque.

# Fase: JavaScript en la web
## Lección: La página web: el DOM {tema=dom}
Cuando el navegador carga una página, convierte el HTML en un árbol de objetos llamado **DOM** (Document Object Model). JavaScript puede leer y cambiar ese árbol, y la página se actualiza al instante.

### Seleccionar elementos
```
const titulo = document.querySelector("h1");
const boton = document.querySelector("#enviar");      // por id
const tarjetas = document.querySelectorAll(".tarjeta"); // todos los de una clase
```

`querySelector` usa los mismos selectores que CSS y devuelve el primero que encuentra; `querySelectorAll` los devuelve todos.

### Cambiar contenido y estilo
```
titulo.textContent = "¡Bienvenido!";
titulo.style.color = "purple";
titulo.classList.add("destacado");
titulo.classList.toggle("oculto");
```

- `textContent` cambia el texto (seguro: no interpreta HTML).
- `innerHTML` cambia el HTML de dentro. Úsalo con cuidado: nunca metas ahí texto escrito por un usuario sin limpiarlo, porque podría inyectar código.
- `classList` añade, quita o alterna clases; es mejor que tocar `style` directamente, porque el aspecto queda en el CSS.

### Crear elementos
```
const li = document.createElement("li");
li.textContent = "Nueva tarea";
document.querySelector("ul").append(li);
```

### Eventos
Los eventos son cosas que ocurren: un clic, una tecla, el envío de un formulario. Se escuchan con `addEventListener`:

```
boton.addEventListener("click", () => {
  titulo.textContent = "Has hecho clic";
});
```

Eventos frecuentes: `click`, `input` (cambia un campo), `submit` (se envía un formulario), `keydown` (se pulsa una tecla), `mouseover`.

### Formularios
```
const form = document.querySelector("form");
form.addEventListener("submit", e => {
  e.preventDefault();   // evita que la página se recargue
  const nombre = form.querySelector("input").value;
  console.log("Hola,", nombre);
});
```

`.value` lee lo que el usuario ha escrito en un campo.

### Un contador completo
```
let n = 0;
const marcador = document.querySelector("#n");
document.querySelector("#mas").addEventListener("click", () => {
  n++;
  marcador.textContent = n;
});
```

Ese es el patrón de casi toda la web interactiva: **guardar un estado, escuchar eventos y actualizar el DOM**.
?? ¿Qué devuelve `document.querySelector(".boton")`?
+ El primer elemento con la clase boton
- Todos los elementos con la clase boton
- El texto del botón
= Correcto: para todos se usa querySelectorAll.
?? ¿Para qué sirve `e.preventDefault()` en un submit?
- Para borrar el formulario
+ Para que la página no se recargue
- Para enviar los datos
= Exacto.
?? ¿Qué propiedad es más segura para poner un texto escrito por el usuario?
+ textContent
- innerHTML
= Bien: textContent no interpreta HTML.
[ordenar] Ordena los pasos de una página interactiva.
1) Seleccionar el elemento
2) Escuchar el evento con addEventListener
3) Actualizar el estado
4) Mostrar el cambio en el DOM
[huecos] Completa para reaccionar al clic.
boton.[[addEventListener]]("[[click]]", () => console.log("¡Clic!"));
[vf]
V: El DOM es el HTML convertido en objetos que JavaScript puede cambiar. // Por eso la página se actualiza al instante.
F: `classList.toggle` siempre añade la clase. // La añade si no está y la quita si está.

## Lección: Errores {tema=errores}
Todo programa falla alguna vez. Saber leer y manejar los errores te ahorrará horas.

### Tipos de errores frecuentes
| Error | Causa típica |
|---|---|
| `SyntaxError` | código mal escrito: falta una llave o un paréntesis |
| `ReferenceError` | usas una variable que no existe (a menudo, mal escrita) |
| `TypeError` | usas algo como lo que no es: llamar a algo que no es función, leer una propiedad de `undefined` |
| `RangeError` | un valor fuera de rango, como un array de tamaño negativo |

El famoso `Cannot read properties of undefined` es un `TypeError`: intentaste leer algo de una variable que estaba vacía. Busca por qué esa variable no tiene el valor que esperabas.

### try / catch
```
try {
  const datos = JSON.parse(texto);
  console.log(datos.nombre);
} catch (error) {
  console.log("El texto no es JSON válido:", error.message);
} finally {
  console.log("Terminado");
}
```

Si algo dentro de `try` falla, la ejecución salta al `catch` en lugar de detener el programa. `finally` se ejecuta siempre.

### Lanzar tus propios errores
```
function dividir(a, b) {
  if (b === 0) throw new Error("No se puede dividir entre cero");
  return a / b;
}
```

`throw` detiene la función y «lanza» el error hacia quien la llamó, que puede capturarlo con `try/catch`.

### Depurar
- `console.log` en puntos clave para ver los valores.
- `console.table(array)` muestra arrays de objetos como una tabla.
- Las herramientas del navegador (F12) permiten poner **puntos de interrupción**: el código se detiene en esa línea y puedes inspeccionar todas las variables paso a paso.
- Lee el mensaje **entero**: indica el archivo y la línea.

### Programación defensiva
Comprueba los datos antes de usarlos: que un campo no esté vacío, que un número sea número (`Number.isNaN`), que un array tenga elementos. Es más fácil evitar un error que encontrarlo después.
?? ¿Qué tipo de error da usar una variable que no existe?
- TypeError
+ ReferenceError
- SyntaxError
= Correcto.
?? ¿Qué palabra lanza un error propio?
- catch
+ throw
- finally
= Exacto: throw new Error("…").
?? `Cannot read properties of undefined` significa que…
+ intentaste leer algo de una variable vacía
- falta un punto y coma
- el archivo no existe
= Bien: busca por qué esa variable es undefined.
[unir] Relaciona cada error con su causa.
SyntaxError => código mal escrito
ReferenceError => variable que no existe
TypeError => usar algo como lo que no es
RangeError => valor fuera de rango
[huecos] Completa la estructura para capturar errores.
[[try]] {
  JSON.parse(texto);
} [[catch]] (error) {
  console.log(error.message);
}
[vf]
V: finally se ejecuta tanto si hay error como si no. // Siempre.
F: Un SyntaxError aparece solo cuando se ejecuta esa línea. // El código ni siquiera llega a ejecutarse.

## Lección: Código asíncrono {tema=asincronia}
Algunas tareas tardan: descargar datos de internet, esperar un temporizador, leer un archivo. JavaScript no se queda bloqueado esperando: sigue con lo demás y retoma esa tarea cuando termina. Eso es el código **asíncrono**.

### setTimeout
```
console.log("Uno");
setTimeout(() => console.log("Dos"), 1000);
console.log("Tres");
```

Muestra «Uno», «Tres» y, un segundo después, «Dos». El callback de `setTimeout` se ejecuta más tarde, cuando el resto ya ha terminado. `setInterval` hace lo mismo pero repitiendo.

### Promesas
Una **promesa** representa un resultado que llegará en el futuro. Puede **cumplirse** (con un valor) o **rechazarse** (con un error). `fetch`, que descarga datos de internet, devuelve una promesa:

```
fetch("https://api.ejemplo.com/datos")
  .then(respuesta => respuesta.json())
  .then(datos => console.log(datos))
  .catch(error => console.log("Falló:", error));
```

### async / await
La forma moderna y más legible de trabajar con promesas:

```
async function cargar() {
  try {
    const respuesta = await fetch("https://api.ejemplo.com/datos");
    const datos = await respuesta.json();
    console.log(datos);
  } catch (error) {
    console.log("Falló:", error);
  }
}
```

- `async` delante de la función permite usar `await` dentro.
- `await` **espera** a que la promesa termine y devuelve su valor, como si fuera código normal.
- Los errores se capturan con el `try/catch` de siempre.

### Esperar varias cosas a la vez
```
const [usuarios, cursos] = await Promise.all([
  fetch("/usuarios").then(r => r.json()),
  fetch("/cursos").then(r => r.json()),
]);
```

`Promise.all` lanza las dos descargas a la vez y espera a que terminen ambas: es más rápido que esperarlas una detrás de otra.

### Crear una pausa
```
const esperar = ms => new Promise(ok => setTimeout(ok, ms));
await esperar(500);
```

### Recuerda
Una función `async` **siempre devuelve una promesa**. Si llamas a `cargar()` sin `await`, el código siguiente no espera a que termine.
?? ¿En qué orden se muestra esto?
```
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
```
- A, B, C
+ A, C, B
- B, A, C
= Correcto: el callback se ejecuta cuando el resto ya ha terminado, aunque el tiempo sea 0.
?? ¿Qué hace `await`?
+ Espera a que termine una promesa y devuelve su valor
- Detiene todo el navegador
- Repite una función
= Exacto.
?? ¿Qué devuelve siempre una función `async`?
- undefined
+ Una promesa
- Un número
= Bien.
[ordenar] Ordena los pasos para cargar datos de internet.
1) Llamar a `fetch(url)`
2) Esperar la respuesta con `await`
3) Convertirla con `await respuesta.json()`
4) Usar los datos
[huecos] Completa la función para poder esperar dentro de ella.
[[async]] function cargar() {
  const r = [[await]] fetch(url);
}
[vf]
V: Promise.all espera a varias promesas a la vez. // Y termina cuando se cumplen todas.
F: Sin async se puede usar await en cualquier función normal. // await solo funciona dentro de funciones async (o en módulos).
