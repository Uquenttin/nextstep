<p align="center"><img src="build/icon.svg" width="96" alt="NextStep"></p>

<h1 align="center">NextStep</h1>

<p align="center">Convierte vídeos de YouTube en cursos paso a paso, al estilo Duolingo.<br>
<em>Turn YouTube videos into step-by-step courses, Duolingo style.</em></p>

<p align="center"><a href="https://github.com/Uquenttin/nextstep/releases/latest"><b>Descargar para Windows</b></a></p>

---

## Qué hace

- **Crea cursos con enlaces de YouTube o vídeos MP4.** NextStep comprueba que cada vídeo existe y se puede ver, lo divide en lecciones usando sus capítulos (o en tramos si no tiene) y reparte las lecciones en las fases que elijas.
- **Camino de lecciones** con cada fase en un color. Cada lección reproduce solo su tramo del vídeo y se detiene al final.
- **Catálogo gratuito** de más de 100 cursos en español e inglés, ordenado por categorías. Se actualiza solo desde este repositorio.
- **Notas con marcas de tiempo**, buscador de notas y repaso al terminar cada fase.
- **Objetivo diario y racha**, filtros de cursos y edición completa de cursos (mover, partir y unir lecciones).
- **Atajos de teclado**: espacio, ← →, N, M, F.
- Todo se guarda en tu ordenador. Sin cuentas, sin anuncios y sin IA.

## Instalar

Descarga `NextStep-Setup-x.y.z.exe` desde [Releases](https://github.com/Uquenttin/nextstep/releases/latest) y ábrelo. Como la app aún no está firmada, Windows puede mostrar *"Windows protegió su PC"*: pulsa **Más información → Ejecutar de todas formas**.

La app se actualiza sola cuando hay una versión nueva.

## Desarrollo

```bash
npm install
npm start        # abrir la app
npm run dist     # crear el instalador en dist/
```

### Catálogo

El catálogo está en [`app/catalogo.json`](app/catalogo.json). Cada curso apunta a un vídeo público de YouTube y divide su contenido según los capítulos que publicó su autor. Todo el contenido pertenece a sus creadores; NextStep solo lo organiza y lo reproduce con el reproductor oficial de YouTube. La app descarga la última versión del catálogo al abrirse, sin reinstalar.

## Licencia

[MIT](LICENSE)
