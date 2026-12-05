---
parte: 8
id: txt-binarios-reversing
t: Reversing y explotación de binarios: fundamentos
cat: Ciberseguridad
sub: Pwn y reversing
nivel: Avanzado
desc: Entiende cómo funcionan los programas compilados por dentro para analizarlos y para escribir código más seguro: memoria y pila, ensamblador x86-64 básico, reversing con Ghidra, cómo se producen los desbordamientos de búfer y qué protecciones los frenan (canarios, NX/DEP, ASLR, PIE, RELRO), y las ideas de ROP, heap, condiciones de carrera y otras arquitecturas. Para retos y laboratorios autorizados.
temas: Memoria; Ensamblador; Ghidra; Desbordamientos; Protecciones; ROP; Heap; Arquitecturas
---
# Fase: Leer programas
## Lección: Memoria, pila y ensamblador {tema=no}
### Las zonas de memoria de un proceso
- **Código** (*.text*): las instrucciones.
- **Datos** (*.data*, *.bss*): variables globales.
- **Heap**: memoria pedida en tiempo de ejecución (`malloc`, `new`).
- **Pila** (*stack*): variables locales y **direcciones de retorno** de las funciones. Crece hacia direcciones bajas.

### Registros x86-64
- `rip`: siguiente instrucción.
- `rsp`: cima de la pila. `rbp`: base del marco actual.
- `rax`: valor de retorno. Los argumentos van en `rdi`, `rsi`, `rdx`, `rcx`, `r8`, `r9` (convención System V de Linux).

### Instrucciones frecuentes
`mov` (copiar), `add`/`sub`, `cmp` + `je`/`jne` (comparar y saltar), `call` (guarda la dirección de retorno en la pila y salta), `ret` (la saca y vuelve), `push`/`pop`.
?? ¿Dónde se guarda la dirección de retorno de una función?
+ En la pila
- En el heap
- En .data
= Correcto: por eso los desbordamientos de pila son peligrosos.
?? En Linux x86-64, ¿en qué registro llega el primer argumento?
+ rdi
- rax
- rsp
= Exacto.
[unir] Relaciona cada instrucción con lo que hace.
call => guarda el retorno y salta a la función
ret => vuelve a la dirección guardada
cmp => compara dos valores
jne => salta si no son iguales

## Lección: Reversing con Ghidra {tema=no}
**Reversing** es entender qué hace un programa sin su código fuente.

### Método
1. `file` y `checksec`: arquitectura y protecciones.
2. `strings`: textos que dan pistas («Contraseña incorrecta»).
3. Abrir en **Ghidra** (libre, de la NSA): analiza el binario y ofrece un **descompilador** que muestra un C aproximado.
4. Buscar `main` o las referencias al texto encontrado.
5. Renombrar variables y funciones a medida que las entiendes.
6. Confirmar con un **depurador** (`gdb` con extensiones como GEF o pwndbg): poner puntos de ruptura y mirar registros.

### Patrones típicos en retos
- Comparar la entrada con una cadena: la contraseña aparece en `strcmp`.
- Transformaciones byte a byte (XOR, sumas) que hay que **invertir**.
- Comprobaciones que se pueden resolver con lógica o con herramientas de ejecución simbólica (angr).
?? ¿Qué ofrece el descompilador de Ghidra?
+ Una aproximación en C del código compilado
- El código fuente original exacto
- La contraseña directamente
= Correcto: es una reconstrucción.
?? ¿Qué hace un punto de ruptura en gdb?
+ Detiene el programa en una instrucción para inspeccionarlo
- Rompe el programa
- Borra una función
= Exacto.
[ordenar] Ordena un primer análisis.
1) Ver tipo y protecciones con file y checksec
2) Buscar textos con strings
3) Abrir en Ghidra y localizar main
4) Confirmar en el depurador

# Fase: Explotación y defensas
## Lección: Desbordamientos y protecciones {tema=no}
### El fallo
```c
char nombre[16];
gets(nombre); // no comprueba el tamaño
```
Si se escriben más de 16 bytes, se **sobrescribe lo que hay después en la pila**, incluida la dirección de retorno. Al hacer `ret`, el programa salta adonde diga el atacante. Por eso `gets` está prohibido y se usan `fgets` o funciones con límite.

### Las protecciones modernas
- **Canario de pila** (*stack canary*): un valor aleatorio antes de la dirección de retorno; si cambia, el programa aborta.
- **NX / DEP**: la pila no es ejecutable, así que no sirve meter código en ella.
- **ASLR**: las direcciones de la pila, el heap y las librerías cambian en cada ejecución.
- **PIE**: el propio programa también se carga en una dirección aleatoria.
- **RELRO**: protege la tabla GOT (direcciones de funciones de librería) contra escritura; *Full RELRO* la deja de solo lectura.

En los retos se estudia cómo se combinan: por ejemplo, una **fuga de memoria** (leak) revela una dirección y anula el ASLR.

### La defensa de verdad
Lenguajes con memoria segura (Rust, Go…), funciones con límites, compilar con todas las protecciones (`-fstack-protector-strong`, `-D_FORTIFY_SOURCE=2`, PIE, Full RELRO) y analizadores (AddressSanitizer, fuzzing).
?? ¿Qué detecta un canario de pila?
+ Que se ha sobrescrito la zona antes de la dirección de retorno
- Que la pila está vacía
- Un virus en el sistema
= Correcto.
?? ¿Qué hace ASLR?
+ Aleatoriza las direcciones de memoria en cada ejecución
- Cifra la pila
- Prohíbe gets
= Exacto.
?? ¿Qué protege Full RELRO?
+ La tabla GOT, dejándola de solo lectura
- La contraseña del usuario
- La pila contra lectura
= Bien.
[unir] Relaciona cada protección con lo que impide.
NX/DEP => ejecutar código en la pila
Canario => sobrescribir el retorno sin ser detectado
ASLR => conocer de antemano las direcciones
RELRO => sobrescribir la GOT

## Lección: ROP, heap, carreras y otras arquitecturas {tema=no}
### ROP (*Return-Oriented Programming*)
Como la pila no es ejecutable (NX), se encadenan **gadgets**: trocitos de código **ya existente** que terminan en `ret`. Cada `ret` salta al siguiente gadget de la cadena. Herramientas como `ROPgadget` los buscan. Contramedidas: CET/shadow stacks e IBT en procesadores modernos.

### Heap
Errores como **usar memoria tras liberarla** (*use-after-free*), **liberar dos veces** (*double free*) o desbordar un bloque corrompen las estructuras internas del gestor de memoria (en glibc: *tcache*, *fastbins*). Los retos avanzados explotan esas estructuras.

### Condiciones de carrera
Dos hilos o procesos acceden a la vez a un recurso. El clásico es **TOCTOU** (*time of check to time of use*): el programa comprueba un archivo y, antes de usarlo, el atacante lo cambia. Se previene con operaciones atómicas y bloqueos.

### Kernel
Los fallos en el núcleo dan privilegios máximos. Se practican en máquinas virtuales con protecciones como SMEP/SMAP y KASLR.

### Otras arquitecturas
- **ARM** (móviles, Raspberry Pi): argumentos en `x0`-`x7` (AArch64), la dirección de retorno en el registro `lr`.
- **MIPS** (routers): saltos con *delay slot*.
- **RISC-V**: arquitectura abierta, retorno en `ra`.
Se analizan con Ghidra y se ejecutan con QEMU.
?? ¿Por qué ROP funciona aunque la pila no sea ejecutable?
+ Reutiliza código que ya existe en el programa
- Desactiva NX
- Ejecuta código desde la pila
= Correcto.
?? ¿Qué es un use-after-free?
+ Usar memoria del heap después de haberla liberado
- Liberar memoria nunca usada
- Leer la pila
= Exacto.
?? ¿En qué registro guarda ARM la dirección de retorno?
+ lr
- rip
- rsp
= Bien.
[vf]
V: TOCTOU es una condición de carrera entre la comprobación y el uso. // Time of check to time of use.
F: MIPS no se puede analizar con Ghidra. // Ghidra soporta MIPS, ARM y RISC-V.
