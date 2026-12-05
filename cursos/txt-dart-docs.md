---
parte: 8
id: txt-dart-docs
t: Dart con la documentación oficial
autor: Equipo de Dart (Google)
autorUrl: https://dart.dev
autorRed: su web
lic: CC BY 4.0
fuente: https://dart.dev/language
fuenteT: Documentación del lenguaje Dart (adaptado y traducido por NextStep)
cat: Programación
sub: Dart
nivel: Principiante
desc: El lenguaje de Flutter, explicado a partir de la guía oficial de dart.dev: variables y seguridad ante null, funciones, colecciones, clases y mixins, y asincronía con Future y Stream.
temas: Variables; Null safety; Funciones; Colecciones; Clases; Mixins; Future; Stream
---
# Fase: El lenguaje
## Lección: Variables y seguridad ante null {tema=no}
```dart
void main() {
  var nombre = 'Ana';      // String inferido
  int edad = 30;
  final hoy = DateTime.now(); // se asigna una vez
  const pi = 3.1416;          // constante en compilación
  print('Hola, $nombre. Tienes $edad años');
}
```
- **final**: se asigna una sola vez, en ejecución.
- **const**: valor conocido al compilar.
- La **interpolación** usa `$variable` o `${expresión}`.

### Sound null safety
En Dart, un tipo **no admite null** salvo que lo digas con `?`:
```dart
String? apodo;           // puede ser null
int largo = apodo?.length ?? 0;
```
El operador `!` afirma que no es null: si te equivocas, falla en ejecución. Úsalo poco.
?? ¿Qué diferencia hay entre final y const?
+ const se conoce al compilar; final se asigna una vez en ejecución
- Ninguna
- final es más rápido
= Correcto.
?? ¿Qué indica `String?`?
+ Que la variable puede ser null
- Que es opcional en una función
- Que es un String vacío
= Exacto.
[huecos] Interpola la expresión entera.
print('Total: [[${]]a + b}');

## Lección: Funciones y colecciones {tema=no}
```dart
int sumar(int a, int b) => a + b;
void saludar({required String nombre, String saludo = 'Hola'}) {
  print('$saludo, $nombre');
}
saludar(nombre: 'Luis');
```
- **Parámetros con nombre** entre llaves; `required` los hace obligatorios.
- Las funciones son objetos: se pasan como argumentos.

### Colecciones
```dart
var lista = [1, 2, 3];
var conjunto = {'a', 'b'};
var mapa = {'Ana': 30, 'Luis': 25};
var dobles = lista.map((n) => n * 2).toList();
var pares = [for (var n in lista) if (n.isEven) n];
```
Los **collection if/for** construyen listas de forma declarativa.
?? ¿Cómo se declaran parámetros con nombre?
+ Entre llaves en la firma de la función
- Entre corchetes
- Con la palabra named
= Correcto.
?? ¿Qué devuelve `[for (var n in [1,2,3,4]) if (n.isEven) n]`?
+ [2, 4]
- [1, 3]
- [true, false]
= Exacto.
[unir] Relaciona cada literal con su colección.
[1, 2] => List
{'a', 'b'} => Set
{'a': 1} => Map

# Fase: Objetos y asincronía
## Lección: Clases y mixins {tema=no}
```dart
class Punto {
  final double x, y;
  const Punto(this.x, this.y);
  double distancia() => sqrt(x * x + y * y);
}
```
- `this.x` en el constructor asigna el campo directamente.
- Un **constructor const** permite crear objetos constantes.

### Herencia, interfaces y mixins
- `extends`: hereda de una clase.
- `implements`: cumple la interfaz de otra clase (toda clase define una interfaz).
- **mixin**: reutiliza código en varias clases sin herencia múltiple.
```dart
mixin Nadador { void nadar() => print('Nadando'); }
class Pato extends Ave with Nadador {}
```
?? ¿Para qué sirve un mixin?
+ Reutilizar código en varias clases sin herencia múltiple
- Crear una interfaz vacía
- Hacer la clase privada
= Correcto.
?? ¿Qué hace `this.x` en un constructor?
+ Asigna el parámetro al campo x
- Crea una variable local
- Lee x
= Exacto.
[vf]
V: En Dart toda clase define implícitamente una interfaz. // Por eso puedes usar implements con cualquier clase.
F: Una clase puede usar extends con dos clases a la vez. // Para eso están los mixins.

## Lección: Future, async y Stream {tema=no}
Un **Future** representa un valor que llegará más tarde (una descarga, una lectura de disco).
```dart
Future<String> cargar() async {
  final r = await http.get(Uri.parse('https://example.com'));
  return r.body;
}
```
- `async` marca la función; `await` espera sin bloquear la interfaz.
- Los errores se capturan con `try`/`catch` como en el código normal.

### Streams
Un **Stream** entrega **varios valores** a lo largo del tiempo (eventos, datos de un sensor):
```dart
await for (final n in contador()) print(n);
Stream<int> contador() async* { for (var i = 1; i <= 3; i++) { yield i; } }
```
`async*` y `yield` crean un stream.
?? ¿Qué diferencia un Stream de un Future?
+ El Stream entrega varios valores; el Future uno
- Ninguna
- El Future es síncrono
= Correcto.
?? ¿Qué palabra emite un valor en un stream con async*?
+ yield
- return
- emit
= Exacto.
[huecos] Recorre un stream esperando cada valor.
await [[for]] (final n in contador()) print(n);
[vf]
V: Los errores de un await se capturan con try/catch. // Igual que en código síncrono.
F: await bloquea la interfaz de la app mientras espera. // Espera sin bloquear.
