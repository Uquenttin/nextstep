---
img: https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Secured_laptop.jpg/960px-Secured_laptop.jpg
imgAutor: Richard Nowell
imgLic: CC BY-SA 4.0
imgFuente: https://commons.wikimedia.org/wiki/File:Secured_laptop.jpg
id: txt-ciberseguridad
t: Ciberseguridad para todos
cat: Sistemas y nube
sub: Ciberseguridad
nivel: Principiante
desc: Protege tus cuentas, tus dispositivos y tus datos sin ser experto: contraseñas y gestores, verificación en dos pasos, cómo detectar engaños, actualizaciones y copias de seguridad, redes Wi-Fi, privacidad en redes sociales y qué hacer si te hackean.
temas: Contraseñas; Verificación en dos pasos; Phishing; Actualizaciones; Copias de seguridad; Wi-Fi; Privacidad; Incidentes
---
# Fase: Tus cuentas
## Lección: Contraseñas que de verdad protegen {tema=contrasenas}
La mayoría de las cuentas robadas no caen por un ataque sofisticado, sino por **contraseñas débiles o repetidas**.

### Por qué las contraseñas débiles caen
Los atacantes usan programas que prueban **miles de millones** de combinaciones por segundo, empezando por las más comunes (*123456*, *password*, *qwerty*, nombres + años) y por contraseñas filtradas de otras webs. Una contraseña de 8 letras minúsculas se descubre en segundos; una frase larga, en siglos.

### Lo que importa: la longitud
Una contraseña es más fuerte cuanto **más larga** e **impredecible** es. La mejor forma de conseguirlo y recordarla es una **frase de contraseña**: varias palabras al azar.

> *tortuga-violeta-escalera-nube-73*

Es mucho más segura que *P@ssw0rd!*, y más fácil de recordar. Usa al menos 12-16 caracteres.

### El error más grave: repetir
Si usas la misma contraseña en todas partes y **una sola web** sufre una filtración, los atacantes prueban esa contraseña en tu correo, tus redes y tu banco. Se llama **relleno de credenciales**, y es uno de los ataques más comunes. **Una contraseña distinta para cada cuenta**, sobre todo para el correo.

### El gestor de contraseñas
¿Cómo recordar cien contraseñas distintas? No hace falta: un **gestor de contraseñas** las crea, las guarda cifradas y las rellena por ti. Solo tienes que recordar **una** contraseña maestra muy buena. Los navegadores y los móviles traen uno integrado, y hay gestores independientes de confianza.

### Por qué el correo es la cuenta más importante
Con acceso a tu correo, un atacante puede pulsar «he olvidado mi contraseña» en todas tus demás cuentas. Protégelo más que ninguna otra.

### Comprueba si te han filtrado
Webs como *Have I Been Pwned* dicen si tu correo aparece en filtraciones conocidas. Si es así, cambia esa contraseña y las que se le parezcan.
?? ¿Qué hace más fuerte una contraseña?
+ Que sea larga e impredecible
- Que tenga una arroba
- Que sea tu nombre con tu año de nacimiento
= Correcto.
?? ¿Por qué es peligroso repetir contraseñas?
+ Si una web se filtra, prueban esa contraseña en tus otras cuentas
- Porque las webs lo prohíben
- No es peligroso
= Exacto.
?? ¿Cuál es la cuenta que más hay que proteger?
+ El correo electrónico
- Un foro que no usas
- Una tienda online
= Bien: con ella se recuperan las demás.
[unir] Relaciona cada concepto con su definición.
Frase de contraseña => varias palabras al azar
Gestor de contraseñas => crea y guarda tus contraseñas
Relleno de credenciales => probar contraseñas filtradas en otras webs
Contraseña maestra => la única que tienes que recordar
[vf]
V: «tortuga-violeta-escalera-nube» es más segura que «P@ssw0rd!». // La longitud importa más que los símbolos.
F: Usar la misma contraseña fuerte en todas partes es seguro. // Una filtración la expone en todas tus cuentas.

## Lección: Verificación en dos pasos {tema=2fa}
La **verificación en dos pasos** (2FA, también «autenticación de dos factores») añade una segunda prueba además de la contraseña. Aunque alguien robe tu contraseña, no podrá entrar sin ese segundo factor.

### Los factores
- **Algo que sabes**: la contraseña.
- **Algo que tienes**: tu móvil, una llave de seguridad.
- **Algo que eres**: tu huella o tu cara.

### Tipos de segundo paso, de menos a más seguro
| Método | Seguridad |
|---|---|
| Código por SMS | aceptable (mejor que nada) |
| App de autenticación (códigos de 6 cifras que cambian cada 30 s) | buena |
| Confirmación en la app del servicio | buena |
| Llave de seguridad física o passkey | muy alta |

El SMS es el más débil porque los atacantes pueden interceptarlo o duplicar tu tarjeta SIM, pero **cualquier 2FA es muchísimo mejor que ninguno**.

### Las passkeys
Las **llaves de acceso** (passkeys) sustituyen la contraseña por tu dispositivo y tu huella, cara o PIN. No se pueden adivinar ni robar con una web falsa. Si una web te ofrece crear una passkey, es una buena idea.

### Dónde activarla primero
1. Correo electrónico.
2. Banco (normalmente ya viene activada).
3. Redes sociales y mensajería.
4. Tiendas con tu tarjeta guardada.

### Los códigos de recuperación
Al activar la 2FA te dan unos **códigos de recuperación** por si pierdes el móvil. Guárdalos en un sitio seguro (en el gestor de contraseñas o en papel en casa). Sin ellos, perder el móvil puede dejarte sin acceso a tu cuenta.

### La regla de oro
**Nunca le des a nadie un código** de verificación, aunque diga ser del banco o de la empresa. Si te lo piden, es un intento de robar tu cuenta.
?? ¿Qué protege la verificación en dos pasos?
+ Tu cuenta aunque roben tu contraseña
- Tu móvil de los virus
- Tu conexión Wi-Fi
= Correcto.
?? ¿Cuál es el método de 2FA más débil?
+ El código por SMS
- La llave de seguridad física
- La app de autenticación
= Exacto, aunque es mejor que nada.
?? ¿Para qué sirven los códigos de recuperación?
+ Para entrar si pierdes el móvil
- Para cambiar la contraseña de otros
- Para pagar
= Bien.
[unir] Relaciona cada factor con su ejemplo.
Algo que sabes => contraseña
Algo que tienes => móvil o llave de seguridad
Algo que eres => huella dactilar
Passkey => acceso con tu dispositivo sin contraseña
[vf]
V: Ninguna empresa legítima te pedirá que le dictes un código de verificación. // Si te lo piden, es un intento de robo.
F: Si tienes 2FA, da igual que tu contraseña sea débil. // Las dos capas suman: conviene que ambas sean buenas.

## Lección: Detectar engaños {tema=phishing}
La mayoría de los ataques no atacan al ordenador, sino a **la persona**. Se llama **ingeniería social**: manipularte para que hagas algo (pulsar un enlace, dar una contraseña, instalar un programa).

### Phishing
Un mensaje que se hace pasar por alguien de confianza para que entres en una web falsa. Señales:
- **Remitente raro**: *soporte@banco-seguridad-verificacion.com* en lugar del dominio oficial.
- **Urgencia o amenaza**: «su cuenta será eliminada hoy».
- **Saludo genérico**: «Estimado cliente».
- **Enlaces que no llevan donde dicen**: pasa el ratón por encima (sin pulsar) o mantén pulsado en el móvil para ver la dirección real.
- **Faltas de ortografía** o traducciones extrañas (aunque cada vez escriben mejor).
- **Adjuntos inesperados**, sobre todo .zip, .exe o documentos que piden «habilitar contenido».

### Leer bien una dirección web
Lo que importa es el **dominio**: la parte justo antes de la primera barra. En *https://www.banco.es.cuenta-segura.com/login* el dominio real es **cuenta-segura.com**, no banco.es. Y el candado (https) solo indica que la conexión está cifrada, **no** que la web sea legítima.

### Otros engaños
- **Llamadas** de un falso técnico de una gran empresa que dice que tu ordenador tiene un virus y te pide instalar un programa de control remoto. Ninguna empresa llama así.
- **Mensajes de amigos** con enlaces raros: su cuenta puede estar robada.
- **Códigos QR** en la calle o en multas falsas que llevan a webs de pago fraudulentas.
- **Premios y sorteos** que nunca jugaste.

### El método SLAM
Antes de actuar con un mensaje sospechoso, revisa:
- **S**ender (remitente),
- **L**inks (enlaces),
- **A**ttachments (adjuntos),
- **M**essage (el mensaje: urgencia, errores, peticiones raras).

### Ante la duda
Contacta tú con la empresa **por un canal oficial** (su app, su web escrita a mano, el teléfono de su web). Nunca uses el teléfono o el enlace que viene en el mensaje sospechoso.
?? ¿Cuál es el dominio real en `https://login.miempresa.com.ofertas-top.net/acceso`?
+ ofertas-top.net
- miempresa.com
- login.miempresa.com
= Correcto: es la parte justo antes de la primera barra.
?? ¿Qué indica el candado de una web?
+ Que la conexión está cifrada, no que la web sea legítima
- Que la web es segura y oficial
- Que no tiene virus
= Exacto.
?? Un «técnico» te llama para arreglar un virus. ¿Qué haces?
+ Colgar: ninguna empresa llama así
- Instalar el programa que te dice
- Darle tu contraseña
= Bien.
[unir] Relaciona cada letra de SLAM con lo que revisa.
S => el remitente
L => los enlaces
A => los adjuntos
M => el mensaje
[vf]
V: Un mensaje de un amigo con un enlace raro puede venir de una cuenta robada. // Pregúntale por otro canal.
F: Si una web tiene candado, es la web oficial. // Solo indica que la conexión está cifrada.

# Fase: Tus dispositivos y datos
## Lección: Actualizaciones, antivirus y copias de seguridad {tema=copias}
### Actualiza siempre
Las actualizaciones no solo traen funciones nuevas: corrigen **agujeros de seguridad** que los atacantes ya conocen. Un móvil o un ordenador sin actualizar es una puerta abierta.
- Activa las **actualizaciones automáticas** del sistema y de las apps.
- Actualiza también el **router** y otros aparatos conectados.
- Cuando un dispositivo deja de recibir actualizaciones, es más arriesgado usarlo para cosas importantes como el banco.

### Instala solo de fuentes oficiales
Descarga apps de las **tiendas oficiales** y programas de la **web del fabricante**. Los programas «crackeados» o las apps de webs desconocidas son una forma muy común de infectarse. Y revisa qué **permisos** piden: una linterna no necesita tus contactos.

### Antivirus
Windows, macOS, Android e iOS traen protección integrada que, bien actualizada, es suficiente para la mayoría de las personas. Lo más importante sigue siendo **no ejecutar lo que no conoces**.

### Ransomware
Es un programa que **cifra tus archivos** y pide un rescate para devolverlos. La mejor defensa no es pagar (no garantiza nada), sino tener **copias de seguridad**.

### Copias de seguridad: la regla 3-2-1
- **3** copias de tus datos importantes,
- en **2** soportes distintos (por ejemplo, el ordenador y un disco externo),
- **1** de ellas fuera de casa (en la nube o en otro lugar).

Comprueba de vez en cuando que **puedes recuperar** los archivos: una copia que no funciona no es una copia.

### Cifra y bloquea
- Pon un **bloqueo de pantalla** (PIN, huella, cara) en el móvil y el ordenador.
- Activa el **cifrado** del disco (los móviles modernos ya lo traen): si te roban el dispositivo, no podrán leer tus datos.
- Activa la función de **localizar y borrar** el dispositivo a distancia.
?? ¿Por qué son importantes las actualizaciones?
+ Corrigen agujeros de seguridad conocidos
- Solo cambian el diseño
- Hacen el móvil más lento
= Correcto.
?? ¿Qué es la regla 3-2-1?
+ 3 copias, en 2 soportes, 1 fuera de casa
- 3 contraseñas, 2 correos, 1 móvil
- 3 antivirus a la vez
= Exacto.
?? ¿Cuál es la mejor defensa contra el ransomware?
+ Tener copias de seguridad
- Pagar el rescate
- Apagar el ordenador
= Bien.
[ordenar] Ordena la regla 3-2-1.
1) Tres copias de tus datos
2) En dos soportes distintos
3) Una de ellas fuera de casa
[vf]
V: Los programas crackeados son una vía habitual de infección. // Instala solo de fuentes oficiales.
F: Si tienes antivirus, puedes ejecutar cualquier archivo con tranquilidad. // Lo más importante es no ejecutar lo que no conoces.

## Lección: Wi-Fi y privacidad {tema=privacidad}
### Redes Wi-Fi públicas
Las redes abiertas de cafeterías, aeropuertos u hoteles son cómodas, pero cualquiera conectado a ellas podría intentar espiar o crear una red **falsa con el mismo nombre**. Consejos:
- Evita hacer operaciones sensibles (banco, compras) en Wi-Fi pública; usa los **datos móviles**.
- Comprueba que las webs usan **https**.
- Desactiva la conexión automática a redes abiertas.
- Una **VPN** de confianza cifra tu tráfico en redes públicas.

### Tu Wi-Fi de casa
- Cambia la **contraseña de administración** del router (la que viene de fábrica es conocida).
- Usa cifrado **WPA2 o WPA3** con una contraseña larga.
- Crea una **red de invitados** para las visitas y los aparatos inteligentes.

### Privacidad en redes sociales
Todo lo que publicas puede quedarse **para siempre**: capturas de pantalla, copias, buscadores. Antes de publicar, piensa: ¿me importaría que lo viera un profesor, una futura empresa o un desconocido?
- Revisa la **configuración de privacidad**: quién ve tus publicaciones, quién puede encontrarte, quién te puede escribir.
- No publiques datos que te localicen: dirección, colegio, rutas habituales, fotos con la ubicación **en tiempo real** (mejor publicar las fotos del viaje a la vuelta).
- Cuidado con las fotos de **documentos**, entradas o billetes: los códigos se pueden usar.
- Las preguntas tipo «tu primera mascota» o «tu calle de la infancia» en juegos virales se parecen mucho a las preguntas de seguridad de las cuentas.

### Permisos y rastreo
- Revisa qué apps tienen acceso a tu **ubicación, micrófono, cámara y contactos**, y quítaselo a las que no lo necesitan.
- Rechaza las **cookies** que no sean necesarias.
- Las apps gratuitas a menudo se pagan con tus **datos**.

### La huella digital
Busca tu nombre en internet de vez en cuando para ver qué información hay sobre ti. Y recuerda que la privacidad de los demás también importa: no publiques fotos de otras personas sin su permiso.
?? ¿Qué es mejor para entrar en el banco fuera de casa?
+ Los datos móviles
- La Wi-Fi abierta de una cafetería
= Correcto.
?? ¿Por qué no conviene publicar en directo dónde estás de viaje?
+ Indica que tu casa está vacía y dónde encontrarte
- Porque gasta datos
- Por nada
= Exacto: mejor publicar a la vuelta.
?? ¿Qué cifrado debe usar tu Wi-Fi de casa?
+ WPA2 o WPA3
- Ninguno
- WEP
= Bien.
[unir] Relaciona cada medida con lo que protege.
Red de invitados => separa las visitas de tus dispositivos
VPN => cifra el tráfico en redes públicas
Revisar permisos => que las apps no accedan a lo que no necesitan
Cambiar la clave del router => que nadie configure tu red
[vf]
V: Las preguntas de algunos juegos virales se parecen a las preguntas de seguridad. // Pueden servir para robar cuentas.
F: Lo que borras de una red social desaparece para siempre. // Pueden quedar capturas y copias.

## Lección: Si te hackean {tema=incidentes}
Aunque tengas cuidado, puede pasar. Lo importante es **actuar rápido** y con orden.

### Señales de que algo va mal
- No puedes entrar en una cuenta o te llegan avisos de **inicios de sesión** que no reconoces.
- Tus contactos reciben **mensajes que no enviaste**.
- Ves **cargos** desconocidos en el banco.
- El dispositivo va muy lento, se calienta o aparecen programas que no instalaste.

### Qué hacer, paso a paso
1. **Cambia la contraseña** de la cuenta afectada desde un dispositivo seguro. Si la usabas en otras webs, cámbiala también allí.
2. **Cierra las sesiones abiertas** (casi todos los servicios tienen la opción «cerrar sesión en todos los dispositivos»).
3. **Activa la verificación en dos pasos** si no la tenías.
4. **Revisa la configuración**: reglas de reenvío del correo, datos de recuperación (teléfono y correo alternativos), apps conectadas. Los atacantes a menudo dejan «puertas traseras».
5. Si hay dinero en juego, **llama al banco** inmediatamente.
6. **Avisa a tus contactos** de que no hagan caso a mensajes recientes tuyos.
7. **Recupera la cuenta** con el procedimiento oficial del servicio si ya no puedes entrar.

### Si el dispositivo está infectado
Desconéctalo de internet, haz un análisis con la protección del sistema y, si el problema sigue, restáuralo a los valores de fábrica (por eso son tan importantes las copias de seguridad).

### Ciberacoso y extorsión
Si alguien te amenaza con publicar fotos o información tuya, o te acosa: **no pagues ni cedas**, guarda las pruebas (capturas con fecha), bloquea, denuncia en la plataforma y **cuéntaselo a un adulto de confianza**. En España puedes llamar al **017**, la línea gratuita de ayuda en ciberseguridad de INCIBE, y denunciar ante la policía.

### Aprende de lo que pasó
Pregúntate cómo ocurrió (¿una contraseña repetida? ¿un enlace?) para cerrar esa puerta. No es para sentirse culpable: los ataques son cada vez más convincentes y le pasan a todo el mundo.
?? Si te roban una cuenta, ¿qué conviene revisar además de la contraseña?
+ Las reglas de reenvío, los datos de recuperación y las sesiones abiertas
- El fondo de pantalla
- Solo el nombre de usuario
= Correcto: los atacantes dejan puertas traseras.
?? Alguien te amenaza con publicar fotos tuyas si no le pagas. ¿Qué haces?
+ No pagar, guardar pruebas, bloquear, denunciar y contárselo a un adulto de confianza
- Pagar para que no las publique
- Borrar todo y no decir nada
= Exacto.
?? ¿Cuál es la línea gratuita de ayuda en ciberseguridad en España?
+ 017
- 112
- 016
= Bien.
[ordenar] Ordena los primeros pasos si te roban una cuenta.
1) Cambiar la contraseña desde un dispositivo seguro
2) Cerrar todas las sesiones abiertas
3) Activar la verificación en dos pasos
4) Revisar reenvíos y datos de recuperación
5) Avisar a tus contactos
[vf]
V: Restaurar un dispositivo de fábrica es más fácil si tienes copias de seguridad. // No pierdes tus datos.
F: Si te hackean, es que no tienes cuidado. // Los ataques son muy convincentes y le pasan a cualquiera.
