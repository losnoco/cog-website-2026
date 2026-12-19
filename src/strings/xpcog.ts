// The XPCog page's words. See src/i18n.ts for how `Text` works; strings that
// hold links or markup are HTML. The Spanish follows XPCog's own catalogue,
// uicore/locale/es.po in the XPCog repository.

import type { Item } from "../i18n";

const AUR = "https://aur.archlinux.org/packages/xpcog";
const AUR_INCIDENT =
  "https://archlinux.org/news/active-aur-malicious-packages-incident/";
const REPO = "https://github.com/losnoco/XPCog";
// The SHA-256 of the certificate that signs the Android APK, as XPCog's CI
// pins it (CERT_SHA256 in .github/workflows/ci.yml). The Google Play build
// will carry the same key, so the two update over each other.
const CERT_SHA256 =
  "c5:15:38:ac:2c:4a:4b:34:49:0f:94:48:9d:90:b7:50:02:3f:27:27:b1:c4:c6:db:88:71:9b:dd:6a:cd:dd:ac";

export const xpcog = {
  title: {
    en: "XPCog — Cog for Windows, Linux and Android",
    es: "XPCog — Cog para Windows, Linux y Android",
  },
  description: {
    en: "XPCog is a port of Cog to Windows, Linux and Android. Downloads for every release.",
    es: "XPCog es una adaptación de Cog para Windows, Linux y Android. Descargas de todas las versiones.",
  },

  nav: {
    cog: { en: "Cog for Mac and iOS", es: "Cog para Mac e iOS" },
    features: { en: "Features", es: "Características" },
    releases: { en: "Releases", es: "Versiones" },
  },

  features: {
    label: { en: "Features", es: "Características" },
    title: { en: "What XPCog does", es: "Qué hace XPCog" },
  },

  hero: {
    label: {
      en: "Audio Player for Windows, Linux and Android",
      es: "Reproductor de audio para Windows, Linux y Android",
    },
    title: {
      en: "Cog, for Windows, Linux and Android.",
      es: "Cog, para Windows, Linux y Android.",
    },
    /** HTML. */
    intro: {
      en:
        `XPCog is <a href="${REPO}">a port of Cog</a> in C++20 — a native WinUI 3 app on Windows, ` +
        "a native GNOME app in GTK 4 and libadwaita on Linux, a Jetpack Compose app on Android, " +
        "and the same decoders, the same gapless engine, the same settings keys on all three. Every build below is what CI published " +
        "on the day it says.",
      es:
        `XPCog es <a href="${REPO}">una adaptación de Cog</a> en C++20: una app nativa en WinUI 3 en Windows, ` +
        "una app nativa de GNOME en GTK 4 y libadwaita en Linux, una app en Jetpack Compose en Android, " +
        "y los mismos decodificadores, el mismo motor sin silencios entre pistas y las mismas claves " +
        "de configuración en los tres. Cada " +
        "compilación de abajo es lo que la CI publicó el día que indica.",
    },
    meta: {
      en: (version: string, date: string) =>
        `Version ${version} · Published ${date} · `,
      es: (version: string, date: string) =>
        `Versión ${version} · Publicada el ${date} · `,
    },
    releaseOnGitHub: { en: "Release on GitHub", es: "La versión en GitHub" },
    /** HTML. `cogHref` is the home page in the same language. */
    requirements: {
      en: (cogHref: string) =>
        "<strong>Windows</strong> 10 version 1809 or later, 64-bit; the installer fetches " +
        "Microsoft's Windows App Runtime if it is missing. " +
        "<strong>Linux</strong> x86_64, with GTK 4.22 and libadwaita 1.9 or newer from your " +
        "distribution — Ubuntu 26.04, Fedora 44, Arch, or anything on GNOME 50 or later. " +
        "<strong>Android</strong> 9 or later, 64-bit Arm — every phone of the last several years. " +
        "It is not on Google Play yet: allow your browser or file manager to install apps, then " +
        "open the APK; later versions install over it and keep your playlists and settings. " +
        `It is signed with XPCog's own key, SHA-256 <code class="cert-digest">${CERT_SHA256}</code>. ` +
        `No macOS or iOS build: on a Mac, iPhone or iPad, <a href="${cogHref}">Cog itself</a> is the player.`,
      es: (cogHref: string) =>
        "<strong>Windows</strong> 10 versión 1809 o posterior, de 64 bits; el instalador " +
        "descarga el Windows App Runtime de Microsoft si falta. " +
        "<strong>Linux</strong> x86_64, con GTK 4.22 y libadwaita 1.9 o posterior de tu " +
        "distribución: Ubuntu 26.04, Fedora 44, Arch o cualquiera con GNOME 50 o posterior. " +
        "<strong>Android</strong> 9 o posterior, ARM de 64 bits: cualquier teléfono de los últimos años. " +
        "Todavía no está en Google Play: permite que tu navegador o administrador de archivos " +
        "instale apps y abre el APK; las versiones siguientes se instalan encima y conservan tus " +
        "listas de reproducción y tu configuración. " +
        `Está firmado con la clave propia de XPCog, SHA-256 <code class="cert-digest">${CERT_SHA256}</code>. ` +
        `No hay versión para macOS ni iOS: en un Mac, iPhone o iPad, el reproductor es <a href="${cogHref}">el propio Cog</a>.`,
    },
    /** HTML. */
    aur: {
      en:
        `On Arch Linux, build it from the AUR instead: <a href="${AUR}">xpcog</a> — ` +
        "<code>yay -S xpcog</code>. It builds a tagged release from source, so it can trail " +
        "the newest one above. <strong>Read the PKGBUILD before you build it.</strong> The AUR " +
        `is user-submitted, and has repeatedly been used to <a href="${AUR_INCIDENT}">ship malware</a> ` +
        "through hijacked orphan packages — nothing on it is vetted for you, this package included.",
      es:
        `En Arch Linux, compílalo desde el AUR: <a href="${AUR}">xpcog</a> — ` +
        "<code>yay -S xpcog</code>. Compila una versión etiquetada desde el código fuente, así que " +
        "puede ir por detrás de la más reciente de arriba. <strong>Lee el PKGBUILD antes de " +
        "compilarlo.</strong> El AUR lo suben sus usuarios, y se ha usado una y otra vez para " +
        `<a href="${AUR_INCIDENT}">distribuir malware</a> mediante paquetes huérfanos secuestrados: ` +
        "nadie revisa nada de lo que hay ahí por ti, tampoco este paquete.",
    },
    older: { en: "Older versions ↓", es: "Versiones anteriores ↓" },
    /** HTML. */
    none: {
      en:
        "No release has been published yet. Builds appear here as soon as one is — until " +
        `then, the source is on <a href="${REPO}">GitHub</a>, and Arch Linux users can build ` +
        `it from <a href="${AUR}">the AUR</a> — read the PKGBUILD before you do.`,
      es:
        "Aún no se ha publicado ninguna versión. Las compilaciones aparecen aquí en cuanto se " +
        `publica una; mientras tanto, el código fuente está en <a href="${REPO}">GitHub</a>, y en ` +
        `Arch Linux puedes compilarlo desde <a href="${AUR}">el AUR</a> (lee el PKGBUILD antes).`,
    },
  },

  // Only the Spanish page says so: the notes come from GitHub as written.
  notesInEnglish: { en: "", es: "Notas de la versión en inglés." },

  releases: {
    label: { en: "Archive", es: "Archivo" },
    older: { en: "Older versions", es: "Versiones anteriores" },
    all: { en: "All releases", es: "Todas las versiones" },
    nothingOlder: {
      en: "Nothing older than the build above yet.",
      es: "Todavía no hay nada anterior a la compilación de arriba.",
    },
    nothing: { en: "Nothing published yet.", es: "Aún no se ha publicado nada." },
  },
};

// ------------------------------------------------------------------ features
// From XPCog's README and docs/FEATURES.md, as of 5.1.1, and app-android/ for the
// Android player. The Spanish uses the
// words of uicore/locale/es.po, which differ from Cog's in places: lista de
// reproducción, portada, espectro, reproductor mini.

export const FEATURES: Item[] = [
  {
    text: {
      en: "Gapless playback, across formats and across sample rates",
      es: "Reproducción sin silencios entre pistas, incluso entre formatos y frecuencias de muestreo distintos",
    },
  },
  {
    text: {
      en: "More than 800 file extensions through 23 decoders: FLAC, Ogg Vorbis, Opus, MP3, WavPack, and Musepack on their own decoders, and AAC, ALAC, WMA, AC3, DTS, TAK, TTA, and Monkey's Audio through FFmpeg",
      es: "Más de 800 extensiones de archivo con 23 decodificadores: FLAC, Ogg Vorbis, Opus, MP3, WavPack y Musepack con decodificadores propios, y AAC, ALAC, WMA, AC3, DTS, TAK, TTA y Monkey's Audio mediante FFmpeg",
    },
    children: [
      {
        text: {
          en: "Tracker modules, Commodore 64 tunes, chiptune rips, game audio through vgmstream, and the PSF family: PSF, PSF2, USF, GSF, 2SF, SNSF, SSF, DSF, NCSF, and QSF",
          es: "Módulos de tracker, música del Commodore 64, chiptunes, audio de videojuegos mediante vgmstream y la familia PSF: PSF, PSF2, USF, GSF, 2SF, SNSF, SSF, DSF, NCSF y QSF",
        },
      },
      {
        text: {
          en: "MIDI on a SoundFont bank (one ships with it; SF2, SF3, and SF4), an emulated OPL3, or a Roland SC-55 from ROMs you supply, and a bank of their own for Yamaha XG files if you choose one",
          es: "MIDI con un banco SoundFont (viene uno incluido; SF2, SF3 y SF4), un OPL3 emulado o un Roland SC-55 a partir de ROMs que tú aportas, y un banco propio para los archivos Yamaha XG si eliges uno",
        },
      },
      {
        text: {
          en: "Archives played without unpacking them",
          es: "Archivos comprimidos reproducidos sin descomprimirlos",
        },
      },
    ],
  },
  {
    text: {
      en: "Cue sheets and Monkey's Audio Link files as tracks within one file, and HDCD decoding",
      es: "Hojas CUE y archivos Monkey's Audio Link como pistas dentro de un mismo archivo, y decodificación de HDCD",
    },
  },
  {
    text: {
      en: "Several playlists as tabs: look at one while another plays, with one queue across them all and undo in each",
      es: "Varias listas de reproducción en pestañas: mira una mientras suena otra, con una sola cola para todas y deshacer en cada una",
    },
  },
  {
    text: {
      en: "Internet radio, with SHOUTcast stream titles, HLS, and chained Ogg",
      es: "Radio por internet, con títulos de SHOUTcast, HLS y Ogg encadenado",
    },
  },
  {
    // Last.fm is out for now, on principle: from 1 December 2026 an API key only
    // works while its owner pays for Pro. Put it back ("Last.fm and ListenBrainz")
    // if Last.fm goes back to free API keys.
    text: {
      en: `Scrobbling with ListenBrainz, or a server of your own that speaks its API, with a queue that keeps your plays while you are offline. Last.fm is out for now, on principle: <a href="https://support.last.fm/t/api-keys-will-require-pro-from-1st-december/121030">from December 1st, Last.fm makes app developers pay for Pro to use its API</a>`,
      es: `Scrobbling con ListenBrainz, o con un servidor propio que hable su API, con una cola que guarda tus reproducciones mientras no tienes conexión. Last.fm queda fuera por ahora, por principio: <a href="https://support.last.fm/t/api-keys-will-require-pro-from-1st-december/121030">desde el 1 de diciembre, Last.fm obliga a quienes desarrollan apps a pagar Pro para usar su API</a>`,
    },
  },
  {
    text: {
      en: "Artwork embedded in the file, or the folder's <code>cover.jpg</code> or <code>folder.png</code> when it has none",
      es: "Portadas incrustadas en el archivo, o el <code>cover.jpg</code> o <code>folder.png</code> de la carpeta cuando no trae ninguna",
    },
  },
  {
    text: {
      en: `Lyrics from the file's tags or a <code>.lrc</code> file beside it, with timed lyrics followed line by line, and <a href="https://lrclib.net">LRCLIB</a> for tracks that have none, once you turn it on`,
      es: `Letras desde las etiquetas del archivo o un archivo <code>.lrc</code> junto a él, con las letras sincronizadas seguidas línea a línea, y <a href="https://lrclib.net">LRCLIB</a> para las pistas que no tienen, una vez que lo activas`,
    },
  },
  {
    text: {
      en: "Tag editor: edit the tags and cover of one file, or the tags of a whole selection at once, with any tag name and several values where the format keeps them",
      es: "Editor de etiquetas: edita las etiquetas y la portada de un archivo, o las etiquetas de toda una selección a la vez, con cualquier nombre de etiqueta y varios valores donde el formato los admite",
    },
    children: [
      {
        text: {
          en: "Chapters in MP3, MP4, and Matroska files, played as rows of their own; MP4 chapters are written both ways, so every player shows them, and MP3 chapters play even in builds without FFmpeg",
          es: "Capítulos en archivos MP3, MP4 y Matroska, reproducidos como filas propias; los de MP4 se escriben de las dos formas, para que todos los reproductores los muestren, y los de MP3 suenan incluso en compilaciones sin FFmpeg",
        },
      },
    ],
  },
  {
    text: {
      en: "ReplayGain, a 31-band equalizer, stereo upmixed to 5.1 with FreeSurround, and pitch and tempo changed independently",
      es: "ReplayGain, un ecualizador de 31 bandas, conversión de estéreo a 5.1 con FreeSurround, y tono y tempo ajustables por separado",
    },
  },
  {
    text: {
      en: "A spectrum analyser, an oscilloscope, a VU meter, and a scrolling waveform as panes, and the playing track's waveform in the seek bar",
      es: "Espectro, osciloscopio, vúmetro y forma de onda continua como paneles, y la forma de onda de la pista que suena en la barra de progreso",
    },
  },
  {
    text: {
      en: "Signal Inspector, showing each stage from the decoder to the device, with levels, latency, and underruns",
      es: "Inspector de señal, que muestra cada etapa desde el decodificador hasta el dispositivo, con niveles, latencia y subejecuciones",
    },
  },
  {
    text: {
      en: "A file browser and a mini player",
      es: "Un explorador de archivos y un reproductor mini",
    },
  },
  {
    text: {
      en: "Media keys and Now Playing through SMTC on Windows and MPRIS on Linux, a tray icon, and track notifications; on Android, the media notification, the lock screen, and headset and Bluetooth controls",
      es: "Teclas multimedia y «En reproducción» mediante SMTC en Windows y MPRIS en Linux, un icono en la bandeja y notificaciones de pista; en Android, la notificación multimedia, la pantalla bloqueada y los controles de audífonos y Bluetooth",
    },
    children: [
      {
        text: {
          en: "On Windows, a taskbar badge and progress bar",
          es: "En Windows, un distintivo y una barra de progreso en la barra de tareas",
        },
      },
    ],
  },
  {
    text: {
      en: "On Android, a player laid out like Cog's on iPhone: the playlist with album art, search, sort, and swipes to queue or remove, a mini player, and Now Playing in the album's colours",
      es: "En Android, un reproductor con la disposición de Cog en iPhone: la lista de reproducción con portadas, búsqueda, orden y gestos para encolar o quitar, un reproductor mini, y «En reproducción» con los colores del álbum",
    },
    children: [
      {
        text: {
          en: "The waveform seek bar, and a spectrum or an oscilloscope over the art",
          es: "La barra de progreso con forma de onda, y espectro u osciloscopio sobre la portada",
        },
      },
      {
        text: {
          en: "Now Playing split at the hinge of a half-folded phone, side by side in landscape and on a flip phone's cover screen, and beside the playlist on a wide screen",
          es: "«En reproducción» dividido en la bisagra de un teléfono plegado a medias, lado a lado en horizontal y en la pantalla exterior de un teléfono de tapa, y junto a la lista de reproducción en una pantalla ancha",
        },
      },
      {
        text: {
          en: "Lyrics, the equalizer, speed, ListenBrainz, and the desktop's settings",
          es: "Letras, el ecualizador, la velocidad, ListenBrainz y la configuración del escritorio",
        },
      },
      {
        text: {
          en: "Music folders you grant, played where they are, and files opened or shared from other apps",
          es: "Carpetas de música a las que das acceso, reproducidas donde están, y archivos abiertos o compartidos desde otras apps",
        },
      },
    ],
  },
  {
    text: {
      en: "Remote control (opt-in): a REST API over playback, the playlist, the equalizer, the settings, and the cover art, with an OpenAPI document and a page for trying it",
      es: "Control remoto (opcional): una API REST sobre la reproducción, la lista de reproducción, el ecualizador, la configuración y la portada, con un documento OpenAPI y una página para probarla",
    },
  },
  {
    text: {
      en: "In English and Spanish",
      es: "En inglés y español",
    },
  },
];
