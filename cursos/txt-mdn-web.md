---
parte: 8
id: txt-mdn-web
t: Web con MDN: HTML semántico, CSS moderno y accesibilidad
autor: Mozilla y colaboradores de MDN
autorUrl: https://developer.mozilla.org/es/
autorRed: su web
lic: CC BY-SA 2.5
fuente: https://developer.mozilla.org/es/docs/Learn
fuenteT: Área de aprendizaje de MDN Web Docs (adaptado y traducido por NextStep)
cat: Programación
sub: HTML y CSS
nivel: Principiante
desc: Lo esencial de la guía de aprendizaje de MDN, adaptado al español: estructura de un documento HTML, etiquetas semánticas, formularios accesibles, la cascada y la especificidad de CSS, el modelo de caja, Flexbox y Grid, y diseño adaptable. Con ejercicios en cada lección.
temas: HTML semántico; Formularios; Cascada; Modelo de caja; Flexbox; Grid; Responsive; Accesibilidad
---
# Fase: HTML
## Lección: Anatomía de un documento HTML {tema=no}
Una página web es un **documento HTML**: texto con **etiquetas** que dicen qué es cada cosa.
```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <title>Mi primera página</title>
  </head>
  <body>
    <h1>Hola</h1>
    <p>Esto es un párrafo.</p>
  </body>
</html>
```
- `<!DOCTYPE html>` indica que es HTML moderno.
- El atributo **lang** dice el idioma: ayuda a los lectores de pantalla y a los buscadores.
- El **head** guarda información sobre la página (título, codificación, estilos); no se ve en el cuerpo.
- El **body** contiene lo que se muestra.

### Elementos y atributos
Un **elemento** tiene etiqueta de apertura, contenido y cierre: `<p>texto</p>`. Algunos son **vacíos**: `<img>`, `<br>`, `<meta>`. Los **atributos** añaden información: `<a href="https://…">`.

### Encabezados
Usa `<h1>` a `<h6>` en orden, sin saltar niveles: forman el índice de la página. Normalmente hay un solo `<h1>`.
?? ¿Dónde va la etiqueta `<title>`?
+ Dentro de head
- Dentro de body
- Fuera de html
= Correcto: el título se ve en la pestaña, no en la página.
?? ¿Para qué sirve el atributo lang?
+ Indica el idioma del documento
- Cambia la fuente
- Traduce la página
= Exacto.
[huecos] Completa un enlace.
<a [[href]]="https://developer.mozilla.org">MDN</a>
[vf]
V: `<img>` es un elemento vacío: no tiene etiqueta de cierre. // Toda su información va en atributos.
F: Conviene usar varios h1 y saltar a h4 para que el texto se vea pequeño. // El tamaño se cambia con CSS.

## Lección: HTML semántico {tema=no}
Las etiquetas **semánticas** describen el **significado** del contenido, no su aspecto. Así lo entienden los lectores de pantalla, los buscadores y otros programadores.
- `<header>`: cabecera de la página o de una sección.
- `<nav>`: navegación principal.
- `<main>`: contenido principal (uno por página).
- `<article>`: contenido independiente (una noticia, una entrada).
- `<section>`: sección temática con su encabezado.
- `<aside>`: contenido relacionado pero secundario.
- `<footer>`: pie.

### Texto con significado
`<strong>` marca **importancia** y `<em>` **énfasis**; `<b>` e `<i>` solo cambian el estilo. Las listas son `<ul>` (sin orden) u `<ol>` (con orden) con `<li>`.

### div y span
`<div>` (bloque) y `<span>` (en línea) no significan nada: úsalos solo cuando ninguna etiqueta semántica encaje.
?? ¿Qué etiqueta envuelve el contenido principal de la página?
+ main
- section
- body
= Correcto: debe haber uno por página.
?? ¿Qué diferencia a strong de b?
+ strong indica importancia; b solo cambia el estilo
- Ninguna
- b es más accesible
= Exacto.
[unir] Relaciona cada etiqueta con su uso.
nav => navegación
article => contenido independiente
aside => contenido secundario
footer => pie

## Lección: Formularios accesibles {tema=no}
```html
<form action="/registro" method="post">
  <label for="correo">Correo</label>
  <input id="correo" name="correo" type="email" required>
  <button type="submit">Enviar</button>
</form>
```
- Cada campo necesita su **label** asociado con `for` e `id`: al pulsar el texto se enfoca el campo y el lector de pantalla lo anuncia.
- El **type** adecuado (`email`, `number`, `date`, `password`) da el teclado correcto en móviles y validación básica.
- `required`, `min`, `max`, `pattern` validan en el navegador, pero **la validación de verdad se hace en el servidor**.
- Agrupa opciones relacionadas con `<fieldset>` y `<legend>`.
- Usa `<button>` para acciones, no un `<div>` con clic.
?? ¿Cómo se asocia un label a su campo?
+ Con for en el label igual al id del campo
- Poniendo el label después
- Con la clase label
= Correcto.
?? ¿Basta con required para validar los datos?
+ No: también hay que validar en el servidor
- Sí, es suficiente
- Solo en móviles
= Exacto.
[huecos] Completa un campo de contraseña.
<input id="clave" type="[[password]]">

# Fase: CSS
## Lección: Cascada y especificidad {tema=no}
CSS aplica estilos con **reglas**: un selector y declaraciones.
```css
p { color: #333; }
.aviso { color: red; }
#titulo { color: blue; }
```
Cuando varias reglas chocan, gana:
1. La de mayor **especificidad**: un `id` pesa más que una **clase**, y una clase más que una etiqueta.
2. A igual especificidad, la **última** escrita (la **cascada**).
3. `!important` se impone a todo: evítalo salvo casos muy concretos.

### Herencia
Algunas propiedades (color, fuente) se **heredan** de los padres; otras (márgenes, bordes) no.

### Unidades
`px` fijo; `rem` relativo al tamaño de letra raíz (mejor para accesibilidad); `%` relativo al contenedor; `vw`/`vh` al tamaño de la ventana.
?? ¿Qué selector tiene más especificidad?
+ #titulo
- .aviso
- p
= Correcto: los id pesan más.
?? Dos reglas con la misma especificidad: ¿cuál se aplica?
+ La que aparece después
- La primera
- Ninguna
= Exacto: la cascada.
[vf]
V: El color del texto se hereda de los elementos padre. // Por eso basta con ponerlo en body.
F: `rem` depende del tamaño del elemento padre. // Depende de la raíz (html).

## Lección: Modelo de caja, Flexbox y Grid {tema=no}
### El modelo de caja
Cada elemento es una caja: **contenido**, **padding** (relleno), **border** y **margin** (separación exterior). Con `box-sizing: border-box` el ancho incluye relleno y borde, lo que facilita los cálculos.

### Flexbox: una dimensión
```css
.barra { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }
```
`justify-content` reparte en el eje principal y `align-items` alinea en el cruzado. Ideal para barras, menús y alinear elementos en fila o columna.

### Grid: dos dimensiones
```css
.galeria { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
```
Grid crea filas y columnas a la vez; `fr` reparte el espacio libre.

### Diseño adaptable
Empieza por el móvil y añade **media queries** para pantallas grandes: `@media (min-width: 800px) { … }`. Recuerda la etiqueta `<meta name="viewport" content="width=device-width, initial-scale=1">`.
?? ¿Qué hace box-sizing: border-box?
+ Incluye relleno y borde en el ancho
- Quita los bordes
- Centra la caja
= Correcto.
?? ¿Qué herramienta es para colocar en filas y columnas a la vez?
+ Grid
- Flexbox
- float
= Exacto.
[unir] Relaciona cada propiedad con lo que hace.
justify-content => reparte en el eje principal
align-items => alinea en el eje cruzado
gap => separación entre elementos
grid-template-columns => define las columnas
