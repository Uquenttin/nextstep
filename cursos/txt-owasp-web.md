---
parte: 8
id: txt-owasp-web
t: Seguridad web con OWASP: HTTP, cookies, SQLi, XSS, LFI y JWT
autor: OWASP Foundation
autorUrl: https://owasp.org
autorRed: su web
lic: CC BY-SA 4.0
fuente: https://cheatsheetseries.owasp.org
fuenteT: OWASP Cheat Sheet Series y Web Security Testing Guide (adaptado y traducido por NextStep)
cat: Ciberseguridad
sub: Seguridad web
nivel: Intermedio
desc: Las vulnerabilidades web más comunes explicadas desde cero y con sus defensas, adaptado al español de las guías libres de OWASP: cómo funciona HTTP, cookies y sesiones, inyección SQL, XSS, inclusión de archivos y tokens JWT. Todo para entender y proteger aplicaciones propias o en entornos de práctica autorizados.
temas: HTTP; Cookies y sesiones; Inyección SQL; XSS; LFI y path traversal; JWT
---
# Fase: Cómo habla la web
## Lección: HTTP por dentro {tema=no}
Toda aplicación web es una conversación de **peticiones** y **respuestas** HTTP. Antes de buscar fallos hay que saber leer esa conversación.

### Una petición
```
POST /login HTTP/1.1
Host: tienda.ejemplo
Cookie: sesion=4f9a...
Content-Type: application/x-www-form-urlencoded

usuario=ana&clave=...
```
- La **línea de petición** lleva el **método** (`GET`, `POST`, `PUT`, `DELETE`…), la **ruta** y la versión.
- Las **cabeceras** dan contexto: a qué servidor va (`Host`), qué cookies envía el navegador, en qué formato va el cuerpo.
- El **cuerpo** lleva los datos (en `GET` normalmente no hay cuerpo: los datos van en la URL, tras `?`).

### Una respuesta
```
HTTP/1.1 302 Found
Location: /mi-cuenta
Set-Cookie: sesion=b71c...; HttpOnly; Secure; SameSite=Lax
```
El **código de estado** resume el resultado: `2xx` bien, `3xx` redirección, `4xx` error del cliente (401 no autenticado, 403 prohibido, 404 no existe), `5xx` error del servidor.

### HTTP no tiene memoria
Cada petición es independiente: el servidor no «recuerda» quién eres. Por eso existen las **cookies de sesión**, que el navegador reenvía en cada petición. Casi toda la seguridad web gira en torno a dos preguntas: **¿quién hace esta petición?** y **¿puedo fiarme de lo que trae?**

### Regla de oro de OWASP
**Toda entrada del cliente es controlable por un atacante**: parámetros, cabeceras, cookies, el cuerpo, incluso campos ocultos o desactivados en el formulario. La validación en el navegador ayuda al usuario, pero la seguridad se decide **en el servidor**.

### Herramientas para observar
Las herramientas de desarrollo del navegador (pestaña *Red*) muestran cada petición. Los **proxies de interceptación** como OWASP ZAP permiten pararlas y modificarlas: úsalos solo en aplicaciones propias o laboratorios autorizados.
?? ¿Qué indica un código de estado 403?
+ Que el servidor entiende la petición pero te prohíbe el acceso
- Que la página no existe
- Que el servidor ha fallado
= Correcto: 404 sería «no existe» y 5xx un fallo del servidor.
?? ¿Por qué hacen falta las cookies de sesión?
+ Porque HTTP no recuerda entre peticiones quién eres
- Porque cifran la conexión
- Para que la web cargue más rápido
= Exacto: HTTP no tiene estado.
?? Un formulario tiene un campo de precio oculto. ¿Puede cambiarlo un atacante?
+ Sí, cualquier dato que envía el cliente se puede modificar
- No, los campos ocultos no se pueden tocar
- Solo si el campo no está cifrado
= Por eso el precio debe calcularse en el servidor.
[unir] Relaciona cada parte con su función.
Método => qué acción se pide (GET, POST…)
Cabecera Host => a qué sitio va la petición
Set-Cookie => el servidor guarda un dato en el navegador
Código 302 => redirección a otra dirección
[vf]
V: La validación en JavaScript del navegador no basta para proteger el servidor. // Se puede saltar enviando la petición directamente.
F: Una petición GET siempre es segura porque no lleva cuerpo. // Los datos van en la URL y también son controlables.

## Lección: Cookies y sesiones {tema=no}
Tras iniciar sesión, el servidor entrega un **identificador de sesión** en una cookie. Quien tenga ese identificador **es** el usuario para el servidor, así que protegerlo es crítico.

### Cómo debe ser el identificador
- **Largo y aleatorio** (al menos 64 bits de entropía), generado por un generador criptográfico. Nada de números consecutivos ni datos del usuario.
- **Sin significado**: no debe contener el nombre, el rol ni nada que el cliente pueda interpretar.

### Los atributos de la cookie
- **Secure**: solo se envía por HTTPS, nunca en claro.
- **HttpOnly**: JavaScript no puede leerla, lo que frena el robo de sesión mediante XSS.
- **SameSite** (`Lax` o `Strict`): el navegador no la manda en peticiones iniciadas desde otros sitios, lo que ayuda contra CSRF.
- **Path** y **Domain** lo más restringidos posible; una caducidad razonable.

### Ataques típicos
- **Secuestro de sesión**: robar el identificador (por XSS, red insegura o registros) y usarlo.
- **Fijación de sesión**: el atacante consigue que la víctima inicie sesión con un identificador que él ya conoce. Defensa: **generar un identificador nuevo al iniciar sesión** (y al cambiar de privilegios).
- **CSRF**: una web maliciosa hace que tu navegador envíe una petición a otra donde tienes sesión. Defensas: `SameSite`, **tokens anti-CSRF** en formularios y comprobar el origen.

### Cerrar sesión de verdad
Al salir, el servidor debe **invalidar** la sesión en su lado, no solo borrar la cookie. Las sesiones deben caducar por inactividad y por tiempo total.
?? ¿Qué atributo impide que JavaScript lea la cookie de sesión?
+ HttpOnly
- Secure
- Path
= Correcto: así un XSS no puede leerla directamente.
?? ¿Cuál es la defensa principal contra la fijación de sesión?
+ Generar un identificador nuevo al iniciar sesión
- Usar contraseñas más largas
- Poner Secure en la cookie
= Exacto: el identificador previo deja de servir.
?? ¿Qué hace SameSite=Lax?
+ Evita enviar la cookie en la mayoría de peticiones que vienen de otros sitios
- Cifra la cookie
- Hace que la cookie caduque antes
= Bien: es una defensa contra CSRF.
[ordenar] Ordena lo que debe pasar en un inicio de sesión seguro.
1) El usuario envía sus credenciales por HTTPS
2) El servidor las comprueba
3) Se genera un identificador de sesión nuevo y aleatorio
4) Se envía en una cookie con Secure, HttpOnly y SameSite
[vf]
F: Para cerrar sesión basta con borrar la cookie en el navegador. // El servidor debe invalidar la sesión.
V: Un identificador de sesión no debería incluir el rol del usuario. // Debe ser aleatorio y sin significado.

# Fase: Inyecciones
## Lección: Inyección SQL {tema=no}
La **inyección SQL (SQLi)** aparece cuando la aplicación construye una consulta **pegando texto del usuario** dentro del SQL.

### El fallo
```
consulta = "SELECT * FROM usuarios WHERE nombre = '" + nombre + "'"
```
Si alguien escribe `' OR '1'='1` como nombre, la consulta pasa a ser:
```
SELECT * FROM usuarios WHERE nombre = '' OR '1'='1'
```
y la condición se cumple siempre. Con variaciones se pueden leer otras tablas, saltarse inicios de sesión o modificar datos.

### Tipos que verás en las guías
- **Con error visible**: la base de datos muestra el error y da pistas.
- **UNION**: se añaden resultados de otras tablas a la respuesta.
- **Ciega**: no se ve nada, pero la respuesta cambia (booleana) o tarda más (por tiempo) según la condición.

### La defensa correcta: consultas parametrizadas
```
cursor.execute("SELECT * FROM usuarios WHERE nombre = %s", (nombre,))
```
Con **sentencias preparadas**, el SQL y los datos viajan por separado: el valor nunca se interpreta como código, escriba lo que escriba el usuario. Los ORM las usan por defecto, salvo que se construya SQL a mano.

### Defensas complementarias
- **Lista de valores permitidos** para lo que no se puede parametrizar (nombres de columna en un `ORDER BY`).
- **Mínimo privilegio**: la cuenta de la aplicación no debería poder borrar tablas ni leer las que no usa.
- Escapar caracteres a mano es frágil y **no** es la defensa recomendada.
?? ¿Cuál es la causa de la inyección SQL?
+ Construir la consulta concatenando texto del usuario
- Usar una base de datos antigua
- No cifrar la base de datos
= Correcto.
?? ¿Cuál es la defensa principal según OWASP?
+ Consultas parametrizadas (sentencias preparadas)
- Quitar las comillas a mano
- Ocultar los mensajes de error
= Exacto: el dato nunca se interpreta como SQL.
?? En una SQLi ciega por tiempo, ¿cómo se obtiene información?
+ Midiendo si la respuesta tarda más según una condición
- Leyendo el error en pantalla
- Mirando el código fuente de la web
= Bien.
[huecos] Completa la idea clave.
Con sentencias [[preparadas|parametrizadas]], el SQL y los [[datos]] viajan por separado.
[vf]
V: Un ORM protege de SQLi salvo que se escriba SQL concatenando texto. // Las consultas crudas siguen siendo un riesgo.
F: Ocultar los errores de la base de datos elimina la SQLi. // Solo la hace más difícil de ver: sigue existiendo.

## Lección: Cross-Site Scripting (XSS) {tema=no}
El **XSS** ocurre cuando una página incluye datos del usuario **sin codificarlos** y el navegador los ejecuta como código. El script corre con los permisos de la víctima en ese sitio: puede leer la página, hacer peticiones como ella o robar datos.

### Tres variantes
- **Reflejado**: el dato viene en la petición (por ejemplo `?q=`) y vuelve en la respuesta. Requiere que la víctima abra un enlace preparado.
- **Almacenado**: el dato se guarda (un comentario, un perfil) y afecta a todos los que lo ven.
- **Basado en DOM**: el fallo está en el JavaScript del cliente, que mete datos en la página con funciones peligrosas como `innerHTML`.

### La defensa: codificar según el contexto
No es lo mismo escribir un dato dentro del HTML, de un atributo, de un script o de una URL. La regla de OWASP es **codificar la salida para el contexto exacto**:
- Dentro de HTML: `<` pasa a `&lt;`, `&` a `&amp;`, etc.
- En el DOM, usar `textContent` en lugar de `innerHTML`.
- Las plantillas modernas (React, Vue, Jinja…) codifican por defecto; el peligro está en saltárselo (`dangerouslySetInnerHTML`, `|safe`, `v-html`).
- Si hay que aceptar HTML del usuario, **sanearlo** con una librería probada (como DOMPurify).

### Capas extra
- **Content Security Policy (CSP)**: limita de dónde se pueden cargar y ejecutar scripts.
- Cookies **HttpOnly** para que un XSS no pueda leer la sesión.
?? ¿Qué diferencia al XSS almacenado del reflejado?
+ El almacenado se guarda en el servidor y afecta a todos los que lo ven
- El almacenado solo funciona en móviles
- El reflejado no ejecuta código
= Correcto.
?? ¿Qué es más seguro para poner texto del usuario en la página?
+ textContent
- innerHTML
- document.write
= Exacto: textContent nunca interpreta HTML.
?? ¿Cuál es la defensa principal contra XSS?
+ Codificar la salida según el contexto donde se inserta
- Filtrar la palabra «script»
- Usar HTTPS
= Las listas negras como filtrar «script» se saltan fácilmente.
[unir] Relaciona cada medida con lo que aporta.
Codificación de salida => el dato se muestra como texto
DOMPurify => limpia HTML que hay que aceptar
CSP => limita qué scripts pueden ejecutarse
HttpOnly => el script no puede leer la cookie de sesión
[vf]
F: Con HTTPS una web ya está protegida del XSS. // HTTPS protege el transporte, no lo que la página ejecuta.
V: Una plantilla que codifica por defecto puede volverse vulnerable con v-html o dangerouslySetInnerHTML. // Esas funciones se saltan la codificación.

## Lección: LFI y path traversal {tema=no}
Cuando una aplicación abre archivos usando un nombre que llega del usuario, puede acabar leyendo **archivos que no debería**.

### Path traversal
```
GET /descargar?archivo=factura1.pdf
```
Si el servidor hace `abrir("/datos/facturas/" + archivo)`, un valor como `../../../etc/passwd` sube de carpeta con `..` y sale del directorio previsto. Las variantes intentan esquivar filtros con codificaciones (`%2e%2e%2f`) o rutas absolutas.

### LFI: inclusión de archivos locales
En lenguajes que **incluyen** archivos como código (el ejemplo clásico es PHP con `include($_GET['pagina'])`), el fallo es más grave: además de leer archivos, puede llegar a **ejecutar** código si el atacante consigue colocar contenido en un archivo del servidor. Si se pueden incluir URLs remotas se llama **RFI**.

### Defensas
- **No usar nombres de archivo del usuario.** Mejor un identificador que el servidor traduce: `?archivo=7` → busca en una tabla qué archivo es.
- Si no hay más remedio, **lista de valores permitidos**.
- **Normalizar** la ruta (resolverla del todo) y comprobar que sigue dentro de la carpeta base.
- Ejecutar la aplicación con **mínimos permisos** de lectura.
?? ¿Qué hace la secuencia `../` en una ruta?
+ Sube a la carpeta superior
- Abre la carpeta del usuario
- Marca el final de la ruta
= Correcto.
?? ¿Por qué la LFI puede ser más grave que leer un archivo?
+ Porque el archivo incluido puede ejecutarse como código
- Porque borra el archivo
- Porque cambia la contraseña del servidor
= Exacto.
?? ¿Cuál es la mejor defensa?
+ Usar identificadores que el servidor traduce a archivos conocidos
- Quitar los puntos del nombre
- Esconder la URL de descarga
= Bien: el usuario nunca escribe la ruta.
[ordenar] Ordena la comprobación segura de una ruta.
1) Unir la carpeta base con el nombre pedido
2) Normalizar la ruta resultante
3) Comprobar que empieza por la carpeta base
4) Abrir el archivo solo si la comprobación pasa
[vf]
F: Borrar «../» una vez del texto basta para evitar el path traversal. // Se esquiva con «....//» o codificaciones.
V: La RFI permite incluir archivos desde una URL remota. // Es la variante remota de la LFI.

# Fase: Autenticación moderna
## Lección: JWT sin sustos {tema=no}
Un **JSON Web Token (JWT)** son tres partes en Base64URL separadas por puntos: **cabecera**, **datos** (*claims*) y **firma**.
```
eyJhbGciOiJIUzI1NiJ9 . eyJzdWIiOiI0MiIsImV4cCI6MTcwMH0 . 3fK9...
```

### Lo importante: firmado no es cifrado
Cualquiera puede **decodificar** la cabecera y los datos y leerlos. La firma solo garantiza que **no se han modificado**. Nunca pongas secretos en un JWT.

### Fallos clásicos que describe OWASP
- **Algoritmo `none`**: librerías antiguas aceptaban tokens sin firma si la cabecera decía `"alg":"none"`.
- **Confusión de algoritmo**: el servidor espera RS256 (clave pública/privada) pero acepta HS256 usando la clave pública como secreto.
- **Secretos débiles** en HS256: se pueden romper por fuerza bruta.
- **No comprobar caducidad** (`exp`), emisor (`iss`) o destinatario (`aud`).
- **No poder revocar**: un token robado vale hasta que caduca.

### Buenas prácticas
- Fijar en el servidor el **algoritmo esperado**; no fiarse del campo `alg` del token.
- Secretos largos y aleatorios, o claves asimétricas bien guardadas.
- **Caducidad corta** y tokens de renovación; lista de revocación si hace falta cerrar sesiones.
- En navegador, guardarlo de forma que un XSS no lo lea fácilmente (por ejemplo en cookie HttpOnly), y proteger contra CSRF si va en cookie.
?? ¿Puede alguien leer los datos de un JWT sin la clave?
+ Sí, solo están codificados en Base64URL
- No, están cifrados
- Solo el servidor puede leerlos
= Correcto: la firma no oculta el contenido.
?? ¿Qué protege la firma de un JWT?
+ Que los datos no se hayan modificado
- Que nadie pueda leerlos
- Que no caduquen
= Exacto.
?? ¿Cómo se evita el ataque de algoritmo «none»?
+ Fijando en el servidor qué algoritmo se acepta
- Usando un token más largo
- Poniendo el token en la URL
= Bien.
[unir] Relaciona cada claim con su significado.
exp => cuándo caduca
iss => quién lo emitió
aud => para quién es
sub => a quién se refiere
[vf]
F: Guardar la contraseña del usuario dentro del JWT es seguro porque está firmado. // Firmado no es cifrado: cualquiera lo lee.
V: Un JWT robado sigue sirviendo hasta que caduca si no hay revocación. // Por eso conviene una caducidad corta.
