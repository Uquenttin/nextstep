---
parte: 8
id: txt-hojas-calculo
t: Hojas de cálculo: fórmulas que de verdad usarás
cat: Productividad
sub: Hojas de cálculo
nivel: Principiante
desc: Domina las hojas de cálculo (Excel, LibreOffice Calc o Google Sheets): referencias, fórmulas básicas, SI, BUSCARV y BUSCARX, tablas dinámicas y gráficos. Curso escrito por NextStep con ejemplos de presupuestos y notas.
temas: Celdas y referencias; Fórmulas; Funciones lógicas; Búsquedas; Tablas dinámicas; Gráficos
fuente: https://help.libreoffice.org/latest/es/text/scalc/main0000.html
fuenteT: Para ampliar: la ayuda oficial de LibreOffice Calc
---
# Fase: Lo esencial
## Lección: Celdas, rangos y referencias {tema=no}
Una hoja es una cuadrícula de **celdas**. Cada celda se nombra por su columna y su fila: **B3** es la columna B, fila 3. Un **rango** es un grupo de celdas, como `A1:A10`.

### Referencias relativas y absolutas
Cuando copias una fórmula, sus referencias se mueven con ella: son **relativas**. Si quieres que una celda no cambie, fíjala con el símbolo dólar: `$B$1` es una **referencia absoluta**.

Ejemplo: el IVA está en B1 y los precios en A3:A10. En B3 escribes `=A3*$B$1` y al copiar hacia abajo siempre usa B1.
?? ¿Cómo se fija una celda para que no cambie al copiar la fórmula?
+ Con el símbolo dólar: $B$1
- Con comillas: "B1"
- Escribiéndola en mayúsculas
= Correcto.
?? ¿Qué es A1:A10?
+ Un rango de diez celdas de la columna A
- Una división
- Una fórmula
= Exacto.
[vf]
V: Las referencias relativas cambian al copiar la fórmula. // Por eso se llaman relativas.
F: B3 es la fila B, columna 3. // Es la columna B, fila 3.

## Lección: Fórmulas y funciones básicas {tema=no}
Toda fórmula empieza por el signo **=**. Puedes usar operaciones (`=A1+A2`, `=B2*1,21`) o **funciones**.

### Las que más se usan
- `=SUMA(A1:A10)` suma un rango.
- `=PROMEDIO(B2:B20)` calcula la media.
- `=MAX(C2:C9)` y `=MIN(C2:C9)` dan el mayor y el menor.
- `=CONTAR(A:A)` cuenta las celdas con números y `=CONTARA(A:A)` las que no están vacías.
- `=REDONDEAR(D2;2)` redondea a dos decimales.

Según el idioma, los argumentos se separan con **punto y coma** (español) o con coma (inglés).
?? ¿Con qué empieza toda fórmula?
+ Con el signo =
- Con una letra
- Con un paréntesis
= Correcto.
?? ¿Qué función calcula la media?
+ PROMEDIO
- SUMA
- MAX
= Exacto.
[vf]
V: CONTARA cuenta las celdas que no están vacías. // CONTAR solo cuenta las que tienen números.
F: En español los argumentos se separan siempre con coma. // Normalmente con punto y coma.

## Lección: Decisiones con SI {tema=no}
La función **SI** elige un resultado según una condición:
`=SI(B2>=5;"Aprobado";"Suspenso")`

### Varias condiciones
- `Y(...)` se cumple si se cumplen **todas**: `=SI(Y(B2>=5;C2>=5);"Pasa";"Repite")`.
- `O(...)` se cumple si se cumple **alguna**.
- `SI.CONJUNTO` evalúa varias condiciones en orden sin anidar muchos SI.

### Contar y sumar con condición
- `=CONTAR.SI(B2:B30;">=5")` cuenta los aprobados.
- `=SUMAR.SI(A2:A50;"Comida";C2:C50)` suma los gastos de la categoría Comida.
?? ¿Qué devuelve =SI(B2>=5;"Aprobado";"Suspenso") si B2 vale 7?
+ Aprobado
- Suspenso
- 7
= Correcto.
?? ¿Qué función suma solo los gastos de una categoría?
+ SUMAR.SI
- CONTAR.SI
- PROMEDIO
= Exacto.
[ordenar] Ordena los pasos como en la lección.
1) Escribe la condición
2) Indica el valor si se cumple
3) Indica el valor si no se cumple

# Fase: Analizar datos
## Lección: Buscar datos: BUSCARV y BUSCARX {tema=no}
### BUSCARV
`=BUSCARV(valor;tabla;columna;FALSO)` busca un valor en la **primera columna** de una tabla y devuelve el dato de la columna que indiques. El último argumento **FALSO** pide coincidencia exacta.

Ejemplo: `=BUSCARV("P-102";A2:D100;3;FALSO)` devuelve el precio (columna 3) del producto P-102.

### BUSCARX
**BUSCARX** es más moderna y flexible: busca en cualquier columna y devuelve otra, sin contar columnas:
`=BUSCARX("P-102";A2:A100;C2:C100)`.

Si el valor no existe, aparece el error **#N/D**. Puedes mostrar un texto amable con `SI.ERROR`.
?? ¿Qué pide el argumento FALSO en BUSCARV?
+ Coincidencia exacta
- Que no busque nada
- Ordenar la tabla
= Correcto.
?? ¿Qué error aparece si el valor buscado no existe?
+ #N/D
- #DIV/0!
- #REF!
= Exacto.
[vf]
V: BUSCARV busca en la primera columna de la tabla. // Por eso a veces conviene BUSCARX.
F: BUSCARX solo funciona con números. // Sirve igual con textos.

## Lección: Ordenar, filtrar y tablas dinámicas {tema=no}
### Ordenar y filtrar
Convierte tus datos en una **tabla** (con encabezados en la primera fila) y activa los **filtros**: podrás ordenar por cualquier columna y ver solo las filas que cumplan algo.

### Tablas dinámicas
Una **tabla dinámica** resume miles de filas en segundos. Arrastras campos a cuatro zonas:
- **Filas**: por ejemplo, la categoría.
- **Columnas**: por ejemplo, el mes.
- **Valores**: lo que quieres sumar o contar, como el importe.
- **Filtros**: para limitar el resumen, por ejemplo a un año.
[ordenar] Ordena los pasos como en la lección.
1) Pon encabezados en la primera fila
2) Selecciona los datos
3) Inserta la tabla dinámica
4) Arrastra los campos a filas, columnas y valores
?? ¿Para qué sirve una tabla dinámica?
+ Para resumir muchos datos agrupándolos
- Para escribir fórmulas más rápido
- Para cambiar los colores de la hoja
= Correcto.
?? En una tabla dinámica, ¿dónde pones el importe que quieres sumar?
+ En Valores
- En Filtros
- En Filas
= Exacto.

## Lección: Gráficos que se entienden {tema=no}
Elige el gráfico según lo que quieras contar:
- **Columnas o barras** para comparar categorías.
- **Líneas** para ver cómo cambia algo en el tiempo.
- **Circular** solo para pocas partes de un total (como mucho cinco).
- **Dispersión** para ver si dos variables están relacionadas.

### Consejos
- Pon un **título** que diga la conclusión, no solo el tema.
- Empieza el eje de las barras en **cero** para no exagerar diferencias.
- Quita adornos que no aportan: sombras, efectos 3D y demasiados colores.
?? ¿Qué gráfico usarías para ver la evolución de las ventas por mes?
+ Líneas
- Circular
- Dispersión
= Correcto.
?? ¿Por qué el eje de un gráfico de barras debe empezar en cero?
+ Para no exagerar las diferencias
- Porque es más bonito
- Porque lo exige la hoja de cálculo
= Exacto.
[vf]
V: Un gráfico circular funciona mejor con pocas partes. // Con muchas, no se distinguen.
F: Los efectos 3D hacen los gráficos más claros. // Suelen distorsionar los datos.
