/* ---------- Cuenta: onboarding, nombre de usuario y botones según lo activado ----------
   Tu "nombre" solo lo usa NextStep para saludarte (se queda en tu ordenador).
   Tu "nombre de usuario" es público: es la firma de los cursos que publiques. */
const provOk=p=>{const v=CUENTA.prov||{};return Object.keys(v).length?!!v[p]:p!=='email'};
const PASOS=()=>['nombre','aspecto',...(NS&&CUENTA.activo?['cuenta']:[]),'curso'];
function botonesEntrar(){
 const prov=[provOk('google')?`<button class="btn prov" data-a="cGoogle">${LOGO_G}Continuar con Google</button>`:'',provOk('github')?`<button class="btn prov" data-a="cGithub">${LOGO_GH}Continuar con GitHub</button>`:''].join('');
 const correo=!provOk('email')?'':S.codigoPara?`<p style="margin:0 0 8px;font-size:14px">Te hemos enviado un código de 6 cifras a <b>${esc(S.codigoPara)}</b>.</p><div class="fila-c"><input class="inp" id="cCod" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="123456"><button class="btn pri sm" data-a="cVerificar">Entrar</button><button class="btn ghost sm" data-a="cOtro">Usar otro correo</button></div>`
  :`<div class="fila-c"><input class="inp" id="cMail" type="email" autocomplete="email" placeholder="tu@correo.com" value="${esc(S.correo||'')}"><button class="btn sm" data-a="cCodigo">Enviarme un código</button></div>`;
 return`${prov?`<div class="provs">${prov}</div>`:''}${prov&&correo?'<div class="o"><span>o con tu correo</span></div>':''}${correo}`}
const campoUsuario=(id,txt)=>`<div class="fila-c"><label class="arroba"><span>@</span><input class="inp" id="${id}" maxlength="20" autocomplete="off" spellcheck="false" placeholder="tu_usuario" value="${esc(CUENTA.usuario||'')}"></label><button class="btn pri sm" data-a="uGuardar" data-campo="${id}">${txt}</button></div>
 <p class="nota" style="margin:8px 0 0">De 3 a 20 caracteres: letras minúsculas, números, puntos o guiones bajos.</p>`;

// Configuración → Cuenta
panelCuenta=function(){const c=CUENTA;
 if(!NS)return`<div class="panel"><h3>Cuenta</h3><p class="nota" style="margin:6px 0 0">Las cuentas funcionan en la app de escritorio.</p></div>`;
 if(c.caido)return`<div class="panel"><h3>Cuenta</h3><p style="color:var(--mu);margin:6px 0 0;font-size:14px">Las cuentas no están disponibles ahora mismo, así que el inicio de sesión está desactivado. Tus cursos y tu progreso siguen guardándose en este ordenador y nada se envía a ningún servidor. NextStep lo vuelve a comprobar solo cada pocos minutos.</p></div>`;
 if(!c.activo)return`<div class="panel"><h3>Cuenta</h3><p style="color:var(--mu);margin:6px 0 0;font-size:14px">Las cuentas de NextStep todavía no están activadas en esta versión. Tus cursos y tu progreso se guardan en este ordenador.</p></div>`;
 if(c.dentro)return`<div class="panel cuenta"><h3>Cuenta</h3><div class="fila"><span><b>${esc(c.correo||c.nombre)}</b><small>Has entrado con ${{google:'Google',github:'GitHub',email:'tu correo'}[c.proveedor]||esc(c.proveedor)}.</small></span><button class="btn sm" data-a="cSalir">Cerrar sesión</button></div>
  <div class="fila" style="display:block"><b>Nombre de usuario</b><small style="display:block;margin-bottom:10px">Es público: aparece en los cursos que publiques. Tu nombre del saludo no se comparte.</small>${campoUsuario('uAj',c.usuario?'Cambiar':'Guardar')}</div></div>`;
 return`<div class="panel cuenta"><h3>Cuenta</h3><p style="color:var(--mu);margin:4px 0 14px;font-size:14px">Entra para publicar cursos y valorar los de la comunidad. No es obligatorio: sin cuenta todo lo demás funciona igual.</p>
  ${botonesEntrar()}<p class="nota" style="margin:12px 0 0">Sin contraseñas en NextStep: Google y GitHub se abren en tu navegador y por correo recibes un código de un solo uso. Tu sesión se guarda cifrada en este ordenador.</p></div>`};

// Onboarding: nombre → aspecto → cuenta (opcional) y nombre de usuario → primer curso
const _bien=V.bienvenida;
V.bienvenida=()=>{const ps=PASOS();if(S.paso>=ps.length)S.paso=ps.length-1;const id=ps[S.paso];
 // Al llegar al último paso la bienvenida ya cuenta como hecha, aunque luego falle la preparación del curso elegido
 if(id==='curso')st.set('bienvenida',1);
 const pts=`<div class="puntos">${ps.map((_,i)=>`<i class="${i<=S.paso?'on':''}"></i>`).join('')}</div>`;
 if(id!=='cuenta'){const real=S.paso;S.paso={nombre:0,aspecto:1,curso:2}[id];const h=_bien();S.paso=real;return h.replace(/<div class="puntos">[\s\S]*?<\/div>/,pts)}
 const logo=`<div style="width:64px;height:64px;margin:0 auto">${LOGOS[0].s('var(--ac)')}</div>`,c=CUENTA,nom=st.get('nombre','');
 let cuerpo;
 if(!c.dentro)cuerpo=`<h1>Crea tu cuenta</h1><p>Es opcional. Con una cuenta puedes publicar tus cursos y valorar los de la comunidad.</p>
  <div class="caja-c">${botonesEntrar()}</div>
  <div style="margin-top:26px;display:flex;gap:10px;justify-content:center"><button class="btn ghost" data-a="bAtras">Atrás</button><button class="btn" data-a="bSig">Ahora no</button></div>`;
 else if(!c.perfilListo)cuerpo=`<h1>Preparando tu cuenta…</h1><p>Un momento.</p><div style="margin-top:26px"><button class="btn ghost" data-a="bSig">Continuar sin esperar</button></div>`;
 else if(!c.usuario)cuerpo=`<h1>Elige tu nombre de usuario</h1><p>Es el nombre público que verán los demás cuando publiques cursos.${nom?` NextStep te seguirá saludando como <b>${esc(nom)}</b>.`:''}</p>
  <div class="caja-c">${campoUsuario('uNom','Guardar y continuar')}</div>
  <div style="margin-top:26px;display:flex;gap:10px;justify-content:center"><button class="btn ghost" data-a="bSig">Ahora no</button></div>`;
 else cuerpo=`<h1>¡Listo, @${esc(c.usuario)}!</h1><p>Has entrado con tu cuenta. Puedes cambiar tu nombre de usuario cuando quieras en Configuración.</p>
  <div style="display:flex;gap:10px;justify-content:center"><button class="btn ghost" data-a="bAtras">Atrás</button><button class="btn pri" data-a="bSig">Continuar</button></div>`;
 return`<div class="bien"><div class="caja">${logo}${pts}${cuerpo}</div></div>`};

// Para publicar hace falta nombre de usuario
const _formPublicar=formPublicar;
formPublicar=function(i){if(NS&&CUENTA.activo&&CUENTA.dentro&&CUENTA.perfilListo&&!CUENTA.usuario){S.pub=i;return modal(`<h3>Elige tu nombre de usuario</h3><p>Aparecerá en los cursos que publiques. Tu correo nunca se muestra.</p>${campoUsuario('uMod','Guardar')}<div class="row"><button class="btn ghost" data-a="cerrar">Cancelar</button></div>`)}return _formPublicar(i)};

document.addEventListener('click',e=>{const b=e.target.closest('[data-a="uGuardar"]');if(!b||b.disabled)return;const campo=$('#'+b.dataset.campo);if(!campo)return;
 b.disabled=true;NS.cuenta.usuario(campo.value).then(r=>{b.disabled=false;if(!r.ok)return toast(r.error);CUENTA=r.datos;toast('Nombre de usuario guardado: @'+CUENTA.usuario);
  if(b.dataset.campo==='uMod'){cerrar();return formPublicar(S.pub)}if(b.dataset.campo==='uPerfil')cerrar();if(S.v==='bienvenida')S.paso++;pintar()})});

// Enter en los campos de cuenta (también dentro del onboarding)
const _pintarC=pintar;
pintar=function(){_pintarC();const enter=(id,a)=>{const x=$('#'+id);if(x)x.onkeydown=e=>{if(e.key==='Enter'){const b=document.querySelector(a);b&&b.click()}}};
 enter('bNom','[data-a=bSig]');enter('cMail','[data-a=cCodigo]');enter('cCod','[data-a=cVerificar]');enter('uNom','[data-campo=uNom]');enter('uAj','[data-campo=uAj]');enter('uMod','[data-campo=uMod]')};
