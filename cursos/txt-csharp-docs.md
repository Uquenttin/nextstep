---
parte: 8
id: txt-csharp-docs
t: C# con la documentación de Microsoft
autor: Microsoft (.NET docs)
autorUrl: https://github.com/dotnet/docs
autorRed: GitHub
lic: CC BY 4.0
fuente: https://learn.microsoft.com/es-es/dotnet/csharp/
fuenteT: Documentación de C# de Microsoft (adaptado por NextStep)
cat: Programación
sub: C#
nivel: Principiante
desc: Aprende C# siguiendo la documentación oficial de .NET, adaptada: tipos y variables, control de flujo, métodos, clases y registros, colecciones con LINQ, nulabilidad y programación asíncrona con async/await.
temas: Tipos; Control de flujo; Métodos; Clases; Records; LINQ; Null; async/await
---
# Fase: Fundamentos
## Lección: Tu primer programa y los tipos {tema=no}
Con las **instrucciones de nivel superior** de C# moderno, un programa puede ser una línea:
```csharp
Console.WriteLine("Hola, NextStep");
```
### Variables y tipos
C# tiene **tipado estático**: cada variable tiene un tipo fijo.
```csharp
int edad = 30;
double precio = 9.99;
bool activo = true;
string nombre = "Ana";
var total = 10; // el compilador infiere int
```
- **Tipos de valor** (`int`, `double`, `bool`, `struct`): guardan el dato directamente.
- **Tipos de referencia** (`string`, clases, arrays): guardan una referencia al objeto.

### Cadenas
La **interpolación** mete valores en un texto: `$"Hola, {nombre}. Tienes {edad} años"`.
?? ¿Qué hace `var total = 10;`?
+ Declara total como int inferido
- Declara una variable sin tipo
- Da error
= Correcto: sigue siendo tipado estático.
?? ¿Qué tipo es string?
+ Un tipo de referencia
- Un tipo de valor
- Un número
= Exacto.
[huecos] Completa la interpolación.
Console.WriteLine([[$]]"Hola, {nombre}");

## Lección: Control de flujo y métodos {tema=no}
```csharp
for (int i = 0; i < 3; i++) Console.WriteLine(i);
foreach (var n in new[] { 1, 2, 3 }) Console.WriteLine(n);
while (x > 0) x--;
```
### switch moderno
Las **expresiones switch** devuelven un valor:
```csharp
string Nivel(int nota) => nota switch {
    >= 9 => "Sobresaliente",
    >= 5 => "Aprobado",
    _ => "Suspenso"
};
```
### Métodos
```csharp
static int Sumar(int a, int b) => a + b;
static void Saludar(string nombre = "mundo") => Console.WriteLine($"Hola, {nombre}");
```
Los parámetros pueden tener **valor por defecto** y pasarse **por nombre**: `Saludar(nombre: "Ana")`.
?? ¿Qué representa `_` en una expresión switch?
+ Cualquier otro caso
- Un error
- El primer caso
= Correcto: es el descarte.
?? ¿Qué devuelve un método void?
+ Nada
- null
- 0
= Exacto.
[huecos] Recorre una lista con el bucle adecuado.
[[foreach]] (var n in numeros) Console.WriteLine(n);
[vf]
V: Un parámetro con valor por defecto se puede omitir al llamar al método. // Toma el valor por defecto.
F: En C# solo existe el bucle for. // También foreach, while y do.

# Fase: Objetos y datos
## Lección: Clases, propiedades y records {tema=no}
```csharp
public class Cuenta
{
    public string Titular { get; }
    public decimal Saldo { get; private set; }
    public Cuenta(string titular) => Titular = titular;
    public void Ingresar(decimal cantidad)
    {
        if (cantidad <= 0) throw new ArgumentException("Cantidad no válida");
        Saldo += cantidad;
    }
}
```
- Las **propiedades** (`get`/`set`) controlan el acceso a los datos.
- `private set` permite cambiar el valor solo desde dentro: **encapsulación**.
- Usa `decimal` para dinero: evita errores de redondeo de `double`.

### records
Un **record** es ideal para datos inmutables y compara por valor:
```csharp
public record Punto(int X, int Y);
var a = new Punto(1, 2); var b = new Punto(1, 2);
Console.WriteLine(a == b); // True
```
?? ¿Qué tipo conviene para cantidades de dinero?
+ decimal
- double
- float
= Correcto.
?? ¿Cómo compara un record dos instancias?
+ Por el valor de sus datos
- Por su posición en memoria
- No se pueden comparar
= Exacto.
[vf]
V: Con `private set` la propiedad solo se cambia desde dentro de la clase. // Encapsulación.
F: Dos objetos de una clase normal con los mismos datos son iguales con ==. // Las clases comparan por referencia salvo que se redefina.

## Lección: Colecciones y LINQ {tema=no}
```csharp
var notas = new List<int> { 7, 4, 9, 5 };
var edades = new Dictionary<string, int> { ["Ana"] = 30 };
```
**LINQ** permite consultar colecciones con un estilo declarativo:
```csharp
var aprobados = notas.Where(n => n >= 5).OrderBy(n => n).ToList();
double media = notas.Average();
bool hayDiez = notas.Any(n => n == 10);
```
- `Where` filtra, `Select` transforma, `OrderBy` ordena, `First`/`FirstOrDefault` toman uno.
- Las consultas son **diferidas**: no se ejecutan hasta que recorres el resultado o llamas a `ToList()`.
?? ¿Qué método de LINQ filtra elementos?
+ Where
- Select
- OrderBy
= Correcto.
?? ¿Cuándo se ejecuta una consulta LINQ diferida?
+ Al recorrerla o al llamar a ToList()
- Al escribirla
- Nunca
= Exacto.
[unir] Relaciona cada método con lo que hace.
Select => transforma cada elemento
OrderBy => ordena
Any => comprueba si alguno cumple
Average => calcula la media
[huecos] Transforma cada nota en su doble.
var dobles = notas.[[Select]](n => n * 2);

## Lección: Null y async/await {tema=no}
### Nulabilidad
Con los **tipos de referencia anulables** activados, `string?` indica que puede ser null y el compilador avisa si no lo compruebas.
```csharp
string? correo = BuscarCorreo();
int largo = correo?.Length ?? 0;
```
- `?.` accede solo si no es null.
- `??` da un valor por defecto.

### Programación asíncrona
Las operaciones lentas (red, disco) se esperan sin bloquear con **async/await**:
```csharp
static async Task<string> DescargarAsync(string url)
{
    using var http = new HttpClient();
    return await http.GetStringAsync(url);
}
```
Un método `async` devuelve `Task` o `Task<T>`; `await` libera el hilo mientras espera.
?? ¿Qué devuelve `correo?.Length ?? 0` si correo es null?
+ 0
- null
- Un error
= Correcto.
?? ¿Qué tipo devuelve un método async que produce un string?
+ Task<string>
- string
- void
= Exacto.
[huecos] Espera el resultado sin bloquear.
var texto = [[await]] http.GetStringAsync(url);
[vf]
V: `?.` solo accede al miembro si el objeto no es null. // Si es null, devuelve null.
F: await bloquea el hilo hasta que termina la tarea. // Lo libera mientras espera.
