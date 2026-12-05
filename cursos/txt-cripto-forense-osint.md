---
parte: 8
id: txt-cripto-forense-osint
t: Criptografía, forense y OSINT para CTF
cat: Ciberseguridad
sub: CTF
nivel: Intermedio
desc: Las tres categorías de CTF más accesibles después de lo básico: la matemática de la criptografía (XOR, aritmética modular, RSA y sus errores típicos), el análisis forense de archivos e imágenes y la búsqueda de información pública (OSINT) de forma ética. Para practicar en retos y laboratorios autorizados.
temas: XOR; Aritmética modular; RSA; Hashes; Forense de archivos; Esteganografía; OSINT
---
# Fase: Criptografía
## Lección: XOR y cifrados clásicos {tema=no}
### XOR
La operación **XOR** (⊕) da 1 si los bits son distintos. Tiene una propiedad clave: **(A ⊕ K) ⊕ K = A**. Cifrar y descifrar es la misma operación.

Fallos típicos en retos:
- **Clave corta repetida**: si conoces parte del texto (por ejemplo, que la bandera empieza por `picoCTF{`), haces XOR con el cifrado y **recuperas la clave**.
- **Reutilizar la misma clave** en dos mensajes: C1 ⊕ C2 = M1 ⊕ M2, y la clave desaparece.

### Cifrados clásicos
- **César**: desplaza cada letra n posiciones. Solo hay 25 opciones: se prueban todas.
- **Vigenère**: César con una palabra clave. Se ataca hallando la longitud de la clave.
- **Sustitución**: cada letra se cambia por otra; se rompe con **análisis de frecuencias** (en español, la E y la A son las más comunes).
?? ¿Qué propiedad hace útil el XOR para cifrar?
+ Aplicar XOR dos veces con la misma clave devuelve el original
- Que no se puede deshacer
- Que comprime los datos
= Correcto.
?? Conoces el inicio del texto en claro y el cifrado XOR. ¿Qué obtienes?
+ Una parte de la clave, haciendo XOR entre ambos
- Nada útil
- La clave privada RSA
= Exacto.
?? ¿Por qué el cifrado César es débil?
+ Solo tiene 25 claves posibles
- Porque usa números
- Porque es moderno
= Bien.
[huecos] Completa la tabla del XOR.
1 XOR 1 = [[0]] y 1 XOR 0 = [[1]]

## Lección: Aritmética modular y RSA {tema=no}
### Módulo
*a mod n* es el resto de dividir a entre n: 17 mod 5 = 2. Es como un reloj: en módulo 12, 10 + 5 = 3.

### RSA en una página
1. Elegir dos primos grandes **p** y **q**; **n = p·q**.
2. φ(n) = (p−1)(q−1).
3. Elegir **e** (normalmente 65537) y calcular **d**, el **inverso de e módulo φ(n)**.
4. Cifrar: **c = mᵉ mod n**. Descifrar: **m = cᵈ mod n**.

La seguridad depende de que sea **imposible factorizar n** en tiempo razonable.

### Errores que aparecen en CTF
- **n pequeño**: se factoriza con herramientas o bases de datos de factores.
- **e muy pequeño** (e = 3) y mensaje corto: mᵉ < n, y basta con la raíz cúbica.
- **p y q muy cercanos**: método de Fermat.
- **El mismo n** con distintos e para el mismo mensaje: ataque de módulo común.

### Hashes
Un **hash** (SHA-256) es una huella de tamaño fijo, de un solo sentido. Para contraseñas se usan funciones **lentas** con **sal** (bcrypt, Argon2). MD5 y SHA-1 están **rotos** para firmas. Los retos de «romper un hash» se resuelven con diccionarios, no invirtiéndolo.
?? ¿Cuánto es 17 mod 5?
+ 2
- 3
- 85
= Correcto.
?? ¿En qué se basa la seguridad de RSA?
+ En la dificultad de factorizar n
- En que e sea secreto
- En que los mensajes sean cortos
= Exacto: e es público.
?? ¿Por qué se usa sal al guardar contraseñas?
+ Para que dos contraseñas iguales den hashes distintos y no sirvan tablas precalculadas
- Para cifrar la contraseña
- Para que el hash sea más corto
= Bien.
[ordenar] Ordena la creación de claves RSA.
1) Elegir dos primos p y q
2) Calcular n = p·q
3) Calcular φ(n) = (p−1)(q−1)
4) Elegir e y calcular su inverso d

# Fase: Forense y OSINT
## Lección: Forense de archivos e imágenes {tema=no}
### Primer reconocimiento
- `file` identifica el tipo por su contenido, no por la extensión.
- `strings` muestra el texto legible (a veces la bandera está ahí).
- `xxd` o un editor hexadecimal muestran los **bytes mágicos**: `89 50 4E 47` es PNG, `FF D8 FF` es JPEG, `50 4B` es ZIP.
- `exiftool` lee los **metadatos**: cámara, fecha, coordenadas GPS, autor.

### Archivos dentro de archivos
`binwalk` busca archivos incrustados (un ZIP al final de una imagen, por ejemplo). Las cabeceras dañadas se arreglan corrigiendo los bytes mágicos.

### Esteganografía
Esconder datos **dentro** de otro archivo: en los bits menos significativos de los píxeles (LSB), en canales de color, en el espectrograma de un audio. Herramientas: `zsteg`, `steghide`, visores de canales.

### Capturas de red
En un `.pcap`, Wireshark permite seguir conversaciones (*Follow TCP Stream*) y exportar archivos transferidos por HTTP.
?? ¿Qué indican los bytes `89 50 4E 47` al principio?
+ Que es una imagen PNG
- Que es un ZIP
- Que es un JPEG
= Correcto.
?? ¿Qué herramienta muestra las coordenadas GPS de una foto?
+ exiftool
- strings
- ping
= Exacto.
[unir] Relaciona cada herramienta con su uso.
binwalk => archivos incrustados
exiftool => metadatos
Wireshark => capturas de red
zsteg => esteganografía en PNG
[vf]
V: La extensión de un archivo puede mentir sobre su tipo. // Por eso se usa file.
F: Si una imagen se ve normal, no puede esconder datos. // La esteganografía es invisible.

## Lección: OSINT con ética {tema=no}
**OSINT** (*Open Source Intelligence*) es obtener información de **fuentes públicas**: buscadores, mapas, redes sociales, registros públicos y metadatos.

### Técnicas en retos
- **Operadores de búsqueda**: `site:`, `filetype:`, comillas para frases exactas.
- **Búsqueda inversa de imágenes** para saber dónde se tomó una foto.
- **Geolocalización**: carteles, idioma, matrículas, vegetación y la posición del sol.
- **Archivos de webs** antiguas (Wayback Machine).
- Metadatos de documentos y fotos.

### Límites legales y éticos
- Practica con **retos diseñados** para OSINT o con información sobre **ti mismo**.
- Investigar, recopilar o publicar datos de una persona concreta sin un motivo legítimo puede ser **acoso** o vulnerar la protección de datos (en España, el RGPD y la LOPDGDD).
- Nunca uses ingeniería social contra personas reales fuera de un ejercicio autorizado.

### Protegerte
Haz OSINT sobre ti: busca tu nombre, revisa qué fotos tienen ubicación, qué perfiles son públicos y en qué filtraciones aparece tu correo.
?? ¿Qué hace el operador `site:`?
+ Limita la búsqueda a un sitio web
- Busca imágenes
- Traduce la página
= Correcto.
?? ¿Dónde es correcto practicar OSINT?
+ En retos diseñados para ello o sobre uno mismo
- Sobre compañeros de clase sin que lo sepan
- Sobre cualquier persona pública o privada
= Exacto.
[ordenar] Ordena un método de geolocalización de una foto.
1) Revisar los metadatos
2) Buscar pistas visibles (carteles, idioma)
3) Hacer una búsqueda inversa de la imagen
4) Confirmar en un mapa o vista de calle
