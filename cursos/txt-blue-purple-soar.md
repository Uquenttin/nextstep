---
parte: 8
id: txt-blue-purple-soar
t: Blue team, purple team y automatización con SOAR
cat: Ciberseguridad
sub: Defensa
nivel: Intermedio
desc: Cómo trabaja la defensa: el centro de operaciones (SOC), registros y SIEM, detección con reglas Sigma y MITRE ATT&CK, respuesta a incidentes, ejercicios de purple team y automatización de respuestas con SOAR y playbooks.
temas: SOC; SIEM; ATT&CK; Sigma; Respuesta a incidentes; Purple team; SOAR
fuente: https://attack.mitre.org
fuenteT: Para ampliar: MITRE ATT&CK y el proyecto Sigma
---
# Fase: Blue team
## Lección: El SOC, los registros y el SIEM {tema=no}
El **blue team** defiende: vigila, detecta y responde. Suele trabajar en un **SOC** (centro de operaciones de seguridad).

### Registros
Sin **registros** no hay detección. Los más útiles:
- Inicios de sesión y cambios de cuentas (Active Directory, nube).
- Creación de procesos en los equipos (**Sysmon** en Windows, auditd en Linux).
- DNS, proxy y cortafuegos.

### SIEM
Un **SIEM** (Splunk, Elastic, Wazuh) centraliza los registros, los normaliza y lanza **alertas** con reglas. El reto es el equilibrio: pocas alertas falsas (**falsos positivos**) sin dejar pasar ataques (**falsos negativos**).

### Niveles del SOC
Nivel 1 clasifica alertas, nivel 2 investiga y nivel 3 caza amenazas (*threat hunting*) y mejora las detecciones.
?? ¿Qué hace un SIEM?
+ Centraliza registros y genera alertas con reglas
- Cifra los discos
- Sustituye al antivirus
= Correcto.
?? ¿Qué es un falso negativo?
+ Un ataque real que no genera alerta
- Una alerta sin ataque detrás
- Un registro borrado
= Exacto.
[unir] Relaciona cada fuente con lo que registra.
Sysmon => procesos en Windows
Active Directory => inicios de sesión y cuentas
DNS => dominios consultados
Cortafuegos => conexiones permitidas y bloqueadas

## Lección: Detectar con ATT&CK y Sigma {tema=no}
**MITRE ATT&CK** es un catálogo público de **tácticas** (el objetivo del atacante: acceso inicial, persistencia, movimiento lateral…) y **técnicas** (cómo lo consigue), con identificadores como **T1059** (intérprete de comandos).

Sirve para medir la **cobertura**: qué técnicas detectas y cuáles no.

### Reglas Sigma
**Sigma** es un formato abierto de reglas de detección que se traduce a cualquier SIEM:
```yaml
title: PowerShell con comando codificado
logsource: { product: windows, category: process_creation }
detection:
  sel:
    Image|endswith: '\powershell.exe'
    CommandLine|contains: ' -enc '
  condition: sel
level: high
```
?? ¿Qué es una táctica en ATT&CK?
+ El objetivo del atacante en una fase
- Un virus concreto
- Una regla del SIEM
= Correcto.
?? ¿Qué ventaja tiene escribir reglas en Sigma?
+ Se pueden traducir a distintos SIEM
- Son más rápidas que cualquier otra
- No necesitan registros
= Exacto.
[huecos] Completa el identificador de la técnica «intérprete de comandos».
T[[1059]]

## Lección: Respuesta a incidentes {tema=no}
El ciclo clásico (basado en la guía NIST SP 800-61):
1. **Preparación**: planes, contactos, herramientas y copias de seguridad probadas.
2. **Detección y análisis**: confirmar el incidente y su alcance.
3. **Contención**: aislar equipos, bloquear cuentas o dominios.
4. **Erradicación**: eliminar la causa (malware, accesos, vulnerabilidad).
5. **Recuperación**: volver a la normalidad vigilando.
6. **Lecciones aprendidas**: informe sin culpables y mejoras.

Conserva las **evidencias** (memoria, discos, registros) antes de borrar nada y documenta cada paso con hora.
?? ¿Qué va justo después de detectar y analizar?
+ La contención
- La recuperación
- Las lecciones aprendidas
= Correcto.
?? ¿Por qué hay que conservar evidencias antes de limpiar?
+ Para investigar qué pasó y, si hace falta, denunciar
- Porque lo exige el antivirus
- No hace falta
= Exacto.
[ordenar] Ordena las fases de respuesta.
1) Preparación
2) Detección y análisis
3) Contención
4) Erradicación
5) Recuperación
6) Lecciones aprendidas

# Fase: Purple team y automatización
## Lección: Purple team {tema=no}
En un ejercicio **purple team**, el equipo atacante (**red team**) y el defensor (**blue team**) trabajan **juntos**:
1. Eligen técnicas de ATT&CK relevantes para la organización.
2. El red team las ejecuta de forma controlada (por ejemplo, con **Atomic Red Team**).
3. El blue team comprueba si se detectan y por qué no.
4. Se mejoran las reglas y se repite.

El objetivo no es «ganar», sino **mejorar la detección** de forma medible. Todo se hace con autorización, alcance pactado y en horario acordado.
?? ¿Cuál es el objetivo de un purple team?
+ Mejorar la detección de forma medible
- Que gane el red team
- Encontrar culpables
= Correcto.
?? ¿Qué es Atomic Red Team?
+ Una colección de pruebas pequeñas de técnicas de ATT&CK
- Un SIEM
- Un antivirus
= Exacto.
[vf]
V: En purple team, atacantes y defensores comparten la información durante el ejercicio. // Es colaborativo.
F: Un ejercicio purple team puede lanzarse sin autorización si es interno. // Siempre con autorización y alcance pactado.

## Lección: SOAR y playbooks {tema=no}
Un **SOAR** (*Security Orchestration, Automation and Response*) conecta herramientas y **automatiza** respuestas repetitivas con **playbooks**: flujos de pasos.

### Ejemplo de playbook de phishing
1. Llega el correo denunciado por un usuario.
2. Se extraen URLs, adjuntos y remitente.
3. Se consultan en servicios de reputación.
4. Si es malicioso: se borra de todos los buzones, se bloquea el dominio y se avisa a quien hizo clic.
5. Se abre un caso con todo documentado.

### Buenas prácticas
- Automatiza primero lo **repetitivo y de bajo riesgo**.
- Las acciones drásticas (aislar un servidor crítico) con **aprobación humana**.
- Mide el tiempo medio de respuesta (**MTTR**) antes y después.
?? ¿Qué es un playbook en un SOAR?
+ Un flujo de pasos automatizado para responder a un tipo de incidente
- Un manual en papel
- Un tipo de malware
= Correcto.
?? ¿Qué acciones conviene que pidan aprobación humana?
+ Las drásticas, como aislar un servidor crítico
- Ninguna
- Consultar la reputación de una URL
= Exacto.
[ordenar] Ordena el playbook de phishing.
1) Recibir el correo denunciado
2) Extraer URLs y adjuntos
3) Consultar su reputación
4) Borrar y bloquear si es malicioso
5) Documentar el caso
