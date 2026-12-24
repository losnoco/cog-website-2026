// The home page's words. See src/i18n.ts for how `Text` works; strings that
// hold links or <code> are HTML.

import type { Item } from "../i18n";

const APP_STORE = "https://apps.apple.com/us/app/cog-kode54/id1630499622";

export const home = {
  title: {
    en: "Cog — Audio Player for Mac, iPhone and iPad",
    es: "Cog — Reproductor de audio para Mac, iPhone y iPad",
  },
  description: {
    en: "A free and open source audio player for Mac, iPhone and iPad.",
    es: "Un reproductor de audio gratuito y de código abierto para Mac, iPhone y iPad.",
  },

  nav: {
    features: { en: "Features", es: "Características" },
    formats: { en: "Formats", es: "Formatos" },
    versions: { en: "Versions", es: "Versiones" },
  },

  teaser: {
    label: { en: "Now available", es: "Ya disponible" },
    title: { en: "Cog for iPhone and iPad", es: "Cog para iPhone y iPad" },
    /** HTML. */
    text: {
      en:
        "The same audio engine and format plugins as the Mac app, playing your " +
        "music straight from the Files app. Requires iOS or iPadOS 18. " +
        `<a href="${APP_STORE}">Get it on the App Store</a>`,
      es:
        "El mismo motor de audio y los mismos plugins de formatos que la app " +
        "para Mac, reproduciendo tu música directamente desde la app Archivos. " +
        "Requiere iOS o iPadOS 18. " +
        `<a href="${APP_STORE}">Descárgalo en el App Store</a>`,
    },
  },
  appStoreUrl: APP_STORE,

  hero: {
    label: {
      en: "Audio Player for Mac, iPhone and iPad",
      es: "Reproductor de audio para Mac, iPhone y iPad",
    },
    title: {
      en: "A free and open source audio player for Mac, iPhone and iPad.",
      es: "Un reproductor de audio gratuito y de código abierto para Mac, iPhone y iPad.",
    },
    download: {
      en: (version: string) => `Download v${version} for Mac`,
      es: (version: string) => `Descargar v${version} para Mac`,
    },
    meta: {
      en: (date: string, macOS: string) =>
        `Published ${date} · Requires macOS ${macOS}`,
      es: (date: string, macOS: string) =>
        `Publicada el ${date} · Requiere macOS ${macOS}`,
    },
    older: { en: "Older versions ↓", es: "Versiones anteriores ↓" },
    appStoreAlt: {
      en: "Download on the App Store",
      es: "Descargar en el App Store",
    },
  },

  // Only the Spanish page says so, for releases from before the appcast
  // carried Spanish notes (the build after 3868 is the first with them).
  notesInEnglish: { en: "", es: "Notas de la versión en inglés." },
  // The archive once it holds both kinds.
  olderNotesInEnglish: {
    en: "",
    es: "Las notas de las versiones más antiguas están en inglés.",
  },

  features: {
    label: { en: "Features", es: "Características" },
    title: { en: "What Cog does", es: "Qué hace Cog" },
    everywhere: { en: "Everywhere", es: "En todas partes" },
    mac: { en: "On the Mac", es: "En el Mac" },
    ios: { en: "On iPhone and iPad", es: "En iPhone y iPad" },
  },

  formats: {
    label: { en: "Supported Formats", es: "Formatos compatibles" },
    title: { en: "Plays almost anything", es: "Reproduce casi todo" },
  },

  older: {
    label: { en: "Archive", es: "Archivo" },
    title: { en: "Older versions", es: "Versiones anteriores" },
    intro: {
      en:
        "These releases and their notes cover the Mac app only. Cog for " +
        "iPhone and iPad updates through the App Store.",
      es:
        "Estas versiones y sus notas corresponden solo a la app para Mac. Cog " +
        "para iPhone y iPad se actualiza a través del App Store.",
    },
    download: { en: "Download", es: "Descargar" },
  },

  legacy: {
    label: { en: "Legacy", es: "Antiguas" },
    title: { en: "Very old builds", es: "Compilaciones muy antiguas" },
    version: {
      en: (build: string) => `Version ${build}`,
      es: (build: string) => `Versión ${build}`,
    },
  },
};

export const LEGACY_BUILDS = [
  { build: "1148", os: "Mountain Lion", url: "https://cogcdn.cog.losno.co/Cog-3b628c398.zip" },
  { build: "2405", os: "Sierra", url: "https://cogcdn.cog.losno.co/Cog-ff44bc4d.zip" },
  { build: "3349", os: "High Sierra", url: "https://cogcdn.cog.losno.co/Cog-e0a358efb.zip" },
  { build: "3405", os: "Mojave", url: "https://cogcdn.cog.losno.co/Cog-cbf7f41e2.zip" },
  { build: "3633", os: "Catalina", url: "https://cogcdn.cog.losno.co/Cog-80979a907.zip" },
];

// ------------------------------------------------------------------ features

export const FEATURES_EVERYWHERE: Item[] = [
  {
    text: {
      en: "Gapless playback",
      es: "Reproducción sin silencios entre pistas",
    },
  },
  {
    // Last.fm is out for now, on principle: from 1 December 2026 an API key only
    // works while its owner pays for Pro. Put it back ("Last.fm and ListenBrainz")
    // if Last.fm goes back to free API keys.
    text: {
      en: `Scrobbling with ListenBrainz. Last.fm is out for now, on principle: <a href="https://support.last.fm/t/api-keys-will-require-pro-from-1st-december/121030">from December 1st, Last.fm makes app developers pay for Pro to use its API</a>`,
      es: `Scrobbling con ListenBrainz. Last.fm queda fuera por ahora, por principio: <a href="https://support.last.fm/t/api-keys-will-require-pro-from-1st-december/121030">desde el 1 de diciembre, Last.fm obliga a quienes desarrollan apps a pagar Pro para usar su API</a>`,
    },
  },
  {
    text: {
      en: "Multiple playlists: browse one while another plays, with one queue across them all, and copy tracks between them",
      es: "Varias playlists: explora una mientras suena otra, con una sola cola para todas, y copia pistas entre ellas",
    },
  },
  {
    text: {
      en: "Shuffle, both albums and tracks",
      es: "Modo aleatorio, por álbumes y por pistas",
    },
  },
  {
    text: {
      en: "Repeat single track, album, or whole playlist",
      es: "Repetir una pista, el álbum o toda la playlist",
    },
  },
  {
    text: {
      en: "Playback from HTTP(S) sources, both livestreams and static files",
      es: "Reproducción desde fuentes HTTP(S), tanto transmisiones en vivo como archivos estáticos",
    },
    children: [
      {
        text: {
          en: "Apple's HTTP Live Streaming (HLS)",
          es: "HTTP Live Streaming (HLS) de Apple",
        },
      },
      {
        text: {
          en: "Live metadata from Shoutcast, Icecast, Ogg Vorbis comments, and timed ID3v2 packets",
          es: "Metadatos en vivo de Shoutcast, Icecast, comentarios de Ogg Vorbis y paquetes ID3v2 temporizados",
        },
      },
    ],
  },
  {
    text: {
      en: "CUE Sheet support, including embedded CUE Sheets in several formats",
      es: "Compatibilidad con hojas CUE, incluidas las hojas CUE incrustadas en varios formatos",
    },
  },
  {
    text: {
      en: "Album artwork per track — embedded and external, cached per unique image. JPEG, PNG, GIF, WebP, HEIC, or AVIF.",
      es: "Carátulas por pista — incrustadas y externas, en caché una vez por imagen. JPEG, PNG, GIF, WebP, HEIC o AVIF.",
    },
  },
  {
    text: {
      en: "Track info: tags, format, ReplayGain values, and play counts, as the Mac's Info Inspector shows them",
      es: "Información de la pista: etiquetas, formato, valores de ReplayGain y recuento de reproducciones, como los muestra el inspector de información del Mac",
    },
    children: [
      {
        text: {
          en: "Or every raw tag the file holds, under its own name",
          es: "O todas las etiquetas del archivo tal cual, cada una con su propio nombre",
        },
      },
    ],
  },
  {
    text: {
      en: `Synced lyrics that follow playback and seek to any line you pick, from the file's own tags, a <code>.lrc</code> or plain <code>.txt</code> file beside it, or <a href="https://lrclib.net">LRCLIB</a> when it has none`,
      es: `Letras sincronizadas que siguen la reproducción y saltan a la línea que elijas, desde las etiquetas del propio archivo, un archivo <code>.lrc</code> o de texto <code>.txt</code> junto a él, o <a href="https://lrclib.net">LRCLIB</a> cuando no las tiene`,
    },
  },
  {
    text: {
      en: "ReplayGain by album or track, with clipping prevention, falling back to Sound Check",
      es: "ReplayGain por álbum o por pista, evitando la saturación, y Sound Check cuando no hay ReplayGain",
    },
  },
  {
    text: {
      en: "Graphic equalizer with presets",
      es: "Ecualizador gráfico con preajustes",
    },
  },
  {
    text: {
      en: "Bauer (bs2b) crossfeed for stereo on headphones, with the Default, Chu Moy, and Jan Meier presets",
      es: "Crossfeed de Bauer (bs2b) para el estéreo en audífonos, con los preajustes predeterminado, Chu Moy y Jan Meier",
    },
  },
  {
    text: {
      en: "Spectrum visualization, a stereo VU meter, and a waveform shown as an oscilloscope or a scrolling envelope",
      es: "Analizador, vúmetro estéreo y forma de onda, como osciloscopio o como envolvente en movimiento",
    },
  },
  {
    text: {
      en: "3D Visualizer with seven scenes that react to the music, adjustable cameras and styles, and full-screen playback controls",
      es: "Visualizador 3D con siete escenas que reaccionan a la música, cámaras y estilos ajustables, y controles de reproducción en pantalla completa",
    },
    children: [
      {
        text: {
          en: "Track Landscape, Instrument Highway, and Musical Galaxy use Track Map analysis when available",
          es: "Paisaje de la pista, Autopista de instrumentos y Galaxia musical usan el análisis del mapa de la pista cuando está disponible",
        },
      },
    ],
  },
  {
    text: {
      en: "Waveform seek bar",
      es: "Barra de progreso con forma de onda",
    },
  },
  {
    text: {
      en: "Music Analysis (opt-in, macOS and iOS 27 or later): Apple's on-device models find a track's tempo, key, loudness, vocals, and sections, in any format Cog plays, chiptunes and CUE tracks included. Nothing is sent anywhere.",
      es: "Análisis musical (opcional, macOS e iOS 27 o posterior): los modelos de Apple, en el propio dispositivo, encuentran el tempo, la tonalidad, la sonoridad, las voces y las secciones de una pista, en cualquier formato que Cog reproduzca, chiptunes y pistas de hojas CUE incluidos. No se envía nada a ninguna parte.",
    },
    children: [
      {
        text: {
          en: "Tempo, key, loudness, and vocals in the track info",
          es: "Tempo, tonalidad, sonoridad y voces en la información de la pista",
        },
      },
      {
        text: {
          en: "The Track Map: the track end to end, with its sections, key changes, a lane each for vocals, drums, bass, and other instruments, its loudness, and its bars and beats. Click to play from any point, zoom down to five seconds across, and turn off the lanes or the loudness you don't need.",
          es: "El mapa de la pista: la pista de principio a fin, con sus secciones, los cambios de tonalidad, un carril para las voces, la batería, el bajo y los demás instrumentos, su sonoridad, y sus compases y pulsos. Haz clic para reproducir desde cualquier punto, acerca hasta ver cinco segundos de lado a lado, y oculta los carriles o la sonoridad que no necesites.",
        },
      },
      {
        text: {
          en: "The track's sections shaded on the waveform seek bar",
          es: "Las secciones de la pista sombreadas en la barra de progreso con forma de onda",
        },
      },
    ],
  },
  {
    text: {
      en: "Spatial audio: surround tracks are spatialized on headphones and speakers with Apple's renderer and your personalized HRTF, with head tracking on AirPods",
      es: "Audio espacial: las pistas con sonido envolvente se espacializan en audífonos y parlantes con el renderizador de Apple y tu HRTF personalizada, con seguimiento de la cabeza en AirPods",
    },
  },
  {
    text: {
      en:
        "Speed control: plain varispeed like a record player, or tempo and pitch shifting with either the " +
        `<a href="https://breakfastquay.com/rubberband/">Rubber Band</a> or the ` +
        `<a href="https://signalsmith-audio.co.uk/code/stretch/">Signalsmith Stretch</a> libraries`,
      es:
        "Control de velocidad: Varispeed simple, como un tocadiscos, o cambio de tempo y tono con las bibliotecas " +
        `<a href="https://breakfastquay.com/rubberband/">Rubber Band</a> o ` +
        `<a href="https://signalsmith-audio.co.uk/code/stretch/">Signalsmith Stretch</a>`,
    },
  },
];

export const FEATURES_MAC: Item[] = [
  {
    text: {
      en: "Automatic updates in the direct download edition",
      es: "Actualizaciones automáticas en la edición de descarga directa",
    },
  },
  {
    text: {
      en: "Global hotkeys, notifications, and AppleScript support",
      es: "Atajos globales, notificaciones y compatibilidad con AppleScript",
    },
    children: [
      {
        text: {
          en: "AppleScript reads and sets the player's state, position, and volume, under the names Music gives them",
          es: "AppleScript lee y cambia el estado, la posición y el volumen del reproductor, con los nombres que les da Música",
        },
      },
      {
        text: {
          en: "Volume Up and Down move in steps you choose",
          es: "Subir y Bajar volumen avanzan en pasos que eliges",
        },
      },
    ],
  },
  {
    text: {
      en: "Jump to Time (⌘J): type a position in the playing track to seek there",
      es: "Ir a un tiempo (⌘J): escribe una posición de la pista en reproducción para saltar a ella",
    },
  },
  {
    text: {
      en: "A file tree browser with search, Spotlight search, and a mini player",
      es: "Un árbol de archivos con búsqueda, búsqueda en Spotlight y un minirreproductor",
    },
  },
  {
    text: {
      en: "Playlist tabs: drag to reorder them, or drop files and tracks on one to add them to that playlist",
      es: "Pestañas de playlists: arrástralas para reordenarlas, o suelta archivos y pistas sobre una para añadirlos a esa playlist",
    },
  },
  {
    text: {
      en: "The playlist in columns, including a Comment column, or as a Simple Playlist with two-line rows and album art. Number rows by position or by track and disc. The playing track appears in bold.",
      es: "La playlist en columnas, incluida una de comentarios, o como playlist simple, con filas de dos líneas y carátula. Puedes numerar las filas por posición o por pista y disco. La pista en reproducción aparece en negrita.",
    },
    children: [
      {
        text: {
          en: "Custom sorting by multiple fields, each in ascending or descending order. Each playlist remembers its sort settings until you quit Cog.",
          es: "Orden personalizado por varios campos, cada uno en orden ascendente o descendente. Cada playlist recuerda sus criterios de orden hasta que cierras Cog.",
        },
      },
      {
        text: {
          en: "Text Formatting with live previews for templates that customize Simple Playlist rows and the window title and subtitle",
          es: "Formato de texto con vista previa para las plantillas que personalizan las filas de la playlist simple y el título y el subtítulo de la ventana",
        },
      },
    ],
  },
  {
    text: {
      en: "ReplayGain scanning: measure selected tracks and write gain tags per track, for the selection as one album, or for albums grouped by their tags. Overwrite or skip files that already have gain tags.",
      es: "Escaneo de ReplayGain: mide la sonoridad de las pistas seleccionadas y guarda etiquetas de ganancia por pista, para toda la selección como un álbum, o para álbumes agrupados según sus etiquetas. Puedes sobrescribir las etiquetas de ganancia existentes u omitir esos archivos.",
    },
  },
  {
    text: {
      en: "In the Info window, right-click a raw tag to copy its name, its value, or a template expression that uses it",
      es: "En la ventana de información, haz clic derecho en una etiqueta sin procesar para copiar su nombre, su valor o una expresión que la usa en una plantilla",
    },
  },
  {
    text: {
      en: "Tag editor: edit the tags, cover, and chapters of a file from the playlist, or the tags of several files at once, even while they play",
      es: "Editor de etiquetas: edita las etiquetas, la carátula y los capítulos de un archivo desde la playlist, o las etiquetas de varios archivos a la vez, incluso mientras suenan",
    },
    children: [
      {
        text: {
          en: "Chapters in MP3, MP4, and Matroska files; MP4 chapters are written both ways, so every player shows them",
          es: "Capítulos en archivos MP3, MP4 y Matroska; los de MP4 se escriben de las dos formas, para que todos los reproductores los muestren",
        },
      },
    ],
  },
  {
    text: {
      en: "Dockable panes: the spectrum, the VU meter, the waveform, projectM, the 3D Visualizer, the Track Map, the lyrics, and both inspectors dock around the playlist or float in their own windows",
      es: "Paneles acoplables: el analizador, el vúmetro, la forma de onda, projectM, el visualizador 3D, el mapa de la pista, las letras y los dos inspectores se acoplan alrededor de la playlist o flotan en sus propias ventanas",
    },
    children: [
      {
        text: {
          en: "Docked at a side, the VU meter stands upright, its bars rising from the bottom",
          es: "Acoplado a un costado, el vúmetro se pone de pie, con sus barras subiendo desde abajo",
        },
      },
    ],
  },
  {
    text: {
      en: "The spectrum, VU meter, and waveform as toolbar items, in both the main window and the mini player",
      es: "El analizador, el vúmetro y la forma de onda como ítems de la barra de herramientas, tanto en la ventana principal como en el minirreproductor",
    },
  },
  {
    text: {
      en: `<a href="https://github.com/projectM-visualizer/projectm">projectM</a> visualizations: a pane that docks or floats, and goes full screen with the playback controls over the visuals`,
      es: `Visualizaciones de <a href="https://github.com/projectM-visualizer/projectm">projectM</a>: un panel que se acopla o flota, y pasa a pantalla completa con los controles de reproducción sobre las visualizaciones`,
    },
    children: [
      {
        text: {
          en: "250 presets from Cream of the Crop built in, with search; download all 9,795 (1.5 MB) or choose your own folder of presets",
          es: "250 preajustes de Cream of the Crop incluidos, con búsqueda; descarga los 9.795 (1,5 MB) o elige tu propia carpeta de preajustes",
        },
      },
    ],
  },
  {
    text: {
      en: "A light or dark appearance for Cog's windows, apart from the one macOS uses",
      es: "Una apariencia clara u oscura para las ventanas de Cog, aparte de la que usa macOS",
    },
  },
  {
    text: {
      en: "Quick Look previews in Finder for the files macOS can't preview itself, with artwork, tags, and a seek bar",
      es: "Previsualización con Vista rápida en el Finder de los archivos que macOS no puede previsualizar, con carátula, etiquetas y barra de progreso",
    },
  },
  {
    text: {
      en: "Stereo upmixed to surround with FreeSurround",
      es: "Conversión de estéreo a sonido envolvente con FreeSurround",
    },
  },
  {
    text: {
      en: "Exclusive mode, which takes the output device for Cog and runs it at each track's sample rate",
      es: "Modo exclusivo, que reserva el dispositivo de salida para Cog y lo hace funcionar a la frecuencia de muestreo de cada pista",
    },
  },
  {
    text: {
      en: "Signal Inspector, showing every stage from the decoder to the device with live peak and RMS meters",
      es: "Inspector de señal, que muestra cada etapa desde el decodificador hasta el dispositivo, con medidores de pico y RMS en vivo",
    },
  },
  {
    text: {
      en: "Remote Control (opt-in, macOS 13 or later): once you turn it on, the bundled <code>cog-mcp</code> tool lets MCP clients such as AI assistants control playback and the playlists",
      es: "Control remoto (opcional, macOS 13 o posterior): una vez que lo activas, la herramienta <code>cog-mcp</code> incluida permite que clientes MCP, como los asistentes de IA, controlen la reproducción y las playlists",
    },
    children: [
      {
        text: {
          en: "An HTTP API, on this Mac or across the network with a token, documented with OpenAPI and an interactive reference, with player changes streamed live",
          es: "Una API HTTP, en este Mac o en la red con un token, documentada con OpenAPI y una referencia interactiva, que transmite en vivo los cambios del reproductor",
        },
      },
      {
        text: {
          en: "A web remote for any browser: Now Playing in the album's colors, the playlists with search, ratings, and the track's info and signal path. Pair a phone by scanning a QR code.",
          es: "Un control remoto web para cualquier navegador: En reproducción con los colores del álbum, las playlists con búsqueda, calificaciones, y la información y la ruta de la señal de la pista. Vincula un teléfono escaneando un código QR.",
        },
      },
    ],
  },
];

export const FEATURES_IOS: Item[] = [
  {
    text: {
      en: "Plays files and folders from the Files app where they are, without importing copies",
      es: "Reproduce archivos y carpetas de la app Archivos donde están, sin importar copias",
    },
    children: [
      {
        text: {
          en: "Files shared from other apps go into Cog's own Music folder, which Files and Finder show",
          es: "Los archivos compartidos desde otras apps van a la carpeta Music de Cog, que Archivos y el Finder muestran",
        },
      },
    ],
  },
  {
    text: {
      en: "Now Playing themed from the album art, with a mini player in Liquid Glass",
      es: "En reproducción con los colores de la carátula, y un minirreproductor en Liquid Glass",
    },
    children: [
      {
        text: {
          en: "Visualizers that match the album art until you choose your own colors",
          es: "Visualizadores con los colores de la carátula, hasta que elijas los tuyos",
        },
      },
      {
        text: {
          en: "Open the full-screen 3D Visualizer from Now Playing and explore its scenes in portrait or landscape",
          es: "Abre el visualizador 3D en pantalla completa desde En reproducción y explora sus escenas en vertical u horizontal",
        },
      },
      {
        text: {
          en: "The audio format between the times, as in ALAC · 24-bit/96 kHz · 2116 kbps",
          es: "El formato de audio entre los tiempos, como ALAC · 24-bit/96 kHz · 2116 kbps",
        },
      },
    ],
  },
  {
    text: {
      en: "The playlist beside Now Playing on any device with room for both",
      es: "La playlist junto a En reproducción en cualquier dispositivo con espacio para ambas",
    },
    children: [
      {
        text: {
          en: "Split along the fold on an unfolded iPhone Duo (iOS 27.1 or later), with the controls in a Liquid Glass bar on the flat half when it stands like a laptop",
          es: "Divididas a lo largo del pliegue en un iPhone Duo desplegado (iOS 27.1 o posterior), con los controles en una barra de Liquid Glass sobre la mitad plana cuando se apoya como un notebook",
        },
      },
    ],
  },
  {
    text: {
      en: "Fast forward and rewind by holding Next and Previous, and lock screen controls",
      es: "Avance y retroceso rápidos manteniendo presionados Siguiente y Anterior, y controles en la pantalla bloqueada",
    },
  },
  {
    text: {
      en: "Search the playlist by title, artist, or album",
      es: "Búsqueda en la playlist por título, artista o álbum",
    },
    children: [
      {
        text: {
          en: "Rows numbered by their place in the playlist, or by track, with the disc on albums of more than one",
          es: "Filas numeradas por su lugar en la playlist, o por pista, con el disco en los álbumes de más de uno",
        },
      },
      {
        text: {
          en: "Coming in a future release: customize the text in playlist rows with templates that use track tags",
          es: "En una próxima versión: personaliza el texto de las filas de la playlist con plantillas que usan las etiquetas de las pistas",
        },
      },
    ],
  },
  {
    text: {
      en: "MIDI with your own SoundFonts, or Sound Canvas emulation from an SC-55 ROM set you import",
      es: "MIDI con tus propias SoundFonts, o emulación de Sound Canvas a partir de un conjunto de ROMs del SC-55 que importes",
    },
  },
  {
    text: {
      en: "An iPad layout with menus and keyboard shortcuts",
      es: "Una disposición para iPad con menús y atajos de teclado",
    },
  },
];

// ------------------------------------------------------------------- formats
// A plain string reads the same in both languages.

export const FORMATS_LEFT: Item[] = [
  {
    text: {
      en: `MP3 (including free format, up to 640kbps; via <a href="https://github.com/lieff/minimp3">minimp3</a>)`,
      es: `MP3 (incluido el formato libre, hasta 640 kbps; mediante <a href="https://github.com/lieff/minimp3">minimp3</a>)`,
    },
  },
  { text: "WAV" },
  {
    text: {
      en: "MPEG-4 container, including chapter support",
      es: "Contenedor MPEG-4, con soporte para capítulos",
    },
  },
  {
    text: {
      en: "Matroska container, including chapter support",
      es: "Contenedor Matroska, con soporte para capítulos",
    },
  },
  {
    text: "AAC",
    children: [
      { text: "LC-AAC" },
      { text: "HE-AAC" },
      { text: "HE-AACv2" },
      { text: "xHE-AAC (USAC)" },
    ],
  },
  { text: "Apple Lossless (ALAC)" },
  { text: { en: "FLAC (including OggFLAC)", es: "FLAC (incluido OggFLAC)" } },
  { text: "Ogg Opus" },
  { text: "Ogg Vorbis" },
  { text: "AC3" },
  { text: "Windows Media Audio" },
  { text: "DTS" },
  { text: "TrueHD" },
  { text: "HDCD" },
  { text: "TTA True Audio" },
  { text: "TAK (Tom's Lossless Audio Kompressor)" },
  { text: "Monkey's Audio (APE)" },
  { text: "APL (APE Linking File)" },
  { text: "TwinVQ" },
  { text: "RealAudio" },
  { text: "ATRAC3" },
  { text: "Musepack" },
  {
    text: {
      en: "WavPack, including DSD support",
      es: "WavPack, con soporte para DSD",
    },
  },
  {
    text: {
      en: "Interchange File Format (IFF) including DSDIFF",
      es: "Interchange File Format (IFF), incluido DSDIFF",
    },
  },
  { text: "DSD Stream File (DFF)" },
  { text: "Wideband Single-bit Data (WSD)" },
];

export const FORMATS_RIGHT: Item[] = [
  {
    text: "MIDI",
    children: [
      {
        text: {
          en:
            `SoundFont (SF2, SF3, and SF4), DLS, and embedded soundbank support via a <a href="https://github.com/kode54/spessasynth_core_c">native port</a> ` +
            `of the <a href="https://github.com/spessasus/SpessaSynth">SpessaSynth</a> synthesizer`,
          es:
            `Compatibilidad con SoundFont (SF2, SF3 y SF4), DLS y bancos de sonido incrustados mediante una <a href="https://github.com/kode54/spessasynth_core_c">adaptación nativa</a> ` +
            `del sintetizador <a href="https://github.com/spessasus/SpessaSynth">SpessaSynth</a>`,
        },
      },
      {
        text: {
          en: "Yamaha XG files play with an XG SoundFont of their own, if you set one, and with the instruments and effects their bulk dumps set up",
          es: "Los archivos Yamaha XG suenan con una SoundFont XG propia, si eliges una, y con los instrumentos y efectos que configuran sus volcados de datos",
        },
      },
      {
        text: {
          en: `FM synthesis via <a href="https://nukeykt.retrohost.net/">Nuked OPL3</a>`,
          es: `Síntesis FM mediante <a href="https://nukeykt.retrohost.net/">Nuked OPL3</a>`,
        },
      },
      {
        text: {
          en: `Sound Canvas emulation via <a href="https://github.com/nukeykt/Nuked-SC55">Nuked SC55</a>`,
          es: `Emulación de Sound Canvas mediante <a href="https://github.com/nukeykt/Nuked-SC55">Nuked SC55</a>`,
        },
      },
      {
        text: {
          en: "Audio Unit synthesizer support, including Apple's DLSMusicDevice",
          es: "Compatibilidad con sintetizadores Audio Unit, incluido DLSMusicDevice de Apple",
        },
      },
    ],
  },
  { text: "Shorten" },
  {
    text: { en: "Tracker music", es: "Música de tracker" },
    children: [
      {
        text: {
          en: `<a href="https://lib.openmpt.org/libopenmpt/">libopenmpt</a> (<a href="https://openmpt.org/features#modules">full list of supported formats</a>)`,
          es: `<a href="https://lib.openmpt.org/libopenmpt/">libopenmpt</a> (<a href="https://openmpt.org/features#modules">lista completa de formatos compatibles</a>)`,
        },
      },
      { text: "AHX/HVL (Hively Tracker)" },
      { text: "Syntrax/Jaytrax" },
    ],
  },
  {
    text: {
      en: "SID, with each song's length from the High Voltage SID Collection's database when the tune is in a copy of the collection",
      es: "SID, con la duración de cada canción según la base de datos de la High Voltage SID Collection cuando el archivo está en una copia de la colección",
    },
  },
  {
    text: { en: "Game music", es: "Música de videojuegos" },
    children: [
      {
        text: {
          en: "GBS (Game Boy) and NSF (Nintendo), with track titles, lengths, and fades from the playlists beside a rip, including NEZplug's one-per-track playlists",
          es: "GBS (Game Boy) y NSF (Nintendo), con títulos, duraciones y fundidos de las pistas tomados de las playlists junto al rip, incluidas las de NEZplug, una por pista",
        },
      },
      {
        text: {
          en: "SPC and SNSF (Super Nintendo)",
          es: "SPC y SNSF (Super Nintendo)",
        },
      },
      { text: "VGM (Master System, Genesis/Mega Drive, Game Gear, etc)" },
      {
        text: {
          en: "VGZ (compressed variant of the above)",
          es: "VGZ (variante comprimida del anterior)",
        },
      },
      { text: "PSF (PlayStation)" },
      { text: "SSF (Saturn)" },
      { text: "DSF (Dreamcast)" },
      { text: "QSF (Q-Sound)" },
      { text: "USF (Nintendo 64)" },
      { text: { en: "NCSF and 2SF (Nintendo DS)", es: "NCSF y 2SF (Nintendo DS)" } },
      { text: "Organya (Cave Story)" },
      {
        text: {
          en: `Streamed music via <a href="https://vgmstream.org">vgmstream</a>`,
          es: `Música en audio pregrabado mediante <a href="https://vgmstream.org">vgmstream</a>`,
        },
      },
    ],
  },
  {
    text: {
      en: "Archive files; an archive holding a single rip with several tracks, such as an NSF, lists them all",
      es: "Archivos comprimidos; un archivo comprimido que contiene un solo rip de varias pistas, como un NSF, las muestra todas",
    },
    children: [{ text: "ZIP" }, { text: "RAR" }, { text: "GZip" }, { text: "7Z" }],
  },
];
