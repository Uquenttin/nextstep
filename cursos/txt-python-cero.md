---
img: https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Code_on_computer_monitor_%28Unsplash%29.jpg/960px-Code_on_computer_monitor_%28Unsplash%29.jpg
imgAutor: Markus Spiske
imgLic: CC0
imgFuente: https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_%28Unsplash%29.jpg
id: txt-python-cero
t: Python desde cero
cat: Programación
sub: Python
nivel: Principiante
desc: Un curso completo de Python para empezar desde cero, sin vídeos: lecciones claras con ejemplos, preguntas, ejercicios de la lección y programas que escribes y ejecutas en el editor integrado.
temas: Primer programa; Variables; Operadores; Cadenas; Condicionales; Bucles; Listas; Diccionarios; Funciones; Errores; Clases
---
# Fase: Fundamentos
## Lección: Tu primer programa {tema=entrada}
Un programa es una lista de instrucciones que el ordenador ejecuta **de arriba abajo**, una tras otra. Python es uno de los lenguajes más usados del mundo precisamente porque esas instrucciones se leen casi como frases: se usa para automatizar tareas, analizar datos, crear webs, programar robots y enseñar a programar.

La instrucción más sencilla es `print()`, que muestra algo en pantalla:

```
print("Hola, mundo")
print(2 + 3)
```

La primera línea muestra un texto y la segunda el resultado de una suma: `5`. Fíjate en los paréntesis: `print` es una **función**, y lo que va entre paréntesis es lo que le damos para que trabaje.

### Textos y números
Los textos (en programación se llaman **cadenas**) van **entre comillas**, dobles o simples. Los números no llevan comillas. La diferencia es enorme:

```
print("2 + 3")   # muestra: 2 + 3
print(2 + 3)     # muestra: 5
```

Con comillas, Python no calcula nada: copia el texto tal cual. Sin comillas, evalúa la expresión.

### Varias cosas a la vez
`print` puede recibir varios valores separados por comas. Los muestra en la misma línea, separados por un espacio:

```
print("Tengo", 15, "años")   # Tengo 15 años
```

### Comentarios
Todo lo que va detrás de `#` es un **comentario**: Python lo ignora. Sirven para explicar tu código a otras personas (y a ti dentro de un mes). Un buen comentario explica *por qué* haces algo, no repite lo que ya se ve.

### Pedir datos al usuario
La función `input()` detiene el programa, espera a que el usuario escriba algo y lo devuelve como texto:

```
nombre = input("¿Cómo te llamas? ")
print("Encantado,", nombre)
```

### Los errores no son un fracaso
Si escribes `print("Hola)` (falta una comilla), Python se detiene y muestra un **error de sintaxis** con el número de línea. Leer el mensaje de error es una habilidad clave: casi siempre dice exactamente qué ha fallado y dónde.

> **Consejo:** abre la práctica de abajo y ejecuta cada ejemplo. Cambia los textos y los números y mira qué pasa: así se aprende de verdad.
?? ¿Qué muestra `print("4 * 2")`?
- 8
+ 4 * 2
- Un error
= Correcto: entre comillas es un texto, así que se muestra tal cual.
~ fíjate en las comillas.
?? ¿Para qué sirve el símbolo `#`?
- Para multiplicar
+ Para escribir comentarios que Python ignora
- Para terminar el programa
= Eso es: lo que va detrás de # no se ejecuta.
?? ¿Qué devuelve siempre `input()`?
- Un número
+ Un texto (cadena)
- Nada
= Exacto: aunque el usuario escriba 25, input() devuelve el texto "25".
~ relee el apartado «Pedir datos al usuario».
[huecos] Completa el programa que saluda al usuario.
nombre = [[input]]("¿Cómo te llamas? ")
[[print]]("Hola,", nombre)
[exp] input() pide el dato y print() lo muestra.
[vf]
V: Python ejecuta las instrucciones de arriba abajo. // Sí, en orden, una tras otra.
F: `print("5 + 5")` muestra 10. // Muestra el texto 5 + 5, porque va entre comillas.
V: Un error de sintaxis indica la línea donde está el problema. // Por eso conviene leer el mensaje entero.

## Lección: Variables {tema=variables}
Una **variable** es un nombre que apunta a un valor. Piensa en una etiqueta pegada a una caja: la etiqueta es el nombre, y dentro de la caja está el dato.

```
edad = 15
nombre = "Lucía"
print(nombre, "tiene", edad, "años")
```

El símbolo `=` **no significa «igual»** como en matemáticas: significa «guarda el valor de la derecha en el nombre de la izquierda». Por eso esto es perfectamente válido:

```
puntos = 10
puntos = puntos + 5   # ahora puntos vale 15
```

Python primero calcula la derecha (`10 + 5`) y después lo guarda en `puntos`. Es tan habitual que existe un atajo: `puntos += 5`. También hay `-=`, `*=` y `/=`.

### Reglas para los nombres
- Pueden llevar letras, números y guion bajo, pero **no pueden empezar por número**: `nota1` sí, `1nota` no.
- No pueden tener espacios: se usa `nota_final` (estilo «serpiente», el habitual en Python).
- Python distingue mayúsculas: `Edad` y `edad` son variables distintas.
- No se pueden usar palabras reservadas como `if`, `for` o `print` (esta última se puede, pero romperías la función).

### Elige buenos nombres
`x = 1200` no dice nada; `precio_portatil = 1200` se explica solo. Un programa se lee muchas más veces de las que se escribe, así que los buenos nombres ahorran mucho tiempo.

### Tipos de datos
Cada valor tiene un **tipo**. Los cuatro básicos son:

| Tipo | Ejemplo | Para qué |
|---|---|---|
| `int` | `42` | números enteros |
| `float` | `3.14` | números con decimales (se escribe con punto) |
| `str` | `"hola"` | textos |
| `bool` | `True` / `False` | verdadero o falso |

La función `type()` te dice el tipo de un valor: `type(3.0)` devuelve `float`.

### Convertir de un tipo a otro
Como `input()` devuelve siempre texto, para hacer cuentas hay que convertir:

```
edad = int(input("¿Edad? "))
print("El año que viene tendrás", edad + 1)
```

`int()` convierte a entero, `float()` a decimal y `str()` a texto. Si intentas `int("hola")` obtendrás un `ValueError`: no se puede convertir.

### Intercambiar valores
Python permite asignar varias variables a la vez: `a, b = b, a` intercambia sus valores en una sola línea.
?? Después de `x = 4` y `x = x * 2`, ¿cuánto vale `x`?
- 4
+ 8
- Da error
= Bien: primero se calcula x * 2 = 8 y luego se guarda en x.
?? ¿Qué nombre de variable NO es válido?
- precio_total
+ 2jugadores
- jugador2
= Correcto: un nombre no puede empezar por un número.
?? ¿De qué tipo es el valor `"7"`?
- int
- float
+ str
= Sí: al ir entre comillas es un texto.
[unir] Relaciona cada valor con su tipo.
42 => int
3.5 => float
"hola" => str
True => bool
[huecos] Completa para sumar 1 a la edad que escribe el usuario.
edad = [[int]](input("¿Edad? "))
edad [[+=]] 1
[exp] int() convierte el texto en número y += suma sobre la misma variable.
[vf]
F: `Edad` y `edad` son la misma variable. // Python distingue mayúsculas y minúsculas.
V: El = de Python significa «guarda en». // No compara: asigna.

## Lección: Operadores {tema=operadores}
Python es una calculadora muy potente. Estos son los **operadores aritméticos**:

| Operador | Significado | Ejemplo | Resultado |
|---|---|---|---|
| `+` | suma | `7 + 2` | `9` |
| `-` | resta | `7 - 2` | `5` |
| `*` | multiplicación | `7 * 2` | `14` |
| `/` | división | `7 / 2` | `3.5` |
| `//` | división entera | `7 // 2` | `3` |
| `%` | resto (módulo) | `7 % 2` | `1` |
| `**` | potencia | `7 ** 2` | `49` |

La división `/` siempre devuelve un `float`, incluso `6 / 3` da `2.0`. Si quieres el cociente sin decimales usa `//`.

### El resto es más útil de lo que parece
`%` te da lo que sobra al dividir. Con él puedes saber si un número es par (`n % 2 == 0`), si es múltiplo de 5 (`n % 5 == 0`) o sacar la última cifra de un número (`1234 % 10` es `4`). Combinado con `//` sirve para convertir unidades: 135 minutos son `135 // 60` horas y `135 % 60` minutos.

### Orden de las operaciones
Python respeta la jerarquía de las matemáticas: primero potencias, luego multiplicaciones y divisiones, y al final sumas y restas. `2 + 3 * 4` da `14`, no `20`. Usa paréntesis cuando quieras otro orden o simplemente para que se lea mejor: `(2 + 3) * 4`.

### Operadores de comparación
Comparan dos valores y devuelven `True` o `False`:

```
print(5 > 3)     # True
print(5 == 3)    # False
print(5 != 3)    # True (distinto)
print(4 <= 4)    # True
```

Ojo: `=` asigna y `==` compara. Confundirlos es uno de los errores más comunes al empezar.

### Operadores lógicos
`and`, `or` y `not` combinan condiciones:
- `a and b` es verdadero solo si **las dos** lo son.
- `a or b` es verdadero si **al menos una** lo es.
- `not a` le da la vuelta.

```
edad = 16
print(edad >= 12 and edad < 18)   # True: es adolescente
```

Python incluso permite encadenar comparaciones: `12 <= edad < 18` significa lo mismo.

### Redondear
`round(3.14159, 2)` da `3.14`. `abs(-7)` da `7` (valor absoluto). `max(3, 9, 4)` y `min(3, 9, 4)` dan el mayor y el menor.
?? ¿Cuánto vale `17 % 5`?
- 3
+ 2
- 3.4
= Correcto: 17 = 5 · 3 + 2, el resto es 2.
?? ¿Qué devuelve `2 + 3 * 4`?
+ 14
- 20
- 24
= Eso es: la multiplicación va antes que la suma.
?? ¿Cuál es el resultado de `not (3 > 1)`?
- True
+ False
= Bien: 3 > 1 es True y not lo convierte en False.
[unir] Relaciona cada operación con su resultado.
`9 // 2` => 4
`9 % 2` => 1
`9 / 2` => 4.5
`9 ** 2` => 81
[huecos] Completa para saber si un número es par.
es_par = n [[%]] 2 [[==]] 0
[exp] El resto de dividir entre 2 es 0 solo en los números pares.
[vf]
V: `6 / 3` devuelve 2.0 y no 2. // La división / siempre da un float.
F: `=` y `==` hacen lo mismo. // = asigna y == compara.
V: `True or False` es True. // Basta con que una sea verdadera.

## Lección: Cadenas de texto {tema=cadenas}
Las cadenas (`str`) guardan texto. Se pueden escribir con comillas dobles o simples; si el texto lleva comillas dentro, usa las otras: `'Dijo "hola"'`.

### Unir y repetir
```
saludo = "Hola" + " " + "Ana"   # concatenar
linea = "-" * 20                # repetir: --------------------
```

No se puede sumar texto y número directamente: `"Tengo " + 15` da error. Convierte el número con `str(15)` o, mejor, usa una **f-string**.

### f-strings: la forma moderna
Pon una `f` antes de las comillas y escribe variables entre llaves:

```
nombre = "Ana"
edad = 15
print(f"{nombre} tiene {edad} años y el año que viene tendrá {edad + 1}")
```

Dentro de las llaves puedes poner cualquier expresión. Incluso puedes dar formato: `f"{3.14159:.2f}"` muestra `3.14`.

### Índices: cada letra tiene una posición
Las posiciones empiezan en **0**:

```
p = "Python"
print(p[0])    # P
print(p[5])    # n
print(p[-1])   # n  (los negativos cuentan desde el final)
```

### Trozos (slicing)
`texto[inicio:fin]` devuelve desde `inicio` hasta `fin` **sin incluirlo**:

```
p = "Python"
print(p[0:3])   # Pyt
print(p[2:])    # thon
print(p[::-1])  # nohtyP  (al revés)
```

### Métodos útiles
Los métodos se escriben con un punto detrás de la cadena:

| Método | Qué hace | Ejemplo |
|---|---|---|
| `upper()` | todo en mayúsculas | `"hola".upper()` → `HOLA` |
| `lower()` | todo en minúsculas | `"HOLA".lower()` → `hola` |
| `strip()` | quita espacios de los extremos | `"  hi ".strip()` → `hi` |
| `replace(a, b)` | cambia a por b | `"gato".replace("g","p")` → `pato` |
| `split()` | trocea en una lista | `"a b c".split()` → `['a','b','c']` |
| `count(x)` | cuántas veces aparece x | `"banana".count("a")` → `3` |

`len(texto)` da la longitud y `"la" in "hola"` comprueba si una cadena contiene otra.

### Las cadenas no se pueden modificar
`p[0] = "J"` da error: las cadenas son **inmutables**. Los métodos no cambian la original, devuelven una nueva: `p = p.upper()`.
?? Si `t = "Hola"`, ¿qué es `t[1]`?
- H
+ o
- l
= Correcto: las posiciones empiezan en 0, así que t[1] es la segunda letra.
?? ¿Qué muestra `print("ab" * 3)`?
- ab3
+ ababab
- Error
= Bien: * repite la cadena.
?? ¿Qué devuelve `"Python"[1:4]`?
+ yth
- ytho
- Pyt
= Exacto: de la posición 1 a la 3; la 4 no se incluye.
[huecos] Completa la f-string para que muestre «Ana tiene 15 años».
print([[f]]"{nombre} tiene {[[edad]]} años")
[unir] Relaciona cada expresión con su resultado.
`"hola".upper()` => HOLA
`len("hola")` => 4
`"hola"[-1]` => a
`"hola".replace("h", "c")` => cola
[vf]
F: `"Tengo " + 15` funciona sin problemas. // No se puede sumar texto y número: usa str(15) o una f-string.
V: `"la" in "hola"` devuelve True. // in comprueba si una cadena está dentro de otra.

# Fase: Decisiones y repeticiones
## Lección: Condicionales {tema=condicionales}
Hasta ahora los programas hacían siempre lo mismo. Con `if` el programa **toma decisiones**:

```
edad = int(input("¿Edad? "))
if edad >= 18:
    print("Eres mayor de edad")
else:
    print("Eres menor de edad")
```

Fíjate en dos detalles que Python exige:
1. La línea del `if` termina en **dos puntos** `:`.
2. Lo que depende del `if` va **sangrado** (4 espacios). La sangría no es decoración: indica qué instrucciones están dentro del bloque.

### Varias opciones: elif
`elif` («si no, si…») permite encadenar casos. Python los comprueba en orden y ejecuta **solo el primero** que se cumpla:

```
nota = 7.5
if nota >= 9:
    print("Sobresaliente")
elif nota >= 7:
    print("Notable")
elif nota >= 5:
    print("Aprobado")
else:
    print("Suspenso")
```

Como la nota es 7.5, la primera condición falla, la segunda se cumple y se muestra «Notable». Las siguientes ya no se comprueban. Por eso **el orden importa**: si pusieras primero `nota >= 5`, todos los aprobados saldrían como «Aprobado».

### Condiciones compuestas
Usa `and`, `or` y `not`:

```
if hora >= 8 and hora < 15:
    print("Horario de clase")
if dia == "sábado" or dia == "domingo":
    print("Fin de semana")
```

La segunda también se puede escribir `if dia in ("sábado", "domingo"):`.

### Valores que cuentan como falso
En un `if`, el número `0`, la cadena vacía `""` y la lista vacía `[]` cuentan como falso; casi todo lo demás, como verdadero. Así, `if nombre:` significa «si el usuario ha escrito algo».

### Condicionales anidados
Puedes poner un `if` dentro de otro, aumentando la sangría. Pero si anidas demasiado el código se vuelve difícil de leer: muchas veces un `and` o un `elif` lo dejan más limpio.

### Expresión condicional
Para elegir entre dos valores en una línea: `estado = "aprobado" if nota >= 5 else "suspenso"`.
?? Con `x = 10`, ¿qué se muestra?
```
if x > 5:
    print("A")
elif x > 8:
    print("B")
else:
    print("C")
```
+ A
- B
- A y B
= Correcto: solo se ejecuta la primera condición que se cumple.
?? ¿Qué indica en Python qué instrucciones están dentro de un `if`?
- Las llaves { }
+ La sangría
- El punto y coma
= Exacto: el bloque se marca con la sangría.
?? ¿Qué condición detecta un número entre 1 y 10, ambos incluidos?
- `n > 1 and n < 10`
+ `1 <= n <= 10`
- `n >= 1 or n <= 10`
= Bien: incluye el 1 y el 10. Con or se cumpliría para cualquier número.
[ordenar] Ordena las comprobaciones para clasificar bien una nota.
1) `if nota >= 9:`
2) `elif nota >= 7:`
3) `elif nota >= 5:`
4) `else:`
[exp] De la condición más exigente a la menos: si no, una nota alta entraría en un caso más bajo.
[huecos] Completa para saber si alguien puede entrar (mayor de 12 o acompañado).
if edad > 12 [[or]] acompañado[[:]]
    print("Puedes pasar")
[vf]
V: `if nombre:` es falso si nombre es una cadena vacía. // La cadena vacía cuenta como falso.
F: Se pueden cumplir y ejecutar dos ramas de un mismo if/elif. // Solo se ejecuta la primera que se cumple.

## Lección: Bucles {tema=bucles}
Un **bucle** repite instrucciones. Python tiene dos: `for` y `while`.

### for: recorrer
`for` recorre los elementos de algo, uno a uno:

```
for letra in "hola":
    print(letra)
```

Para repetir un número de veces se usa `range()`:

```
for i in range(5):
    print(i)      # 0, 1, 2, 3, 4
```

`range(5)` genera 0, 1, 2, 3 y 4: **cinco números, empezando en 0** y sin llegar al 5. Más formas:
- `range(1, 6)` → 1, 2, 3, 4, 5
- `range(0, 20, 5)` → 0, 5, 10, 15 (de 5 en 5)
- `range(10, 0, -1)` → cuenta atrás de 10 a 1

### Acumuladores y contadores
Un patrón muy común es ir sumando dentro del bucle:

```
total = 0
for n in range(1, 101):
    total += n
print(total)   # 5050
```

La variable `total` empieza en 0 **fuera** del bucle; si la pusieras dentro, se reiniciaría en cada vuelta.

### while: repetir mientras se cumpla algo
`while` repite mientras su condición sea verdadera. Es útil cuando no sabes cuántas vueltas hacen falta:

```
clave = ""
while clave != "1234":
    clave = input("Contraseña: ")
print("Acceso concedido")
```

Cuidado con los **bucles infinitos**: si la condición nunca deja de cumplirse, el programa no termina. Comprueba siempre que algo dentro del bucle acerca el final.

### break y continue
- `break` sale del bucle inmediatamente.
- `continue` salta al principio de la siguiente vuelta.

```
for n in range(1, 20):
    if n % 3 == 0:
        continue      # se salta los múltiplos de 3
    if n > 10:
        break         # termina al pasar de 10
    print(n)
```

### Bucles anidados
Un bucle dentro de otro: el de dentro se completa entero en cada vuelta del de fuera. Así se recorren tablas:

```
for fila in range(1, 4):
    for col in range(1, 4):
        print(fila * col, end=" ")
    print()
```

`end=" "` hace que `print` no salte de línea al terminar.

### ¿for o while?
Si sabes qué vas a recorrer o cuántas veces, `for`. Si repites hasta que ocurra algo, `while`.
?? ¿Qué números genera `range(2, 6)`?
- 2, 3, 4, 5, 6
+ 2, 3, 4, 5
- 3, 4, 5, 6
= Correcto: empieza en 2 y para antes del 6.
?? ¿Qué hace `break` dentro de un bucle?
- Salta a la siguiente vuelta
+ Sale del bucle
- Detiene todo el programa
= Exacto: termina el bucle y el programa sigue después de él.
?? ¿Cuántas veces se muestra «hola»?
```
for i in range(3):
    for j in range(2):
        print("hola")
```
- 3
- 5
+ 6
= Bien: 3 vueltas fuera × 2 dentro = 6.
[huecos] Completa para sumar los números del 1 al 10.
total = 0
for n in [[range]](1, [[11]]):
    total += n
[exp] range(1, 11) llega hasta el 10, porque el 11 no se incluye.
[unir] Relaciona cada range con lo que genera.
`range(3)` => 0, 1, 2
`range(1, 4)` => 1, 2, 3
`range(0, 10, 3)` => 0, 3, 6, 9
`range(3, 0, -1)` => 3, 2, 1
[vf]
V: Un while cuya condición nunca cambia puede no terminar nunca. // Es un bucle infinito.
F: continue sale del bucle. // continue salta a la siguiente vuelta; break es el que sale.

# Fase: Estructuras de datos
## Lección: Listas {tema=listas}
Una **lista** guarda varios valores en orden, entre corchetes:

```
frutas = ["manzana", "pera", "uva"]
notas = [7, 5.5, 9, 10]
vacia = []
```

### Acceder y modificar
Igual que en las cadenas, las posiciones empiezan en 0 y los negativos cuentan desde el final. Pero, a diferencia de las cadenas, **las listas sí se pueden modificar**:

```
frutas[0]        # "manzana"
frutas[-1]       # "uva"
frutas[1] = "kiwi"
```

### Métodos principales
| Método | Qué hace |
|---|---|
| `append(x)` | añade x al final |
| `insert(i, x)` | mete x en la posición i |
| `remove(x)` | quita la primera aparición de x |
| `pop()` | quita y devuelve el último (o `pop(i)` el de la posición i) |
| `sort()` | ordena la lista |
| `reverse()` | le da la vuelta |
| `index(x)` | posición de x |
| `count(x)` | cuántas veces aparece x |

Y funciones que reciben listas: `len(l)`, `sum(l)`, `max(l)`, `min(l)` y `sorted(l)` (que devuelve una lista nueva ordenada sin tocar la original).

### Recorrer una lista
```
for f in frutas:
    print(f)
```

Si además necesitas la posición, usa `enumerate`:

```
for i, f in enumerate(frutas):
    print(i, f)
```

### Comprobar si algo está
`"pera" in frutas` devuelve `True` o `False`.

### Trozos
Los slices funcionan igual que en las cadenas: `notas[1:3]`, `notas[:2]`, `notas[::-1]`.

### Construir una lista en un bucle
```
cuadrados = []
for n in range(1, 6):
    cuadrados.append(n ** 2)
print(cuadrados)   # [1, 4, 9, 16, 25]
```

### Comprensiones de listas
Lo anterior se puede escribir en una sola línea:

```
cuadrados = [n ** 2 for n in range(1, 6)]
pares = [n for n in range(20) if n % 2 == 0]
```

Se lee: «n al cuadrado *para cada* n en el rango». Son muy usadas en Python, pero no abuses: si la línea se vuelve difícil de leer, usa el bucle normal.

### Una trampa: copiar listas
`b = a` no copia la lista: hace que `b` y `a` sean **la misma lista**. Si cambias `b`, cambias `a`. Para copiarla de verdad usa `b = a.copy()` o `b = a[:]`.
?? Si `l = [3, 1, 2]`, ¿qué hace `l.append(5)`?
+ Deja la lista como [3, 1, 2, 5]
- Deja la lista como [5, 3, 1, 2]
- Devuelve 5
= Correcto: append añade al final.
?? ¿Qué devuelve `len([4, 8, 15])`?
- 15
+ 3
- 27
= Eso es: len cuenta los elementos.
?? Tras `a = [1, 2]`, `b = a` y `b.append(3)`, ¿qué vale `a`?
- [1, 2]
+ [1, 2, 3]
= Exacto: a y b son la misma lista. Para copiar usa a.copy().
[huecos] Completa la comprensión que crea los números pares hasta 10.
pares = [n [[for]] n in range(11) [[if]] n % 2 == 0]
[unir] Relaciona cada método con lo que hace.
`append(x)` => añade al final
`pop()` => quita el último
`sort()` => ordena la lista
`remove(x)` => quita el elemento x
[vf]
V: Las listas se pueden modificar y las cadenas no. // Las cadenas son inmutables.
F: sorted(l) cambia la lista original. // sorted devuelve una lista nueva; l.sort() es el que modifica.

## Lección: Diccionarios {tema=diccionarios}
Un **diccionario** guarda parejas **clave → valor**. En lugar de buscar por posición, buscas por nombre:

```
alumno = {"nombre": "Ana", "edad": 15, "curso": "4.º"}
print(alumno["nombre"])   # Ana
```

Se escriben entre llaves, con dos puntos entre cada clave y su valor. Las claves suelen ser textos, pero pueden ser números u otros valores que no cambien.

### Añadir, cambiar y borrar
```
alumno["edad"] = 16          # cambia
alumno["ciudad"] = "Toledo"  # añade (la clave no existía)
del alumno["curso"]          # borra
```

### Leer sin que falle
Si pides una clave que no existe, `alumno["telefono"]` da un `KeyError`. Para evitarlo:
- `"telefono" in alumno` comprueba si existe.
- `alumno.get("telefono")` devuelve `None` si no existe, y `alumno.get("telefono", "sin teléfono")` devuelve el valor por defecto que indiques.

### Recorrer un diccionario
```
for clave in alumno:
    print(clave)

for clave, valor in alumno.items():
    print(clave, "→", valor)
```

`alumno.keys()` da las claves y `alumno.values()` los valores.

### Contar cosas
El uso estrella de los diccionarios es contar:

```
texto = "el perro y el gato y el loro"
cuenta = {}
for palabra in texto.split():
    cuenta[palabra] = cuenta.get(palabra, 0) + 1
print(cuenta)   # {'el': 3, 'perro': 1, 'y': 2, ...}
```

Para cada palabra: toma lo que llevaba (o 0 si es nueva) y súmale 1.

### Listas de diccionarios
Para guardar muchos registros parecidos (alumnos, productos, partidas…) se combinan listas y diccionarios:

```
clase = [
    {"nombre": "Ana", "nota": 8},
    {"nombre": "Luis", "nota": 6},
]
for a in clase:
    print(a["nombre"], a["nota"])
```

Así se representan casi todos los datos que encontrarás en la vida real (por ejemplo, los que devuelve una web en formato JSON).

### Conjuntos
Un **conjunto** (`set`) es como una lista sin orden y **sin repetidos**: `set([1, 2, 2, 3])` da `{1, 2, 3}`. Es muy útil para quitar duplicados o comprobar rápidamente si algo está.
?? ¿Cómo se lee el valor de la clave "precio" en el diccionario `p`?
- `p.precio`
+ `p["precio"]`
- `p(precio)`
= Correcto: entre corchetes y con la clave.
?? ¿Qué devuelve `{"a": 1}.get("b", 0)`?
- Un error
- None
+ 0
= Bien: como "b" no existe, devuelve el valor por defecto.
?? ¿Qué da `len(set([5, 5, 6, 7, 7]))`?
- 5
+ 3
- 2
= Exacto: el conjunto queda {5, 6, 7}.
[huecos] Completa para recorrer claves y valores.
for clave, valor in precios.[[items]]():
    print(clave, valor)
[ordenar] Ordena las líneas del programa que cuenta palabras.
1) `cuenta = {}`
2) `for p in texto.split():`
3) `    cuenta[p] = cuenta.get(p, 0) + 1`
4) `print(cuenta)`
[vf]
V: Asignar a una clave que no existe la añade al diccionario. // d["nueva"] = 1 crea la clave.
F: En un conjunto puede haber elementos repetidos. // Los conjuntos no admiten repetidos.

## Lección: Funciones {tema=funciones}
Una **función** es un bloque de código con nombre que puedes usar todas las veces que quieras. Ya has usado muchas: `print`, `len`, `input`… Ahora vas a crear las tuyas.

```
def saludar(nombre):
    print(f"¡Hola, {nombre}!")

saludar("Ana")
saludar("Luis")
```

- `def` empieza la definición.
- `nombre` es un **parámetro**: una variable que recibe el valor con el que llamas a la función.
- El cuerpo va sangrado, como en `if` y `for`.
- Definir una función **no la ejecuta**: solo se ejecuta cuando la llamas.

### return: devolver un resultado
`print` muestra algo, pero `return` **devuelve** un valor para usarlo después:

```
def area_rectangulo(base, altura):
    return base * altura

a = area_rectangulo(4, 3)
print(a + 10)   # 22
```

Cuando se ejecuta `return`, la función termina. Una función sin `return` devuelve `None`.

La diferencia entre `print` y `return` confunde mucho al principio: piensa que `print` es «decirlo en voz alta» y `return` es «entregar el resultado» a quien te lo pidió.

### Parámetros con valor por defecto
```
def potencia(base, exponente=2):
    return base ** exponente

potencia(5)      # 25
potencia(2, 10)  # 1024
```

También puedes llamar indicando el nombre: `potencia(exponente=3, base=2)`.

### Variables locales
Las variables creadas dentro de una función solo existen dentro de ella. Eso es bueno: cada función es una pieza independiente que no rompe el resto del programa.

### ¿Por qué usar funciones?
1. **Evitan repetir código**: si algo se hace tres veces, conviértelo en función.
2. **Dividen un problema grande** en piezas pequeñas con nombre.
3. **Se pueden probar por separado**: si `area_rectangulo` funciona, ya no tienes que pensar en ella.

### Funciones que llaman a funciones
```
def es_par(n):
    return n % 2 == 0

def pares_hasta(limite):
    return [n for n in range(limite + 1) if es_par(n)]
```

Una función puede incluso llamarse a sí misma: eso se llama **recursión** y lo verás en cursos más avanzados (el factorial es el ejemplo clásico).

### Documentar
Una cadena justo debajo del `def` explica qué hace la función: `"""Devuelve el área de un rectángulo."""`. Los editores la muestran al usarla.
?? ¿Qué devuelve esta función si no tiene `return`?
- 0
+ None
- Un error
= Correcto: sin return, una función devuelve None.
?? ¿Qué es `nombre` en `def saludar(nombre):`?
+ Un parámetro
- Una función
- Un comentario
= Exacto: recibe el valor con el que se llama a la función.
?? ¿Qué muestra `print(doble(3) + 1)` si `doble` hace `return n * 2`?
- 6
+ 7
- 8
= Bien: doble(3) devuelve 6 y luego se suma 1.
[huecos] Completa la función que calcula la media de dos números.
[[def]] media(a, b):
    [[return]] (a + b) / 2
[unir] Relaciona cada palabra con su papel.
`def` => empieza a definir una función
`return` => devuelve un resultado y termina
parámetro => recibe un valor al llamar
`None` => lo que devuelve una función sin return
[vf]
F: Definir una función la ejecuta al momento. // Solo se ejecuta cuando se llama.
V: Una variable creada dentro de una función no existe fuera de ella. // Es una variable local.

# Fase: Programas de verdad
## Lección: Errores y excepciones {tema=excepciones}
Los errores forman parte de programar. Hay dos grandes tipos:

1. **Errores de sintaxis**: el código está mal escrito y Python ni siquiera empieza a ejecutarlo (falta un paréntesis, unos dos puntos, una comilla…).
2. **Excepciones**: el código es correcto pero algo falla al ejecutarse: dividir entre cero, convertir `"hola"` en número, abrir un archivo que no existe.

### Leer un error
Un mensaje de error de Python (se llama *traceback*) se lee **de abajo arriba**: la última línea dice el tipo de error y el motivo, y justo encima está la línea de tu código que lo provocó.

| Excepción | Cuándo aparece |
|---|---|
| `ValueError` | el valor no sirve: `int("abc")` |
| `ZeroDivisionError` | dividir entre cero |
| `IndexError` | posición que no existe en una lista |
| `KeyError` | clave que no existe en un diccionario |
| `TypeError` | operación con tipos incompatibles: `"a" + 1` |
| `NameError` | variable que no existe (a menudo, mal escrita) |

### try / except: capturar excepciones
Cuando sabes que algo puede fallar, puedes **capturarlo** para que el programa no se rompa:

```
try:
    edad = int(input("Edad: "))
    print("El año que viene tendrás", edad + 1)
except ValueError:
    print("Eso no es un número")
```

Si todo va bien, el bloque `except` se ignora. Si `int()` falla, Python salta directamente al `except`.

### Repetir hasta que el dato sea válido
Combinando `while` y `try`:

```
while True:
    try:
        n = int(input("Número: "))
        break
    except ValueError:
        print("Prueba otra vez")
```

### Varias excepciones, else y finally
```
try:
    resultado = a / b
except ZeroDivisionError:
    print("No se puede dividir entre 0")
except TypeError:
    print("Tipos incorrectos")
else:
    print("Resultado:", resultado)   # solo si no hubo error
finally:
    print("Fin")                     # siempre
```

### No escondas los errores
Un `except:` sin indicar el tipo captura **todo**, incluidos errores que no esperabas y que deberías corregir. Captura solo lo que sabes manejar.

### Depurar
Cuando el programa no hace lo que esperas (sin dar error), añade `print` para ver los valores de las variables en cada paso. Es la técnica de depuración más antigua y sigue funcionando. Explicar el código en voz alta línea a línea (aunque sea a un patito de goma) también ayuda muchísimo.
?? ¿Qué excepción produce `int("doce")`?
- TypeError
+ ValueError
- NameError
= Correcto: el valor "doce" no se puede convertir en número.
?? ¿Cuándo se ejecuta el bloque `finally`?
- Solo si hay error
- Solo si no hay error
+ Siempre
= Exacto: finally se ejecuta en todos los casos.
?? Un traceback se lee mejor…
- de arriba abajo
+ de abajo arriba
= Bien: al final está el tipo de error y su motivo.
[unir] Relaciona cada código con la excepción que produce.
`10 / 0` => ZeroDivisionError
`[1, 2][5]` => IndexError
`{"a": 1}["b"]` => KeyError
`"a" + 1` => TypeError
[huecos] Completa para que el programa no se rompa si el usuario no escribe un número.
[[try]]:
    n = int(input("Número: "))
[[except]] ValueError:
    print("No es un número")
[vf]
F: Un error de sintaxis aparece a mitad de la ejecución. // Con un error de sintaxis el programa ni siquiera empieza.
V: Conviene capturar solo las excepciones que sabes manejar. // Un except vacío esconde errores reales.

## Lección: Clases y objetos {tema=clases}
A medida que los programas crecen, conviene agrupar **datos y funciones que van juntos**. Eso es la **programación orientada a objetos**.

Una **clase** es un molde; un **objeto** es algo creado con ese molde. La clase `Perro` describe qué tiene y qué hace cualquier perro; `toby` y `luna` son dos objetos de esa clase.

```
class Perro:
    def __init__(self, nombre, edad):
        self.nombre = nombre
        self.edad = edad

    def ladrar(self):
        print(f"{self.nombre} dice: ¡guau!")

toby = Perro("Toby", 3)
luna = Perro("Luna", 5)
toby.ladrar()
print(luna.edad)
```

### Las piezas
- `class Perro:` define la clase (por costumbre, con mayúscula).
- `__init__` es el **constructor**: se ejecuta al crear el objeto y prepara sus datos.
- `self` es el propio objeto. `self.nombre = nombre` guarda el nombre **dentro** de ese perro en concreto.
- `ladrar` es un **método**: una función que pertenece a la clase. Todos los métodos reciben `self` como primer parámetro.
- Los datos guardados en `self` se llaman **atributos**.

### Cada objeto tiene sus datos
`toby.edad` y `luna.edad` son distintos aunque usen la misma clase. Los métodos pueden leer y cambiar esos datos:

```
class Cuenta:
    def __init__(self, titular):
        self.titular = titular
        self.saldo = 0

    def ingresar(self, cantidad):
        if cantidad > 0:
            self.saldo += cantidad

    def retirar(self, cantidad):
        if cantidad <= self.saldo:
            self.saldo -= cantidad
            return True
        return False
```

Fíjate en la ventaja: las reglas (no ingresar cantidades negativas, no retirar más de lo que hay) están **dentro** de la clase. Quien use una `Cuenta` no puede saltárselas por error.

### Mostrar un objeto
Si haces `print(toby)` verás algo raro como `<__main__.Perro object at 0x…>`. Define el método especial `__str__` para elegir el texto:

```
    def __str__(self):
        return f"{self.nombre} ({self.edad} años)"
```

### Herencia
Una clase puede **heredar** de otra y reutilizar todo lo suyo:

```
class PerroGuia(Perro):
    def guiar(self):
        print(f"{self.nombre} te guía")
```

Un `PerroGuia` tiene nombre, edad y sabe ladrar, y además sabe guiar.

### ¿Ya lo usabas?
Sí: en Python **todo es un objeto**. Una cadena es un objeto de la clase `str` y `upper()` es uno de sus métodos. Por eso se escribe `"hola".upper()`.
?? ¿Qué método se ejecuta automáticamente al crear un objeto?
- `__str__`
+ `__init__`
- `self`
= Correcto: __init__ es el constructor.
?? ¿Qué es `self` dentro de un método?
+ El propio objeto
- La clase
- Una variable global
= Exacto: self es el objeto con el que se ha llamado al método.
?? Si `t = Perro("Toby", 3)`, ¿cómo se lee su edad?
- `Perro.edad`
+ `t.edad`
- `edad(t)`
= Bien: los atributos se leen con objeto.atributo.
[huecos] Completa la clase.
[[class]] Gato:
    def [[__init__]](self, nombre):
        [[self]].nombre = nombre
[unir] Relaciona cada concepto con su significado.
clase => el molde
objeto => algo creado con el molde
método => una función de la clase
atributo => un dato guardado en el objeto
[vf]
V: Dos objetos de la misma clase pueden tener datos distintos. // Cada uno guarda sus propios atributos.
V: En Python las cadenas también son objetos. // Por eso tienen métodos como upper().

## Lección: Tu primer proyecto {tema=funciones}
Es hora de juntarlo todo en un programa completo: un **gestor de tareas** para la terminal. Primero, el plan. Antes de escribir código, los buenos programadores dividen el problema:

1. Guardar las tareas → una **lista de diccionarios**.
2. Mostrar un menú y leer la opción → un **bucle while** con **input**.
3. Cada acción del menú → una **función**.
4. Datos incorrectos → **try/except**.

### El código
```
tareas = []

def mostrar():
    if not tareas:
        print("No hay tareas")
    for i, t in enumerate(tareas, start=1):
        marca = "x" if t["hecha"] else " "
        print(f"{i}. [{marca}] {t['texto']}")

def anadir():
    texto = input("Nueva tarea: ").strip()
    if texto:
        tareas.append({"texto": texto, "hecha": False})

def completar():
    mostrar()
    try:
        n = int(input("Número de la tarea: "))
        tareas[n - 1]["hecha"] = True
    except (ValueError, IndexError):
        print("Número no válido")

while True:
    print("\n1) Ver  2) Añadir  3) Completar  4) Salir")
    op = input("> ")
    if op == "1":
        mostrar()
    elif op == "2":
        anadir()
    elif op == "3":
        completar()
    elif op == "4":
        break
    else:
        print("Opción no válida")
```

### Qué fijarse
- `enumerate(tareas, start=1)` numera desde 1, que es más natural para el usuario; por eso luego se usa `n - 1` como índice.
- `except (ValueError, IndexError)` captura dos excepciones a la vez: que no escriba un número o que el número no exista.
- `while True` con `break` es la forma típica de un menú que se repite hasta que el usuario sale.
- Cada función hace **una sola cosa**. Si mañana quieres añadir «borrar tarea», solo tienes que escribir una función nueva y una línea en el menú.

### Ideas para mejorarlo
- Añade una opción para **borrar** tareas con `pop`.
- Muestra cuántas tareas quedan pendientes con una comprensión: `len([t for t in tareas if not t["hecha"]])`.
- Guarda las tareas en un archivo para que no se pierdan al cerrar (se hace con `open()` y el módulo `json`).

### ¿Y ahora qué?
Ya sabes lo esencial de Python. Los siguientes pasos naturales son: trabajar con archivos, usar módulos de la biblioteca estándar (`random`, `math`, `datetime`) y elegir un campo: análisis de datos, webs, juegos o automatización. La mejor forma de aprender es **hacer proyectos pequeños** que te interesen: un juego de adivinar números, una calculadora de notas, un conversor de unidades…
?? ¿Por qué se usa `n - 1` al completar una tarea?
- Para saltarse la primera tarea
+ Porque el usuario numera desde 1 y las listas desde 0
- Porque n es un texto
= Exacto: la tarea 1 está en la posición 0.
?? ¿Qué estructura repite el menú hasta que el usuario elige salir?
- Un for con range
+ Un while True con break
- Un if dentro de otro
= Correcto: while True repite y break sale.
[ordenar] Ordena los pasos para planificar un programa.
1) Entender qué tiene que hacer el programa
2) Decidir cómo guardar los datos
3) Dividirlo en funciones pequeñas
4) Escribir y probar cada función
5) Juntarlo todo en el programa principal
[huecos] Completa para contar las tareas pendientes.
pendientes = len([t for t in tareas if [[not]] t["hecha"]])
[vf]
V: Es buena idea que cada función haga una sola cosa. // Así es más fácil de entender, probar y ampliar.
F: Para capturar dos excepciones hacen falta dos try. // Basta con except (ValueError, IndexError).
