---
img: https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Estoig_geom%C3%A8tric.jpg/960px-Estoig_geom%C3%A8tric.jpg
imgAutor: Paucabot
imgLic: CC BY-SA 4.0
imgFuente: https://commons.wikimedia.org/wiki/File:Estoig_geom%C3%A8tric.jpg
id: txt-mates-geometria
t: Geometría y trigonometría esencial
cat: Matemáticas
sub: Geometría
nivel: Intermedio
desc: Ángulos, triángulos, el teorema de Pitágoras, áreas y perímetros, volúmenes, semejanza y Tales, y la trigonometría básica (seno, coseno y tangente) para resolver triángulos y problemas reales. Con ejercicios en cada lección y una práctica de ejercicios generados.
temas: Ángulos; Triángulos; Pitágoras; Áreas; Volúmenes; Semejanza; Trigonometría
---
# Fase: Figuras planas
## Lección: Ángulos y triángulos {tema=geometria}
Un **ángulo** mide la abertura entre dos semirrectas con el mismo origen. Se mide en **grados** (°): una vuelta completa son 360°.

### Tipos de ángulos
| Ángulo | Medida |
|---|---|
| Agudo | menos de 90° |
| Recto | exactamente 90° |
| Obtuso | entre 90° y 180° |
| Llano | 180° |

Dos ángulos son **complementarios** si suman 90°, y **suplementarios** si suman 180°.

### Rectas que se cortan
Cuando dos rectas se cortan, los ángulos **opuestos por el vértice** son iguales. Y cuando una recta corta a dos paralelas, aparecen ángulos iguales (alternos internos, correspondientes): es la base de muchas demostraciones.

### Los ángulos de un triángulo
**Los tres ángulos de cualquier triángulo suman 180°.** Si conoces dos, sabes el tercero: con 50° y 70°, el tercero mide 60°.

Para un polígono de *n* lados, los ángulos interiores suman **(n − 2) · 180°**: un cuadrilátero, 360°; un hexágono, 720°.

### Clasificar triángulos
Por sus lados:
- **Equilátero**: tres lados iguales (y tres ángulos de 60°).
- **Isósceles**: dos lados iguales (y los dos ángulos de su base iguales).
- **Escaleno**: los tres distintos.

Por sus ángulos:
- **Acutángulo**: tres ángulos agudos.
- **Rectángulo**: un ángulo recto. Los lados que forman el ángulo recto son los **catetos**; el lado opuesto, el más largo, es la **hipotenusa**.
- **Obtusángulo**: un ángulo obtuso.

### Desigualdad triangular
No todos los tríos de longitudes forman un triángulo: **cada lado debe ser menor que la suma de los otros dos**. Con 2, 3 y 7 cm es imposible (2 + 3 < 7).
?? ¿Cuánto suman los ángulos de un triángulo?
+ 180°
- 360°
- 90°
= Correcto.
?? Un triángulo tiene ángulos de 35° y 90°. ¿Cuánto mide el tercero?
+ 55°
- 45°
- 65°
= Exacto.
?? ¿Cuánto suman los ángulos interiores de un pentágono?
+ 540°
- 360°
- 720°
= Bien: (5 − 2) · 180.
[unir] Relaciona cada triángulo con su definición.
Equilátero => tres lados iguales
Isósceles => dos lados iguales
Escaleno => tres lados distintos
Rectángulo => un ángulo de 90°
[huecos] Completa.
El complementario de 30° es [[60]]°.
El suplementario de 30° es [[150]]°.
[vf]
V: Los ángulos opuestos por el vértice son iguales. // Al cortarse dos rectas.
F: Con lados de 3, 4 y 10 cm se puede construir un triángulo. // 3 + 4 es menor que 10.

## Lección: El teorema de Pitágoras {tema=geometria}
Es probablemente el teorema más famoso de las matemáticas. En un **triángulo rectángulo**:

```
hipotenusa² = cateto₁² + cateto₂²
c² = a² + b²
```

Con catetos de 3 y 4: c² = 9 + 16 = 25 → **c = 5**. El triángulo 3-4-5 se usaba en el antiguo Egipto con una cuerda de 12 nudos para trazar ángulos rectos en las construcciones.

### Calcular un cateto
Si conoces la hipotenusa y un cateto, despeja: **a² = c² − b²**. Hipotenusa 13, cateto 5: a² = 169 − 25 = 144 → **a = 12**.

### Ternas pitagóricas
Números enteros que cumplen el teorema: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25)… y sus múltiplos: (6, 8, 10), (9, 12, 15).

### Aplicaciones
- **Diagonal de un rectángulo**: una pantalla de 16 × 9 tiene diagonal √(256 + 81) = √337 ≈ 18,4. Así se miden las «pulgadas» de las teles.
- **Altura de un triángulo equilátero** de lado *l*: h = √(l² − (l/2)²) = l·√3/2.
- **Distancia entre dos puntos** del plano: entre (1, 2) y (4, 6): √(3² + 4²) = 5.
- **Escaleras**: una escalera de 5 m apoyada a 3 m de la pared alcanza 4 m de altura.

### ¿Es rectángulo?
El teorema funciona también al revés: si c² = a² + b², el triángulo **es rectángulo**. Si c² > a² + b², es obtusángulo; si c² < a² + b², acutángulo (siendo c el lado mayor).

### Errores típicos
- Aplicarlo a triángulos que no son rectángulos.
- Olvidar la raíz cuadrada al final.
- Sumar en lugar de restar al calcular un cateto.
?? Catetos de 6 y 8. ¿Cuánto mide la hipotenusa?
+ 10
- 14
- 100
= Correcto: √(36 + 64).
?? Hipotenusa 10 y un cateto 6. ¿El otro cateto?
+ 8
- 4
- √136
= Exacto: √(100 − 36).
?? ¿A qué triángulos se aplica el teorema de Pitágoras?
+ A los rectángulos
- A todos
- A los equiláteros
= Bien.
[huecos] Completa las ternas pitagóricas.
5, 12, [[13]]
8, [[15]], 17
[unir] Relaciona cada caso con su resultado.
Catetos 3 y 4 => hipotenusa 5
Catetos 5 y 12 => hipotenusa 13
Hipotenusa 25 y cateto 7 => cateto 24
Catetos 1 y 1 => hipotenusa √2
[vf]
V: Si a² + b² = c², el triángulo es rectángulo. // El teorema funciona en los dos sentidos.
F: La hipotenusa es el lado más corto. // Es el más largo, el opuesto al ángulo recto.

## Lección: Perímetros y áreas {tema=geometria}
El **perímetro** es la longitud del contorno (se mide en cm, m…). El **área** es la superficie que ocupa (se mide en cm², m²…). No los confundas: para vallar un jardín necesitas el perímetro; para el césped, el área.

### Fórmulas principales
| Figura | Área |
|---|---|
| Cuadrado de lado l | l² |
| Rectángulo b × h | b · h |
| Triángulo | b · h / 2 |
| Paralelogramo | b · h |
| Rombo (diagonales D y d) | D · d / 2 |
| Trapecio (bases B y b) | (B + b) · h / 2 |
| Círculo de radio r | π · r² |

### El círculo
- **Longitud de la circunferencia**: L = 2 · π · r.
- **Área**: A = π · r².
- π ≈ 3,1416 es el número de veces que la circunferencia contiene a su diámetro, en cualquier círculo.

Una pizza de 30 cm de diámetro (r = 15) tiene un área de π · 225 ≈ 707 cm². Una de 40 cm, ≈ 1 257 cm²: casi el **doble**, aunque el diámetro solo aumenta un tercio. El área crece con el **cuadrado** del tamaño.

### La altura del triángulo
La altura es siempre **perpendicular** a la base que eliges, no un lado cualquiera (salvo en el rectángulo, donde un cateto es la altura sobre el otro).

### Figuras compuestas
Divide la figura en partes conocidas y suma (o resta). Una habitación en forma de L es un rectángulo grande menos uno pequeño, o dos rectángulos.

### Unidades
1 m² = 100 dm² = 10 000 cm². Al pasar de m a cm multiplicas por 100, pero al pasar de m² a cm², por 100² = 10 000. Una hectárea son 10 000 m² (un cuadrado de 100 m de lado, como un campo de fútbol grande).
?? ¿Cuál es el área de un triángulo de base 10 y altura 6?
+ 30
- 60
- 16
= Correcto: 10 · 6 / 2.
?? ¿Cuánto mide la circunferencia de radio 5? (π ≈ 3,14)
+ 31,4
- 78,5
- 15,7
= Exacto: 2 · π · 5.
?? Si duplicas el lado de un cuadrado, su área…
- se duplica
+ se multiplica por 4
- no cambia
= Bien: el área crece con el cuadrado.
[huecos] Calcula.
Área de un rectángulo de 7 × 4: [[28]]
Área de un rombo de diagonales 10 y 6: [[30]]
1 m² son [[10000|10 000|10.000]] cm²
[unir] Relaciona cada figura con su fórmula de área.
Triángulo => base por altura entre 2
Círculo => π por radio al cuadrado
Trapecio => suma de bases por altura entre 2
Rectángulo => base por altura
[vf]
V: Para vallar un jardín necesitas el perímetro. // El área sirve para el césped.
F: Una pizza de 40 cm tiene algo más de área que una de 30 cm. // Tiene casi el doble.

# Fase: Espacio y semejanza
## Lección: Volúmenes {tema=geometria}
El **volumen** es el espacio que ocupa un cuerpo. Se mide en unidades cúbicas: cm³, m³…

### Prismas y cilindros
Para cualquier prisma o cilindro: **volumen = área de la base · altura**.
- **Cubo** de arista a: V = a³.
- **Ortoedro** (caja) a × b × c: V = a · b · c.
- **Cilindro**: V = π · r² · h.

Una lata de 3 cm de radio y 12 cm de alto: π · 9 · 12 ≈ 339 cm³.

### Pirámides y conos
Ocupan exactamente **un tercio** del prisma o cilindro con la misma base y altura:
- **Pirámide**: V = área de la base · h / 3.
- **Cono**: V = π · r² · h / 3.

### Esfera
**V = 4/3 · π · r³**. Y su superficie, 4 · π · r².

### Volumen y capacidad
**1 dm³ = 1 litro**. Por eso 1 m³ son 1 000 litros y 1 cm³ es 1 mililitro. Una piscina de 10 × 5 × 2 m tiene 100 m³ = 100 000 litros.

### Área de la superficie
Para saber cuánta pintura o cartón hace falta, suma las áreas de todas las caras. Una caja de 4 × 3 × 2: 2·(4·3) + 2·(4·2) + 2·(3·2) = 24 + 16 + 12 = 52 unidades².

### Escalar
Si multiplicas todas las medidas de un cuerpo por k:
- las longitudes se multiplican por k,
- las áreas, por k²,
- los volúmenes, por **k³**.

Un cubo con el doble de arista tiene **8 veces** más volumen. Por eso los animales grandes tienen huesos proporcionalmente más gruesos: su peso (volumen) crece mucho más rápido que la sección de sus huesos (área).
?? ¿Cuál es el volumen de un cubo de 3 cm de arista?
+ 27 cm³
- 9 cm³
- 18 cm³
= Correcto.
?? ¿Qué parte de un cilindro ocupa un cono de la misma base y altura?
+ Un tercio
- La mitad
- Lo mismo
= Exacto.
?? ¿Cuántos litros caben en 1 m³?
+ 1 000
- 100
- 10 000
= Bien.
[huecos] Calcula.
Volumen de una caja de 5 × 4 × 3: [[60]]
Si triplicas la arista de un cubo, su volumen se multiplica por [[27]]
[unir] Relaciona cada cuerpo con su volumen.
Cubo => arista al cubo
Cilindro => π r² h
Cono => π r² h / 3
Esfera => 4/3 π r³
[vf]
V: 1 dm³ equivale a 1 litro. // Por eso 1 m³ son 1 000 litros.
F: Si duplicas las medidas de un cuerpo, su volumen se duplica. // Se multiplica por 8.

## Lección: Semejanza y teorema de Tales {tema=geometria}
Dos figuras son **semejantes** si tienen la misma forma aunque distinto tamaño: una es una ampliación o reducción de la otra. Sus ángulos son iguales y sus lados, **proporcionales**.

### La razón de semejanza
Si un triángulo tiene lados 3, 4, 5 y otro 6, 8, 10, la **razón** es 2: cada lado del segundo es el doble. Con razón k, los perímetros se multiplican por k y las áreas por k².

### Triángulos semejantes
Dos triángulos son semejantes si:
- tienen **dos ángulos iguales** (el tercero lo será también), o
- sus tres lados son proporcionales.

### Teorema de Tales
Si varias **rectas paralelas** cortan a dos rectas, los segmentos que determinan son proporcionales. Su consecuencia más útil: una paralela a un lado de un triángulo forma un triángulo pequeño **semejante** al grande.

### Medir alturas con sombras
Tales calculó la altura de las pirámides con las sombras. A la misma hora, los rayos del sol son paralelos, así que los triángulos (objeto + sombra) son semejantes:

```
altura del árbol / sombra del árbol = altura del palo / sombra del palo
x / 12 = 1,5 / 2   →   x = 9 m
```

### Mapas, planos y maquetas
Son figuras semejantes a la realidad. Con escala 1 : 200, 3 cm del plano son 600 cm = 6 m reales. Y una habitación de 10 cm² en el plano mide 10 · 200² cm² = 400 000 cm² = 40 m².

### Fotocopias y pantallas
Ampliar una foto al 150 % es una semejanza de razón 1,5: la foto ocupa 1,5² = 2,25 veces más superficie.
?? ¿Qué tienen iguales dos figuras semejantes?
+ Los ángulos
- Los lados
- El área
= Correcto: los lados son proporcionales.
?? Un palo de 1 m da una sombra de 2 m. Un árbol da una sombra de 10 m. ¿Cuánto mide?
+ 5 m
- 20 m
- 10 m
= Exacto.
?? Si la razón de semejanza es 3, ¿por cuánto se multiplica el área?
+ 9
- 3
- 27
= Bien.
[huecos] Plano a escala 1 : 100.
4 cm en el plano son [[4]] m reales.
[unir] Relaciona cada magnitud con cómo cambia con razón k.
Longitudes => se multiplican por k
Perímetros => se multiplican por k
Áreas => se multiplican por k²
Ángulos => no cambian
[vf]
V: Dos triángulos con dos ángulos iguales son semejantes. // El tercero también será igual.
F: Dos rectángulos cualesquiera son semejantes. // Sus lados tienen que ser proporcionales.

# Fase: Trigonometría
## Lección: Seno, coseno y tangente {tema=trigonometria}
La **trigonometría** relaciona los ángulos con los lados de los triángulos. Permite calcular distancias que no se pueden medir directamente: la altura de una montaña, la anchura de un río, la distancia a una estrella cercana.

### Las razones trigonométricas
En un triángulo rectángulo, para un ángulo agudo α:

| Razón | Definición |
|---|---|
| seno | cateto **opuesto** / hipotenusa |
| coseno | cateto **contiguo** / hipotenusa |
| tangente | cateto opuesto / cateto contiguo |

Una regla para recordarlas: **SOH-CAH-TOA** (Seno = Opuesto/Hipotenusa, Coseno = Adyacente/Hipotenusa, Tangente = Opuesto/Adyacente).

En el triángulo 3-4-5, para el ángulo opuesto al lado 3: sen α = 3/5 = 0,6; cos α = 4/5 = 0,8; tg α = 3/4 = 0,75.

### Valores que conviene saber
| Ángulo | sen | cos | tg |
|---|---|---|---|
| 30° | 1/2 | √3/2 | √3/3 |
| 45° | √2/2 | √2/2 | 1 |
| 60° | √3/2 | 1/2 | √3 |

### Calcular un lado
*Una escalera de 6 m forma un ángulo de 60° con el suelo. ¿A qué altura llega?* La altura es el cateto opuesto al ángulo y la escalera la hipotenusa: h = 6 · sen 60° ≈ 6 · 0,866 ≈ **5,2 m**.

### Calcular un ángulo
Con la calculadora (teclas sin⁻¹, cos⁻¹, tan⁻¹): si tg α = 1, α = 45°. *Una rampa sube 1 m en 12 m de recorrido horizontal*: tg α = 1/12 → α ≈ 4,8°.

### Relaciones fundamentales
- **sen² α + cos² α = 1** (es Pitágoras con hipotenusa 1).
- **tg α = sen α / cos α**.

Si sen α = 0,6, entonces cos α = √(1 − 0,36) = 0,8.

### Medir alturas
*Desde 50 m de la base de un edificio ves su azotea con un ángulo de 30°.* Altura = 50 · tg 30° ≈ 50 · 0,577 ≈ **28,9 m** (más la altura de tus ojos). Así trabajan los topógrafos.

### Consejo para la calculadora
Comprueba que está en modo **grados (DEG)** y no en radianes (RAD): es el error más frecuente en los exámenes.
?? ¿Qué es el seno de un ángulo?
+ Cateto opuesto entre hipotenusa
- Cateto contiguo entre hipotenusa
- Cateto opuesto entre cateto contiguo
= Correcto.
?? ¿Cuánto vale tg 45°?
+ 1
- 0
- √2
= Exacto.
?? Si sen α = 0,8, ¿cuánto vale cos α?
+ 0,6
- 0,2
- 0,8
= Bien: √(1 − 0,64).
[huecos] En un triángulo rectángulo con catetos 5 y 12 e hipotenusa 13, para el ángulo opuesto al cateto 5:
sen α = 5/[[13]]
tg α = 5/[[12]]
[unir] Relaciona cada ángulo con su seno.
30° => 1/2
45° => √2/2
60° => √3/2
90° => 1
[vf]
V: sen² α + cos² α = 1 para cualquier ángulo. // Es el teorema de Pitágoras en el círculo de radio 1.
F: La calculadora debe estar en radianes para usar grados. // Debe estar en modo DEG.
