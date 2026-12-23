# Flowers for a Girl

Abre `Flowers-for-a-Girl.html` sin conexión. La página muestra tres, cinco o siete ejemplares de una flor elegida al azar entre 120 opciones según la pantalla. Cada ejemplar varía en tamaño, apertura, curvatura y número de botones laterales. Los pétalos y las ramas se mecen de forma independiente. Cada carga elige una flor y una cita. Con almacenamiento local disponible se evita repetir la selección anterior. Las 120 composiciones florales se dibujan en ASCII con diseños botánicos diferentes. La ficha indica la región de origen o la procedencia hortícola y describe la flor en español. El nombre científico enlaza a una fuente botánica externa.

Mantén pulsada una flor y arrástrala para inclinarla. El arrastre se frena cerca del límite de inclinación y conserva el tamaño de la planta. Al soltarla vuelve a su posición. Arrastra el fondo para girar la vista. Toca dos veces una flor para repetir su crecimiento. Con el lienzo enfocado, las flechas mueven la cámara, Intro la centra y la barra espaciadora reinicia la planta principal. Con movimiento reducido, la página muestra las flores florecidas.

Los mensajes originales aparecen sin firma. Las ocho citas en inglés se definen en `src/garden.ts`. El nombre de David Lynch enlaza al extracto editorial, a la recopilación de Goodreads o a la entrevista de The Guardian. La fuente Spectral se incluye bajo la licencia SIL Open Font License de `src/Spectral-OFL.txt`.

## Retomar el proyecto en Codex

Abre la carpeta descomprimida como un proyecto. Con Node 24 puedes generar y probar el HTML sin instalar dependencias.

```sh
node scripts/offline.mjs
node scripts/check.mjs
```

Para usar la versión React con recarga automática, ejecuta `npm install` y `npm run dev`. Usa `npm test` para las pruebas de Vitest y `npm run build` para generar el sitio en `dist`.

- `src/layout.html` contiene la ficha de la flor central.
- `src/style.css` controla la presentación en móvil y escritorio.
- `src/profiles.ts` contiene nombres, fichas y fuentes botánicas. Mantén sus entradas en el mismo orden que las geometrías de `src/flowers.ts`.
- `src/garden.ts` conecta la interfaz y la escena con la selección aleatoria.
- `src/engine.ts`, `src/scene.ts` y `src/wildlife.ts` contienen el proyector ASCII, la escena y la fauna. La niebla y las enredaderas se generan en `src/atmosphere.ts`.

Vuelve a ejecutar `node scripts/offline.mjs` cada vez que quieras compartir un HTML actualizado.

## Publicar en GitHub Pages

El flujo de `.github/workflows/pages.yml` genera una versión autónoma y la publica en cada envío a `main`.

1. Abre esta carpeta en Visual Studio Code y abre **Terminal → New Terminal**.
2. Si todavía no es un repositorio, ejecuta `git init -b main`.
3. Añade los archivos con `git add .`, confirma con `git commit -m "Publish Flowers for a Girl"` y crea un repositorio nuevo en GitHub.
4. Conecta y sube el proyecto. GitHub muestra los comandos al crear el repositorio. Normalmente serán `git remote add origin https://github.com/USUARIO/REPOSITORIO.git`, `git push -u origin main`.
5. En GitHub abre **Settings → Pages** y en **Build and deployment → Source** selecciona **GitHub Actions**.
6. Si quieres que cualquier persona vea la página y usas GitHub Free, comprueba que el repositorio sea **Public** en **Settings → General → Change repository visibility**.
7. Abre la pestaña **Actions** y espera a que termine **Publish Flowers for a Girl**. La dirección pública aparecerá en **Settings → Pages** y en el entorno `github-pages` del flujo.

Las siguientes actualizaciones se publican al hacer `git add .`, `git commit -m "Update Flowers for a Girl"` y `git push` desde Visual Studio Code.
