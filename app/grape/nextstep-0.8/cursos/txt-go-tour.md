---
parte: 8
id: txt-go-tour
t: Go con el Tour oficial
autor: The Go Authors (A Tour of Go)
autorUrl: https://go.dev/tour/
autorRed: su web
lic: BSD-3-Clause
fuente: https://go.dev/tour/
fuenteT: A Tour of Go (adaptado y traducido por NextStep)
cat: Programación
sub: Go
nivel: Principiante
desc: Aprende Go siguiendo el recorrido oficial «A Tour of Go», adaptado al español: paquetes y funciones, variables, bucles, slices y mapas, structs y métodos, interfaces, errores y concurrencia con goroutines y canales.
temas: Paquetes; Variables; Control de flujo; Slices; Mapas; Métodos; Interfaces; Goroutines
---
# Fase: Lo básico
## Lección: Paquetes, funciones y variables {tema=no}
Todo programa Go empieza en el paquete `main`, en la función `main`:
```go
package main

import "fmt"

func main() {
    fmt.Println("Hola, mundo")
}
```
### Exportar
Un nombre que empieza por **mayúscula** se exporta (se usa desde otros paquetes): `fmt.Println`. En minúscula es privado del paquete.

### Funciones
El tipo va **después** del nombre, y una función puede devolver **varios valores**:
```go
func dividir(a, b int) (int, int) {
    return a / b, a % b
}
c, r := dividir(7, 2)
```
### Variables
```go
var edad int = 30
nombre := "Ana" // declaración corta, solo dentro de funciones
```
Las variables sin valor reciben su **valor cero**: `0`, `false`, `""` o `nil`.

### Tipos básicos
`int`, `float64`, `bool`, `string`, `byte`, `rune` (un carácter Unicode). Go **no convierte solo**: `float64(n)` hay que escribirlo.
?? ¿Cuándo se exporta un nombre en Go?
+ Cuando empieza por mayúscula
- Cuando lleva la palabra export
- Siempre
= Correcto.
?? ¿Qué valor tiene `var x int` sin inicializar?
+ 0
- nil
- Error de compilación
= Exacto: el valor cero.
?? ¿Dónde se puede usar `:=`?
+ Solo dentro de funciones
- En cualquier parte
- Solo en el paquete main
= Bien.
[huecos] Completa la función que devuelve dos enteros.
func swap(a, b int) ([[int, int]]) { return b, a }

## Lección: Control de flujo {tema=no}
### for, el único bucle
```go
for i := 0; i < 5; i++ { ... }
for suma < 1000 { ... }       // como un while
for { ... }                   // infinito
```
### if con inicialización
```go
if v := calcular(); v > 10 {
    fmt.Println(v)
}
```
`v` solo existe dentro del `if` y su `else`.

### switch
No necesita `break`: solo se ejecuta el caso que coincide. Un `switch` sin condición equivale a una cadena de `if`.

### defer
`defer` aplaza una llamada hasta que la función termina. Se usa para cerrar archivos o liberar recursos: `defer f.Close()`. Varios `defer` se ejecutan en orden **inverso**.
?? ¿Cuántos tipos de bucle tiene Go?
+ Uno: for
- Tres: for, while y do
- Dos: for y while
= Correcto.
?? Dos defer seguidos, A y luego B. ¿En qué orden se ejecutan?
+ Primero B y después A
- Primero A y después B
- A la vez
= Exacto: en pila.
[vf]
V: En un switch de Go no hace falta escribir break. // Solo se ejecuta el caso que coincide.
F: La variable declarada en `if v := ...` existe después del if. // Solo dentro del if y su else.
?? ¿Cómo se escribe un bucle infinito en Go?
+ for { }
- while true { }
- loop { }
= Exacto: for sin condición.

# Fase: Datos
## Lección: Arrays, slices y mapas {tema=no}
### Slices
Un **array** tiene tamaño fijo (`[3]int`). En la práctica se usan **slices**, vistas dinámicas sobre un array:
```go
s := []int{1, 2, 3}
s = append(s, 4)
parte := s[1:3] // elementos 1 y 2
len(s), cap(s)
```
Un slice **comparte** el array de debajo: modificar `parte[0]` cambia `s[1]`.

### make y range
```go
m := make([]string, 0, 10)
for i, v := range s { fmt.Println(i, v) }
```
### Mapas
```go
edades := map[string]int{"Ana": 30}
edades["Luis"] = 25
v, ok := edades["Eva"] // ok es false si no existe
delete(edades, "Ana")
```
?? ¿Qué hace `append(s, 4)`?
+ Devuelve un slice con 4 añadido al final
- Modifica un array de tamaño fijo
- Borra el último elemento
= Correcto: hay que guardar el resultado.
?? En `v, ok := m["x"]`, ¿qué indica ok?
+ Si la clave existe
- Si el valor es positivo
- Si el mapa está vacío
= Exacto.
[unir] Relaciona.
len(s) => número de elementos
cap(s) => capacidad del array de debajo
delete(m, k) => borra una clave
range => recorre índices y valores
[huecos] Crea un slice vacío de strings con capacidad 10.
m := [[make]]([]string, 0, 10)

## Lección: Structs, métodos e interfaces {tema=no}
### Structs y métodos
```go
type Rect struct { Ancho, Alto float64 }

func (r Rect) Area() float64 { return r.Ancho * r.Alto }
func (r *Rect) Escalar(f float64) { r.Ancho *= f; r.Alto *= f }
```
Un método con **receptor puntero** (`*Rect`) puede modificar el valor; con receptor valor trabaja sobre una copia.

### Interfaces implícitas
```go
type Figura interface { Area() float64 }
```
`Rect` implementa `Figura` **sin declararlo**: basta con tener el método `Area`. Así se desacoplan los paquetes.

### Errores
Las funciones devuelven `error` como último valor:
```go
f, err := os.Open("datos.txt")
if err != nil { return err }
```
?? ¿Cómo declara un tipo que implementa una interface?
+ No lo declara: basta con tener sus métodos
- Con la palabra implements
- Heredando de la interface
= Correcto.
?? ¿Qué receptor usas para que un método modifique el struct?
+ Un puntero, como (r *Rect)
- Un valor, como (r Rect)
- Da igual
= Exacto.
[huecos] Completa la comprobación de error.
if err [[!=]] nil { return err }

# Fase: Concurrencia
## Lección: Goroutines y canales {tema=no}
### Goroutines
`go f(x)` ejecuta `f` en una **goroutine**, un hilo ligero gestionado por Go.

### Canales
```go
ch := make(chan int)
go func() { ch <- 42 }()
v := <-ch
```
Enviar y recibir **esperan** hasta que el otro lado está listo, lo que sincroniza las goroutines. Un canal con búfer (`make(chan int, 10)`) solo bloquea al llenarse.

### range y close
El emisor puede `close(ch)`; el receptor recorre con `for v := range ch` hasta el cierre.

### select
Espera a varios canales a la vez y atiende el primero que esté listo.

### sync.Mutex
Si varias goroutines tocan los mismos datos, `sync.Mutex` (`Lock`/`Unlock`) evita **condiciones de carrera**. El lema de Go: *no comuniques compartiendo memoria; comparte memoria comunicando*.
?? ¿Qué hace `go f()`?
+ Ejecuta f en una goroutine concurrente
- Compila f
- Llama a f y espera
= Correcto.
?? ¿Qué pasa al enviar a un canal sin búfer si nadie recibe?
+ El envío espera hasta que alguien reciba
- Se pierde el valor
- Da error de compilación
= Exacto.
[unir] Relaciona.
chan => comunica goroutines
select => espera a varios canales
close => indica que no habrá más envíos
Mutex => protege datos compartidos
