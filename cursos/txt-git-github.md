---
parte: 8
id: txt-git-github
t: Git y GitHub desde cero
cat: Programación
sub: Herramientas
nivel: Principiante
desc: Aprende a guardar la historia de tu código con Git y a colaborar en GitHub: repositorios, commits, ramas, fusiones, conflictos, remotos y pull requests. Curso escrito por NextStep con ejemplos que puedes probar en tu terminal.
temas: Repositorios; Commits; Ramas; Fusiones; Remotos; Pull requests
fuente: https://git-scm.com/book/es/v2
fuenteT: Para ampliar: el libro Pro Git, gratuito y en español
---
# Fase: Lo básico
## Lección: Qué es Git y para qué sirve {tema=no}
**Git** es un sistema de **control de versiones**: guarda fotos del estado de tus archivos a lo largo del tiempo para que puedas volver atrás, comparar cambios y trabajar en equipo sin pisaros.

### Conceptos clave
- Un **repositorio** es la carpeta del proyecto junto con toda su historia.
- Un **commit** es una foto del proyecto en un momento concreto, con un mensaje que explica el cambio.
- Git es **distribuido**: cada persona tiene una copia completa de la historia en su ordenador.

### Primera configuración
Antes del primer commit, dile a Git quién eres:
```
git config --global user.name "Ana Ruiz"
git config --global user.email "ana@ejemplo.com"
```
Para crear un repositorio nuevo en una carpeta, entra en ella y escribe `git init`.
?? ¿Qué es un commit?
+ Una foto del proyecto en un momento, con un mensaje
- Un archivo de configuración
- Un servidor de GitHub
= Correcto.
?? ¿Qué comando crea un repositorio nuevo en la carpeta actual?
+ git init
- git start
- git new
= Exacto.
[vf]
V: Con Git cada persona tiene una copia completa de la historia. // Por eso se dice que es distribuido.
F: Git y GitHub son lo mismo. // GitHub es un servicio que aloja repositorios de Git.

## Lección: El ciclo de trabajo: add y commit {tema=no}
Git distingue tres zonas:
1. El **directorio de trabajo**, donde editas los archivos.
2. El **área de preparación** (staging), donde eliges qué cambios irán en el próximo commit.
3. El **repositorio**, donde quedan guardados los commits.

### Los comandos del día a día
- `git status` muestra qué archivos han cambiado y cuáles están preparados.
- `git add archivo.txt` prepara un archivo; `git add .` prepara todos los cambios.
- `git commit -m "Añade la portada"` guarda lo preparado con un mensaje.
- `git log --oneline` muestra la historia de commits en una línea cada uno.

### Buenos mensajes
Un buen mensaje dice **qué** cambia y está en presente: «Corrige el cálculo del IVA» es mejor que «cambios».
[ordenar] Ordena los pasos como en la lección.
1) Edita los archivos
2) Prepara los cambios con git add
3) Guarda los cambios con git commit
?? ¿Qué comando muestra qué archivos han cambiado?
+ git status
- git log
- git push
= Correcto.
?? ¿Qué hace git add . ?
+ Prepara todos los cambios para el próximo commit
- Sube los cambios a GitHub
- Borra los archivos nuevos
= Exacto.

## Lección: Ver y deshacer cambios {tema=no}
### Comparar
- `git diff` muestra las líneas cambiadas que **aún no** has preparado.
- `git diff --staged` muestra lo que ya está preparado para el commit.

### Deshacer con cuidado
- `git restore archivo.txt` descarta los cambios de un archivo que no has preparado.
- `git restore --staged archivo.txt` lo saca del área de preparación sin perder tus cambios.
- `git commit --amend` corrige el **último** commit (mensaje o archivos olvidados), mientras no lo hayas compartido.
- `git revert <commit>` crea un commit nuevo que deshace otro: es la forma segura de deshacer algo ya compartido.

### El archivo .gitignore
En **.gitignore** pones lo que Git no debe guardar: carpetas como `node_modules`, archivos temporales o claves secretas.
?? Has compartido un commit con un error. ¿Cuál es la forma segura de deshacerlo?
+ git revert
- Borrar la carpeta .git
- git commit --amend
= Correcto: revert no reescribe la historia compartida.
?? ¿Dónde indicas los archivos que Git debe ignorar?
+ En .gitignore
- En README.md
- En git config
= Exacto.
[vf]
V: git diff sin opciones muestra los cambios que aún no has preparado. // Para lo preparado usa --staged.
F: Conviene guardar las contraseñas en el repositorio. // Van fuera, y listadas en .gitignore si están en un archivo.

# Fase: Ramas y equipo
## Lección: Ramas {tema=no}
Una **rama** es una línea de trabajo independiente. Te permite probar una idea sin tocar la versión estable, que suele estar en la rama **main**.

### Comandos
- `git branch` lista las ramas; la actual lleva un asterisco.
- `git switch -c nueva-portada` crea una rama y se cambia a ella.
- `git switch main` vuelve a la rama principal.

### Fusionar
Cuando la idea funciona, vuelves a main y la unes con `git merge nueva-portada`. Si las dos ramas cambiaron líneas distintas, Git las combina solo.
[ordenar] Ordena los pasos como en la lección.
1) Crea una rama con git switch -c
2) Haz commits en la rama
3) Vuelve a main con git switch main
4) Fusiona con git merge
?? ¿Qué comando crea una rama y se cambia a ella?
+ git switch -c nombre
- git branch -d nombre
- git merge nombre
= Correcto.
?? ¿Para qué sirve una rama?
+ Para trabajar en una idea sin tocar la versión estable
- Para borrar commits antiguos
- Para subir archivos a GitHub
= Exacto.
[huecos] Completa las órdenes para crear una rama y volver a la principal.
git [[switch]] -c portada
git switch [[main]]

## Lección: Conflictos {tema=no}
Un **conflicto** ocurre cuando dos ramas cambian **las mismas líneas** de un archivo. Git no sabe cuál quedarse y te pide que decidas.

### Cómo se ven
Git marca la zona en el archivo:
```
<<<<<<< HEAD
Precio: 10 €
=======
Precio: 12 €
>>>>>>> rebajas
```
La parte de arriba es tu rama actual; la de abajo, la que fusionas.

### Cómo resolverlo
1. Abre el archivo y deja el texto correcto.
2. Borra las marcas de conflicto.
3. Prepara el archivo con `git add`.
4. Termina la fusión con `git commit`.
?? ¿Cuándo aparece un conflicto al fusionar?
+ Cuando dos ramas cambian las mismas líneas
- Siempre que fusionas
- Cuando un archivo es nuevo
= Correcto.
?? Después de editar el archivo con conflicto, ¿qué haces?
+ git add y luego git commit
- git init
- Borrar la rama main
= Exacto.
[vf]
V: Las marcas <<<<<<< y >>>>>>> hay que borrarlas al resolver. // Si no, quedan en el archivo.
F: Git resuelve siempre los conflictos solo. // Te pide que decidas tú.
[huecos] Completa la frase.
Un conflicto aparece cuando dos ramas cambian las mismas [[líneas|lineas]] de un archivo, y se termina con git [[commit]].

## Lección: GitHub, remotos y pull requests {tema=no}
**GitHub** aloja repositorios en internet para compartirlos y colaborar. Tu copia local se conecta con la de GitHub a través de un **remoto**, que suele llamarse **origin**.

### Comandos con remotos
- `git clone URL` descarga un repositorio completo.
- `git push` sube tus commits al remoto.
- `git pull` trae los commits nuevos del remoto y los fusiona.

### Pull requests
Un **pull request** es una propuesta para fusionar tu rama en otra. El equipo revisa los cambios, comenta y, cuando todo está bien, lo fusiona. Es la forma habitual de colaborar en proyectos de código abierto.
[ordenar] Ordena los pasos como en la lección.
1) Clona el repositorio
2) Crea una rama y haz commits
3) Sube la rama con git push
4) Abre un pull request para revisarla
?? ¿Qué comando sube tus commits a GitHub?
+ git push
- git pull
- git clone
= Correcto.
?? ¿Qué es un pull request?
+ Una propuesta para fusionar tu rama, que el equipo revisa
- Un tipo de commit
- Un error de Git
= Exacto.
