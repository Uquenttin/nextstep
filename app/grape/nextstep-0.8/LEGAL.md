# Revisión legal de NextStep

Última revisión: diciembre de 2026 (versión 0.8). NextStep es gratuito, sin anuncios y sin ánimo de lucro (en el futuro, como mucho, con donaciones voluntarias). Este documento resume qué se usa y con qué permiso. No es asesoramiento jurídico.

## Código
- Código propio de NextStep: licencia del repositorio.
- Librerías de terceros (`app/vendor/terceros.js`, dependencias de `package.json`): licencias permisivas (MIT, Apache 2.0, BSD). Sus avisos se conservan en el paquete.

## Vídeos (cursos de YouTube y Vimeo)
- Los vídeos **no se descargan ni se copian**: se reproducen con el reproductor oficial insertado de YouTube o Vimeo, como permiten sus condiciones de uso para incrustar vídeos públicos.
- No se ocultan ni se recortan anuncios, marcas ni créditos del vídeo. Si el autor desactiva la inserción, NextStep muestra el aviso y no intenta saltárselo.
- Cada curso muestra el nombre del creador enlazado a su canal.
- Las lecciones son marcas de tiempo sobre el vídeo original; los títulos de capítulo proceden de la descripción pública del autor.

## Cursos de lectura
| Fuente | Licencia | Uso en NextStep |
|---|---|---|
| Cursos escritos por NextStep (`cursos/txt-*.md` sin otra fuente) | CC BY 4.0 | Contenido original |
| OpenStax (Rice University), libros en inglés 2e y cálculo en español | CC BY-NC-SA 4.0 | Se muestran sin modificar el sentido, con atribución, y sin uso comercial. **Si NextStep pasara a cobrar, habría que retirarlos.** |
| OpenStax, libros en español (precálculo, física, química, estadística) | CC BY 4.0 | Con atribución |
| OWASP Cheat Sheet Series y WSTG | CC BY-SA 4.0 | Curso adaptado y traducido; se publica también bajo CC BY-SA 4.0 y cita la fuente |
| Wikipedia (historia de España y de Francia, literatura española) | CC BY-SA 4.0 | Resumen adaptado; se publica bajo CC BY-SA 4.0 y enlaza al artículo |
| TypeScript Handbook (Microsoft) | CC BY 4.0 | Curso adaptado y traducido, con atribución |
| A Tour of Go (The Go Authors) | BSD-3-Clause | Curso adaptado y traducido, con atribución |
| MDN Web Docs (Mozilla y colaboradores) | CC BY-SA 2.5 | Curso adaptado y traducido; se publica bajo la misma licencia |
| Documentación de .NET / C# (Microsoft) | CC BY 4.0 | Curso adaptado, con atribución |
| Documentación de Dart (Google) | CC BY 4.0 | Curso adaptado y traducido, con atribución |
| The Swift Programming Language (Apple y comunidad) | Apache 2.0 | Curso adaptado y traducido, con atribución |
| Wikilibros «Ajedrez» | CC BY-SA 4.0 | Curso adaptado; se publica bajo la misma licencia |

## Lo que se ha descartado por no ser legal adaptarlo
- **Plan de estudios de freeCodeCamp**: tiene copyright (solo el código de su plataforma es BSD-3). Se usan únicamente sus vídeos de YouTube insertados.
- **Textos de picoCTF y OverTheWire**: sin licencia libre. NextStep tiene una guía propia que enlaza a sus webs y no publica soluciones ni contraseñas (las normas de Bandit lo piden).
- **build-your-own-x**: es una lista de enlaces a tutoriales de terceros con licencias diversas; no se copia.
- **Cursos de pago, libros con copyright y vídeos sin permiso de inserción**: no se incluyen.

## Cursos que crea cada usuario
- Solo se admiten tres fuentes: enlaces de **YouTube** (reproductor oficial), **repositorios públicos de GitHub** (archivos .md con sus imágenes, mostrando el autor y la licencia del repositorio) y **vídeos del propio ordenador**.
- Antes de crear o publicar un curso hay que aceptar los **términos de uso** (`app/legal.js`): el usuario declara tener derecho a usar el contenido y es responsable de él. Los vídeos del ordenador no se suben a ningún servidor.
- Solo se pueden publicar en la comunidad cursos de YouTube. Las reclamaciones de derechos se atienden por las incidencias del repositorio y se retira el contenido.

## Mascota e imágenes propias
- **Grape** (la mascota) y sus poses son de la autora del proyecto, que autoriza su uso en NextStep.
- Las 8 fotos de perfil son dibujos originales hechos para NextStep.

## Imágenes
- Portadas de Wikimedia Commons con licencia libre: se muestran el autor, la licencia y el enlace al archivo.
- Fotos de perfil: la app trae un repertorio de dibujos propios. Si el usuario sube una foto, se reduce y se guarda **solo en su ordenador**.
- No se usan logotipos de marcas ni personajes protegidos.

## Datos personales y cuentas
- Política de privacidad completa dentro de la app (Configuración → Política de privacidad), con Supabase como encargado del tratamiento.
- Row Level Security en todas las tablas, permisos mínimos por columna y la clave `service_role` nunca está en la app.
- La sesión se guarda cifrada con el almacén seguro del sistema operativo (safeStorage de Electron).
- Progreso, notas, foto de perfil y notificaciones se guardan en el ordenador del usuario.
- La cuenta opcional (publicar cursos en la comunidad) usa Supabase; solo se guardan los cursos publicados y las valoraciones.
- Las claves de servicios no se incluyen en el repositorio.

## Contenido de ciberseguridad
Los cursos explican ataques **para defenderse y para practicar en entornos autorizados** (laboratorios, CTF). Cada curso recuerda que atacar sistemas sin permiso es delito.
