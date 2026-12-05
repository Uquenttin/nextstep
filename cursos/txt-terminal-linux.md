---
parte: 8
id: txt-terminal-linux
t: La terminal de Linux sin miedo
cat: Sistemas y nube
sub: Linux
nivel: Principiante
desc: Maneja la terminal de Linux (y de macOS) con soltura: moverte por carpetas, crear y copiar archivos, buscar texto, permisos, procesos y tuberías. Curso escrito por NextStep, con órdenes que puedes probar sin riesgo.
temas: Navegar; Archivos; Buscar; Permisos; Procesos; Tuberías
fuente: https://www.gnu.org/software/coreutils/manual/
fuenteT: Para ampliar: el manual de GNU Coreutils
---
# Fase: Moverse y manejar archivos
## Lección: Dónde estoy y cómo me muevo {tema=no}
La terminal es una ventana donde escribes **órdenes** en lugar de hacer clic. Siempre estás «dentro» de una carpeta, el **directorio actual**.

### Las tres órdenes básicas
- `pwd` muestra la ruta del directorio actual.
- `ls` lista lo que hay; `ls -l` lo muestra con detalles y `ls -a` incluye los ocultos.
- `cd carpeta` entra en una carpeta; `cd ..` sube un nivel y `cd ~` vuelve a tu carpeta personal.

### Rutas
Una ruta **absoluta** empieza en la raíz `/`, como `/home/ana/fotos`. Una ruta **relativa** parte del directorio actual, como `fotos/viaje`.
?? ¿Qué orden muestra en qué carpeta estás?
+ pwd
- ls
- cd
= Correcto.
?? ¿Cómo subes un nivel de carpeta?
+ cd ..
- cd /
- ls ..
= Exacto.
[vf]
V: Una ruta absoluta empieza por /. // Parte de la raíz del sistema.
F: ls -a oculta los archivos ocultos. // Al revés: los muestra.

## Lección: Crear, copiar, mover y borrar {tema=no}
### Crear
- `mkdir proyectos` crea una carpeta; `mkdir -p a/b/c` crea también las intermedias.
- `touch notas.txt` crea un archivo vacío.

### Copiar y mover
- `cp origen destino` copia un archivo; `cp -r` copia carpetas enteras.
- `mv viejo.txt nuevo.txt` **renombra**; `mv archivo.txt carpeta/` lo mueve.

### Borrar con cuidado
- `rm archivo.txt` borra un archivo **sin pasar por la papelera**.
- `rm -r carpeta` borra una carpeta y todo su contenido.
- Antes de borrar en masa, comprueba con `ls` qué vas a borrar.
[ordenar] Ordena los pasos como en la lección.
1) Crea la carpeta con mkdir
2) Entra en ella con cd
3) Crea un archivo con touch
4) Comprueba el resultado con ls
?? ¿Qué orden renombra un archivo?
+ mv
- cp
- rm
= Correcto.
?? ¿Qué pasa con un archivo borrado con rm?
+ Se borra sin pasar por la papelera
- Va a la papelera
- Se oculta
= Exacto.
[huecos] Completa las órdenes.
[[mkdir]] fotos
[[cp]] -r fotos copia_fotos

## Lección: Ver el contenido de los archivos {tema=no}
- `cat archivo.txt` muestra todo el archivo de golpe.
- `less archivo.txt` lo muestra por páginas: avanzas con la barra espaciadora y sales con **q**.
- `head -n 5` muestra las primeras líneas y `tail -n 5` las últimas.
- `tail -f registro.log` se queda mirando el archivo y muestra las líneas nuevas según llegan.
- `wc -l archivo.txt` cuenta las líneas.

### Editores en la terminal
**nano** es el más sencillo: guardas con Ctrl+O y sales con Ctrl+X.
?? ¿Qué orden muestra las últimas líneas de un archivo?
+ tail
- head
- cat
= Correcto.
?? ¿Cómo sales de less?
+ Pulsando q
- Pulsando Ctrl+O
- Cerrando la terminal
= Exacto.
[vf]
V: tail -f sirve para seguir un registro mientras crece. // Muestra las líneas nuevas.
F: wc -l cuenta las palabras. // Cuenta las líneas.
[huecos] Completa la frase.
Para ver las 5 primeras líneas usa [[head]] -n 5 y para contar líneas usa [[wc]] -l.

# Fase: Más poder
## Lección: Buscar archivos y texto {tema=no}
### Buscar archivos
`find . -name "*.txt"` busca, desde la carpeta actual, todos los archivos que acaban en .txt. El asterisco es un **comodín** que significa «cualquier cosa».

### Buscar texto dentro de archivos
- `grep error registro.log` muestra las líneas que contienen «error».
- `grep -i` no distingue mayúsculas, `grep -n` muestra el número de línea y `grep -r` busca en todas las subcarpetas.
?? ¿Qué orden busca texto dentro de los archivos?
+ grep
- find
- ls
= Correcto.
?? ¿Qué significa el asterisco en "*.txt"?
+ Cualquier cosa delante de .txt
- Solo archivos ocultos
- Un archivo llamado asterisco
= Exacto.
[vf]
V: grep -r busca también en las subcarpetas. // r de recursivo.
F: find busca texto dentro de los archivos. // Busca archivos por nombre, tamaño o fecha.
[huecos] Completa la orden que busca «error» sin distinguir mayúsculas.
grep [[-i]] error registro.log

## Lección: Permisos {tema=no}
Cada archivo tiene permisos para tres grupos: el **propietario**, el **grupo** y **los demás**. Para cada uno hay tres permisos: **r** (leer), **w** (escribir) y **x** (ejecutar).

### Leer los permisos
`ls -l` muestra algo como `-rwxr-x---`: el propietario puede leer, escribir y ejecutar; el grupo, leer y ejecutar; los demás, nada.

### Cambiarlos
- `chmod +x script.sh` da permiso de ejecución.
- `chmod 644 notas.txt` deja lectura y escritura al propietario y solo lectura al resto (6 = rw, 4 = r).
- `sudo` ejecuta una orden como administrador: úsalo solo cuando haga falta.
?? ¿Qué orden hace ejecutable un script?
+ chmod +x script.sh
- sudo script.sh
- ls -l script.sh
= Correcto.
?? En los permisos, ¿qué significa la letra w?
+ Escribir
- Ejecutar
- Leer
= Exacto.
[vf]
V: chmod 644 deja al resto solo lectura. // 4 es lectura.
F: Conviene usar sudo para todo. // Solo cuando haga falta: un error con sudo puede romper el sistema.
[huecos] Completa la frase.
Los permisos son r (leer), w ([[escribir]]) y x ([[ejecutar]]).

## Lección: Procesos y tuberías {tema=no}
### Procesos
- `ps aux` lista los programas en marcha y `top` los muestra en directo.
- `kill 1234` pide terminar el proceso con ese número (PID).
- **Ctrl+C** detiene la orden que se está ejecutando en la terminal.

### Tuberías y redirecciones
La **tubería** `|` envía la salida de una orden a la siguiente: `ls | wc -l` cuenta cuántos elementos hay en la carpeta.
- `>` guarda la salida en un archivo (lo **sobrescribe**).
- `>>` la **añade** al final del archivo.
[ordenar] Ordena los pasos como en la lección.
1) Lista los procesos con ps aux
2) Filtra el que buscas con grep
3) Anota su número de proceso
4) Termínalo con kill
?? ¿Qué hace la tubería en ls | wc -l?
+ Envía la salida de ls a wc
- Guarda la salida en un archivo
- Ejecuta ls dos veces
= Correcto.
?? ¿Qué diferencia hay entre > y >>?
+ > sobrescribe el archivo y >> añade al final
- Ninguna
- >> borra el archivo
= Exacto.
