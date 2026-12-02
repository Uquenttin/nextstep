# Activar las cuentas de NextStep (Supabase)

Las cuentas son opcionales: sin ellas la app funciona igual. Sirven para publicar cursos en el catálogo de la comunidad y valorarlos.

## Cómo está protegido

- **Sin contraseñas en NextStep.** Google y GitHub se abren en el navegador del sistema (OAuth con PKCE y comprobación de `state`), y por correo se usa un código de un solo uso de 6 cifras.
- **Los tokens nunca llegan a la interfaz.** Viven en el proceso principal de Electron y se guardan cifrados con el sistema operativo (DPAPI en Windows). Si el cifrado no está disponible, la sesión no se guarda en disco.
- **Límites en la app:** un código por correo cada 60 s, máximo 5 intentos por código, tiempos de espera en todas las peticiones.
- **Base de datos con Row Level Security:** cada persona solo puede crear, editar o borrar lo suyo; el autor lo pone la base de datos (no la app); una valoración por persona y curso; no se puede valorar el propio curso; nadie puede leer correos ni la tabla de usuarios.
- **Validación doble del contenido:** solo se publican vídeos de YouTube con tiempos válidos (nada de rutas del ordenador, enlaces externos ni HTML), con límites de tamaño, 5 cursos al día y 50 en total por persona.
- **Electron endurecido:** `sandbox`, `contextIsolation`, sin `nodeIntegration`, solo la interfaz de NextStep puede llamar al proceso principal, ningún permiso del navegador salvo pantalla completa, el servidor local solo responde a la propia app.

## Pasos (una sola vez)

1. Crea un proyecto gratuito en https://supabase.com (Región: Europa). Guarda la contraseña de la base de datos en un sitio seguro; no la necesita la app.
2. **SQL Editor → New query:** pega todo `supabase/esquema.sql` y pulsa **Run**.
3. **Authentication → URL Configuration:**
   - Site URL: `nextstep://auth`
   - Redirect URLs: añade `nextstep://auth**`
4. **Authentication → Sign In / Providers:**
   - **Email:** activado, "Confirm email" activado.
   - **GitHub:** crea una OAuth App en GitHub → Settings → Developer settings → OAuth Apps. Callback URL: la que muestra Supabase (`https://TU-PROYECTO.supabase.co/auth/v1/callback`). Copia Client ID y Client Secret en Supabase.
   - **Google:** en Google Cloud Console → APIs y servicios → Credenciales → ID de cliente OAuth (Aplicación web), con la misma Callback URL como URI de redirección autorizado. Copia Client ID y Secret en Supabase.
5. **Authentication → Emails → Magic Link:** el texto debe incluir el código `{{ .Token }}`, por ejemplo: `Tu código de NextStep es {{ .Token }}. Caduca en 10 minutos.`
6. **Authentication → Settings:** caducidad del código por correo 600 s, longitud 6.
7. **Project Settings → API Keys:** copia la **Project URL** y la **publishable key** (`sb_publishable_…`). Estas dos son públicas por diseño y están protegidas por las reglas de la base de datos.

   ⚠️ **Nunca compartas ni subas la `secret key` ni la `service_role key`.** Esas saltan todas las protecciones.

8. Crea `src/supabase.json` con:

   ```json
   { "url": "https://TU-PROYECTO.supabase.co", "clave": "sb_publishable_..." }
   ```
