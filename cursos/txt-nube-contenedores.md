---
parte: 8
id: txt-nube-contenedores
t: Seguridad en la nube y en contenedores
cat: Ciberseguridad
sub: Nube y contenedores
nivel: Intermedio
desc: Los fallos que más se repiten en la nube y en Docker y Kubernetes, y cómo evitarlos: el modelo de responsabilidad compartida, identidades y permisos mínimos, almacenamiento expuesto, secretos, imágenes seguras y aislamiento de contenedores. Basado en las guías libres de OWASP (CC BY-SA) y en las buenas prácticas de los proveedores.
temas: Responsabilidad compartida; IAM; Almacenamiento; Secretos; Docker; Kubernetes
fuente: https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html
fuenteT: Para ampliar: OWASP Docker y Kubernetes Security Cheat Sheets
---
# Fase: Nube
## Lección: Responsabilidad compartida e identidades {tema=no}
En la nube, la seguridad se reparte según el **modelo de responsabilidad compartida**:
- El proveedor protege la **infraestructura** (centros de datos, hardware, red física).
- Tú proteges lo que configuras: **identidades, permisos, datos, red virtual y aplicaciones**.

La mayoría de incidentes en la nube no son fallos del proveedor, sino **configuraciones erróneas** del cliente.

### IAM: identidades y permisos
- **Mínimo privilegio**: cada usuario o servicio, solo los permisos que necesita.
- Activa **MFA** en todas las cuentas, sobre todo en la cuenta raíz, y no la uses para el trabajo diario.
- Prefiere **roles** con credenciales temporales a claves de acceso permanentes.
- Revisa los permisos que no se usan y elimínalos.
?? ¿Quién protege la configuración de permisos de tu cuenta en la nube?
+ Tú, el cliente
- El proveedor
- Nadie
= Correcto.
?? ¿Qué es mejor para un servicio: una clave de acceso permanente o un rol temporal?
+ Un rol con credenciales temporales
- Una clave permanente en el código
- La cuenta raíz
= Exacto.
[vf]
V: La mayoría de incidentes en la nube vienen de configuraciones erróneas. // No de fallos del proveedor.
F: Conviene trabajar a diario con la cuenta raíz. // Solo para tareas excepcionales.

## Lección: Datos expuestos y secretos {tema=no}
### Almacenamiento público por error
Los **buckets** (S3, Blob Storage, Cloud Storage) mal configurados han filtrado millones de registros. Bloquea el **acceso público** por defecto, cifra los datos y activa los registros de acceso.

### Secretos
- **Nunca** guardes contraseñas o claves en el código ni en el repositorio: los bots buscan claves en GitHub en minutos.
- Usa un **gestor de secretos** (Vault, Secrets Manager) y **rota** las claves.
- Si una clave se filtra: **revócala** primero, luego investiga.

### Registros y alertas
Activa los **registros de auditoría** (CloudTrail, Activity Log) y alertas para cambios críticos: nuevos usuarios administradores, buckets públicos, accesos desde países inesperados.
?? Se ha subido una clave de la nube a un repositorio público. ¿Qué haces primero?
+ Revocarla
- Borrar el commit y olvidarlo
- Cambiar el nombre del repositorio
= Correcto: el historial ya puede estar copiado.
?? ¿Dónde deben guardarse los secretos?
+ En un gestor de secretos
- En el código
- En un archivo de texto del escritorio
= Exacto.
[ordenar] Ordena la respuesta a una clave filtrada.
1) Revocar la clave
2) Crear una nueva y desplegarla
3) Revisar los registros de uso
4) Corregir cómo se filtró

# Fase: Contenedores
## Lección: Imágenes Docker seguras {tema=no}
- Usa **imágenes base oficiales y pequeñas** (por ejemplo, *slim* o *distroless*): menos paquetes, menos vulnerabilidades.
- Fija versiones concretas en lugar de `latest`.
- No ejecutes como **root**: añade un usuario sin privilegios con `USER`.
- **Escanea** las imágenes en busca de vulnerabilidades conocidas (Trivy, Grype).
- No copies secretos dentro de la imagen: quedan en sus capas aunque los borres después.
- Usa **construcciones multietapa** para que la imagen final no lleve compiladores ni herramientas.
```dockerfile
FROM node:22-slim
WORKDIR /app
COPY --chown=node:node . .
RUN npm ci --omit=dev
USER node
CMD ["node", "server.js"]
```
?? ¿Por qué no conviene ejecutar el contenedor como root?
+ Si lo comprometen, el atacante tiene más privilegios
- Porque es más lento
- Porque Docker no lo permite
= Correcto.
?? Copias un secreto en una capa y lo borras en la siguiente. ¿Está a salvo?
+ No: sigue en la capa anterior de la imagen
- Sí
- Solo si la imagen es pequeña
= Exacto.
[huecos] Cambia a un usuario sin privilegios en el Dockerfile.
[[USER]] node

## Lección: Aislamiento y Kubernetes {tema=no}
### Contenedores en ejecución
- No uses `--privileged` ni montes el **socket de Docker** (`/var/run/docker.sock`): equivale a dar control del anfitrión.
- Limita **capacidades** (`--cap-drop=ALL`) y usa sistema de archivos de **solo lectura** cuando se pueda.
- Pon **límites de recursos** (CPU, memoria) para evitar denegaciones de servicio.

### Kubernetes
- **RBAC** con mínimo privilegio para usuarios y cuentas de servicio.
- **NetworkPolicies**: por defecto, deniega el tráfico entre pods y abre solo lo necesario.
- **Pod Security Standards** (nivel *restricted*): sin root, sin privilegios, sin montar el anfitrión.
- Los **Secrets** de Kubernetes solo están codificados en base64: cifra etcd o usa un gestor externo.
?? ¿Qué riesgo tiene montar /var/run/docker.sock en un contenedor?
+ Da control del anfitrión
- Ninguno
- Hace el contenedor más lento
= Correcto.
?? ¿Qué hacen las NetworkPolicies?
+ Controlan qué tráfico se permite entre pods
- Cifran los discos
- Crean usuarios
= Exacto.
[vf]
V: Los Secrets de Kubernetes, sin más, solo están codificados en base64. // No cifrados.
F: Un contenedor con --privileged está igual de aislado que uno normal. // Tiene acceso casi total al anfitrión.
