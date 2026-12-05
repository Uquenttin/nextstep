---
img: https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/BalticServers_data_center.jpg/960px-BalticServers_data_center.jpg
imgAutor: BalticServers.com
imgLic: CC BY-SA 3.0
imgFuente: https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg
id: txt-sql
t: SQL desde cero: consulta bases de datos
cat: Programación
sub: Bases de datos
nivel: Principiante
desc: Aprende SQL con una tienda de ejemplo (clientes, productos y pedidos) que puedes consultar en el editor integrado: SELECT, filtros, orden, funciones de resumen, agrupaciones, JOIN, subconsultas y cómo crear y modificar tablas.
temas: SELECT; WHERE; ORDER BY; Agregación; GROUP BY; JOIN; Subconsultas; INSERT UPDATE DELETE; Tablas
---
# Fase: Consultar
## Lección: Bases de datos y SELECT {tema=select}
Una **base de datos relacional** guarda la información en **tablas**, como hojas de cálculo muy ordenadas: cada **fila** es un registro (un cliente, un producto) y cada **columna** es un dato de ese registro (nombre, ciudad, precio). **SQL** es el lenguaje para pedirle cosas a la base de datos, y lo usan casi todas las empresas, apps y webs del mundo.

En este curso trabajarás con la base de datos de una tienda, la misma que tienes en la práctica:

| Tabla | Columnas |
|---|---|
| `clientes` | id, nombre, ciudad, alta |
| `productos` | id, nombre, categoria, precio, stock |
| `pedidos` | id, cliente_id, fecha |
| `lineas` | pedido_id, producto_id, cantidad |

### Tu primera consulta
```
SELECT * FROM clientes;
```

Se lee: «selecciona todas las columnas (`*`) de la tabla clientes». El resultado es otra tabla con las filas encontradas.

### Elegir columnas
Normalmente no quieres todo, sino algunas columnas:

```
SELECT nombre, precio FROM productos;
```

El orden en que las escribes es el orden en que aparecen.

### Calcular y renombrar
En el SELECT puedes hacer cuentas y dar un nombre nuevo a la columna con `AS`:

```
SELECT nombre, precio * 1.21 AS precio_con_iva FROM productos;
SELECT nombre, precio * stock AS valor FROM productos;
```

### Valores distintos
`DISTINCT` elimina las filas repetidas:

```
SELECT DISTINCT ciudad FROM clientes;
```

### Reglas de escritura
- Las palabras de SQL (`SELECT`, `FROM`…) se suelen escribir en **mayúsculas** para distinguirlas de los nombres de tablas y columnas, aunque no es obligatorio.
- Los textos van entre **comillas simples**: `'Madrid'`.
- La consulta termina en punto y coma.
- Puedes repartirla en varias líneas: SQL ignora los saltos de línea, y así se lee mejor.

### El orden lógico
Aunque se escribe empezando por `SELECT`, la base de datos primero mira **de qué tabla** (`FROM`) y después **qué columnas** devolver. Tenerlo en mente ayuda a entender las consultas más complejas de las próximas lecciones.
?? ¿Qué significa el `*` en `SELECT * FROM productos`?
- Multiplicar
+ Todas las columnas
- Todas las tablas
= Correcto.
?? ¿Qué hace `AS` en `SELECT precio * 2 AS doble`?
+ Da un nombre a la columna calculada
- Ordena el resultado
- Filtra filas
= Exacto.
?? ¿Cómo se escriben los textos en SQL?
- Entre comillas dobles
+ Entre comillas simples
- Sin comillas
= Bien: 'Madrid'.
[huecos] Completa la consulta que muestra el nombre y el precio de los productos.
[[SELECT]] nombre, precio [[FROM]] productos;
[unir] Relaciona cada palabra con su función.
SELECT => qué columnas devolver
FROM => de qué tabla
DISTINCT => quita repetidos
AS => pone nombre a una columna
[vf]
V: Cada fila de una tabla es un registro. // Por ejemplo, un cliente.
F: SQL distingue entre mayúsculas y minúsculas en SELECT y FROM. // Las palabras clave se pueden escribir como quieras; en mayúsculas es una costumbre.

## Lección: Filtrar con WHERE {tema=where}
`WHERE` se queda solo con las filas que cumplen una condición:

```
SELECT nombre FROM clientes WHERE ciudad = 'Madrid';
SELECT nombre, precio FROM productos WHERE precio < 30;
```

### Operadores de comparación
| Operador | Significado |
|---|---|
| `=` | igual (¡un solo signo!) |
| `<>` o `!=` | distinto |
| `<`, `>`, `<=`, `>=` | menor, mayor… |

### Combinar condiciones
```
SELECT * FROM productos
WHERE categoria = 'Informática' AND precio > 50;

SELECT * FROM clientes
WHERE ciudad = 'Sevilla' OR ciudad = 'Bilbao';
```

Cuando mezcles `AND` y `OR`, usa paréntesis: `AND` se evalúa antes que `OR`, igual que la multiplicación antes que la suma.

```
SELECT * FROM productos
WHERE (categoria = 'Libros' OR categoria = 'Juegos') AND precio < 20;
```

### Atajos muy útiles
- **IN**: pertenece a una lista. `WHERE ciudad IN ('Sevilla', 'Bilbao', 'Valencia')`
- **BETWEEN**: entre dos valores, ambos incluidos. `WHERE precio BETWEEN 20 AND 60`
- **NOT**: niega. `WHERE ciudad NOT IN ('Madrid')`

### Buscar texto con LIKE
`LIKE` compara con un patrón:
- `%` = cualquier cantidad de caracteres (también ninguno).
- `_` = exactamente un carácter.

```
SELECT * FROM clientes WHERE nombre LIKE 'L%';      -- empieza por L
SELECT * FROM productos WHERE nombre LIKE '%cable%'; -- contiene "cable"
SELECT * FROM productos WHERE nombre LIKE '_a%';    -- segunda letra a
```

### Valores vacíos: NULL
Cuando falta un dato, la casilla vale `NULL` («sin valor»). `NULL` no es cero ni un texto vacío, y **no se compara con `=`**:

```
SELECT * FROM clientes WHERE ciudad IS NULL;
SELECT * FROM clientes WHERE ciudad IS NOT NULL;
```

`WHERE ciudad = NULL` no devuelve nada nunca: es un error muy frecuente.

### Comentarios
En SQL, `--` empieza un comentario de una línea.
?? ¿Qué devuelve `WHERE nombre LIKE '%a'`?
- Nombres que empiezan por a
+ Nombres que terminan en a
- Nombres que tienen una sola a
= Correcto: % antes de la a significa «cualquier cosa delante».
?? ¿Cómo se buscan los clientes sin ciudad?
- `WHERE ciudad = NULL`
+ `WHERE ciudad IS NULL`
- `WHERE ciudad = ''`
= Exacto: NULL se comprueba con IS NULL.
?? ¿Qué filas devuelve `BETWEEN 10 AND 20`?
+ Las de 10 a 20, ambos incluidos
- Las de 11 a 19
- Solo 10 y 20
= Bien.
[huecos] Completa: productos de Libros o Juegos que cuesten menos de 20.
SELECT * FROM productos
WHERE categoria [[IN]] ('Libros', 'Juegos') [[AND]] precio < 20;
[unir] Relaciona cada patrón LIKE con su significado.
`'A%'` => empieza por A
`'%A'` => termina en A
`'%A%'` => contiene una A
`'_A%'` => la segunda letra es A
[vf]
V: AND se evalúa antes que OR. // Por eso conviene usar paréntesis al mezclarlos.
F: NULL es lo mismo que 0. // NULL significa que no hay valor.

## Lección: Ordenar y limitar {tema=orden}
Las bases de datos no garantizan ningún orden si no lo pides. `ORDER BY` ordena el resultado:

```
SELECT nombre, precio FROM productos ORDER BY precio;        -- de menor a mayor
SELECT nombre, precio FROM productos ORDER BY precio DESC;   -- de mayor a menor
```

- `ASC` (ascendente) es el orden por defecto: de menor a mayor, de la A a la Z, de la fecha más antigua a la más reciente.
- `DESC` (descendente) le da la vuelta.

### Varios criterios
Si hay empate en el primero, decide el segundo:

```
SELECT nombre, categoria, precio FROM productos
ORDER BY categoria, precio DESC;
```

Agrupa por categoría alfabéticamente y, dentro de cada una, muestra primero los más caros.

### Ordenar por un cálculo
```
SELECT nombre, precio * stock AS valor FROM productos
ORDER BY valor DESC;
```

### LIMIT: quedarse con los primeros
```
SELECT nombre, precio FROM productos ORDER BY precio LIMIT 3;
```

Devuelve los 3 más baratos. Combinado con `ORDER BY` responde preguntas del tipo «los 5 más vendidos», «el último cliente dado de alta» o «el producto más caro».

`OFFSET` salta filas: `LIMIT 10 OFFSET 20` devuelve de la 21 a la 30. Así se hacen las páginas de resultados de una web.

### El orden de las cláusulas
Las partes de una consulta tienen un orden fijo al escribirlas:

1. `SELECT` columnas
2. `FROM` tabla
3. `WHERE` condición
4. `ORDER BY` criterio
5. `LIMIT` número

```
SELECT nombre, precio
FROM productos
WHERE categoria = 'Informática'
ORDER BY precio DESC
LIMIT 5;
```

Si las desordenas, la base de datos da un error de sintaxis.

### Fechas
Las fechas en formato `'2026-03-15'` (año-mes-día) se ordenan y comparan bien: `WHERE alta >= '2026-01-01' ORDER BY alta DESC` da los clientes de este año, del más reciente al más antiguo.
?? ¿Qué orden usa `ORDER BY precio` si no pones nada más?
+ De menor a mayor
- De mayor a menor
- Ninguno
= Correcto: ASC es el orden por defecto.
?? ¿Cómo obtienes el producto más caro?
- `ORDER BY precio LIMIT 1`
+ `ORDER BY precio DESC LIMIT 1`
- `LIMIT 1 ORDER BY precio`
= Exacto.
?? ¿Qué cláusula va justo después de WHERE?
- FROM
+ ORDER BY
- SELECT
= Bien.
[ordenar] Ordena las cláusulas como se escriben en una consulta.
1) SELECT
2) FROM
3) WHERE
4) ORDER BY
5) LIMIT
[huecos] Completa: los 3 clientes dados de alta más recientemente.
SELECT nombre FROM clientes ORDER BY alta [[DESC]] [[LIMIT]] 3;
[vf]
V: Sin ORDER BY, el orden de las filas no está garantizado. // Puede cambiar de una vez a otra.
F: LIMIT 10 OFFSET 20 devuelve las filas 10 a 20. // Salta 20 y devuelve de la 21 a la 30.

# Fase: Resumir y relacionar
## Lección: Funciones de resumen {tema=agregacion}
Muchas preguntas no piden filas, sino **un número que las resume**: cuántos clientes hay, cuánto vale el producto más caro, cuál es el precio medio. Para eso están las **funciones de agregación**:

| Función | Devuelve |
|---|---|
| `COUNT(*)` | cuántas filas hay |
| `SUM(col)` | la suma |
| `AVG(col)` | la media |
| `MIN(col)` | el menor valor |
| `MAX(col)` | el mayor valor |

```
SELECT COUNT(*) FROM clientes;
SELECT AVG(precio) FROM productos;
SELECT MIN(precio), MAX(precio) FROM productos;
SELECT SUM(precio * stock) AS valor_almacen FROM productos;
```

Todas convierten muchas filas en **una sola**.

### Con WHERE
El `WHERE` se aplica **antes** de resumir:

```
SELECT COUNT(*) FROM productos WHERE precio > 50;
SELECT AVG(precio) FROM productos WHERE categoria = 'Libros';
```

### COUNT y los NULL
- `COUNT(*)` cuenta todas las filas.
- `COUNT(ciudad)` cuenta solo las filas donde `ciudad` no es `NULL`.
- `COUNT(DISTINCT ciudad)` cuenta cuántas ciudades distintas hay.

Las demás funciones (`SUM`, `AVG`…) también ignoran los `NULL`.

### Redondear
`ROUND(AVG(precio), 2)` deja la media con dos decimales.

### Una trampa habitual
No puedes mezclar columnas normales con funciones de resumen sin agrupar:

```
SELECT nombre, MAX(precio) FROM productos;   -- ¡ojo!
```

La pregunta «el nombre del producto más caro» no se resuelve así (según la base de datos da error o un nombre cualquiera). La forma correcta es `ORDER BY precio DESC LIMIT 1` o una subconsulta, que verás pronto. Y si quieres un resumen **por cada** categoría, necesitas `GROUP BY`: es la siguiente lección.
?? ¿Qué devuelve `SELECT COUNT(*) FROM productos WHERE stock = 0`?
+ Cuántos productos están agotados
- La lista de productos agotados
- El stock total
= Correcto: devuelve un número.
?? ¿Qué cuenta `COUNT(DISTINCT ciudad)`?
- Todas las filas
+ Cuántas ciudades distintas hay
- Cuántos clientes no tienen ciudad
= Exacto.
?? ¿Cuándo se aplica el WHERE respecto a la función de resumen?
+ Antes
- Después
= Bien: primero se filtran las filas y luego se resumen.
[unir] Relaciona cada pregunta con su función.
¿Cuántos clientes hay? => COUNT
¿Cuál es el precio medio? => AVG
¿Cuánto suman todos los pedidos? => SUM
¿Cuál es el producto más barato? => MIN
[huecos] Completa: precio medio de Informática con 2 decimales.
SELECT [[ROUND]]([[AVG]](precio), 2) FROM productos WHERE categoria = 'Informática';
[vf]
V: AVG ignora los valores NULL. // Solo hace la media de los que tienen valor.
F: COUNT(ciudad) y COUNT(*) dan siempre lo mismo. // COUNT(ciudad) no cuenta las filas con ciudad NULL.

## Lección: Agrupar con GROUP BY {tema=agrupar}
`GROUP BY` reparte las filas en grupos y calcula el resumen **de cada grupo**:

```
SELECT categoria, COUNT(*) AS productos, AVG(precio) AS precio_medio
FROM productos
GROUP BY categoria;
```

El resultado tiene una fila por cada categoría. Piensa en ello como hacer montones: todos los productos de Libros en un montón, los de Juegos en otro… y después cuentas cada montón.

### La regla de oro
En el `SELECT` solo pueden aparecer:
- las columnas por las que agrupas, y
- funciones de resumen.

`SELECT categoria, nombre, COUNT(*) … GROUP BY categoria` no tiene sentido: en cada grupo hay muchos nombres, ¿cuál mostraría?

### Ordenar los grupos
```
SELECT ciudad, COUNT(*) AS clientes
FROM clientes
GROUP BY ciudad
ORDER BY clientes DESC;
```

Las ciudades con más clientes, primero.

### HAVING: filtrar grupos
`WHERE` filtra **filas** antes de agrupar. Para filtrar **grupos** según su resumen se usa `HAVING`, que va después del `GROUP BY`:

```
SELECT ciudad, COUNT(*) AS clientes
FROM clientes
GROUP BY ciudad
HAVING COUNT(*) >= 3;
```

Solo las ciudades con al menos 3 clientes.

### WHERE y HAVING juntos
```
SELECT categoria, AVG(precio) AS media
FROM productos
WHERE stock > 0
GROUP BY categoria
HAVING AVG(precio) > 30
ORDER BY media DESC;
```

1. `WHERE` descarta los productos sin stock.
2. `GROUP BY` agrupa los que quedan por categoría.
3. `HAVING` se queda con las categorías de media superior a 30.
4. `ORDER BY` las ordena.

### El orden completo de una consulta
`SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` → `LIMIT`. Apréndetelo: es el esqueleto de casi cualquier informe.
?? ¿Para qué sirve HAVING?
- Para filtrar filas antes de agrupar
+ Para filtrar grupos según su resumen
- Para ordenar los grupos
= Correcto.
?? ¿Qué devuelve `SELECT ciudad, COUNT(*) FROM clientes GROUP BY ciudad`?
+ Cuántos clientes hay en cada ciudad
- Cuántas ciudades hay
- La lista de todos los clientes
= Exacto: una fila por ciudad.
?? ¿Qué columna NO puede ir en el SELECT si agrupas por categoría?
- categoria
- COUNT(*)
+ nombre
= Bien: en cada grupo hay muchos nombres.
[ordenar] Ordena las cláusulas de una consulta completa.
1) SELECT
2) FROM
3) WHERE
4) GROUP BY
5) HAVING
6) ORDER BY
[huecos] Completa: categorías con más de 5 productos.
SELECT categoria, COUNT(*) FROM productos
[[GROUP BY]] categoria
[[HAVING]] COUNT(*) > 5;
[vf]
V: WHERE actúa antes de agrupar y HAVING después. // WHERE filtra filas; HAVING filtra grupos.
F: Se puede usar HAVING sin funciones de resumen para sustituir siempre a WHERE. // HAVING es para condiciones sobre los grupos.

## Lección: Relacionar tablas con JOIN {tema=join}
Los datos se reparten en varias tablas para no repetirlos. Un pedido no guarda el nombre del cliente: guarda su número (`cliente_id`), que apunta a la fila de `clientes` con ese `id`. Eso se llama **clave externa** (foreign key), y el `id` de cada tabla es su **clave primaria**.

Así, si un cliente cambia de nombre, solo se cambia en un sitio.

### INNER JOIN
Para juntar las tablas en una consulta se usa `JOIN … ON`:

```
SELECT pedidos.id, pedidos.fecha, clientes.nombre
FROM pedidos
JOIN clientes ON pedidos.cliente_id = clientes.id;
```

Para cada pedido, busca el cliente cuyo `id` coincide con el `cliente_id` del pedido y une sus columnas. `JOIN` a secas es un **INNER JOIN**: solo devuelve las filas que tienen pareja en las dos tablas.

### Alias de tabla
Para no escribir nombres largos:

```
SELECT p.id, p.fecha, c.nombre
FROM pedidos p
JOIN clientes c ON p.cliente_id = c.id;
```

### Varias tablas
Para saber qué productos hay en cada pedido hay que pasar por `lineas`:

```
SELECT c.nombre AS cliente, pr.nombre AS producto, l.cantidad
FROM pedidos p
JOIN clientes c ON p.cliente_id = c.id
JOIN lineas l ON l.pedido_id = p.id
JOIN productos pr ON l.producto_id = pr.id;
```

### LEFT JOIN
¿Y los clientes que nunca han comprado? Con `JOIN` desaparecen, porque no tienen pareja en `pedidos`. `LEFT JOIN` conserva **todas** las filas de la tabla de la izquierda y rellena con `NULL` lo que falta:

```
SELECT c.nombre, p.id
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
WHERE p.id IS NULL;
```

Esta consulta devuelve justo los clientes **sin pedidos**: un truco muy usado.

### JOIN + GROUP BY
La combinación más potente:

```
SELECT c.nombre, COUNT(p.id) AS pedidos
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
GROUP BY c.id
ORDER BY pedidos DESC;
```

Cuántos pedidos ha hecho cada cliente, incluidos los que tienen cero.
?? ¿Qué columna de `pedidos` apunta a la tabla `clientes`?
- id
+ cliente_id
- fecha
= Correcto: es la clave externa.
?? ¿Qué diferencia hay entre JOIN y LEFT JOIN?
+ LEFT JOIN conserva todas las filas de la tabla izquierda aunque no tengan pareja
- LEFT JOIN es más rápido
- No hay diferencia
= Exacto.
?? ¿Qué devuelve un LEFT JOIN con `WHERE p.id IS NULL`?
+ Las filas de la izquierda sin pareja
- Ninguna fila
- Todas las filas
= Bien: por ejemplo, los clientes sin pedidos.
[huecos] Completa para mostrar cada pedido con el nombre de su cliente.
SELECT p.id, c.nombre FROM pedidos p
[[JOIN]] clientes c [[ON]] p.cliente_id = c.id;
[unir] Relaciona cada término con su significado.
clave primaria => identifica cada fila de una tabla
clave externa => apunta a una fila de otra tabla
INNER JOIN => solo filas con pareja en las dos tablas
LEFT JOIN => todas las de la izquierda, con o sin pareja
[vf]
V: Separar los datos en tablas evita repetirlos. // Un cambio se hace en un solo sitio.
F: Con un JOIN normal aparecen los clientes que no tienen pedidos. // Para eso hace falta LEFT JOIN.

## Lección: Subconsultas {tema=subconsultas}
Una **subconsulta** es una consulta dentro de otra, entre paréntesis. Sirve para preguntas en dos pasos.

### Comparar con un valor calculado
«Productos más caros que la media»: primero hay que calcular la media y luego comparar.

```
SELECT nombre, precio FROM productos
WHERE precio > (SELECT AVG(precio) FROM productos);
```

La subconsulta devuelve un solo número y el `WHERE` lo usa como si lo hubieras escrito tú.

### El más caro, con su nombre
Lo que no se podía hacer con `MAX` a secas:

```
SELECT nombre, precio FROM productos
WHERE precio = (SELECT MAX(precio) FROM productos);
```

A diferencia de `ORDER BY … LIMIT 1`, si hay empate devuelve todos los productos con el precio máximo.

### Con IN: una lista de valores
Si la subconsulta devuelve varias filas, se combina con `IN`:

```
SELECT nombre FROM clientes
WHERE id IN (SELECT cliente_id FROM pedidos);
```

Los clientes que han hecho al menos un pedido. Con `NOT IN`, los que no han hecho ninguno.

### EXISTS
`EXISTS` comprueba si la subconsulta devuelve alguna fila:

```
SELECT nombre FROM clientes c
WHERE EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id);
```

Esta subconsulta usa `c.id` de la consulta de fuera: se llama **correlacionada** y se evalúa para cada cliente.

### Subconsultas en el FROM
Una subconsulta puede actuar como una tabla temporal:

```
SELECT AVG(n) FROM (
  SELECT COUNT(*) AS n FROM pedidos GROUP BY cliente_id
);
```

Calcula la media de pedidos por cliente (de los que han comprado).

### ¿Subconsulta o JOIN?
Muchas preguntas se pueden resolver de las dos formas. Elige la que **se lea más clara**: si la pregunta suena a «los que están en…», `IN` o `EXISTS`; si necesitas columnas de las dos tablas, `JOIN`.
?? ¿Qué devuelve la subconsulta en `WHERE precio > (SELECT AVG(precio) FROM productos)`?
+ Un único número: la media
- Una lista de productos
- Nada
= Correcto.
?? Para comparar con una subconsulta que devuelve varias filas se usa…
- =
+ IN
- LIKE
= Exacto.
?? ¿Qué es una subconsulta correlacionada?
+ Una que usa columnas de la consulta de fuera
- Una que tiene un JOIN
- Una que está en el FROM
= Bien.
[huecos] Completa: productos que nunca se han vendido.
SELECT nombre FROM productos
WHERE id [[NOT IN]] (SELECT producto_id FROM lineas);
[ordenar] Ordena cómo se resuelve «productos más caros que la media».
1) La subconsulta calcula la media de precios
2) El resultado se usa en el WHERE
3) Se comparan los productos con ese valor
4) Se devuelven los que lo superan
[vf]
V: Una subconsulta puede usarse como si fuera una tabla en el FROM. // Actúa como una tabla temporal.
F: Una subconsulta no puede usar funciones de resumen. // Es justo uno de sus usos más habituales.

# Fase: Crear y modificar
## Lección: Insertar, actualizar y borrar {tema=modificar}
Hasta ahora solo has leído datos. Estas instrucciones los **cambian**.

### INSERT: añadir filas
```
INSERT INTO clientes (nombre, ciudad, alta)
VALUES ('Marta', 'Toledo', '2026-05-10');
```

Indicas las columnas y sus valores en el mismo orden. El `id` no hace falta: al ser clave primaria entera, la base de datos lo asigna sola. Puedes insertar varias filas a la vez separando los paréntesis con comas.

### UPDATE: cambiar datos
```
UPDATE productos SET precio = 24.99 WHERE id = 7;
UPDATE productos SET precio = precio * 0.9 WHERE categoria = 'Libros';
```

La segunda aplica un 10 % de descuento a todos los libros.

### DELETE: borrar filas
```
DELETE FROM clientes WHERE id = 12;
```

### ¡El WHERE es vital!
`UPDATE` y `DELETE` **sin `WHERE` afectan a todas las filas**:

```
DELETE FROM clientes;          -- ¡borra TODOS los clientes!
UPDATE productos SET stock = 0; -- ¡deja todo agotado!
```

Un buen hábito profesional: antes de un `UPDATE` o `DELETE`, ejecuta un `SELECT` con el mismo `WHERE` para ver exactamente qué filas vas a tocar.

### Transacciones
Una **transacción** agrupa varias instrucciones para que se apliquen todas o ninguna:

```
BEGIN;
UPDATE cuentas SET saldo = saldo - 50 WHERE id = 1;
UPDATE cuentas SET saldo = saldo + 50 WHERE id = 2;
COMMIT;
```

Si algo falla a mitad, `ROLLBACK` deshace todo lo hecho desde el `BEGIN`. Así nunca se queda el dinero «a medio camino» entre dos cuentas.

### Integridad
La base de datos protege sus reglas: si una columna es `NOT NULL`, no te dejará insertar una fila sin ese dato; si `cliente_id` es una clave externa, puede impedir que crees un pedido para un cliente que no existe o que borres un cliente que tiene pedidos.
?? ¿Qué pasa con `DELETE FROM productos;`?
- Da error por falta de WHERE
+ Borra todos los productos
- No hace nada
= Correcto: sin WHERE afecta a todas las filas.
?? ¿Cómo bajas un 10 % el precio de todos los libros?
+ `UPDATE productos SET precio = precio * 0.9 WHERE categoria = 'Libros'`
- `UPDATE productos SET precio = 0.9 WHERE categoria = 'Libros'`
- `SELECT precio * 0.9 FROM productos`
= Exacto. La segunda pondría todos a 0,90 €.
?? ¿Qué hace ROLLBACK?
- Guarda los cambios
+ Deshace los cambios de la transacción
- Borra la tabla
= Bien.
[huecos] Completa para añadir un producto.
[[INSERT]] INTO productos (nombre, categoria, precio, stock)
[[VALUES]] ('Ratón', 'Informática', 15, 30);
[unir] Relaciona cada instrucción con lo que hace.
INSERT => añade filas
UPDATE => cambia datos de filas existentes
DELETE => borra filas
COMMIT => confirma una transacción
[vf]
V: Conviene probar el WHERE con un SELECT antes de un DELETE. // Así ves qué filas vas a borrar.
F: Hay que indicar siempre el id al insertar una fila. // Si es clave primaria entera, la base de datos lo asigna.

## Lección: Crear tablas {tema=tablas}
Para diseñar tu propia base de datos se usa `CREATE TABLE`:

```
CREATE TABLE alumnos (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT UNIQUE,
  nacimiento DATE,
  nota REAL CHECK (nota BETWEEN 0 AND 10)
);
```

### Tipos de datos habituales
| Tipo | Para |
|---|---|
| `INTEGER` | números enteros |
| `REAL` | decimales |
| `TEXT` | textos |
| `DATE` | fechas (como texto 'AAAA-MM-DD') |
| `BOOLEAN` | verdadero/falso (en algunas bases se guarda como 0/1) |

### Restricciones
- `PRIMARY KEY`: identifica cada fila; no se repite ni puede ser nula.
- `NOT NULL`: el dato es obligatorio.
- `UNIQUE`: no puede haber dos iguales (como un email).
- `DEFAULT valor`: valor si no se indica otro.
- `CHECK (condición)`: el valor debe cumplir una regla.
- `REFERENCES tabla(columna)`: clave externa.

```
CREATE TABLE matriculas (
  alumno_id INTEGER REFERENCES alumnos(id),
  asignatura TEXT NOT NULL,
  curso INTEGER DEFAULT 2026
);
```

### Diseñar bien: normalizar
La idea clave de las bases de datos relacionales es **no repetir información**. Si en cada matrícula guardaras el nombre y el email del alumno, al cambiar su email tendrías que cambiarlo en muchas filas (y seguro que se te olvida alguna). Por eso:
- Cada «cosa» (alumnos, asignaturas, pedidos) tiene su propia tabla.
- Las tablas se relacionan con claves.
- Una relación «muchos a muchos» (un pedido tiene muchos productos y un producto está en muchos pedidos) necesita una tabla intermedia, como `lineas` en la tienda.

### Cambiar y borrar tablas
- `ALTER TABLE alumnos ADD COLUMN telefono TEXT;` añade una columna.
- `DROP TABLE alumnos;` borra la tabla **entera, con todos sus datos**. Úsalo con muchísimo cuidado.

### Índices
Un **índice** (`CREATE INDEX idx_ciudad ON clientes(ciudad);`) es como el índice de un libro: hace que las búsquedas por esa columna sean mucho más rápidas en tablas grandes, a cambio de ocupar algo más de espacio.

### ¿Y ahora?
Ya conoces lo esencial de SQL. Los siguientes pasos son practicar con datos reales (muchas webs publican datos abiertos), aprender un sistema concreto como PostgreSQL, MySQL o SQLite, y conectar una base de datos desde un lenguaje como Python o JavaScript.
?? ¿Qué restricción impide que dos alumnos tengan el mismo email?
- NOT NULL
+ UNIQUE
- DEFAULT
= Correcto.
?? ¿Qué hace `DROP TABLE alumnos`?
- Vacía la tabla pero la conserva
+ Borra la tabla y todos sus datos
- Borra una columna
= Exacto: con muchísimo cuidado.
?? ¿Qué necesita una relación «muchos a muchos»?
+ Una tabla intermedia
- Una columna UNIQUE
- Un índice
= Bien: como lineas entre pedidos y productos.
[unir] Relaciona cada restricción con su efecto.
PRIMARY KEY => identifica cada fila
NOT NULL => el dato es obligatorio
DEFAULT => valor si no se indica otro
CHECK => el valor debe cumplir una regla
[huecos] Completa la tabla de asignaturas.
CREATE [[TABLE]] asignaturas (
  id INTEGER [[PRIMARY KEY]],
  nombre TEXT [[NOT NULL]]
);
[vf]
V: Un índice acelera las búsquedas a cambio de ocupar más espacio. // Como el índice de un libro.
F: Repetir el nombre del cliente en cada pedido es un buen diseño. // Si cambia, habría que cambiarlo en muchas filas: es mejor usar claves.
