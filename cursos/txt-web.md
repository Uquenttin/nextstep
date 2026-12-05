---
img: https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Books%2C_pencils%2C_laptop%2C_and_iphone_on_a_desk_%28Unsplash%29.jpg/960px-Books%2C_pencils%2C_laptop%2C_and_iphone_on_a_desk_%28Unsplash%29.jpg
imgAutor: Aleks Dorohovich
imgLic: CC0
imgFuente: https://commons.wikimedia.org/wiki/File:Books%2C_pencils%2C_laptop%2C_and_iphone_on_a_desk_%28Unsplash%29.jpg
id: txt-web
t: HTML y CSS: crea tu primera web
cat: Programación
sub: Desarrollo web
nivel: Principiante
desc: Construye páginas web desde cero leyendo lecciones prácticas y probando el código en el editor con vista previa: estructura HTML, enlaces e imágenes, tablas, formularios, estilos con CSS, el modelo de caja, Flexbox, Grid y diseño adaptable.
temas: HTML; Enlaces; Tablas; Formularios; CSS; Modelo de caja; Flexbox; Grid
---
# Fase: HTML
## Lección: Estructura de una página {tema=html}
Toda web que visitas está hecha con tres lenguajes que trabajan juntos:
- **HTML** dice *qué hay* en la página: títulos, párrafos, imágenes, enlaces.
- **CSS** dice *cómo se ve*: colores, tamaños, posiciones.
- **JavaScript** dice *cómo se comporta*: qué pasa al hacer clic.

En este curso aprenderás los dos primeros.

### Etiquetas
HTML marca el contenido con **etiquetas** entre `< >`. La mayoría tienen apertura y cierre:

```
<h1>Mi primera web</h1>
<p>Esto es un párrafo.</p>
```

La etiqueta de cierre lleva una barra: `</p>`. Todo lo que hay entre las dos es el **contenido** del elemento. Algunas etiquetas no tienen contenido y no se cierran, como `<br>` (salto de línea) o `<img>`.

### El esqueleto
Todas las páginas siguen la misma estructura:

```
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mi web</title>
  </head>
  <body>
    <h1>Hola</h1>
    <p>Bienvenido a mi web.</p>
  </body>
</html>
```

- `<!DOCTYPE html>` indica que es HTML moderno.
- `<head>` contiene información **sobre** la página: el título de la pestaña, la codificación (`UTF-8`, para que salgan bien las tildes y la ñ) y la configuración para móviles.
- `<body>` contiene lo que **se ve**.

### Títulos y texto
- `<h1>` a `<h6>`: títulos, de más a menos importante. Usa un solo `<h1>` por página y no te saltes niveles.
- `<p>`: párrafo.
- `<strong>`: texto importante (negrita) y `<em>`: énfasis (cursiva).
- `<ul>` con `<li>`: lista con viñetas; `<ol>`: lista numerada.

```
<ul>
  <li>Pan</li>
  <li>Leche</li>
</ul>
```

### Anidar bien
Los elementos se meten unos dentro de otros como cajas, y deben cerrarse en orden inverso: `<p><strong>hola</strong></p>` está bien; `<p><strong>hola</p></strong>` está mal.

### HTML semántico
Usa etiquetas que **describan** su contenido: `<header>` (cabecera), `<nav>` (menú), `<main>` (contenido principal), `<section>`, `<article>`, `<footer>` (pie). Así los buscadores y los lectores de pantalla que usan las personas ciegas entienden mejor tu página.

### Comentarios
`<!-- esto es un comentario -->` no se muestra en la página.
?? ¿Qué parte de la página contiene lo que se ve?
- head
+ body
- title
= Correcto: head tiene información sobre la página; body, el contenido visible.
?? ¿Qué etiqueta crea una lista numerada?
- ul
+ ol
- li
= Exacto: ordered list.
?? ¿Cuál está correctamente anidado?
+ `<p><em>hola</em></p>`
- `<p><em>hola</p></em>`
= Bien: se cierra en orden inverso.
[huecos] Completa el párrafo con una palabra en negrita.
<[[p]]>Esto es <[[strong]]>importante</strong>.</p>
[unir] Relaciona cada etiqueta con su uso.
`<h1>` => título principal
`<p>` => párrafo
`<li>` => elemento de una lista
`<title>` => título de la pestaña
[vf]
V: HTML describe el contenido y CSS su aspecto. // Cada uno tiene su papel.
F: Conviene usar varios h1 en cada página. // Lo recomendable es un solo h1.

## Lección: Enlaces e imágenes {tema=enlaces}
Los enlaces son lo que convierte un montón de páginas en una **red**. Se crean con `<a>` y el **atributo** `href`:

```
<a href="https://es.wikipedia.org">Ir a Wikipedia</a>
```

Los **atributos** van dentro de la etiqueta de apertura y dan información extra: `nombre="valor"`.

### Tipos de enlaces
- **Absolutos**: dirección completa, a otra web: `href="https://ejemplo.com"`.
- **Relativos**: a otra página de tu web: `href="contacto.html"` o `href="blog/articulo1.html"`.
- **A una parte de la página**: `href="#precios"` salta al elemento con `id="precios"`.
- **Correo**: `href="mailto:hola@ejemplo.com"`.

Para abrir en otra pestaña: `target="_blank"`. Hazlo solo cuando tenga sentido: al usuario no le gusta que se le abran pestañas sin avisar.

### El texto del enlace importa
«Haz clic aquí» no dice nada. Escribe el destino: «Descarga el horario (PDF)». Ayuda a todo el mundo, y especialmente a quien usa un lector de pantalla, que puede saltar de enlace en enlace.

### Imágenes
```
<img src="gato.jpg" alt="Gato naranja durmiendo al sol" width="400">
```

- `src`: dónde está la imagen.
- `alt`: **texto alternativo** que describe la imagen. Lo leen los lectores de pantalla y aparece si la imagen no carga. Es obligatorio en una web bien hecha. Si la imagen es solo decorativa, pon `alt=""`.
- `width` / `height`: tamaño. Indicarlo evita que la página «salte» mientras carga.

### Formatos de imagen
| Formato | Para |
|---|---|
| JPG | fotografías |
| PNG | gráficos con transparencia o texto |
| SVG | logotipos e iconos (se ven nítidos a cualquier tamaño) |
| WebP / AVIF | formatos modernos, más ligeros |

### Imagen con enlace
Puedes meter una imagen dentro de un enlace:

```
<a href="galeria.html"><img src="miniatura.jpg" alt="Ver la galería"></a>
```

### Figuras con pie
```
<figure>
  <img src="grafico.png" alt="Ventas por mes">
  <figcaption>Ventas de 2026</figcaption>
</figure>
```

### Derechos
No uses imágenes que encuentres en internet sin más: tienen autor. Busca imágenes con licencias libres (Creative Commons, dominio público) y cita al autor cuando la licencia lo pida.
?? ¿Qué atributo indica el destino de un enlace?
- src
+ href
- alt
= Correcto.
?? ¿Para qué sirve el atributo `alt` de una imagen?
+ Describe la imagen para quien no puede verla
- Cambia su tamaño
- Indica dónde está el archivo
= Exacto.
?? ¿A dónde lleva `href="#contacto"`?
- A otra web llamada contacto
+ Al elemento de la misma página con id="contacto"
- A un correo
= Bien.
[huecos] Completa la imagen.
<img [[src]]="perro.jpg" [[alt]]="Perro saltando en la playa">
[unir] Relaciona cada formato con su uso típico.
JPG => fotografías
PNG => gráficos con transparencia
SVG => logotipos que se ven nítidos a cualquier tamaño
WebP => imágenes más ligeras para la web
[vf]
V: Un enlace relativo apunta a otra página de tu propia web. // Por ejemplo, contacto.html.
F: «Haz clic aquí» es un buen texto para un enlace. // Mejor un texto que diga a dónde lleva.

## Lección: Tablas {tema=tablas}
Las tablas sirven para mostrar **datos tabulares**: horarios, precios, resultados, comparativas. No se deben usar para colocar elementos en la página (eso se hacía hace veinte años; hoy se hace con CSS).

### Estructura
```
<table>
  <caption>Horario del lunes</caption>
  <thead>
    <tr>
      <th>Hora</th>
      <th>Asignatura</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>8:30</td>
      <td>Matemáticas</td>
    </tr>
    <tr>
      <td>9:25</td>
      <td>Inglés</td>
    </tr>
  </tbody>
</table>
```

- `<table>`: la tabla entera.
- `<tr>` (table row): una **fila**.
- `<th>` (table header): una celda de **encabezado**, en negrita por defecto.
- `<td>` (table data): una celda normal.
- `<thead>`, `<tbody>` y `<tfoot>` agrupan la cabecera, el cuerpo y el pie.
- `<caption>`: título de la tabla.

Fíjate: en HTML las tablas se construyen **fila a fila**. Dentro de cada `<tr>` van sus celdas, de izquierda a derecha.

### Unir celdas
- `colspan="2"`: la celda ocupa dos columnas.
- `rowspan="2"`: la celda ocupa dos filas.

```
<tr>
  <td colspan="2">Recreo</td>
</tr>
```

### Accesibilidad
Los `<th>` ayudan a los lectores de pantalla a decir a qué columna pertenece cada dato. Con `scope="col"` o `scope="row"` aclaras si el encabezado es de columna o de fila.

### Dar estilo
Por defecto las tablas se ven muy simples. Con unas líneas de CSS (lo verás en las próximas lecciones) quedan mucho mejor:

```
table { border-collapse: collapse; width: 100%; }
th, td { border-bottom: 1px solid #ddd; padding: 8px; text-align: left; }
tbody tr:nth-child(even) { background: #f6f6f6; }
```

`border-collapse: collapse` une los bordes de celdas contiguas, y `nth-child(even)` colorea una fila sí y otra no para leer más fácilmente.

### Tablas en el móvil
Las tablas anchas no caben en una pantalla pequeña. Una solución sencilla es meterlas en un contenedor con `overflow-x: auto`, para que se puedan desplazar horizontalmente.
?? ¿Qué etiqueta crea una fila?
- td
+ tr
- th
= Correcto: table row.
?? ¿Qué hace `colspan="3"`?
+ La celda ocupa tres columnas
- La tabla tiene tres columnas
- La celda ocupa tres filas
= Exacto.
?? ¿Para qué NO se deben usar las tablas?
- Para un horario
+ Para colocar los elementos de la página
- Para una lista de precios
= Bien: la maquetación se hace con CSS.
[ordenar] Ordena las etiquetas de fuera hacia dentro.
1) `<table>`
2) `<tbody>`
3) `<tr>`
4) `<td>`
[unir] Relaciona cada etiqueta con su significado.
`<th>` => celda de encabezado
`<td>` => celda normal
`<caption>` => título de la tabla
`<thead>` => grupo de la cabecera
[vf]
V: Las tablas se construyen fila a fila. // Dentro de cada tr van sus celdas.
F: rowspan une celdas en horizontal. // rowspan une filas (vertical); colspan, columnas.

## Lección: Formularios {tema=formularios}
Los formularios permiten que el usuario **envíe datos**: buscar, registrarse, comprar, dejar un comentario.

```
<form action="/registro" method="post">
  <label for="nombre">Nombre</label>
  <input id="nombre" name="nombre" type="text" required>

  <label for="email">Correo</label>
  <input id="email" name="email" type="email" required>

  <button type="submit">Enviar</button>
</form>
```

- `action`: a dónde se envían los datos.
- `method`: `get` (los datos van en la dirección; para búsquedas) o `post` (van ocultos; para registros y envíos).
- `name`: el nombre con el que llega cada dato al servidor.

### Etiquetas: siempre con label
`<label for="email">` se asocia al campo con `id="email"`. Así, al hacer clic en el texto se activa el campo, y los lectores de pantalla saben qué hay que escribir. Un `placeholder` (texto gris de ejemplo) **no sustituye** a la etiqueta.

### Tipos de input
| type | Para |
|---|---|
| `text` | texto corto |
| `email` | correo (el navegador comprueba el formato) |
| `password` | contraseña (oculta lo que escribes) |
| `number` | números (con `min`, `max`, `step`) |
| `date` | fecha (con calendario) |
| `checkbox` | casilla de sí/no |
| `radio` | elegir una opción de varias |
| `range` | deslizador |
| `color` | selector de color |

En el móvil, el tipo también cambia el teclado: `email` muestra la @ y `number`, los números.

### Otros controles
```
<textarea name="mensaje" rows="4"></textarea>

<select name="curso">
  <option>1.º ESO</option>
  <option>2.º ESO</option>
</select>

<label><input type="radio" name="turno" value="m"> Mañana</label>
<label><input type="radio" name="turno" value="t"> Tarde</label>
```

Los `radio` con el **mismo `name`** forman un grupo: solo se puede marcar uno.

### Validación en el navegador
- `required`: obligatorio.
- `minlength` / `maxlength`: longitud del texto.
- `min` / `max`: límites numéricos.
- `pattern`: una expresión regular.

El navegador no deja enviar el formulario hasta que todo es válido. Pero **el servidor debe volver a comprobarlo**: cualquiera puede saltarse la validación del navegador.

### Agrupar
`<fieldset>` con `<legend>` agrupa campos relacionados, como «Datos de envío».
?? ¿Qué atributo une un `<label>` con su campo?
+ for (que coincide con el id del campo)
- name
- type
= Correcto.
?? ¿Qué tipo de input oculta lo que escribes?
- hidden
+ password
- secret
= Exacto.
?? ¿Cómo se consigue que de varios radio solo se pueda marcar uno?
+ Dándoles el mismo name
- Dándoles el mismo id
- Con required
= Bien.
[huecos] Completa un campo de correo obligatorio.
<input type="[[email]]" name="correo" [[required]]>
[unir] Relaciona cada control con su uso.
`checkbox` => casilla de sí o no
`radio` => una opción entre varias
`select` => lista desplegable
`textarea` => texto largo
[vf]
V: Un placeholder no sustituye a una etiqueta label. // Desaparece al escribir y no siempre lo leen los lectores de pantalla.
F: Si el navegador valida el formulario, el servidor ya no necesita comprobar los datos. // Cualquiera puede saltarse la validación del navegador.

# Fase: CSS
## Lección: Primeros estilos con CSS {tema=css}
CSS decide el aspecto de la página. Una **regla** CSS tiene un **selector** (a qué elementos se aplica) y unas **declaraciones** (qué cambiar):

```
h1 {
  color: #6a58e0;
  font-size: 32px;
}
```

Cada declaración es `propiedad: valor;`.

### Dónde se escribe
Lo mejor es un archivo aparte, enlazado en el `<head>`:

```
<link rel="stylesheet" href="estilos.css">
```

Así una sola hoja de estilos sirve para todas las páginas. También se puede escribir dentro de `<style>` en el head, o en el atributo `style` de un elemento (esto último solo para casos puntuales).

### Selectores básicos
| Selector | Selecciona |
|---|---|
| `p` | todos los párrafos |
| `.aviso` | los elementos con `class="aviso"` |
| `#portada` | el elemento con `id="portada"` |
| `nav a` | los enlaces que están dentro de un nav |
| `h1, h2` | los h1 y los h2 |
| `a:hover` | un enlace cuando el ratón está encima |

Las **clases** son las más usadas: un elemento puede tener varias (`class="boton grande"`) y una clase se puede usar en muchos elementos. Los `id` son únicos en la página.

### Colores
- Por nombre: `red`, `purple`.
- Hexadecimal: `#6a58e0`.
- RGB: `rgb(106, 88, 224)`, y con transparencia `rgb(106 88 224 / 50%)`.
- `color` cambia el texto y `background-color`, el fondo.

### Texto
```
body {
  font-family: system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.6;
}
.destacado { font-weight: bold; text-align: center; }
```

### Unidades
- `px`: píxeles, tamaño fijo.
- `%`: porcentaje del elemento padre.
- `rem`: relativo al tamaño de letra base (si es 16px, `2rem` = 32px). Respeta al usuario que aumenta el tamaño de letra del navegador.
- `vw` / `vh`: porcentaje del ancho y alto de la ventana.

### La cascada
Si varias reglas chocan, gana:
1. La más **específica**: `#id` gana a `.clase`, que gana a `etiqueta`.
2. A igual especificidad, la **última** escrita.

Además, algunas propiedades (como el color o la fuente) se **heredan**: si pones `color` en el `body`, todos los textos lo toman salvo que se indique otro.
?? ¿Qué selector elige los elementos con `class="boton"`?
- `#boton`
+ `.boton`
- `boton`
= Correcto: el punto indica clase.
?? Si `p { color: red }` y `.nota { color: blue }`, ¿de qué color es `<p class="nota">`?
- Rojo
+ Azul
= Exacto: la clase es más específica que la etiqueta.
?? ¿Qué unidad respeta el tamaño de letra que elige el usuario?
- px
+ rem
- vh
= Bien.
[huecos] Completa la regla que pone en morado los títulos h2.
[[h2]] {
  [[color]]: purple;
}
[unir] Relaciona cada selector con lo que selecciona.
`p` => todos los párrafos
`.menu` => los elementos de clase menu
`#logo` => el elemento con id logo
`a:hover` => un enlace con el ratón encima
[vf]
V: Un elemento puede tener varias clases. // Por ejemplo class="boton grande".
F: Un mismo id se puede repetir en varios elementos. // Los id son únicos en la página.

## Lección: El modelo de caja {tema=caja}
Para CSS, **todo elemento es una caja** formada por cuatro capas, de dentro hacia fuera:

1. **Contenido** (content): el texto o la imagen.
2. **Relleno** (padding): espacio entre el contenido y el borde.
3. **Borde** (border).
4. **Margen** (margin): espacio exterior que separa la caja de las demás.

```
.tarjeta {
  padding: 16px;
  border: 2px solid #ddd;
  border-radius: 12px;
  margin: 20px;
}
```

### Lados por separado
`padding-top`, `margin-left`… o en una línea, en el sentido de las agujas del reloj (arriba, derecha, abajo, izquierda):

```
margin: 10px 20px 10px 20px;
margin: 10px 20px;   /* arriba-abajo  izquierda-derecha */
```

### box-sizing: la propiedad que lo cambia todo
Por defecto, `width` solo mide el contenido: una caja con `width: 300px`, `padding: 20px` y borde de 2px ocupa en realidad 344px. Con `box-sizing: border-box`, el `width` incluye relleno y borde, que es mucho más intuitivo. Casi todas las webs empiezan con:

```
* { box-sizing: border-box; }
```

### Centrar una caja
Una caja con ancho fijo se centra horizontalmente con márgenes automáticos:

```
.contenedor { max-width: 800px; margin: 0 auto; }
```

`max-width` en lugar de `width` hace que en pantallas pequeñas la caja se estreche en vez de salirse.

### Bloque y línea
- Los elementos **de bloque** (`div`, `p`, `h1`, `section`) ocupan todo el ancho y empiezan en una línea nueva.
- Los elementos **de línea** (`span`, `a`, `strong`) solo ocupan lo que su contenido y van uno detrás de otro; ignoran `width`, `height` y los márgenes verticales.
- `display: inline-block` mezcla ambos: va en línea, pero respeta tamaños.
- `display: none` oculta el elemento.

### Fondos y sombras
```
.tarjeta {
  background: #fff;
  box-shadow: 0 4px 12px rgb(0 0 0 / 15%);
}
```

### Depurar cajas
Las herramientas del navegador (F12 → Inspeccionar) muestran el modelo de caja de cualquier elemento con sus medidas. Si algo no se coloca donde esperas, casi siempre es un margen o un relleno que no veías.
?? ¿Qué capa está entre el contenido y el borde?
+ padding
- margin
- outline
= Correcto.
?? ¿Qué hace `margin: 0 auto` en una caja con max-width?
- La pega a la izquierda
+ La centra horizontalmente
- Le quita el borde
= Exacto.
?? ¿Qué hace `box-sizing: border-box`?
+ Que el width incluya relleno y borde
- Que la caja no tenga borde
- Que la caja ocupe toda la pantalla
= Bien.
[ordenar] Ordena las capas de la caja de dentro hacia fuera.
1) Contenido
2) Padding
3) Border
4) Margin
[huecos] Completa: 20px de relleno y bordes redondeados de 10px.
.caja {
  [[padding]]: 20px;
  [[border-radius]]: 10px;
}
[vf]
V: Un span es un elemento de línea. // Solo ocupa lo que su contenido.
F: `margin: 5px 10px` pone 5px a izquierda y derecha. // El primero es arriba y abajo; el segundo, izquierda y derecha.

## Lección: Flexbox {tema=flexbox}
**Flexbox** coloca elementos en una **fila o columna** y reparte el espacio entre ellos. Es la herramienta perfecta para menús, barras de botones, tarjetas en fila o centrar cosas.

Se activa en el **contenedor**, y afecta a sus hijos directos:

```
.menu {
  display: flex;
  gap: 16px;
}
```

Con eso, los hijos de `.menu` se colocan uno al lado de otro con 16px de separación.

### Dirección
`flex-direction: row` (por defecto, en fila) o `column` (en columna).

### Alinear en el eje principal: justify-content
En una fila, controla el reparto **horizontal**:
- `flex-start`: al principio.
- `center`: centrados.
- `space-between`: el primero al principio, el último al final y el espacio repartido entre medias.
- `space-around` / `space-evenly`: espacio alrededor de cada uno.

### Alinear en el eje cruzado: align-items
En una fila, controla la posición **vertical**:
- `stretch` (por defecto): estira a la misma altura.
- `center`: centrados verticalmente.
- `flex-start` / `flex-end`: arriba / abajo.

### Centrar algo perfectamente
El truco más buscado de CSS durante años, hoy en tres líneas:

```
.centro {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

### Que los hijos crezcan
- `flex: 1` en un hijo hace que ocupe el espacio sobrante. Si varios hijos tienen `flex: 1`, se lo reparten a partes iguales.
- `flex-wrap: wrap` en el contenedor permite que los elementos pasen a la línea siguiente si no caben.

### Una cabecera típica
```
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
}
```

El logo queda a la izquierda, el menú a la derecha y todo centrado verticalmente.

### Recuerda los ejes
Si cambias a `flex-direction: column`, los ejes se intercambian: `justify-content` pasa a controlar la posición **vertical** y `align-items`, la horizontal. Es la confusión más común con Flexbox.
?? ¿Dónde se pone `display: flex`?
+ En el contenedor
- En cada hijo
- En el body siempre
= Correcto: afecta a los hijos directos del contenedor.
?? En una fila flex, ¿qué propiedad centra los elementos verticalmente?
- justify-content
+ align-items
- flex-wrap
= Exacto.
?? ¿Qué reparte el espacio entre los elementos dejando el primero y el último en los extremos?
+ space-between
- center
- stretch
= Bien.
[huecos] Completa para centrar el contenido en ambos ejes.
.centro {
  display: [[flex]];
  [[justify-content]]: center;
  [[align-items]]: center;
}
[unir] Relaciona cada propiedad con lo que hace.
`gap` => separación entre elementos
`flex-wrap: wrap` => permite pasar a la línea siguiente
`flex: 1` => el hijo ocupa el espacio sobrante
`flex-direction: column` => coloca en columna
[vf]
V: Con flex-direction: column, justify-content controla la posición vertical. // Los ejes se intercambian.
F: Flexbox afecta a todos los descendientes, también a los nietos. // Solo a los hijos directos.

## Lección: Grid y diseño adaptable {tema=grid}
Flexbox reparte en **una dimensión** (fila o columna). **CSS Grid** trabaja en **dos**: filas y columnas a la vez. Es ideal para galerías y para la estructura general de una página.

```
.galeria {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}
```

Tres columnas iguales. La unidad `fr` significa «fracción del espacio libre»: `2fr 1fr` hace la primera columna el doble de ancha que la segunda.

### repeat y minmax
```
grid-template-columns: repeat(4, 1fr);
grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
```

La segunda línea es mágica: crea **tantas columnas como quepan**, cada una de al menos 200px. En un móvil saldrá una; en un portátil, cinco. Sin escribir ni una media query.

### Ocupar varias celdas
```
.destacada { grid-column: span 2; }
.cabecera { grid-column: 1 / -1; }   /* de la primera a la última línea */
```

### Áreas con nombre
Para maquetar una página entera:

```
.pagina {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "cabecera cabecera"
    "menu     contenido"
    "pie      pie";
}
header { grid-area: cabecera; }
nav    { grid-area: menu; }
main   { grid-area: contenido; }
footer { grid-area: pie; }
```

### Diseño adaptable (responsive)
Más de la mitad de las visitas web llegan desde el móvil. Una web adaptable se ve bien en cualquier pantalla. Las claves:

1. La etiqueta `<meta name="viewport" content="width=device-width, initial-scale=1">` en el head.
2. Tamaños flexibles (`%`, `fr`, `max-width`) en lugar de anchos fijos.
3. Imágenes que no se salgan: `img { max-width: 100%; height: auto; }`.
4. **Media queries** para cambiar estilos según el ancho:

```
@media (max-width: 700px) {
  .pagina {
    grid-template-columns: 1fr;
    grid-template-areas: "cabecera" "contenido" "menu" "pie";
  }
}
```

### Móvil primero
Una estrategia muy usada es diseñar primero para el móvil (una columna, sencillo) y añadir con `@media (min-width: …)` las mejoras para pantallas grandes. Obliga a pensar qué es lo importante.

### ¿Grid o Flexbox?
- **Flexbox**: elementos en una línea (menús, botones, una fila de tarjetas).
- **Grid**: rejillas y estructuras de página.

Se combinan sin problema: una página en Grid con una cabecera en Flexbox.
?? ¿Qué significa `1fr`?
+ Una fracción del espacio libre
- Un píxel
- Una fila
= Correcto.
?? ¿Qué hace `repeat(auto-fill, minmax(200px, 1fr))`?
+ Crea tantas columnas de al menos 200px como quepan
- Crea 200 columnas
- Crea una sola columna de 200px
= Exacto.
?? ¿Qué se usa para cambiar los estilos en pantallas pequeñas?
- grid-area
+ Una media query
- flex-wrap
= Bien.
[huecos] Completa una rejilla de 3 columnas iguales con separación.
.rejilla {
  display: [[grid]];
  grid-template-columns: [[repeat]](3, 1fr);
  gap: 12px;
}
[unir] Relaciona cada herramienta con su uso ideal.
Flexbox => elementos en una sola línea
Grid => rejillas en dos dimensiones
media query => estilos según el tamaño de pantalla
`max-width: 100%` => imágenes que no se salen
[vf]
V: Grid y Flexbox se pueden combinar en la misma página. // Por ejemplo, la página en Grid y la cabecera en Flexbox.
F: El diseño adaptable solo importa en ordenadores. // Más de la mitad de las visitas llegan desde el móvil.
