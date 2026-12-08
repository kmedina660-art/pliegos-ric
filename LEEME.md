# Pliegos RIC: app de Android (APK) con búsqueda en internet y presupuestos en PDF

Esta carpeta tiene todo lo que necesitas:

- `docs/`: la app completa. Incluye el asistente propio, la búsqueda en internet y el presupuesto en PDF con tu logo.
- `servidor/worker.js`: el servidor gratis de Cloudflare que busca en internet para el asistente.
- `.github/`, `package.json` y `capacitor.config.json`: los archivos que arman la APK solos en GitHub, sin instalar nada en tu PC.

Hay tres partes. La 1 es la APK; la 2 y la 3 son solo para la búsqueda en internet dentro del chat. Sin ellas, la app funciona igual y abre las búsquedas en el navegador.

---

## Parte 1: crear la APK (en GitHub, gratis)

1. Entra a github.com y crea una cuenta, si no tienes.
2. Arriba a la derecha toca **+** y luego **New repository**. Ponle de nombre `pliegos-ric`, déjalo en **Public** y toca **Create repository**.
3. En la página nueva toca **uploading an existing file**.
4. Desde el PC, arrastra **todo lo que hay dentro** de esta carpeta (docs, servidor, android-extra, .github, package.json, capacitor.config.json, LEEME.md). Toca **Commit changes**.
   - Si la carpeta oculta `.github` no se sube, créala a mano: toca **Add file** y luego **Create new file**, escribe `.github/workflows/build-apk.yml` como nombre, pega el contenido de ese archivo y guarda.
5. Entra a la pestaña **Actions**. Verás "Compilar APK de Pliegos RIC" trabajando (tarda unos 5 minutos).
6. Cuando tenga el ✓ verde, ábrelo y abajo, en **Artifacts**, descarga **PliegosRIC-APK**. Es un .zip con el archivo `app-debug.apk`.
7. Pasa el .apk al celular, ábrelo y acepta **Instalar apps de origen desconocido** si Android lo pide.

Cada vez que cambies algo en `docs/` y lo subas, GitHub arma una APK nueva sola.

---

## Parte 2: la clave del buscador (Tavily, gratis)

1. Entra a **app.tavily.com** y crea una cuenta (no pide tarjeta).
2. Copia tu **API Key**. Empieza con `tvly-`.

El plan gratis trae 1.000 búsquedas al mes. El asistente solo busca en internet cuando lo pides o cuando no encuentra la respuesta en los pliegos.

---

## Parte 3: el servidor (Cloudflare Workers, gratis)

1. Entra a **dash.cloudflare.com** y crea una cuenta.
2. En el menú, entra a **Workers & Pages**, toca **Create** y luego **Create Worker** (o "Start with Hello World").
3. Ponle de nombre `pliegos-ric-buscar` y toca **Deploy**.
4. Toca **Edit code**, borra todo lo que aparece, pega el contenido de `servidor/worker.js` y toca **Deploy**.
5. Vuelve al Worker y entra a **Settings**, luego a **Variables and Secrets**, y toca **Add**:
   - Tipo **Secret**, nombre `TAVILY_KEY`, valor: tu clave `tvly-...`.
   - (Opcional, recomendado) Tipo **Secret**, nombre `APP_TOKEN`, valor: una palabra secreta inventada por ti, por ejemplo `ric2026kmg`. Así nadie más puede gastar tus búsquedas.
   - Toca **Deploy** o **Save**.
6. Copia la dirección del Worker. Se ve así: `https://pliegos-ric-buscar.TU-CUENTA.workers.dev`

### Conectar la app con el servidor (elige una forma)

- **Dentro de la app:** abre **Asistente** y, abajo, **Búsqueda en internet (servidor propio)**. Pega la dirección y, si creaste `APP_TOKEN`, la misma palabra en "Clave de la app". Toca **Guardar**.
- **Para que venga lista en la APK:** en GitHub abre `docs/config.js`, toca el lápiz, pega la dirección y la palabra entre las comillas, y guarda. GitHub arma la APK nueva sola.

Cuando quede conectada, arriba del chat dirá **"búsqueda en internet activa"**.

---

## Presupuesto en PDF con tu logo

En **Precios** (Cotizar), abre **Mi empresa: logo, datos y diseño del PDF**:

1. **Carga tu logo** (foto o imagen del teléfono) y toca **Usar los colores de mi logo**, o elige los colores a mano.
2. Escribe nombre, RUT, giro, dirección, teléfono, correo, web o Instagram, las condiciones y la firma.
3. Elige el diseño: **Clásico**, **Banda de color arriba**, **Sobrio en gris** o **Mi hoja membretada**.
   - Con **Mi hoja membretada** cargas una imagen de tu hoja completa vacía (con su encabezado y pie) y el presupuesto se escribe encima. Ajusta los "espacios libres" de arriba y abajo en milímetros para no tapar tu diseño.
4. Toca **Ver vista previa** para ver cómo queda, sin descargar nada.

Después, en cada presupuesto, usa **Enviar PDF** (abre WhatsApp, correo, etc.) o **Guardar PDF** (queda en Documentos/Presupuestos). Todo queda guardado en el teléfono.

Opciones: puedes mostrar el material y la mano de obra en columnas separadas, y elegir si se ven los gastos generales y la utilidad o si van incluidos en los precios (así sale por defecto).

### Enviar por WhatsApp

En la APK, el botón **Enviar PDF por WhatsApp** abre WhatsApp directamente con el PDF adjunto. Si escribiste el teléfono del cliente (por ejemplo 9 7586 6322), se abre su chat; si no, eliges a quién mandarlo. Si el teléfono no tiene WhatsApp, se abre el menú normal de compartir. Esto lo hace el código de la carpeta `android-extra`, así que esa carpeta también tiene que estar en GitHub.
