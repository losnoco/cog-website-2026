// Cog's privacy policy, for the Mac app (both editions: the App Store one and
// the direct download) and the iPhone and iPad app. Written from the Cog
// repository's code; the facts each part rests on are noted beside it, so
// that a change there can be traced here. See src/strings/privacy.ts.

import {
  changesSection,
  childrenSection,
  controllerSection,
  link,
  rightsSection,
  websiteSection,
  type Controller,
  type Policy,
} from "./privacy";

const controller: Controller = {
  name: "Christopher Snowhill",
  address: ["3195 Valencia Hill Dr", "Riverside, CA 92507", "United States"],
  email: "cog@losno.co",
};

const effective = { en: "14 December 2026", es: "14 de diciembre de 2026" };

const LISTENBRAINZ_PRIVACY = "https://metabrainz.org/privacy";
const LRCLIB = "https://lrclib.net";
const SENTRY_PRIVACY = "https://sentry.io/privacy/";
const APPLE_PRIVACY = "https://www.apple.com/legal/privacy/";
const GITHUB_PRIVACY =
  "https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement";

export const cogPolicy: Policy = {
  app: "cog",
  path: "/privacy",
  title: {
    en: "Privacy policy — Cog",
    es: "Política de privacidad — Cog",
  },
  description: {
    en: "What Cog for Mac, iPhone and iPad keeps on your device, what it sends and to whom, and when.",
    es: "Qué guarda Cog para Mac, iPhone y iPad en tu dispositivo, qué envía, a quién y cuándo.",
  },
  heroTitle: {
    en: "Your music stays yours.",
    es: "Tu música sigue siendo tuya.",
  },
  intro: {
    en:
      "Cog has no accounts, no advertising and no analytics, and nothing about you is sold. " +
      "It plays files from your own device, and goes online only for the things listed below — " +
      "all of them, except checking for updates, off until you turn them on.",
    es:
      "Cog no tiene cuentas, publicidad ni analítica, y no vende nada sobre ti. Reproduce " +
      "archivos de tu propio dispositivo y se conecta a internet solo para lo que se indica " +
      "abajo, y todo eso, salvo buscar actualizaciones, está desactivado hasta que lo actives.",
  },
  effective,
  controller,
  sections: [
    {
      id: "summary",
      heading: { en: "In short", es: "En resumen" },
      body: {
        en:
          `<ul>` +
          `<li>Your library, playlists, play counts and settings stay on your device. Cog has ` +
          `no servers of its own that receive them, and no iCloud sync.</li>` +
          `<li>The direct-download Mac app checks for updates. Nothing else is on by default.</li>` +
          `<li>If you agree, the Mac app sends crash reports and performance data to Sentry, ` +
          `with file names, folder paths and stream addresses removed.</li>` +
          `<li>If you turn them on, ListenBrainz receives what you listen to and LRCLIB receives ` +
          `the track you want lyrics for.</li>` +
          `<li>The remote control is off unless you turn it on, and then answers only on your ` +
          `own Mac unless you allow your network.</li>` +
          `</ul>`,
        es:
          `<ul>` +
          `<li>Tu biblioteca, tus playlists, tus reproducciones y tu configuración se quedan en ` +
          `tu dispositivo. Cog no tiene servidores propios que los reciban, ni sincroniza con ` +
          `iCloud.</li>` +
          `<li>La app para Mac de descarga directa busca actualizaciones. Nada más está activado ` +
          `de fábrica.</li>` +
          `<li>Si aceptas, la app para Mac envía informes de fallos y datos de rendimiento a ` +
          `Sentry, sin nombres de archivo, rutas de carpetas ni direcciones de streams.</li>` +
          `<li>Si los activas, ListenBrainz recibe lo que escuchas y LRCLIB recibe la pista ` +
          `de la que quieres las letras.</li>` +
          `<li>El control remoto está desactivado salvo que lo actives, y entonces solo responde ` +
          `en tu propio Mac, salvo que permitas tu red.</li>` +
          `</ul>`,
      },
    },
    controllerSection(controller, "Cog"),
    {
      // CogPlaylist/Sources/PlaylistStore.swift, DataModel.xcdatamodeld,
      // Audio/Engine/Facade/WaveformCache.swift, TrackAnalysisCache.swift.
      id: "device",
      heading: { en: "What stays on your device", es: "Lo que se queda en tu dispositivo" },
      body: {
        en:
          `<p>To play and organise your music, Cog keeps these on your device, and nowhere else:</p>` +
          `<ul>` +
          `<li>Its library database: your playlists and the tracks in them, with their locations, ` +
          `tags, ReplayGain values and artwork; play counts, when each track was first and last ` +
          `played, and your ratings; cached lyrics; listens waiting to be sent to ListenBrainz; ` +
          `and permission to reopen the folders you added.</li>` +
          `<li>Your preferences.</li>` +
          `<li>Waveforms, and the results of Music Analysis, as caches.</li>` +
          `<li>In the Keychain: your ListenBrainz token and the remote control's token, if you ` +
          `set them up.</li>` +
          `<li>On iPhone and iPad, copies of the music you import, in the app's Documents folder, ` +
          `where the Files app can see them.</li>` +
          `</ul>` +
          `<p>Music Analysis uses Apple's on-device frameworks; your audio is not uploaded. It is ` +
          `off until you turn it on, and turning it off deletes what it stored. The track playing ` +
          `is shown to the system's Now Playing controls, which stay on your device too.</p>` +
          `<p>Your device's own backups — Time Machine, or an iCloud or computer backup of an ` +
          `iPhone — may include these, under your settings and Apple's policy. Deleting the app ` +
          `deletes them on iPhone and iPad; on a Mac, they are in Cog's folders under ` +
          `<code>~/Library/Containers/org.cogx.cog</code>.</p>`,
        es:
          `<p>Para reproducir y ordenar tu música, Cog guarda esto en tu dispositivo, y en ` +
          `ninguna otra parte:</p>` +
          `<ul>` +
          `<li>Su base de datos de biblioteca: tus playlists y sus pistas, con su ubicación, ` +
          `etiquetas, valores de ReplayGain y carátulas; cuántas veces reprodujiste cada pista, ` +
          `cuándo fue la primera y la última vez, y tus calificaciones; las letras guardadas; ` +
          `las escuchas pendientes de enviar a ListenBrainz; y el permiso para volver a abrir ` +
          `las carpetas que agregaste.</li>` +
          `<li>Tus preferencias.</li>` +
          `<li>Formas de onda y los resultados del análisis musical, como caché.</li>` +
          `<li>En el llavero: tu token de ListenBrainz y el del control remoto, si los ` +
          `configuraste.</li>` +
          `<li>En iPhone y iPad, copias de la música que importas, en la carpeta Documentos de la ` +
          `app, visible desde la app Archivos.</li>` +
          `</ul>` +
          `<p>El análisis musical usa los frameworks de Apple en el propio dispositivo; tu audio ` +
          `no se sube a ninguna parte. Está desactivado hasta que lo actives, y desactivarlo ` +
          `borra lo que guardó. La pista que suena se muestra en los controles de Reproducción en ` +
          `curso del sistema, que también se quedan en tu dispositivo.</p>` +
          `<p>Los respaldos de tu propio dispositivo —Time Machine, o un respaldo de iPhone en ` +
          `iCloud o en un computador— pueden incluir todo esto, según tu configuración y la ` +
          `política de Apple. Borrar la app lo borra en iPhone y iPad; en Mac, está en las ` +
          `carpetas de Cog dentro de <code>~/Library/Containers/org.cogx.cog</code>.</p>`,
      },
    },
    {
      id: "online",
      heading: { en: "When Cog goes online", es: "Cuándo se conecta Cog" },
      body: {
        en:
          // Info.plist.template SUFeedURL; Scripts/genversion.sh strips it
          // from App Store builds; AppController.swift updateCheckInterval.
          `<h3>Checking for updates — Mac, direct download only</h3>` +
          `<p>The copy of Cog downloaded from this website uses Sparkle to look for a new ` +
          `version once an hour, by fetching a list of releases from <code>cogcdn.cog.losno.co</code>. ` +
          `The request names Cog and its version, and your IP address reaches the server, as with any download; it sends no profile of your Mac. ` +
          `It is on by default. Turn it off in Settings ▸ General ▸ “Check for updates ` +
          `automatically”. The App Store edition does not include Sparkle; the App Store ` +
          `updates it.</p>` +
          // Application/Telemetry.swift, Window/MainWindow.swift,
          // Feedback/FeedbackController.swift.
          `<h3>Crash reports and performance data — Mac, if you agree</h3>` +
          `<p>The first time you open it, the Mac app asks whether to send crash reports and ` +
          `performance data to ${link(SENTRY_PRIVACY, "Sentry")} (Functional Software, Inc.), ` +
          `which stores them in the United States. Nothing is sent unless you say yes, and you ` +
          `can change your mind in Settings ▸ General ▸ “Send crash reports and usage data”. ` +
          `If you say yes, Cog sends:</p>` +
          `<ul>` +
          `<li>crash reports, errors, and the diagnostics macOS collects for the app;</li>` +
          `<li>timings for a fifth of the app's operations, with profiles of where that time ` +
          `went;</li>` +
          `<li>its own logs, and two counts — a track started, a track failed — with only the ` +
          `kind of address (file, http…), the file extension and the codec;</li>` +
          `<li>the app's version, your Mac's model and your macOS version, which Sentry adds ` +
          `to every report.</li>` +
          `</ul>` +
          `<p>Before anything leaves your Mac, Cog removes file names and folder paths (keeping ` +
          `only the extension), cuts stream addresses down to their scheme and host, and drops ` +
          `query strings, headers and cookies. It does not send your user name, your Mac's name ` +
          `or a user ID, and does not ask Sentry to record your IP address. Sentry keeps reports ` +
          `for a limited period and then deletes them.</p>` +
          `<p>If you agreed, and Cog crashed the last time it ran, it offers a form to tell us what happened. ` +
          `Your name, email address and comments are optional, and are sent to Sentry with the ` +
          `crash report only if you press Send. This is the only place Cog asks for them.</p>` +
          // Scrobbler/ListenBrainzAPI.swift, ListenBrainzScrobbler.swift.
          `<h3>ListenBrainz — if you connect it</h3>` +
          `<p>If you connect a ListenBrainz account, Cog tells ` +
          `${link(LISTENBRAINZ_PRIVACY, "ListenBrainz")} (the MetaBrainz Foundation) what you ` +
          `play, or the server you entered in its place. For each track: the artist, title and ` +
          `album; its length and track number; any MusicBrainz IDs in its tags; when you started ` +
          `it; and that Cog, with its version, played it. It also says what is playing now, and ` +
          `checks your token.</p>` +
          `<p>Your token stays in the Keychain. Listens that can't be sent wait on your device ` +
          `for up to 14 days. Disconnecting deletes the token. Listens already sent are kept by ` +
          `ListenBrainz, which makes them public on your profile; delete them there.</p>` +
          // LyricsWindow/LrclibClient.swift.
          `<h3>Lyrics from LRCLIB — if you turn it on</h3>` +
          `<p>If you turn on “Look up missing lyrics on LRCLIB” on a Mac, or “Look Up Lyrics” on ` +
          `iPhone and iPad, Cog asks ${link(LRCLIB, "LRCLIB")}, or the server you entered in its ` +
          `place, for the lyrics of tracks that have none of their own, sending each one's ` +
          `title, artist, album and length. On a Mac it asks only while the Lyrics window is ` +
          `open. Answers are kept on your device, so each track is ` +
          `asked about once.</p>` +
          // Plugins/HTTPSource/HTTPSource.swift, Plugins/HLS.
          `<h3>Streams and addresses you open</h3>` +
          `<p>When you play an internet radio station or any web address, Cog connects to that ` +
          `server, which sees your IP address and a user agent naming Cog and its version. What ` +
          `it does with them is up to whoever runs it.</p>` +
          // Visualization/ProjectMPresetPack.swift.
          `<h3>The visualizer's preset pack — Mac, if you ask for it</h3>` +
          `<p>Installing the projectM presets downloads them once from ` +
          `<code>cogcdn.cog.losno.co</code>.</p>` +
          `<h3>Links that open your browser</h3>` +
          `<p>Send Feedback, Donate and the links in About open pages on GitHub, PayPal, Patreon, ` +
          `Ko-fi or LiberaPay in your browser, under their own policies. Cog sends them nothing ` +
          `itself. The feedback page is a ${link(GITHUB_PRIVACY, "GitHub")} issue, pre-filled ` +
          `with Cog's build number; nothing is posted until you post it. About ▸ Diagnostics ` +
          `builds a report you can copy into one; it is never sent by Cog.</p>` +
          // Scrobbler/AudioScrobbler.swift isAvailable = false.
          `<p>Last.fm scrobbling is switched off in the current version, and sends nothing.</p>`,
        es:
          `<h3>Buscar actualizaciones — Mac, solo la descarga directa</h3>` +
          `<p>La copia de Cog descargada desde este sitio usa Sparkle para buscar una versión ` +
          `nueva una vez por hora, pidiendo una lista de versiones a ` +
          `<code>cogcdn.cog.losno.co</code>. La solicitud indica Cog y su versión, ` +
          `y tu dirección IP llega al servidor, como en cualquier ` +
          `descarga; no envía ningún perfil de tu Mac. Viene activado. Desactívalo en ` +
          `Configuración ▸ General ▸ “Comprobar actualizaciones automáticamente”. La edición de la ` +
          `App Store no incluye Sparkle; la actualiza la App Store.</p>` +
          `<h3>Informes de fallos y datos de rendimiento — Mac, si aceptas</h3>` +
          `<p>La primera vez que la abres, la app para Mac pregunta si quieres enviar informes ` +
          `de fallos y datos de rendimiento a ${link(SENTRY_PRIVACY, "Sentry")} (Functional ` +
          `Software, Inc.), que los guarda en Estados Unidos. No se envía nada salvo que digas ` +
          `que sí, y puedes cambiar de opinión en Configuración ▸ General ▸ “Enviar informes de ` +
          `fallos y de uso”. Si dices que sí, Cog envía:</p>` +
          `<ul>` +
          `<li>informes de fallos, errores y los diagnósticos que macOS reúne sobre la app;</li>` +
          `<li>los tiempos de una quinta parte de las operaciones de la app, con perfiles de en ` +
          `qué se fue ese tiempo;</li>` +
          `<li>sus propios registros, y dos conteos —una pista empezó, una pista falló— con solo ` +
          `el tipo de dirección (archivo, http…), la extensión del archivo y el códec;</li>` +
          `<li>la versión de la app, el modelo de tu Mac y tu versión de macOS, que Sentry ` +
          `agrega a cada informe.</li>` +
          `</ul>` +
          `<p>Antes de que nada salga de tu Mac, Cog quita los nombres de archivo y las rutas de ` +
          `carpetas (dejando solo la extensión), reduce las direcciones de los streams a su ` +
          `esquema y su servidor, y descarta parámetros de consulta, encabezados y cookies. No ` +
          `envía tu nombre de usuario, el nombre de tu Mac ni un identificador de usuario, y no ` +
          `le pide a Sentry que registre tu dirección IP. Sentry guarda los informes por un ` +
          `período limitado y luego los borra.</p>` +
          `<p>Si aceptaste, y Cog falló la última vez que se ejecutó, ofrece un formulario para contarnos qué ` +
          `pasó. Tu nombre, tu correo y tus comentarios son opcionales, y se envían a Sentry con ` +
          `el informe del fallo solo si presionas Enviar. Es el único lugar donde Cog los ` +
          `pide.</p>` +
          `<h3>ListenBrainz — si lo conectas</h3>` +
          `<p>Si conectas una cuenta de ListenBrainz, Cog le cuenta a ` +
          `${link(LISTENBRAINZ_PRIVACY, "ListenBrainz")} (la MetaBrainz Foundation), o al ` +
          `servidor que pusiste en su lugar, lo que reproduces. De cada pista: el artista, el ` +
          `título y el álbum; su duración y número de pista; los identificadores de MusicBrainz ` +
          `que traigan sus etiquetas; cuándo empezaste a escucharla; y que la reprodujo Cog, con ` +
          `su versión. También avisa qué está sonando ahora y verifica tu token.</p>` +
          `<p>Tu token se queda en el llavero. Las escuchas que no se pudieron enviar esperan en ` +
          `tu dispositivo hasta 14 días. Desconectar borra el token. Las escuchas ya enviadas las ` +
          `guarda ListenBrainz, que las muestra públicamente en tu perfil; bórralas allí.</p>` +
          `<h3>Letras de LRCLIB — si lo activas</h3>` +
          `<p>Si activas la búsqueda de letras en LRCLIB, en Mac o en iPhone y iPad, Cog le pide a ` +
          `${link(LRCLIB, "LRCLIB")}, o al servidor que pusiste en su lugar, las letras de las ` +
          `pistas que no traen las suyas, enviando de cada una su título, artista, álbum y ` +
          `duración. En Mac solo pregunta mientras la ventana Letras está abierta. Las respuestas se guardan en tu dispositivo, así ` +
          `que cada pista se consulta una sola vez.</p>` +
          `<h3>Streams y direcciones que abres</h3>` +
          `<p>Cuando reproduces una radio por internet o cualquier dirección web, Cog se conecta ` +
          `a ese servidor, que ve tu dirección IP y un agente de usuario con el nombre y la ` +
          `versión de Cog. Lo que haga con eso depende de quien lo administre.</p>` +
          `<h3>El paquete de presets del visualizador — Mac, si lo pides</h3>` +
          `<p>Instalar los presets de projectM los descarga una vez desde ` +
          `<code>cogcdn.cog.losno.co</code>.</p>` +
          `<h3>Enlaces que abren tu navegador</h3>` +
          `<p>Enviar comentarios, Donar y los enlaces de Acerca de abren páginas de GitHub, PayPal, ` +
          `Patreon, Ko-fi o LiberaPay en tu navegador, bajo sus propias políticas. Cog no les ` +
          `envía nada por su cuenta. La página de comentarios es un issue de ` +
          `${link(GITHUB_PRIVACY, "GitHub")}, con el número de compilación de Cog ya escrito; no ` +
          `se publica nada hasta que lo publiques tú. Acerca de ▸ Diagnóstico arma un informe ` +
          `que puedes copiar en uno; Cog nunca lo envía.</p>` +
          `<p>El scrobbling a Last.fm está desactivado en la versión actual y no envía nada.</p>`,
      },
    },
    {
      // RemoteControl/RemoteControlBootstrap.swift, CogMCP/main.swift,
      // CogRemoteControl/RemoteControlHTTPAuth.swift.
      id: "remote",
      heading: { en: "Remote control and MCP — Mac", es: "Control remoto y MCP — Mac" },
      body: {
        en:
          `<p>Cog for Mac can be controlled by other programs. Both ways are off until you turn ` +
          `them on in Settings:</p>` +
          `<ul>` +
          `<li>The MCP server, for AI assistants and other MCP clients, talks through a socket ` +
          `in Cog's own container that only programs running as you can reach. It does not ` +
          `listen on the network.</li>` +
          `<li>The HTTP remote listens on port 7391 of your own Mac, or on your local network ` +
          `if you allow it. It needs a token, kept in the Keychain; by default, programs on the ` +
          `same Mac may skip it. Cog does not announce it on the network.</li>` +
          `</ul>` +
          `<p>Whatever you connect can control playback and read what Cog knows: what is playing ` +
          `and where the file is, tags, artwork, play counts and ratings, and your playlists. If ` +
          `you connect an AI assistant, what it reads goes to that assistant's provider, under ` +
          `that provider's policy.</p>`,
        es:
          `<p>Cog para Mac puede ser controlado por otros programas. Las dos formas están ` +
          `desactivadas hasta que las actives en Configuración:</p>` +
          `<ul>` +
          `<li>El servidor MCP, para asistentes de IA y otros clientes MCP, se comunica por un ` +
          `socket dentro del contenedor de Cog al que solo llegan programas que se ejecutan como ` +
          `tú. No escucha en la red.</li>` +
          `<li>El control remoto HTTP escucha en el puerto 7391 de tu propio Mac, o en tu red ` +
          `local si lo permites. Necesita un token, guardado en el llavero; de fábrica, los ` +
          `programas del mismo Mac pueden omitirlo. Cog no lo anuncia en la red.</li>` +
          `</ul>` +
          `<p>Lo que conectes puede controlar la reproducción y leer lo que Cog sabe: qué suena y ` +
          `dónde está el archivo, etiquetas, carátulas, reproducciones y calificaciones, y tus ` +
          `playlists. Si conectas un asistente de IA, lo que lea va al proveedor de ese ` +
          `asistente, bajo la política de ese proveedor.</p>`,
      },
    },
    {
      // Info.plist.template usage descriptions; sandbox settings in
      // Cog.xcodeproj; iOS/CogApp-Info.plist.
      id: "permissions",
      heading: { en: "What Cog asks permission for", es: "Qué permisos pide Cog" },
      body: {
        en:
          `<ul>` +
          `<li>On a Mac: your Desktop, Documents and Downloads folders, and any folder you add, ` +
          `to play the music in them; and motion data from headphones that track your head, ` +
          `only if you turn on head-tracked audio, which uses it on your Mac to place the ` +
          `sound.</li>` +
          `<li>On iPhone and iPad: the files you pick, and playing in the background.</li>` +
          `</ul>` +
          `<p>Cog does not use your camera, microphone, contacts, calendars, location or ` +
          `photos.</p>`,
        es:
          `<ul>` +
          `<li>En Mac: tus carpetas Escritorio, Documentos y Descargas, y cualquier carpeta que ` +
          `agregues, para reproducir la música que contienen; y los datos de movimiento de ` +
          `audífonos que siguen tu cabeza, solo si activas el audio con seguimiento de cabeza, ` +
          `que los usa en tu Mac para ubicar el sonido.</li>` +
          `<li>En iPhone y iPad: los archivos que elijas, y reproducir en segundo plano.</li>` +
          `</ul>` +
          `<p>Cog no usa tu cámara, micrófono, contactos, calendarios, ubicación ni fotos.</p>`,
      },
    },
    {
      id: "app-store",
      heading: { en: "The App Store", es: "La App Store" },
      body: {
        en:
          `<p>If you got Cog from the App Store, ${link(APPLE_PRIVACY, "Apple")} handles the ` +
          `download and any updates. If you chose to share analytics with app developers in your ` +
          `device's settings, Apple also passes us crash logs and usage figures, without your ` +
          `name or Apple Account. That is Apple's setting, under Apple's policy.</p>`,
        es:
          `<p>Si obtuviste Cog en la App Store, ${link(APPLE_PRIVACY, "Apple")} se encarga de la ` +
          `descarga y de las actualizaciones. Si en la configuración de tu dispositivo elegiste ` +
          `compartir análisis con los desarrolladores de apps, Apple también nos entrega ` +
          `registros de fallos y cifras de uso, sin tu nombre ni tu cuenta de Apple. Es un ` +
          `ajuste de Apple, bajo la política de Apple.</p>`,
      },
    },
    {
      id: "legal",
      heading: { en: "Why, and on what basis", es: "Por qué y con qué fundamento" },
      body: {
        en:
          `<p>Cog sends crash reports and performance data because you agreed to it, and only ` +
          `for finding and fixing its problems. ListenBrainz, LRCLIB and the remote control ` +
          `send what they send because you turned them on, to do what you turned them on for. ` +
          `Update checks rely on our legitimate interest in keeping your copy current and safe, ` +
          `and you can turn them off. We do not sell personal information, or share it for ` +
          `advertising, as California and other US state laws define those terms, and we do not ` +
          `use it to make decisions about you.</p>`,
        es:
          `<p>Cog envía informes de fallos y datos de rendimiento porque lo aceptaste, y solo ` +
          `para encontrar y corregir sus problemas. ListenBrainz, LRCLIB y el control remoto ` +
          `envían lo que envían porque los activaste, para hacer aquello para lo que los ` +
          `activaste. La búsqueda de actualizaciones se basa en nuestro interés legítimo en que ` +
          `tu copia esté al día y sea segura, y puedes desactivarla. No vendemos información ` +
          `personal ni la compartimos para publicidad, en el sentido que dan a esos términos ` +
          `las leyes de California y otros estados de EE. UU., ni la usamos para tomar ` +
          `decisiones sobre ti.</p>`,
      },
    },
    websiteSection,
    childrenSection("Cog"),
    rightsSection(
      controller.email,
      {
        en: "the GDPR, if you are in the European Union or the United Kingdom, and the privacy laws of California and other US states,",
        es: "el RGPD, si estás en la Unión Europea o el Reino Unido, y las leyes de privacidad de California y otros estados de EE. UU.",
      },
      {
        en: `<p>We will not treat you differently for using any of these rights.</p>`,
        es: `<p>No te trataremos de forma distinta por ejercer ninguno de estos derechos.</p>`,
      },
    ),
    changesSection(effective),
  ],
};
