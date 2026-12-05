---
img: https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Schachbrett_--_2021_--_9676.jpg/960px-Schachbrett_--_2021_--_9676.jpg
imgAutor: Dietmar Rabich
imgLic: CC BY-SA 4.0
imgFuente: https://commons.wikimedia.org/wiki/File:Schachbrett_--_2021_--_9676.jpg
id: txt-ajedrez-tactica
t: Táctica de ajedrez esencial
cat: Ajedrez
sub: Táctica y cálculo
nivel: Principiante
desc: Los golpes tácticos que deciden la mayoría de las partidas, explicados con diagramas y practicados en el tablero con problemas de partidas reales de cada tema: piezas indefensas, mates básicos, ataque doble, clavada, enfilada, descubiertas, desviación y cómo entrenar el cálculo.
temas: Cómo pensar; Pieza indefensa; Mate del pasillo; Mates básicos; Ataque doble; Clavada; Enfilada; Ataque a la descubierta; Desviación; Eliminar al defensor; Entrenar la táctica
---
# Fase: Antes de los golpes
## Lección: Cómo pensar una jugada {tema=hangingPiece}
La mayoría de las partidas entre aficionados no se deciden por una gran estrategia, sino por **golpes tácticos**: una pieza que se queda sin defensa, un jaque que gana material, un mate que nadie vio. Este curso te enseña a reconocerlos.

### Jaques, capturas y amenazas
Antes de cada jugada, los entrenadores recomiendan revisar, por este orden:

1. **Jaques**: ¿puedo dar jaque? ¿Qué pasa después?
2. **Capturas**: ¿puedo capturar algo? ¿Está defendido?
3. **Amenazas**: ¿puedo atacar algo que obligue a mi rival a responder?

Son las **jugadas forzantes**: dejan al rival pocas respuestas, así que se pueden calcular. Una jugada tranquila deja al rival decenas de opciones; un jaque, a veces solo una.

Y haz la misma revisión **desde el lado contrario**: ¿qué jaques, capturas y amenazas tiene mi rival después de mi jugada? Así evitas la mayoría de los errores graves.

### El valor de las piezas
Para saber si un cambio te conviene, usa estos valores aproximados:

| Pieza | Valor |
|---|---|
| Peón | 1 |
| Caballo | 3 |
| Alfil | 3 |
| Torre | 5 |
| Dama | 9 |
| Rey | infinito (no se puede perder) |

Cambiar un caballo por una torre es «ganar la calidad» (+2). Dar una dama por una torre y un alfil es una pérdida de 1. Pero recuerda que son una guía: una pieza activa vale más que una encerrada, y un mate vale más que todo.

### Piezas indefensas
La táctica más sencilla de todas: **capturar lo que nadie defiende**. Y su versión defensiva: **no dejar piezas sin defensa**. Antes de mover, pregúntate: «¿qué pieza mía se queda sin protección con esta jugada?».

Una buena costumbre es contar **atacantes y defensores**: si una pieza está atacada dos veces y defendida una, se pierde. Si está atacada por una pieza de menos valor (un peón atacando a un caballo), también, aunque esté defendida.

### Calcular con calma
Calcular es imaginar las jugadas sin moverlas. Al principio cuesta ver más de dos jugadas, y es normal. Practica con problemas: en este curso, cada lección tiene en la práctica de abajo problemas de partidas reales del mismo tema.
?? ¿Qué tipo de jugadas conviene revisar primero?
+ Jaques, capturas y amenazas
- Movimientos de peones
- Jugadas del rey
= Correcto: son las jugadas forzantes.
?? ¿Cuánto vale aproximadamente una torre?
- 3
+ 5
- 9
= Exacto.
?? Si una pieza está atacada dos veces y defendida una vez…
+ se puede perder
- está a salvo
- da jaque
= Bien: cuenta siempre atacantes y defensores.
[ordenar] Ordena la revisión que conviene hacer antes de cada jugada.
1) Jaques
2) Capturas
3) Amenazas
[unir] Relaciona cada pieza con su valor aproximado.
Peón => 1
Caballo => 3
Torre => 5
Dama => 9
[vf]
V: Hay que revisar también las amenazas del rival después de tu jugada. // Así se evitan la mayoría de los errores graves.
F: Un alfil y un caballo valen lo mismo en todas las posiciones. // Los valores son una guía: depende de lo activa que esté cada pieza.

# Fase: Mates
## Lección: El mate del pasillo {tema=backRankMate}
Es el mate más frecuente en las partidas de aficionados. Ocurre cuando el rey se queda encerrado en su primera fila **detrás de sus propios peones** y una torre o una dama le da jaque por esa fila.

!tablero 6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1 | Las blancas dan mate con Td8

El rey negro no puede escapar: sus propios peones de f7, g7 y h7 le tapan las casillas de la segunda fila. Basta con **Td8#**.

### Por qué es tan traicionero
Después de enrocar, los tres peones delante del rey son una muralla excelente… hasta que el rival consigue llegar a la primera fila. En las partidas reales suele pasar cuando una torre que defendía esa fila se va a otra parte o se cambia.

### Cómo prevenirlo: la «ventana»
La solución más habitual es crear una salida para el rey moviendo un peón: **h3** (o h6 con negras) o **g3**. Se llama abrir una ventana o «luft» (aire, en alemán). Hazlo en un momento tranquilo de la partida, cuando no te cueste tiempo.

También puedes mantener una torre vigilando la primera fila, aunque así esa torre deja de estar activa.

### Combinaciones con el pasillo
Muchas combinaciones buscan **desviar al único defensor** de la primera fila. Si la única torre que defiende la fila tiene que capturar algo en otra casilla, el mate queda libre. Lo verás en la lección de desviación.

### Señales de alerta
Busca el mate del pasillo cuando veas:
- un rey enrocado con sus tres peones sin mover,
- una columna abierta por la que puede entrar una torre o la dama,
- pocas piezas defendiendo la primera fila.
?? ¿Por qué el rey no puede escapar en el mate del pasillo?
+ Sus propios peones le tapan las casillas de escape
- Porque está en el centro
- Porque no tiene torres
= Correcto.
?? ¿Qué jugada típica previene el mate del pasillo?
- Avanzar la dama
+ Mover un peón delante del rey (h3 o g3) para abrir una salida
- Enrocar largo
= Exacto: es abrir una ventana.
?? En el diagrama, ¿qué jugada da mate?
- Txd1
+ Td8
- h3
= Bien: la torre entra por la octava fila.
[vf]
V: El mate del pasillo es muy frecuente en partidas de aficionados. // Por eso conviene abrir una ventana a tiempo.
F: Solo una torre puede dar el mate del pasillo. // La dama también.
[huecos] Completa la idea.
La salida que se abre al rey moviendo un peón se llama [[ventana|luft]].

## Lección: Otros mates básicos {tema=mateIn1}
Conocer los patrones de mate hace que los veas en un instante en tus partidas.

### Dama y rey contra rey
Con el rey enemigo en una esquina, la dama da mate apoyada por su rey:

!tablero k7/8/1K6/8/8/8/8/7Q w - - 0 1 | Dh8 es mate

El rey blanco de b6 controla a7 y b7, y la dama desde h8 da jaque y controla b8. Ninguna casilla de escape. Cuidado con el error contrario: si el rey negro no estuviera en jaque y no pudiera moverse, sería **ahogado**, que es tablas.

### El mate de la coz
Con el rey rodeado por sus propias piezas, un caballo da mate sin que nadie pueda tapar el jaque (el jaque de caballo no se puede interponer):

!tablero 6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1 | Cf7 es mate

El rey de h8 está ahogado por su torre de g8 y sus peones g7 y h7. Cf7#. En las partidas suele llegar tras un sacrificio de dama que atrae a la torre a g8: es la famosa combinación de Philidor.

### Mate de la dama apoyada
El patrón más común de todos: la dama se coloca **pegada al rey enemigo**, defendida por otra pieza (un peón, un caballo, un alfil). El rey no puede capturarla porque está defendida. Por ejemplo, una dama en g7 defendida por un peón de f6, contra un rey en g8.

### El mate del beso… y el pastor
El «mate del pastor» (1.e4 e5 2.Ac4 Cc6 3.Dh5 Cf6?? 4.Dxf7#) es un mate de dama apoyada: la dama en f7, defendida por el alfil de c4. Funciona contra quien no conoce el peligro; aprende a defenderlo (lo verás en el curso de aperturas) pero no lo busques: si el rival defiende bien, tu dama queda mal colocada.

### Cómo buscar el mate
1. Mira las **casillas de escape** del rey enemigo.
2. Busca qué jaque las cubre todas o deja el rey sin salida.
3. Comprueba que el jaque **no se puede tapar ni capturar** la pieza que lo da.
?? En el primer diagrama, ¿qué hace el rey blanco de b6?
+ Controla las casillas de escape a7 y b7
- Da jaque
- Nada, está de adorno
= Correcto.
?? ¿Por qué no se puede tapar el jaque de un caballo?
+ Porque el caballo salta: no hay casillas en medio
- Porque el caballo es muy fuerte
- Sí se puede tapar
= Exacto.
?? ¿Qué es el ahogado?
- Un tipo de mate
+ Cuando el rey no está en jaque pero no hay ninguna jugada legal: tablas
- Cuando se pierde la dama
= Bien.
[unir] Relaciona cada mate con su pieza protagonista.
Mate de la coz => caballo
Mate del pasillo => torre o dama
Mate del pastor => dama apoyada por el alfil
Rey y dama contra rey => dama con ayuda del rey
[ordenar] Ordena los pasos para buscar un mate.
1) Mirar las casillas de escape del rey enemigo
2) Buscar un jaque que las cubra todas
3) Comprobar que el jaque no se puede tapar ni capturar
[vf]
V: Si el rey no está en jaque y no tiene jugadas legales, es tablas. // Es el ahogado.
F: Una dama pegada al rey enemigo siempre da mate. // Tiene que estar defendida, o el rey la captura.

# Fase: Golpes tácticos
## Lección: El ataque doble {tema=fork}
Un **ataque doble** (también llamado horquilla) es una jugada que ataca **dos objetivos a la vez**. El rival solo puede salvar uno, así que pierdes el otro… él.

### El caballo, rey de las horquillas
El caballo es la pieza más traicionera para el ataque doble, porque ataca en todas direcciones y sus ataques son difíciles de ver:

!tablero r3k2r/pp3ppp/8/1N6/8/8/PPP2PPP/4K2R w Kk - 0 1 | Cc7+ ataca al rey y a la torre

Con **Cc7+** el caballo da jaque al rey de e8 y a la vez ataca la torre de a8. El rey tiene que moverse y el caballo se come la torre. La horquilla de rey y torre (o de rey y dama, la más temida) es muy habitual.

### Todas las piezas pueden hacerlo
- **Peón**: avanza y ataca dos piezas en diagonal. Muy fuerte, porque cualquier pieza vale más que él.
- **Alfil**: ataca por dos diagonales.
- **Torre**: por fila y columna.
- **Dama**: en ocho direcciones; un jaque de dama que además ataca una pieza indefensa gana material constantemente.
- **Rey**: sí, en los finales el rey también ataca dos peones o piezas a la vez.

### Cómo encontrar ataques dobles
1. Localiza los **objetivos**: el rey, la dama, las piezas **indefensas** y las que valen más que tu atacante.
2. Busca una casilla desde la que tu pieza ataque a dos de ellos.
3. Comprueba que esa casilla es segura (o que, aunque te capturen, sales ganando).

Las piezas indefensas son los mejores objetivos: un aforismo del ajedrez dice que **las piezas sueltas se caen**.

### Prepararlo
A veces el ataque doble no está listo y hay que prepararlo: con un cambio o un sacrificio que **lleva** una pieza enemiga a la casilla adecuada para la horquilla. Eso se llama atracción, y lo verás más adelante.
?? En el diagrama, ¿qué atacan los dos objetivos de Cc7+?
+ El rey de e8 y la torre de a8
- La dama y el rey
- Dos peones
= Correcto.
?? ¿Por qué los peones son buenos para el ataque doble?
+ Porque cualquier pieza atacada vale más que ellos
- Porque se mueven en todas direcciones
- Porque no se pueden capturar
= Exacto.
?? ¿Qué piezas son los mejores objetivos?
- Los peones defendidos
+ El rey, la dama y las piezas indefensas
- Las torres sin mover
= Bien.
[ordenar] Ordena los pasos para encontrar un ataque doble.
1) Localizar los objetivos
2) Buscar una casilla que ataque a dos de ellos
3) Comprobar que esa casilla es segura
[vf]
V: El rey también puede hacer ataques dobles. // Sobre todo en los finales.
F: Un ataque doble solo lo puede hacer el caballo. // Todas las piezas pueden.
[huecos] Completa el refrán del ajedrez.
Las piezas [[sueltas|indefensas]] se caen.

## Lección: La clavada {tema=pin}
Una pieza está **clavada** cuando no puede moverse (o no le conviene) porque dejaría expuesta otra pieza más valiosa que está detrás.

!tablero 4k3/8/2n5/1B6/8/8/8/4K3 b - - 0 1 | El caballo de c6 está clavado

El alfil de b5 ataca al caballo de c6, y detrás del caballo, en la misma diagonal, está el rey de e8. El caballo **no puede moverse**: dejaría a su rey en jaque, y eso es ilegal.

### Absoluta y relativa
- **Clavada absoluta**: lo de detrás es el rey. La pieza clavada no puede moverse según las reglas.
- **Clavada relativa**: lo de detrás es otra pieza valiosa (la dama, una torre). La pieza puede moverse, pero perdería lo de detrás.

### Quién clava
Solo clavan las piezas que se mueven en línea: **alfil, torre y dama**. El caballo, el peón y el rey no pueden clavar.

### Cómo aprovechar una clavada
Una pieza clavada es una pieza **paralizada**: no defiende nada, porque no puede moverse para capturar.
1. **Atácala otra vez**, a ser posible con un peón: como no puede huir, la ganas.
2. **Aprovecha lo que ya no defiende**: si un caballo clavado defendía otra pieza, esa pieza está en realidad indefensa.

### Cómo librarse de una clavada
- Interponer otra pieza, o apartar lo de detrás (mover el rey o la dama) para que la clavada deje de importar.
- Atacar a la pieza que clava, por ejemplo con un peón (en la apertura, h6 o a6 contra un alfil que clava).
- Contraatacar con algo más fuerte.

### En la apertura
Las clavadas son constantes en la apertura: un alfil en b5 o g5 que clava un caballo a su rey o su dama. Antes de mover una pieza que está en línea con tu rey o tu dama, pregúntate si te pueden clavar.
?? ¿Qué es una clavada absoluta?
+ La pieza no puede moverse porque detrás está su rey
- La pieza está atacada dos veces
- La pieza está en el centro
= Correcto.
?? ¿Cuál de estas piezas NO puede clavar?
- Alfil
- Torre
+ Caballo
= Exacto: solo clavan las piezas que se mueven en línea.
?? ¿Cuál es una buena forma de aprovechar una pieza clavada?
+ Atacarla otra vez, si puede ser con un peón
- Dejarla tranquila
- Cambiarla enseguida
= Bien: como no puede huir, la ganas.
[unir] Relaciona cada concepto con su significado.
clavada absoluta => detrás está el rey
clavada relativa => detrás hay otra pieza valiosa
pieza clavada => no defiende de verdad
interponer => poner una pieza en medio
[vf]
V: En el diagrama, el caballo de c6 no puede moverse. // Dejaría a su rey en jaque.
F: Una pieza clavada defiende igual de bien que una libre. // Está paralizada: no puede capturar.

## Lección: La enfilada {tema=skewer}
La **enfilada** es la clavada al revés: atacas una pieza valiosa que está **delante**, y cuando se aparta, capturas la que estaba **detrás**.

!tablero 4q3/8/4k3/8/8/8/8/R5K1 w - - 0 1 | Te1+ y la dama de e8 cae

Con **Te1+** la torre da jaque al rey de e6. El rey tiene que apartarse de la columna, y entonces la torre captura la dama de e8, que estaba detrás.

### Clavada y enfilada
| | Delante | Detrás |
|---|---|---|
| Clavada | pieza menos valiosa | pieza más valiosa |
| Enfilada | pieza más valiosa | pieza menos valiosa |

En la clavada, la de delante no se mueve para no perder la de atrás. En la enfilada, la de delante **tiene** que moverse (o le conviene), y se pierde la de atrás.

### Quién hace enfiladas
Como la clavada, solo las piezas de largo alcance: **alfil, torre y dama**.

### Dónde aparecen
- **En los finales** son muy frecuentes: un rey y una torre en la misma fila, columna o diagonal. En los finales de torre contra peón, por ejemplo, la enfilada para capturar la torre que acaba de coronar es una idea clásica.
- **Con jaque**: la enfilada más fuerte es la que empieza con jaque, porque el rival no tiene elección.

### Cómo evitarla
No coloques tu rey y otra pieza valiosa **en la misma línea** (fila, columna o diagonal) si una pieza enemiga de largo alcance puede llegar a ella. Es un consejo sencillo que evita muchas pérdidas en los finales.
?? ¿En qué se diferencia la enfilada de la clavada?
+ En la enfilada la pieza más valiosa está delante
- En la enfilada se usa siempre el caballo
- No se diferencian
= Correcto.
?? En el diagrama, ¿qué pieza gana la torre después de Te1+?
- El rey
+ La dama
- Nada
= Exacto: el rey se aparta y la dama cae.
?? ¿Qué piezas pueden hacer una enfilada?
+ Alfil, torre y dama
- Caballo y peón
- Solo el rey
= Bien.
[vf]
V: La enfilada más fuerte empieza con jaque. // El rival no tiene elección.
F: Conviene poner el rey y la dama en la misma diagonal cerca de un alfil enemigo. // Es justo lo que permite una enfilada.
[unir] Relaciona cada golpe con su descripción.
Clavada => la de delante no se mueve para no perder la de atrás
Enfilada => la de delante se aparta y cae la de atrás
Ataque doble => dos objetivos atacados a la vez
Pieza indefensa => nadie la protege

## Lección: Ataque a la descubierta y jaque doble {tema=discoveredAttack}
Un **ataque a la descubierta** ocurre cuando mueves una pieza y, al apartarse, **deja libre la línea** de otra pieza tuya que estaba detrás. Así atacas con dos piezas en una sola jugada: la que se mueve y la que queda descubierta.

!tablero 4k3/8/8/8/8/2q5/4N3/4R1K1 w - - 0 1 | Cxc3+ gana la dama con jaque a la descubierta

El caballo de e2 tapa la columna de la torre de e1. Con **Cxc3+** el caballo captura la dama y, al apartarse, la torre da jaque al rey de e8. Las negras tienen que atender el jaque y no pueden recuperar nada.

### Por qué es tan fuerte
La pieza que se mueve puede ir a **cualquier sitio**, incluso a una casilla donde la puedan capturar, porque el rival está ocupado atendiendo el ataque de la pieza descubierta. Cuando el descubierto es un **jaque**, se llama **jaque a la descubierta**, y la pieza que se mueve puede comerse casi lo que quiera.

### El jaque doble
Si la pieza que se mueve **también** da jaque, el rey recibe dos jaques a la vez: es un **jaque doble**. Es el golpe más fuerte que existe, porque:
- no se puede tapar (habría que tapar dos líneas),
- no se puede capturar la pieza que da jaque (habría que capturar dos),
- la **única** defensa es mover el rey.

Muchos mates empiezan con un jaque doble.

### El molino
Si se repite un jaque a la descubierta una y otra vez (la pieza que se mueve da jaque, vuelve y descubre otro jaque…), se llama **molino**: la pieza que se mueve va comiendo todo lo que encuentra.

### Cómo detectarlo
Busca tus piezas de largo alcance (alfil, torre, dama) que tengan **una sola pieza tuya** entre ellas y un objetivo enemigo. Esa pieza de en medio es tu «cañón cargado».
?? ¿Qué pasa en un ataque a la descubierta?
+ Una pieza se aparta y deja atacar a otra que estaba detrás
- Se ataca con el rey
- Se cambia la dama
= Correcto.
?? ¿Cuál es la única defensa contra un jaque doble?
- Tapar
- Capturar
+ Mover el rey
= Exacto.
?? En el diagrama, ¿qué pieza da el jaque después de Cxc3?
+ La torre de e1
- El caballo
- El rey blanco
= Bien: es un jaque a la descubierta.
[unir] Relaciona cada golpe con su definición.
Ataque a la descubierta => una pieza se aparta y otra ataca
Jaque doble => dos piezas dan jaque a la vez
Molino => descubiertas repetidas que van ganando material
Jaque a la descubierta => la pieza descubierta da jaque
[vf]
V: En un jaque a la descubierta la pieza que se mueve puede ir a una casilla atacada. // El rival tiene que atender el jaque.
F: Un jaque doble se puede tapar interponiendo una pieza. // Habría que tapar dos líneas a la vez.

# Fase: Combinaciones
## Lección: Desviación y atracción {tema=deflection}
Las combinaciones más bonitas del ajedrez casi siempre usan estas dos ideas: **mover a la fuerza una pieza enemiga** de donde está (desviación) o **a donde tú quieres** (atracción).

### Desviación
Una pieza defensora está haciendo un trabajo importante: defender la primera fila, proteger otra pieza o tapar una casilla. La **desviación** la obliga a dejar ese trabajo.

!tablero 3r2k1/5ppp/8/3q4/8/8/3Q1PPP/4R1K1 w - - 0 1 | Dxd5: si Txd5, Te8 es mate

La torre de d8 tiene dos trabajos: defender la dama de d5 **y** defender la primera fila. Con **Dxd5**, si la torre recaptura (Txd5), se aparta de la primera fila y **Te8** es mate del pasillo. Así que las negras pierden la dama sin compensación. La torre estaba **sobrecargada**.

### Sobrecarga
Una pieza está sobrecargada cuando tiene **demasiados trabajos a la vez**. Para encontrarlas, pregúntate por cada pieza defensora del rival: «¿qué defiende?». Si la respuesta es «dos cosas», probablemente puedas atacar una de ellas y ganar la otra.

### Atracción
La **atracción** obliga a una pieza enemiga (muchas veces el rey) a ir a una casilla mala, casi siempre con un **sacrificio**:
- atraer al rey a una casilla donde recibe un ataque doble,
- atraer una pieza a una casilla donde queda clavada,
- atraer a la torre a g8 para el mate de la coz.

El sacrificio de atracción suele parecer absurdo («¡regala la dama!»), pero el rival no tiene opción de rechazarlo, y la jugada siguiente lo explica todo.

### Cómo pensar
1. ¿Qué piezas enemigas **defienden algo importante**?
2. ¿Puedo **obligarlas a moverse** (desviación)?
3. ¿Hay alguna casilla donde una pieza enemiga **quedaría fatal** y puedo llevarla allí (atracción)?
?? En el diagrama, ¿por qué la torre de d8 no puede recapturar en d5?
+ Porque dejaría la primera fila sin defensa y Te8 sería mate
- Porque está clavada
- Porque no llega
= Correcto.
?? ¿Qué es una pieza sobrecargada?
+ Una que tiene demasiados trabajos de defensa a la vez
- Una pieza con muchas casillas
- Una pieza que vale mucho
= Exacto.
?? ¿Qué busca la atracción?
- Cambiar las damas
+ Llevar una pieza enemiga a una casilla mala
- Proteger al propio rey
= Bien.
[ordenar] Ordena las preguntas para encontrar una desviación.
1) ¿Qué piezas enemigas defienden algo importante?
2) ¿Alguna defiende dos cosas a la vez?
3) ¿Puedo obligarla a moverse?
4) ¿Qué gano cuando se mueve?
[vf]
V: Un sacrificio de atracción no se puede rechazar fácilmente. // Normalmente es forzado.
F: La desviación solo funciona contra la dama. // Funciona contra cualquier pieza defensora.

## Lección: Eliminar al defensor {tema=capturingDefender}
Si una pieza enemiga está defendida por **una sola pieza**, puedes conseguirla en dos pasos: **primero eliminas al defensor**, después capturas lo que defendía.

### La idea
Imagina que la dama negra defiende un caballo, o que un caballo negro en f6 defiende la casilla h7 donde tu dama quiere dar mate. Si cambias o capturas ese defensor, lo que protegía queda libre:

1. **Capturar al defensor** (aunque te cueste una pieza, si lo que ganas vale más).
2. **Cambiarlo**: un alfil por el caballo defensor, por ejemplo.
3. **Ahuyentarlo**: atacarlo con un peón para que se vaya.
4. **Bloquearlo**: interponer una pieza en su línea de defensa.

### Un ejemplo típico de ataque
En muchas partidas, el caballo de f6 es el gran defensor del enroque: protege h7 y cubre h5. Por eso es tan habitual la jugada **Axf6**: el alfil de g5 se cambia por ese caballo, y de repente la dama blanca puede entrar en h7 o h5.

### Contar defensores
La clave de esta lección es mirar las piezas enemigas y contar **cuántas** veces están defendidas. Las que dependen de un único defensor son vulnerables. Esa misma pregunta, aplicada a tus piezas, te dirá dónde eres débil tú.

### Combinar ideas
Las combinaciones reales mezclan varias ideas: eliminas al defensor, aparece un ataque doble; desvías una torre, aparece un mate del pasillo; atraes al rey, aparece una horquilla. Cuantos más patrones conozcas, más combinaciones verás.

### Un consejo para tus partidas
Cuando estés atacando y «casi» haya mate pero una pieza enemiga lo impida, no te rindas: pregúntate si puedes **eliminar, cambiar, ahuyentar o bloquear** a esa pieza.
?? Si una pieza enemiga está defendida por una sola pieza, ¿qué puedes intentar?
+ Eliminar a su defensor y después capturarla
- Atacarla con el rey
- Nada
= Correcto.
?? ¿Por qué es habitual Axf6 al atacar el enroque negro?
+ Porque el caballo de f6 defiende h7 y h5
- Porque el alfil vale más
- Porque da jaque
= Exacto.
[unir] Relaciona cada forma de quitar un defensor con su ejemplo.
Capturarlo => tomar la pieza defensora
Cambiarlo => alfil por el caballo defensor
Ahuyentarlo => atacarlo con un peón
Bloquearlo => interponer una pieza en su línea
[vf]
V: Las piezas defendidas por un único defensor son vulnerables. // Si quitas el defensor, quedan libres.
F: Nunca vale la pena dar una pieza para eliminar un defensor. // Si lo que ganas vale más (un mate, la dama), sí.

## Lección: Cómo entrenar la táctica {tema=tactica}
Ya conoces los golpes principales. Ahora toca convertirlos en **reflejos**: que los veas en tus partidas sin tener que pensarlo.

### Problemas, problemas, problemas
La forma más eficaz de mejorar en táctica es resolver muchos problemas **sencillos**. Los grandes entrenadores lo repiten: es mejor resolver 20 problemas fáciles al día que uno muy difícil a la semana. Los fáciles crean patrones en tu memoria; los difíciles entrenan el cálculo. Necesitas ambos, pero empieza por los primeros.

La práctica de abajo te da problemas de **partidas reales** que se adaptan a tu nivel: si aciertas, suben de dificultad; si fallas, bajan.

### Resolver bien
- **No muevas la primera idea que veas**: busca primero los jaques, capturas y amenazas, y calcula la respuesta del rival.
- **Calcula hasta el final** antes de mover: ¿qué responde el rival? ¿Y después?
- Si fallas, **entiende por qué**: ¿qué jugada del rival no viste? Ese es el aprendizaje.
- Repite los problemas que fallaste unos días después.

### Calcular mejor
- Haz una lista de las **jugadas candidatas** (las forzantes primero) y analízalas una a una.
- Imagina la posición **después** de la secuencia, no solo las jugadas.
- Practica la **visualización**: resuelve problemas sencillos mirando el diagrama sin mover las piezas, o sigue partidas comentadas sin tablero.

### En tus partidas
- Juega partidas con tiempo suficiente (al menos 15 minutos) para poder pensar.
- **Analiza tus derrotas**: casi siempre hay un golpe táctico que no viste. Anótalo.
- Antes de cada jugada, una pregunta de seguridad: «¿qué quiere hacer mi rival?».

### Un plan semanal sencillo
| Día | Qué hacer |
|---|---|
| 5 días | 15-20 minutos de problemas |
| 2 días | 1-2 partidas lentas y su análisis |
| 1 vez | repasar los problemas fallados |

Con constancia, en unas semanas notarás que ves golpes que antes se te escapaban.
?? ¿Qué es más eficaz para crear patrones tácticos?
+ Muchos problemas sencillos
- Un problema muy difícil a la semana
- Leer sin resolver
= Correcto: los fáciles crean patrones.
?? ¿Qué conviene hacer al fallar un problema?
+ Entender qué jugada del rival no viste y repetirlo más adelante
- Pasar al siguiente sin mirar
- Cambiar de tema
= Exacto.
[ordenar] Ordena los pasos para resolver un problema.
1) Buscar jaques, capturas y amenazas
2) Hacer una lista de jugadas candidatas
3) Calcular la respuesta del rival en cada una
4) Elegir la mejor y moverla
[vf]
V: Analizar las derrotas es una de las mejores formas de aprender. // Casi siempre hay un golpe que no viste.
F: Para mejorar en táctica lo mejor es jugar partidas muy rápidas. // Con poco tiempo no hay cálculo; conviene jugar con tiempo suficiente.
[huecos] Completa el consejo.
Antes de cada jugada pregúntate: «¿qué quiere hacer mi [[rival|oponente|contrario]]?».
