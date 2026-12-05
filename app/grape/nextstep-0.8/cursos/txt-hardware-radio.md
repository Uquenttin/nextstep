---
parte: 8
id: txt-hardware-radio
t: Seguridad de hardware y radio (RF)
cat: Ciberseguridad
sub: Hardware y radio
nivel: Avanzado
desc: Cómo se analiza la seguridad de un dispositivo físico y de las comunicaciones por radio: interfaces de depuración (UART, JTAG, SWD), extracción de firmware, ataques físicos y de canal lateral, y fundamentos de radio definida por software (SDR) y de protocolos como Wi-Fi, Bluetooth y los mandos de 433 MHz. Solo con dispositivos propios y respetando la normativa de radio.
temas: UART; JTAG; Firmware; Canal lateral; SDR; Wi-Fi; Bluetooth; Normativa
---
# Fase: Hardware
## Lección: Interfaces de depuración y firmware {tema=no}
Muchos dispositivos (routers, cámaras, enchufes inteligentes) dejan en la placa sus **interfaces de depuración**:
- **UART**: puerto serie (TX, RX, GND). Con un adaptador USB-serie y la **velocidad en baudios** correcta (115200 es habitual) a menudo da una consola o el registro de arranque.
- **JTAG** y **SWD**: permiten parar el procesador, leer la memoria y extraer el **firmware**.
- Chips de memoria **SPI flash**: se pueden leer con una pinza y un programador.

### Analizar el firmware
`binwalk` identifica y extrae el sistema de archivos; después se buscan contraseñas incrustadas, claves privadas, servicios inseguros y versiones vulnerables de componentes.

### Defensas
Deshabilitar o proteger las interfaces de depuración en producción, **arranque seguro** (solo firmware firmado), cifrar el firmware y no incrustar credenciales.
?? ¿Qué tres pines suele tener un puerto UART?
+ TX, RX y GND
- VCC, CLK y DATA
- USB, HDMI y LAN
= Correcto.
?? ¿Qué impide el arranque seguro?
+ Ejecutar firmware que no esté firmado
- Leer la memoria
- Conectar el UART
= Exacto.
[unir] Relaciona cada interfaz con su uso.
UART => consola serie
JTAG => depurar el procesador y leer memoria
SPI flash => chip donde se guarda el firmware
binwalk => extraer el firmware

## Lección: Ataques físicos y de canal lateral {tema=no}
Con acceso físico aparecen ataques que el software no puede evitar por sí solo:
- **Canal lateral**: deducir secretos midiendo el **consumo eléctrico**, el **tiempo** o las emisiones electromagnéticas mientras el chip cifra. Una comparación de contraseña que termina antes cuando falla el primer carácter filtra información por **tiempo**.
- **Inyección de fallos** (*glitching*): alterar el voltaje o el reloj un instante para saltarse una comprobación.
- **Arranque en frío**: leer la RAM tras apagar, porque los datos tardan en desaparecer.

### Defensas
Comparaciones en **tiempo constante**, chips seguros (*secure elements*, TPM), detección de manipulación y cifrado de los datos en reposo.
?? ¿Qué filtra una comparación que termina antes al encontrar un carácter distinto?
+ Información por el tiempo que tarda
- Nada
- El consumo de la pantalla
= Correcto: es un canal lateral de tiempo.
?? ¿Qué busca el glitching?
+ Alterar la ejecución para saltarse una comprobación
- Leer el UART
- Cambiar el firmware por uno firmado
= Exacto.
[vf]
V: Las comparaciones de secretos deben hacerse en tiempo constante. // Así no filtran por tiempo.
F: El acceso físico nunca permite atacar un dispositivo bien programado. // Hay ataques físicos y de canal lateral.

# Fase: Radio
## Lección: Radio definida por software (SDR) {tema=no}
Una **SDR** es una radio cuyo procesado se hace por software: un receptor barato (RTL-SDR) permite **escuchar** y analizar señales en un amplio rango de frecuencias.

### Conceptos
- **Frecuencia** (Hz) y **modulación**: AM, FM, y en digital **ASK/OOK** (encender y apagar la portadora, típico de mandos de 433 MHz) o **FSK** (cambiar de frecuencia).
- Herramientas: **GQRX** para ver el espectro, **Universal Radio Hacker** o **GNU Radio** para demodular y decodificar.

### Mandos y ataques de repetición
Los mandos sencillos envían siempre el **mismo código**: grabarlo y reproducirlo abre la puerta (**ataque de repetición**). Los buenos sistemas usan **códigos variables** (*rolling codes*) que cambian cada vez.

### La ley
**Escuchar** está muy regulado y **transmitir** sin autorización en bandas no permitidas, o interferir, es ilegal (en España lo regula el Cuadro Nacional de Atribución de Frecuencias). Practica solo con tus dispositivos y recibiendo.
?? ¿Qué modulación usan muchos mandos de 433 MHz?
+ OOK / ASK
- FM estéreo
- 5G
= Correcto.
?? ¿Qué impide el ataque de repetición?
+ Los códigos variables (rolling codes)
- Una antena más grande
- Cambiar las pilas
= Exacto.
[vf]
F: Transmitir en cualquier frecuencia con una SDR es legal si es para aprender. // Transmitir sin autorización es ilegal.
V: Un receptor RTL-SDR solo escucha: no transmite. // Por eso es adecuado para aprender.

## Lección: Wi-Fi y Bluetooth {tema=no}
### Wi-Fi
- **WPA2-PSK** con una contraseña débil se rompe capturando el **handshake** y probando un diccionario sin conexión.
- **WPA3** usa SAE, que resiste ese ataque de diccionario sin conexión.
- **Redes gemelas** (*evil twin*): un punto de acceso falso con el mismo nombre. Defensa: WPA2/3-Enterprise con validación de certificado y VPN.
- Desactiva **WPS**: su PIN se puede forzar.

### Bluetooth y BLE
- Muchos dispositivos **BLE** (pulseras, cerraduras) envían datos sin cifrar o con emparejamiento débil (*Just Works*).
- Revisa qué **características GATT** expone un dispositivo con herramientas como nRF Connect.
- Mantén el Bluetooth apagado o no visible si no lo usas.
?? ¿Qué mejora WPA3 frente a WPA2-PSK?
+ Resiste los ataques de diccionario sin conexión
- Es más rápido
- No necesita contraseña
= Correcto.
?? ¿Qué es un evil twin?
+ Un punto de acceso falso con el mismo nombre que uno real
- Un virus de Bluetooth
- Un router con dos antenas
= Exacto.
[unir] Relaciona cada riesgo con su defensa.
Contraseña Wi-Fi débil => contraseña larga y WPA3
WPS => desactivarlo
Evil twin => validar el certificado y usar VPN
BLE sin cifrar => emparejamiento seguro
