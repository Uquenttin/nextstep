/* ---------- Términos de uso y política de privacidad ----------
   Se muestran dentro de la app (Configuración y al crear o publicar un curso).
   Texto informativo redactado para NextStep; conviene que lo revise un profesional. */
const TERMINOS_V='2026-12';
const TERMINOS=`<h3>Términos de uso de NextStep</h3><p class="nota">Versión ${TERMINOS_V}</p>
<h4>1. Qué es NextStep</h4><p>NextStep es una aplicación gratuita y sin anuncios para organizar el aprendizaje con contenido de terceros (vídeos de YouTube insertados con el reproductor oficial, libros y textos con licencia libre) y con los cursos que crea cada usuario.</p>
<h4>2. Contenido que añades tú</h4><p>Al crear un curso solo puedes usar: enlaces de YouTube, repositorios públicos de GitHub y vídeos guardados en tu propio ordenador. Al hacerlo declaras que:</p>
<ul><li>Tienes derecho a usar ese contenido (es tuyo, tiene una licencia que lo permite o el autor te ha dado permiso).</li>
<li>No subes ni compartes cursos de pago, material pirateado ni contenido que infrinja derechos de autor, marcas o la intimidad de otras personas.</li>
<li>Eres el único responsable del contenido que añades, de su uso y de las reclamaciones que pueda generar.</li></ul>
<p>Los vídeos de tu ordenador no se suben a ningún servidor: se quedan en tu equipo y solo los ves tú. NextStep no revisa, aloja ni distribuye ese contenido y no se hace responsable de él.</p>
<h4>3. Cursos publicados en la comunidad</h4><p>Solo se pueden publicar cursos hechos con enlaces de YouTube. Al publicar, aceptas que otras personas los vean y valoren. Si alguien considera que un curso infringe sus derechos, puede pedir su retirada abriendo una incidencia en el repositorio de NextStep en GitHub; los cursos que infrinjan estos términos se retirarán y la cuenta podrá bloquearse.</p>
<h4>4. Contenido de terceros</h4><p>Los vídeos y textos del catálogo pertenecen a sus autores. NextStep muestra su nombre, la licencia y el enlace al original. Si te gusta su trabajo, apóyalo en sus canales.</p>
<h4>5. Uso correcto</h4><p>Los cursos de ciberseguridad son para aprender a defender sistemas y practicar en laboratorios o retos autorizados. Atacar sistemas sin permiso es delito.</p>
<h4>6. Sin garantías</h4><p>NextStep se ofrece tal cual, sin garantía de disponibilidad ni de exactitud del contenido. En la medida en que la ley lo permita, NextStep no responde de daños derivados de su uso.</p>
<h4>7. Cambios</h4><p>Estos términos pueden cambiar; si lo hacen, la app te pedirá aceptarlos de nuevo antes de crear o publicar cursos.</p>`;
const PRIVACIDAD=`<h3>Política de privacidad</h3><p class="nota">Versión ${TERMINOS_V}</p>
<h4>Qué se guarda en tu ordenador</h4><p>Tu progreso, notas, racha, ajustes, foto de perfil y notificaciones se guardan solo en tu ordenador. La sesión de tu cuenta se guarda cifrada con el almacén seguro del sistema (Llavero en macOS, DPAPI en Windows, libsecret en Linux).</p>
<h4>Cuenta de NextStep (opcional)</h4><p>Si creas una cuenta para publicar o valorar cursos, se tratan estos datos:</p>
<ul><li><b>Correo electrónico</b> y un identificador de usuario, para iniciar sesión. Nunca se muestra a nadie.</li>
<li><b>Nombre de usuario</b> público, que eliges tú y que aparece en tus cursos publicados.</li>
<li>Los <b>cursos que publicas</b> y tus <b>valoraciones</b>.</li></ul>
<p><b>Responsable del tratamiento:</b> el equipo de NextStep (contacto: incidencias del repositorio de NextStep en GitHub). <b>Finalidad:</b> permitir la cuenta, la publicación y las valoraciones. <b>Base legal:</b> tu consentimiento y la ejecución del servicio que pides.</p>
<p><b>Encargados del tratamiento:</b> usamos <b>Supabase</b> como proveedor de base de datos y autenticación (sus servidores guardan el correo, el identificador y los datos anteriores). Si entras con Google o GitHub, esos servicios te identifican según sus propias políticas.</p>
<p><b>Conservación:</b> mientras mantengas la cuenta. Al cerrar la cuenta se borran tus datos, tus cursos y tus valoraciones.</p>
<h4>Tus derechos</h4><p>Puedes pedir acceso, rectificación, supresión, oposición, limitación y portabilidad de tus datos escribiendo al equipo de NextStep. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
<h4>Lo que NextStep no hace</h4><ul><li>No muestra anuncios ni vende datos.</li><li>No usa cookies de seguimiento ni analítica de terceros.</li><li>Los vídeos de tu ordenador nunca salen de tu equipo.</li></ul>`;
// capa propia: no sustituye a la ventana abierta (por ejemplo, el formulario de publicar)
function verLegal(cual){const o=document.createElement('div');o.className='legal-ov';o.innerHTML=`<div class="legal-caja" role="dialog" aria-modal="true"><div class="legal">${cual==='privacidad'?PRIVACIDAD:TERMINOS}</div><div class="row"><button class="btn pri" data-legal="cerrar">Entendido</button></div></div>`;
 document.body.append(o);o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-legal=cerrar]'))o.remove()});o.querySelector('[data-legal]').focus()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a="terminos"],[data-a="privacidad"]');if(!b)return;e.preventDefault();e.stopPropagation();verLegal(b.dataset.a)},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=document.querySelector('.legal-ov');if(o){o.remove();e.stopImmediatePropagation()}}},true);
