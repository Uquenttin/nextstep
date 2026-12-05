---
parte: 8
id: txt-swift-book
t: Swift con «The Swift Programming Language»
autor: Apple y la comunidad de Swift
autorUrl: https://github.com/swiftlang/swift-book
autorRed: GitHub
lic: Apache 2.0
fuente: https://docs.swift.org/swift-book/
fuenteT: The Swift Programming Language (adaptado y traducido por NextStep)
cat: Programación
sub: Swift
nivel: Principiante
desc: El lenguaje de las apps de Apple, explicado a partir del libro oficial de Swift: constantes y variables, opcionales, control de flujo, funciones y closures, structs y clases, enums, protocolos y concurrencia con async/await.
temas: let y var; Opcionales; Control de flujo; Closures; Structs y clases; Enums; Protocolos; async/await
---
# Fase: Fundamentos
## Lección: Constantes, variables y opcionales {tema=no}
```swift
let nombre = "Ana"   // constante
var edad = 30        // variable
edad += 1
let precio: Double = 9.99
print("Hola, \(nombre). Tienes \(edad) años")
```
- **let** declara constantes y **var** variables. Swift recomienda usar `let` siempre que se pueda.
- Swift **infiere** el tipo, pero puedes anotarlo.
- La interpolación usa `\(expresión)`.

### Opcionales
Un **opcional** (`String?`) puede tener valor o ser `nil`. Para usarlo hay que **desenvolverlo**:
```swift
let entrada = "42"
if let n = Int(entrada) { print(n + 1) } else { print("No es un número") }
guard let usuario = buscar() else { return }
let apodo = apodoOpcional ?? "Sin apodo"
```
Forzar con `!` falla si es nil: evítalo.
?? ¿Qué palabra declara una constante en Swift?
+ let
- var
- const
= Correcto.
?? ¿Qué devuelve `Int("hola")`?
+ nil, porque la conversión puede fallar
- 0
- Un error de compilación
= Exacto: devuelve un Int?.
[huecos] Desenvuelve el opcional de forma segura.
if [[let]] n = Int(texto) { print(n) }

## Lección: Control de flujo, funciones y closures {tema=no}
```swift
for i in 1...3 { print(i) }
switch nota {
case 9...10: print("Sobresaliente")
case 5..<9: print("Aprobado")
default: print("Suspenso")
}
```
El **switch** de Swift debe ser **exhaustivo** y no necesita `break`.

### Funciones
```swift
func saludar(_ nombre: String, con saludo: String = "Hola") -> String {
    "\(saludo), \(nombre)"
}
saludar("Luis", con: "Buenas")
```
Las **etiquetas de argumento** (`con`) hacen las llamadas legibles; `_` las omite.

### Closures
Funciones anónimas que se pasan como valores:
```swift
let dobles = [1, 2, 3].map { $0 * 2 }
let ordenados = nombres.sorted { $0 < $1 }
```
?? ¿Qué rango incluye el 10: `1...10` o `1..<10`?
+ 1...10
- 1..<10
- Ninguno
= Correcto: ..< excluye el final.
?? ¿Qué significa `$0` dentro de un closure?
+ El primer argumento
- El índice
- El valor de retorno
= Exacto.
[vf]
V: El switch de Swift tiene que cubrir todos los casos. // Por eso suele llevar default.
F: En Swift hay que poner break al final de cada case. // No hace falta.

# Fase: Tipos
## Lección: Structs, clases y enums {tema=no}
- Un **struct** es un **tipo de valor**: al asignarlo se copia. Swift recomienda structs por defecto.
- Una **class** es un **tipo de referencia**: varias variables comparten el mismo objeto; admite herencia.
```swift
struct Punto { var x = 0, y = 0 }
var a = Punto(); var b = a; b.x = 5   // a.x sigue siendo 0
```
### Enums con datos
```swift
enum Resultado {
    case exito(String)
    case fallo(codigo: Int)
}
switch r {
case .exito(let msj): print(msj)
case .fallo(let c): print("Error \(c)")
}
```
Los **valores asociados** permiten que cada caso lleve sus propios datos.
?? Asignas un struct a otra variable y lo cambias. ¿Qué le pasa al original?
+ Nada: se copió
- También cambia
- Se borra
= Correcto: es un tipo de valor.
?? ¿Qué tipo admite herencia?
+ class
- struct
- enum
= Exacto.
[unir] Relaciona.
struct => tipo de valor que se copia
class => tipo de referencia con herencia
enum => conjunto de casos posibles
valor asociado => datos que lleva un caso

## Lección: Protocolos y concurrencia {tema=no}
Un **protocolo** define requisitos que un tipo debe cumplir:
```swift
protocol Describible { var descripcion: String { get } }
struct Libro: Describible { let titulo: String; var descripcion: String { "Libro: \(titulo)" } }
```
Con **extensiones** se añaden métodos a tipos existentes, incluso implementaciones por defecto de un protocolo.

### async/await y actores
```swift
func cargar() async throws -> Data {
    let (datos, _) = try await URLSession.shared.data(from: url)
    return datos
}
```
- `async` marca funciones que pueden suspenderse; `await` espera su resultado.
- `throws`/`try` gestionan errores.
- Un **actor** protege su estado de accesos simultáneos (evita **condiciones de carrera**).
?? ¿Qué define un protocolo?
+ Requisitos que un tipo debe cumplir
- Una clase base con código
- Una variable global
= Correcto.
?? ¿Para qué sirve un actor?
+ Proteger su estado de accesos simultáneos
- Dibujar la interfaz
- Guardar en disco
= Exacto.
[huecos] Llama a una función que es async y puede lanzar errores.
let d = [[try await]] cargar()
