---
parte: 8
id: txt-ctf-bandit
t: Empieza en los CTF: guía para Bandit y picoCTF
cat: Ciberseguridad
sub: CTF
nivel: Principiante
desc: Guía propia de NextStep para dar tus primeros pasos en los retos de captura la bandera: aprendes los comandos y la forma de pensar que necesitas para OverTheWire Bandit y picoCTF, y después juegas los retos en sus webs oficiales. No incluye soluciones: te enseña a encontrarlas.
temas: Qué es un CTF; SSH; Archivos y permisos; find y grep; Codificaciones; Leer write-ups
fuente: https://overthewire.org/wargames/bandit/
fuenteT: Los retos se juegan en OverTheWire y picoCTF
---
# Fase: Antes de empezar
## Lección: Qué es un CTF y cómo se juega {tema=no}
Un **CTF** (*Capture The Flag*) es una competición de ciberseguridad en la que cada reto esconde una **bandera** (*flag*): un texto como `picoCTF{...}`. Si la encuentras, la envías y sumas puntos.

### Dos plataformas para empezar
- **OverTheWire Bandit** (overthewire.org): un *wargame* por niveles. Entras por SSH a un servidor y en cada nivel encuentras la contraseña del siguiente. Enseña la terminal de Linux desde cero.
- **picoCTF** (picoctf.org): competición educativa de la Universidad Carnegie Mellon, con un gimnasio de retos abierto todo el año y categorías: *Web*, *Criptografía*, *Forense*, *Reversing*, *Binarios (pwn)* y *General Skills*.

### Las categorías
- **Web**: fallos en aplicaciones web (cookies, inyecciones…).
- **Cripto**: cifrados mal usados o clásicos.
- **Forense**: archivos, imágenes o capturas de red que esconden datos.
- **Reversing**: entender un programa compilado para sacar la bandera.
- **Pwn**: explotar fallos de memoria en un programa.
- **OSINT**: información pública.

### Reglas que importan
- Ataca **solo** los servidores del reto. Hacer lo mismo con sistemas reales sin permiso es delito.
- En Bandit, las normas piden **no publicar las contraseñas** de los niveles. Esta guía respeta eso.
- Tomar notas de cada nivel es la mejor forma de aprender.
?? ¿Qué es una flag en un CTF?
+ Un texto secreto que demuestra que has resuelto el reto
- Un tipo de virus
- La contraseña de tu cuenta
= Correcto.
?? ¿Dónde puedes practicar estos ataques?
+ Solo en los sistemas del reto o en los que tengas permiso
- En cualquier web pública
- En la red de tu instituto
= Exacto: fuera de eso es ilegal.
[unir] Relaciona cada categoría con lo que se hace.
Forense => analizar archivos o capturas
Reversing => entender un programa compilado
Web => buscar fallos en una aplicación web
Cripto => romper cifrados mal usados

# Fase: Bandit: la terminal
## Lección: Conectarse por SSH {tema=no}
Bandit se juega conectándote a un servidor remoto con **SSH**.

### El comando
```
ssh usuario@servidor -p puerto
```
- `usuario` es el nivel (`bandit0`, `bandit1`…).
- `-p` indica el **puerto**: la página de cada nivel dice cuál usar.
- La primera vez te pregunta si confías en el servidor: escribe `yes`.
- Al escribir la contraseña **no se ve nada**: es normal.

### Dónde se escribe
En Linux y macOS, en la Terminal. En Windows 10/11, en PowerShell o en la Terminal de Windows, que ya traen `ssh`.

### Salir y cambiar de nivel
`exit` cierra la conexión. Para el siguiente nivel conectas con el usuario siguiente y la contraseña que hayas encontrado.
?? ¿Qué indica la opción -p en ssh?
+ El puerto al que conectarse
- La contraseña
- El protocolo
= Correcto.
?? Escribes la contraseña y no aparece nada en pantalla. ¿Qué pasa?
+ Es normal: la terminal no muestra la contraseña
- El teclado está roto
- Has fallado la contraseña
= Bien.
[huecos] Completa el comando para entrar como bandit0 al servidor bandit.labs.overthewire.org por el puerto 2220.
ssh [[bandit0]]@bandit.labs.overthewire.org -p [[2220]]

## Lección: Moverse y leer archivos {tema=no}
Los primeros niveles enseñan a **ver qué hay** y **leerlo**.

### Comandos básicos
- `ls` lista archivos; `ls -la` incluye los **ocultos** (empiezan por punto) y muestra detalles.
- `cd carpeta` entra en una carpeta; `cd ..` sube; `pwd` dice dónde estás.
- `cat archivo` muestra el contenido.
- `file archivo` dice qué tipo de archivo es (texto, imagen, binario…).

### Nombres raros
- Un archivo llamado `-` se confunde con una opción: usa `cat ./-`.
- Nombres con espacios: entre comillas, `cat "mi archivo"`, o escapando: `cat mi\ archivo`.

### Permisos
`ls -l` muestra algo como `-rw-r-----`: los permisos de **propietario**, **grupo** y **otros** (r leer, w escribir, x ejecutar). Si no puedes leer un archivo, mira de quién es.
?? ¿Cómo ves también los archivos ocultos?
+ ls -la
- ls -h
- cat -a
= Correcto.
?? Hay un archivo llamado «-». ¿Cómo lo lees?
+ cat ./-
- cat -
- read -
= Exacto: así no se confunde con una opción.
?? ¿Qué comando dice qué tipo de archivo es?
+ file
- type
- what
= Bien.
[unir] Relaciona cada comando con lo que hace.
pwd => muestra la carpeta actual
cd .. => sube una carpeta
cat => muestra el contenido de un archivo
ls -l => lista con permisos y tamaños

## Lección: Buscar con find y grep {tema=no}
En muchos niveles la información está **entre muchos archivos**. Hay que buscar con criterio.

### find: buscar archivos por sus propiedades
```
find . -type f -size 1033c
find / -user bandit7 -group bandit6 2>/dev/null
```
- `-type f` solo archivos; `-size 1033c` tamaño exacto en bytes; `-user` y `-group` propietario.
- `2>/dev/null` **oculta los errores** de «permiso denegado» para ver solo lo útil.

### grep: buscar texto dentro de archivos
```
grep "palabra" archivo
grep -r "palabra" carpeta
```

### Tuberías
La barra `|` pasa la salida de un comando al siguiente:
```
sort datos.txt | uniq -u
```
`sort` ordena y `uniq -u` deja solo las líneas que **no se repiten**. `strings` saca el texto legible de un archivo binario.
?? ¿Qué hace 2>/dev/null?
+ Oculta los mensajes de error
- Borra el archivo
- Guarda la salida en un archivo
= Correcto.
?? ¿Qué combinación deja las líneas que aparecen una sola vez?
+ sort | uniq -u
- uniq | sort
- grep -u
= Exacto: uniq necesita las líneas ordenadas.
?? Quieres el texto legible de un binario. ¿Qué usas?
+ strings
- cat -b
- ls
= Bien.
[huecos] Completa: busca archivos de 33 bytes desde la raíz, ocultando errores.
find / -size [[33c]] 2>[[/dev/null]]

## Lección: Codificaciones y compresión {tema=no}
Varios retos esconden la contraseña **codificada** o **comprimida** varias veces.

### Codificar no es cifrar
Una codificación cambia la forma de representar datos y **se deshace sin clave**:
- **Base64**: letras, números, `+`, `/` y a veces `=` al final. Se decodifica con `base64 -d`.
- **Hexadecimal**: `xxd -r` convierte un volcado hex en el archivo original.
- **ROT13**: cada letra se desplaza 13 posiciones; `tr 'A-Za-z' 'N-ZA-Mn-za-m'` lo deshace.

### Archivos comprimidos
`file` te dice qué es cada capa: `gzip` (`gunzip`), `bzip2` (`bunzip2`), `tar` (`tar xf`). A veces hay que **repetir**: comprobar con `file`, renombrar con la extensión correcta y descomprimir, hasta llegar al texto.

### Trabaja en una carpeta temporal
`mktemp -d` crea una carpeta donde puedes escribir sin molestar a nadie.
?? ¿Qué diferencia hay entre codificar y cifrar?
+ Una codificación se deshace sin clave; un cifrado necesita la clave
- Ninguna
- La codificación es más segura
= Correcto.
?? Un texto termina en «==» y usa letras y números. ¿Qué es probablemente?
+ Base64
- ROT13
- Un archivo gzip
= Exacto.
[ordenar] Ordena cómo pelar un archivo comprimido varias veces.
1) Mirar el tipo con file
2) Renombrar con la extensión correcta
3) Descomprimir con la herramienta adecuada
4) Repetir hasta obtener texto

# Fase: picoCTF y write-ups
## Lección: Tus primeros retos en picoCTF {tema=no}
En el **picoGym** puedes filtrar por categoría y dificultad. Empieza por *General Skills*.

### Método de trabajo
1. **Lee el enunciado dos veces**: las pistas suelen estar en el título.
2. Descarga los archivos y mira **qué son** (`file`, `strings`, abrirlos con un editor hexadecimal).
3. Si es web, abre las **herramientas de desarrollo**: código fuente, cookies, peticiones de red.
4. Si te atascas, usa las **pistas** del propio reto.
5. Apunta lo que pruebas, funcione o no.

### Herramientas útiles y legales
- **CyberChef**: navaja suiza web para decodificar, convertir y analizar datos.
- **Ghidra** (NSA, libre): para *reversing*.
- **Wireshark**: para capturas de red en retos forenses.
- **pwntools** (Python): para retos de binarios.
?? ¿Por dónde conviene empezar en picoGym?
+ General Skills
- Pwn avanzado
- Reversing de kernels
= Correcto.
?? En un reto web, ¿qué miras primero?
+ El código fuente, las cookies y las peticiones en las herramientas de desarrollo
- La IP de la universidad
- Nada, se adivina la flag
= Bien.
[unir] Relaciona cada herramienta con su uso.
CyberChef => decodificar y transformar datos
Ghidra => analizar programas compilados
Wireshark => analizar tráfico de red
pwntools => automatizar retos de binarios

## Lección: Aprender leyendo write-ups {tema=no}
Un **write-up** es la explicación que publica alguien de cómo resolvió un reto. Es una de las mejores formas de aprender, si se usa bien.

### Cómo sacarles partido
- Intenta el reto **antes** de leerlo; si te atascas, lee solo hasta la siguiente pista y vuelve a intentarlo.
- Fíjate en el **razonamiento**, no solo en los comandos: por qué probó eso.
- Reproduce los pasos tú mismo y escribe **tu propio** write-up.
- Busca write-ups de **retos ya terminados**; publicar soluciones de competiciones en curso va contra sus normas.

### Estructura de un buen write-up
1. Enunciado y archivos.
2. Primeras observaciones.
3. Intentos fallidos (también enseñan).
4. La idea clave.
5. Solución y lo aprendido.
?? ¿Cuándo es mejor leer un write-up?
+ Después de intentarlo y atascarte
- Antes de abrir el reto
- Nunca
= Correcto.
?? ¿Se pueden publicar write-ups de una competición en curso?
+ No, va contra las normas de casi todas las competiciones
- Sí, siempre
- Solo en redes sociales
= Bien.
[ordenar] Ordena las partes de un buen write-up.
1) Enunciado y archivos
2) Primeras observaciones
3) Intentos fallidos
4) La idea clave
5) Solución y lo aprendido
