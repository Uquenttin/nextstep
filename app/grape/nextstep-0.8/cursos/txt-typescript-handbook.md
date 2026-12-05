---
parte: 8
id: txt-typescript-handbook
t: TypeScript con el Handbook oficial
autor: Microsoft (TypeScript Handbook)
autorUrl: https://github.com/microsoft/TypeScript-Website
autorRed: GitHub
lic: CC BY 4.0
fuente: https://www.typescriptlang.org/docs/handbook/intro.html
fuenteT: TypeScript Handbook (adaptado y traducido por NextStep)
cat: Programación
sub: TypeScript
nivel: Intermedio
desc: Aprende TypeScript siguiendo el Handbook oficial, adaptado al español: tipos básicos, inferencia, funciones, objetos e interfaces, uniones y estrechamiento, genéricos y clases. Necesitas saber algo de JavaScript.
temas: Tipos básicos; Inferencia; Funciones; Interfaces; Uniones; Genéricos; Clases
---
# Fase: Lo básico
## Lección: Qué añade TypeScript a JavaScript {tema=no}
TypeScript es **JavaScript con tipos**. Escribes JavaScript normal, añades anotaciones de tipo y el **compilador** (`tsc`) revisa el código **antes de ejecutarlo**. Después genera JavaScript corriente: los tipos desaparecen.

### El problema que resuelve
```ts
const usuario = { nombre: "Ana", edad: 30 };
usuario.ubicacion; // error en TypeScript: la propiedad no existe
```
En JavaScript esto daría `undefined` sin avisar. TypeScript detecta errores de escritura, llamadas con argumentos equivocados o funciones que pueden devolver `undefined`.

### Tipos primitivos
- `string`, `number`, `boolean`
- `null` y `undefined`
- arrays: `number[]` o `Array<number>`
- `any` desactiva la comprobación: evítalo.

### Anotar y dejar inferir
```ts
let mensaje: string = "hola"; // anotado
let total = 10;                // inferido como number
```
Casi siempre puedes dejar que TypeScript **infiera** el tipo; anota sobre todo los parámetros de las funciones.

### Modo estricto
Con `"strict": true` en `tsconfig.json`, TypeScript es más exigente, por ejemplo obliga a tratar los posibles `null`. El Handbook recomienda activarlo en proyectos nuevos.
?? ¿Qué pasa con los tipos al compilar a JavaScript?
+ Desaparecen: el JavaScript resultante no los lleva
- Se convierten en comentarios obligatorios
- Se comprueban mientras se ejecuta
= Correcto: la comprobación es solo en compilación.
?? ¿Qué tipo infiere TypeScript en `let total = 10`?
+ number
- any
- string
= Exacto.
?? ¿Por qué conviene evitar `any`?
+ Porque desactiva la comprobación de tipos
- Porque es más lento
- Porque no compila
= Bien.
[huecos] Anota el tipo de un array de números.
let notas: [[number[]|Array<number>]] = [7, 8, 9];

## Lección: Funciones {tema=no}
### Parámetros y retorno
```ts
function saludar(nombre: string): string {
  return "Hola, " + nombre;
}
saludar(42); // error: number no es string
```
El tipo de retorno se puede inferir, pero escribirlo documenta la intención.

### Opcionales y por defecto
```ts
function potencia(base: number, exp: number = 2) { return base ** exp; }
function log(msg: string, nivel?: string) { /* nivel puede ser undefined */ }
```

### Funciones como valores
```ts
const sumar: (a: number, b: number) => number = (a, b) => a + b;
```
En las funciones anónimas que se pasan como argumento, TypeScript **infiere los parámetros por el contexto**: en `["a","b"].map(s => s.toUpperCase())`, `s` es `string`.

### void
Una función que no devuelve nada tiene retorno `void`.
?? ¿Qué indica `nivel?: string`?
+ Que el parámetro es opcional y puede ser undefined
- Que es obligatorio
- Que es un número
= Correcto.
?? En `["a","b"].map(s => s.length)`, ¿qué tipo tiene `s`?
+ string, inferido por el contexto
- any
- number
= Exacto.
[huecos] Completa la firma de una función que recibe un número y no devuelve nada.
function imprimir(n: [[number]]): [[void]] { console.log(n); }
[vf]
V: Un parámetro con valor por defecto se puede omitir al llamar. // Toma el valor por defecto.
F: TypeScript no puede inferir el tipo de retorno de una función. // Sí puede, aunque anotarlo ayuda.
?? ¿Qué tipo de retorno tiene una función que no devuelve nada?
+ void
- null
- never
= Correcto.

# Fase: Dar forma a los datos
## Lección: Objetos, interfaces y alias {tema=no}
### Tipos de objeto
```ts
function mostrar(p: { x: number; y: number }) { ... }
```

### interface y type
```ts
interface Punto { x: number; y: number; }
type Id = string | number;
```
- Una **interface** describe la forma de un objeto y se puede **ampliar** (`extends`) o reabrir.
- Un **alias** (`type`) puede nombrar cualquier tipo, incluidas uniones.

### Propiedades opcionales y de solo lectura
```ts
interface Usuario {
  readonly id: number;
  nombre: string;
  correo?: string;
}
```
`readonly` impide reasignar la propiedad; `?` la hace opcional.

### Tipado estructural
TypeScript compara **formas**, no nombres: cualquier objeto con `x` e `y` numéricos sirve donde se pide un `Punto`.
?? ¿Qué puede nombrar un `type` que una interface no?
+ Una unión como string | number
- Un objeto
- Una función
= Correcto.
?? ¿Qué hace `readonly`?
+ Impide reasignar la propiedad
- La hace opcional
- La oculta
= Exacto.
?? Un objeto `{x: 1, y: 2, z: 3}` se pasa donde se espera `Punto`. ¿Por qué puede valer?
+ Porque TypeScript compara la forma: tiene x e y
- Porque se llama Punto
- Nunca vale
= Bien: es tipado estructural (con un literal directo avisaría de la propiedad extra).
[unir] Relaciona.
interface => forma de un objeto ampliable
type => nombre para cualquier tipo
? => propiedad opcional
readonly => propiedad que no se reasigna

## Lección: Uniones y estrechamiento {tema=no}
### Tipos unión
```ts
function formatear(id: string | number) { ... }
```
Dentro solo puedes usar lo que tengan **todos** los miembros. Para lo demás hay que **estrechar** (*narrowing*).

### Formas de estrechar
```ts
if (typeof id === "string") { id.toUpperCase(); } // aquí id es string
else { id.toFixed(2); }                           // aquí id es number
```
- `typeof` para primitivos.
- `Array.isArray(x)`.
- `"propiedad" in objeto`.
- `instanceof` para clases.
- Comprobar `null`: `if (x) ...` o `x !== null`.

### Uniones discriminadas
```ts
type Forma =
  | { tipo: "circulo"; radio: number }
  | { tipo: "cuadrado"; lado: number };
function area(f: Forma) {
  switch (f.tipo) {
    case "circulo": return Math.PI * f.radio ** 2;
    case "cuadrado": return f.lado ** 2;
  }
}
```
La propiedad común `tipo` permite a TypeScript saber qué forma es en cada caso.

### Tipos literales
`"izquierda" | "derecha"` solo admite esos textos exactos.
?? Con `x: string | number`, ¿qué estrecha a string?
+ typeof x === "string"
- x instanceof String
- Array.isArray(x)
= Correcto.
?? ¿Qué hace posible la unión discriminada?
+ Una propiedad común con un literal distinto en cada miembro
- Que todos los miembros sean iguales
- Usar any
= Exacto.
[huecos] Declara un tipo que solo admita "si" o "no".
type Respuesta = "si" | [["no"]];
[vf]
V: En una unión solo puedes usar directamente lo común a todos sus miembros. // El resto exige estrechar.
F: `instanceof` sirve para distinguir string de number. // Para primitivos se usa typeof.

# Fase: Reutilizar
## Lección: Genéricos {tema=no}
Los **genéricos** permiten escribir código que funciona con **varios tipos** sin perder la información de cuál es.

### Una función genérica
```ts
function primero<T>(lista: T[]): T | undefined {
  return lista[0];
}
const n = primero([1, 2, 3]);    // number | undefined
const s = primero(["a", "b"]);   // string | undefined
```
`T` es un **parámetro de tipo**: TypeScript lo deduce de los argumentos.

### Restricciones
```ts
function longitud<T extends { length: number }>(x: T) { return x.length; }
```
`extends` exige que `T` tenga lo que necesitas.

### Tipos genéricos
```ts
interface Caja<T> { contenido: T; }
const c: Caja<string> = { contenido: "hola" };
```
`Array<T>`, `Promise<T>` y `Map<K, V>` son genéricos de la librería estándar.
?? ¿Qué devuelve `primero(["a","b"])`?
+ string | undefined
- any
- T
= Correcto.
?? ¿Para qué sirve `T extends { length: number }`?
+ Para exigir que el tipo tenga la propiedad length
- Para heredar de una clase
- Para que T sea siempre un número
= Exacto.
[huecos] Declara una interface genérica Par con dos propiedades del mismo tipo.
interface Par<[[T]]> { a: T; b: T; }

## Lección: Clases {tema=no}
```ts
class Cuenta {
  private saldo = 0;
  constructor(public titular: string) {}
  ingresar(cantidad: number): void {
    if (cantidad <= 0) throw new Error("Cantidad no válida");
    this.saldo += cantidad;
  }
  get total() { return this.saldo; }
}
```
### Modificadores
- `public` (por defecto): accesible desde fuera.
- `private`: solo dentro de la clase (comprobado por TypeScript; para privacidad real en ejecución, `#saldo`).
- `protected`: la clase y sus subclases.
- `readonly`: no se reasigna tras el constructor.

### Parámetros de propiedad
`constructor(public titular: string)` declara y asigna la propiedad a la vez.

### implements y abstract
Una clase puede `implements` una interface para garantizar su forma. Una clase `abstract` no se instancia y define métodos que las subclases deben implementar.
?? ¿Qué diferencia `private` de `#campo`?
+ private lo comprueba TypeScript; #campo es privado también en ejecución
- Ninguna
- #campo es público
= Correcto.
?? ¿Qué hace `constructor(public titular: string)`?
+ Declara la propiedad titular y la asigna
- Crea un método
- Nada, es un error
= Exacto.
[unir] Relaciona.
private => solo dentro de la clase
protected => clase y subclases
abstract => no se puede instanciar
implements => cumple una interface
[huecos] Completa la clase para que saldo solo sea accesible dentro de ella.
class Cuenta { [[private]] saldo = 0; }
?? ¿Qué hace una clase con `implements Figura`?
+ Garantiza que tiene la forma que pide la interface Figura
- Hereda el código de Figura
- Hace la clase abstracta
= Correcto: implements solo comprueba la forma.
