---
parte: 8
id: txt-solidity-blockchain
t: Blockchain y Solidity: contratos inteligentes seguros
cat: Ciberseguridad
sub: Blockchain
nivel: Avanzado
desc: Cómo funciona una blockchain, qué es un contrato inteligente y cómo escribirlo en Solidity sin caer en los fallos que más dinero han costado: reentrada, control de acceso, aritmética, oráculos y front-running. Basado en la documentación de Solidity y en el registro libre de debilidades SWC. Para practicar en redes de prueba.
temas: Blockchain; Ethereum; Solidity; Reentrada; Control de acceso; Oráculos; Auditoría
fuente: https://docs.soliditylang.org
fuenteT: Para ampliar: documentación de Solidity y registro SWC (MIT)
---
# Fase: Fundamentos
## Lección: Qué es una blockchain {tema=no}
Una **blockchain** es un registro compartido de transacciones, copiado en muchos ordenadores (**nodos**), en el que cada **bloque** guarda el **hash** del anterior: cambiar un bloque antiguo rompería todos los siguientes.

### Consenso
Los nodos se ponen de acuerdo sobre qué bloques son válidos:
- **Prueba de trabajo** (Bitcoin): resolver un problema costoso.
- **Prueba de participación** (Ethereum desde 2022): los validadores ponen en juego fondos que pierden si hacen trampa.

### Cuentas y claves
Una cuenta se controla con una **clave privada**; la dirección deriva de la clave pública. Quien tiene la clave privada controla los fondos: no hay forma de recuperarla.
?? ¿Por qué es difícil modificar un bloque antiguo?
+ Porque cada bloque guarda el hash del anterior y habría que rehacer todos los siguientes
- Porque está cifrado
- Porque lo guarda un banco
= Correcto.
?? ¿Qué usa Ethereum desde 2022 para el consenso?
+ Prueba de participación
- Prueba de trabajo
- Votación de usuarios
= Exacto.
[vf]
V: Si pierdes la clave privada, pierdes el acceso a los fondos. // No hay recuperación.
F: Una blockchain se guarda en un único servidor central. // Está copiada en muchos nodos.

## Lección: Contratos inteligentes en Solidity {tema=no}
Un **contrato inteligente** es un programa que vive en la blockchain y se ejecuta igual en todos los nodos. Una vez desplegado, **no se puede cambiar** su código.
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;
contract Hucha {
    mapping(address => uint256) public saldo;
    function ingresar() external payable { saldo[msg.sender] += msg.value; }
}
```
- `msg.sender` es quien llama; `msg.value`, el ether enviado.
- Cada operación cuesta **gas**: el que llama paga por el cálculo.
- `external`, `public`, `internal`, `private` controlan quién puede llamar a cada función.
- Desde Solidity 0.8 las operaciones aritméticas **revierten** si se desbordan.

Practica siempre en una **red de pruebas** (testnet) o en local con herramientas como Hardhat o Foundry.
?? ¿Qué representa msg.sender?
+ La dirección que llama a la función
- El dueño del contrato
- El minero
= Correcto.
?? ¿Qué pasa con el código de un contrato desplegado?
+ No se puede modificar
- Se actualiza solo
- El autor lo edita cuando quiere
= Exacto: por eso los fallos son tan graves.
[huecos] Marca la función para que pueda recibir ether.
function ingresar() external [[payable]] { }

# Fase: Seguridad
## Lección: Reentrada y el patrón checks-effects-interactions {tema=no}
La **reentrada** es el fallo del famoso ataque a **The DAO** (2016). Ocurre cuando un contrato envía fondos **antes** de actualizar su estado:
```solidity
function retirar() external {
    uint256 c = saldo[msg.sender];
    (bool ok, ) = msg.sender.call{value: c}("");   // 1. envía
    require(ok);
    saldo[msg.sender] = 0;                         // 2. actualiza (¡tarde!)
}
```
Si quien recibe es otro contrato, su función de recepción puede volver a llamar a `retirar()` antes de que el saldo llegue a 0 y vaciar el contrato.

### Defensa
- Patrón **checks-effects-interactions**: comprobar, **actualizar el estado** y solo después interactuar con otros contratos.
- Un **cerrojo** contra reentrada (`nonReentrant`).
?? ¿Cuál es el orden seguro?
+ Comprobar, actualizar el estado y después enviar
- Enviar, comprobar y actualizar
- Actualizar, enviar y comprobar
= Correcto: checks-effects-interactions.
?? ¿Qué ataque histórico se basó en la reentrada?
+ The DAO
- Heartbleed
- WannaCry
= Exacto.
[ordenar] Ordena el patrón seguro.
1) Comprobar las condiciones
2) Actualizar el estado
3) Interactuar con otros contratos
[vf]
V: Poner el saldo a 0 antes de enviar evita esta reentrada. // Es el patrón checks-effects-interactions.
F: La reentrada solo es posible si el contrato no usa Solidity 0.8. // Las comprobaciones aritméticas no la evitan.

## Lección: Control de acceso, oráculos y front-running {tema=no}
### Control de acceso
Las funciones peligrosas (retirar todo, cambiar parámetros) deben restringirse con modificadores como `onlyOwner`. Olvidarlo es uno de los fallos más comunes. Nunca uses `tx.origin` para autorizar: usa `msg.sender`.

### Oráculos
Un contrato no ve el mundo exterior: necesita un **oráculo** que le dé precios o datos. Si el precio sale de un único mercado manipulable, un atacante con un **préstamo flash** puede alterarlo dentro de la misma transacción.

### Front-running
Las transacciones pendientes son públicas: alguien puede ver la tuya y adelantarse pagando más gas. Soluciones: esquemas **commit-reveal**, límites de deslizamiento de precio.

### Auditar
Pruebas con alta cobertura, análisis estático (Slither), fuzzing y auditorías externas antes de desplegar. Consulta el registro **SWC** de debilidades conocidas.
?? ¿Qué se debe usar para comprobar quién llama?
+ msg.sender
- tx.origin
- block.timestamp
= Correcto.
?? ¿Qué es el front-running?
+ Adelantarse a una transacción pendiente que es pública
- Un tipo de minería
- Un error de compilación
= Exacto.
[vf]
V: Un préstamo flash puede servir para manipular un oráculo de precios débil. // En la misma transacción.
F: Si una función no tiene modificador, solo la puede llamar el dueño. // La puede llamar cualquiera.
