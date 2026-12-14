// XPCog's privacy policy, for Windows, Linux and Android (unreleased). Written from the
// XPCog repository's code; the facts each part rests on are noted beside it,
// so that a change there can be traced here. The Spanish follows XPCog's own
// catalogue, uicore/locale/es.po. See src/strings/privacy.ts.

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
  name: "Kevin Doncam Demian López Brante",
  address: [
    "Pasaje Manuel Thompson 7551",
    "1264252 Antofagasta",
    "Antofagasta",
    "Chile",
  ],
  email: "cog@losno.co",
};

const effective = { en: "14 December 2026", es: "14 de diciembre de 2026" };

const LISTENBRAINZ_PRIVACY = "https://metabrainz.org/privacy";
const LRCLIB = "https://lrclib.net";
const MICROSOFT_PRIVACY = "https://privacy.microsoft.com/privacystatement";
const GITHUB_PRIVACY =
  "https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement";

export const xpcogPolicy: Policy = {
  app: "xpcog",
  path: "/xpcog/privacy",
  title: {
    en: "Privacy policy — XPCog",
    es: "Política de privacidad — XPCog",
  },
  description: {
    en: "What XPCog for Windows and Linux — and for Android, once it is released — keeps on your device, and the little it sends, to whom and when.",
    es: "Qué guarda XPCog para Windows y Linux —y para Android, cuando se publique— en tu dispositivo, y lo poco que envía, a quién y cuándo.",
  },
  heroTitle: {
    en: "Nothing comes back to us.",
    es: "Nada vuelve a nosotros.",
  },
  intro: {
    en:
      "XPCog has no telemetry, no crash reporter, no analytics, no advertising, no update " +
      "checker and no cloud sync. It sends us nothing. What it does send goes where you " +
      "told it to, and only once you have turned it on.",
    es:
      "XPCog no tiene telemetría, informes de fallos, analítica, publicidad, búsqueda de " +
      "actualizaciones ni sincronización en la nube. No nos envía nada. Lo que sí envía va " +
      "adonde tú le dijiste, y solo después de que lo actives.",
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
          `<li>Your library, playlists, play counts and settings stay on your computer or ` +
          `phone.</li>` +
          `<li>The only things that go online are streams you open, and — once you turn them ` +
          `on — ListenBrainz and LRCLIB.</li>` +
          `<li>The remote control is off unless you turn it on, and then answers only on your ` +
          `own computer unless you choose otherwise.</li>` +
          `<li>Because the app sends us nothing, we hold no personal data about you, beyond ` +
          `whatever you write to us.</li>` +
          `</ul>`,
        es:
          `<ul>` +
          `<li>Tu biblioteca, tus playlists, tus reproducciones y tu configuración se quedan en ` +
          `tu computador o tu teléfono.</li>` +
          `<li>Lo único que se conecta a internet son los streams que abres y —cuando los ` +
          `activas— ListenBrainz y LRCLIB.</li>` +
          `<li>El control remoto está desactivado salvo que lo actives, y entonces solo responde ` +
          `en tu propio computador, salvo que elijas otra cosa.</li>` +
          `<li>Como la app no nos envía nada, no tenemos datos personales tuyos, más allá de lo ` +
          `que nos escribas.</li>` +
          `</ul>`,
      },
    },
    controllerSection(controller, "XPCog"),
    {
      // platform/src/windows/WindowsSettings.cpp,
      // platform/src/common/CommonSettings.cpp, core/src/library/Library.cpp,
      // packaging/windows/XPCog.nsi.in (uninstall keeps settings),
      // app-android res/xml/data_extraction_rules.xml (what Android backs up).
      id: "device",
      heading: { en: "What stays on your device", es: "Lo que se queda en tu dispositivo" },
      body: {
        en:
          `<p>To play and organise your music, XPCog keeps these on your device, and nowhere ` +
          `else:</p>` +
          `<ul>` +
          `<li>Its library database: your playlists and the tracks in them, with their ` +
          `locations, tags and artwork; how many times you played each track (counted after a ` +
          `minute of it); and lyrics it looked up.</li>` +
          `<li>Your settings, including the last 15 web addresses you opened.</li>` +
          `<li>Waveforms and other caches, and listens waiting to be sent to ListenBrainz.</li>` +
          `<li>Tokens for ListenBrainz and the remote control, in your system's credential ` +
          `store — Windows Credential Manager, or the Secret Service (such as GNOME Keyring or ` +
          `KWallet) on Linux — never in the settings file. On Android, the ListenBrainz token is ` +
          `encrypted with a key that never leaves the Android Keystore.</li>` +
          `</ul>` +
          `<p>Where they are:</p>` +
          `<ul>` +
          `<li>Windows: the registry key <code>HKEY_CURRENT_USER\\Software\\LoSnoCo\\XPCog</code>, ` +
          `<code>%APPDATA%\\LoSnoCo\\XPCog</code> and a cache under ` +
          `<code>%LOCALAPPDATA%</code>. Uninstalling leaves your settings and library in place, ` +
          `in case you reinstall; delete those to remove them.</li>` +
          `<li>Linux: <code>~/.config/LoSnoCo/XPCog.conf</code>, ` +
          `<code>~/.local/share/LoSnoCo/XPCog</code> and <code>~/.cache/LoSnoCo/XPCog</code>.</li>` +
          `<li>Android: the app's private storage, removed with the app. If your device backs up ` +
          `apps to your Google account, or you move to a new phone, Android takes your settings ` +
          `and the library database with it — not the caches, not your ListenBrainz token, and ` +
          `not your folder permissions, which you grant again on the new device.</li>` +
          `</ul>` +
          `<p>The track playing is shown to your system's media controls — on Windows, the ` +
          `media overlay and lock screen; on Linux, MPRIS and desktop notifications; on ` +
          `Android, the media notification — which stay on your device.</p>`,
        es:
          `<p>Para reproducir y ordenar tu música, XPCog guarda esto en tu dispositivo, y en ` +
          `ninguna otra parte:</p>` +
          `<ul>` +
          `<li>Su base de datos de biblioteca: tus playlists y sus pistas, con su ubicación, ` +
          `etiquetas y carátulas; cuántas veces reprodujiste cada pista (se cuenta después de ` +
          `un minuto); y las letras que buscó.</li>` +
          `<li>Tu configuración, incluidas las últimas 15 direcciones web que abriste.</li>` +
          `<li>Formas de onda y otras cachés, y las escuchas pendientes de enviar a ` +
          `ListenBrainz.</li>` +
          `<li>Los tokens de ListenBrainz y del control remoto, en el almacén de credenciales de ` +
          `tu sistema —el Administrador de credenciales de Windows, o el Secret Service (como ` +
          `GNOME Keyring o KWallet) en Linux—, nunca en el archivo de configuración. En ` +
          `Android, el token de ListenBrainz se cifra con una clave que nunca sale del ` +
          `Android Keystore.</li>` +
          `</ul>` +
          `<p>Dónde están:</p>` +
          `<ul>` +
          `<li>Windows: la clave del registro ` +
          `<code>HKEY_CURRENT_USER\\Software\\LoSnoCo\\XPCog</code>, ` +
          `<code>%APPDATA%\\LoSnoCo\\XPCog</code> y una caché dentro de ` +
          `<code>%LOCALAPPDATA%</code>. Desinstalar deja tu configuración y tu biblioteca, por ` +
          `si reinstalas; bórralas para eliminarlas.</li>` +
          `<li>Linux: <code>~/.config/LoSnoCo/XPCog.conf</code>, ` +
          `<code>~/.local/share/LoSnoCo/XPCog</code> y <code>~/.cache/LoSnoCo/XPCog</code>.</li>` +
          `<li>Android: el almacenamiento privado de la app, que se borra con ella. Si tu ` +
          `dispositivo respalda las apps en tu cuenta de Google, o te cambias de teléfono, ` +
          `Android se lleva tu configuración y la base de datos de la biblioteca; no las cachés, ` +
          `ni tu token de ListenBrainz, ni los permisos de carpetas, que vuelves a dar en el ` +
          `dispositivo nuevo.</li>` +
          `</ul>` +
          `<p>La pista que suena se muestra en los controles multimedia de tu sistema —en ` +
          `Windows, el panel multimedia y la pantalla de bloqueo; en Linux, MPRIS y las ` +
          `notificaciones del escritorio; en Android, la notificación multimedia—, que se quedan ` +
          `en tu dispositivo.</p>`,
      },
    },
    {
      id: "online",
      heading: { en: "When XPCog goes online", es: "Cuándo se conecta XPCog" },
      body: {
        en:
          // core/src/scrobble/ListenBrainzClient.cpp, uicore/src/Session.cpp,
          // settings.def enableListenBrainz = false.
          `<h3>ListenBrainz — if you connect it</h3>` +
          `<p>If you connect a ListenBrainz account, XPCog tells ` +
          `${link(LISTENBRAINZ_PRIVACY, "ListenBrainz")} (the MetaBrainz Foundation) what you ` +
          `play, or the server you entered in its place. For each track: the artist, title and ` +
          `album; its length and track number; any MusicBrainz ID in its tags; when you started ` +
          `it; and that XPCog, with its version, played it. It also says what is playing now, ` +
          `and checks your token. A track counts once you have heard half of it, or four ` +
          `minutes; tracks shorter than 30 seconds are never sent.</p>` +
          `<p>Listens that can't be sent wait on your device until they can. Disconnecting ` +
          `deletes the token. Listens already sent are kept by ListenBrainz, which makes them ` +
          `public on your profile; delete them there.</p>` +
          // core/src/lyrics/LrclibClient.cpp, settings.def enableLrclib = false.
          `<h3>Lyrics from LRCLIB — if you turn it on</h3>` +
          `<p>If you turn on “Look up lyrics on LRCLIB when the file has none”, XPCog asks ` +
          `${link(LRCLIB, "LRCLIB")}, or the server you entered in its place, for the lyrics of ` +
          `the track you are looking at, sending its artist, title, album and length. Each ` +
          `answer is kept in the library, so a track is asked about once.</p>` +
          // codecs/httpsource/HttpSource.cpp, codecs/hls.
          `<h3>Streams and addresses you open</h3>` +
          `<p>When you play an internet radio station or any web address, XPCog connects to ` +
          `that server, which sees your IP address and a user agent naming XPCog and its ` +
          `version. What it does with them is up to whoever runs it.</p>` +
          // packaging/windows/XPCog.nsi.in, cmake/XPCogWinAppSdk.cmake.
          `<h3>The Windows installer</h3>` +
          `<p>If your PC lacks the Windows App Runtime that XPCog needs, the installer downloads ` +
          `it from ${link(MICROSOFT_PRIVACY, "Microsoft")} and checks it before installing ` +
          `it.</p>` +
          `<p>That is all. XPCog never checks for updates by itself; new versions are on ` +
          `${link(GITHUB_PRIVACY, "GitHub")} and on this website. Links in About and Preferences ` +
          `only open your browser. Last.fm scrobbling is not included in current builds.</p>`,
        es:
          `<h3>ListenBrainz — si lo conectas</h3>` +
          `<p>Si conectas una cuenta de ListenBrainz, XPCog le cuenta a ` +
          `${link(LISTENBRAINZ_PRIVACY, "ListenBrainz")} (la MetaBrainz Foundation), o al ` +
          `servidor que pusiste en su lugar, lo que reproduces. De cada pista: el artista, el ` +
          `título y el álbum; su duración y número de pista; el identificador de MusicBrainz que ` +
          `traigan sus etiquetas; cuándo empezaste a escucharla; y que la reprodujo XPCog, con su ` +
          `versión. También avisa qué está sonando ahora y verifica tu token. Una pista cuenta ` +
          `cuando escuchaste la mitad, o cuatro minutos; las pistas de menos de 30 segundos ` +
          `nunca se envían.</p>` +
          `<p>Las escuchas que no se pudieron enviar esperan en tu dispositivo hasta que se ` +
          `pueda. Desconectar borra el token. Las escuchas ya enviadas las guarda ListenBrainz, ` +
          `que las muestra públicamente en tu perfil; bórralas allí.</p>` +
          `<h3>Letras de LRCLIB — si lo activas</h3>` +
          `<p>Si activas “Buscar la letra en LRCLIB cuando el archivo no la lleva”, XPCog le ` +
          `pide a ${link(LRCLIB, "LRCLIB")}, o al servidor que pusiste en su lugar, la letra de ` +
          `la pista que estás viendo, enviando su artista, título, álbum y duración. Cada ` +
          `respuesta se guarda en la biblioteca, así que cada pista se consulta una sola vez.</p>` +
          `<h3>Streams y direcciones que abres</h3>` +
          `<p>Cuando reproduces una radio por internet o cualquier dirección web, XPCog se ` +
          `conecta a ese servidor, que ve tu dirección IP y un agente de usuario con el nombre y ` +
          `la versión de XPCog. Lo que haga con eso depende de quien lo administre.</p>` +
          `<h3>El instalador de Windows</h3>` +
          `<p>Si a tu PC le falta el Windows App Runtime que XPCog necesita, el instalador lo ` +
          `descarga de ${link(MICROSOFT_PRIVACY, "Microsoft")} y lo verifica antes de ` +
          `instalarlo.</p>` +
          `<p>Eso es todo. XPCog nunca busca actualizaciones por su cuenta; las versiones nuevas ` +
          `están en ${link(GITHUB_PRIVACY, "GitHub")} y en este sitio. Los enlaces de Acerca de ` +
          `y Preferencias solo abren tu navegador. El scrobbling a Last.fm no viene en las ` +
          `compilaciones actuales.</p>`,
      },
    },
    {
      // core/src/remote/, docs/REST.md, settings.def remoteEnable = false,
      // remotePort = 7799.
      id: "remote",
      heading: { en: "The remote control", es: "El control remoto" },
      body: {
        en:
          `<p>XPCog can be controlled by other programs through its REST remote, which is off ` +
          `until you turn it on. It then listens on port 7799 of your own computer, or on every ` +
          `network your computer is on if you choose that — without encryption, so only do that ` +
          `on a network you trust. It needs a token, kept in your credential store, unless you ` +
          `let programs on the same computer skip it. XPCog does not announce it on the ` +
          `network.</p>` +
          `<p>Whatever you connect can control playback and read what XPCog knows: what is ` +
          `playing and where the file is, the playlist, settings and artwork. What it does with ` +
          `that is up to it.</p>`,
        es:
          `<p>XPCog puede ser controlado por otros programas mediante su control remoto REST, ` +
          `que está desactivado hasta que lo actives. Entonces escucha en el puerto 7799 de tu ` +
          `propio computador, o en todas las redes de tu computador si eliges eso —sin cifrado, ` +
          `así que hazlo solo en una red de confianza—. Necesita un token, guardado en tu almacén ` +
          `de credenciales, salvo que permitas que los programas del mismo computador lo ` +
          `omitan. XPCog no lo anuncia en la red.</p>` +
          `<p>Lo que conectes puede controlar la reproducción y leer lo que XPCog sabe: qué suena ` +
          `y dónde está el archivo, la playlist, la configuración y las carátulas. Lo que haga ` +
          `con eso depende de él.</p>`,
      },
    },
    {
      // app-android/app/src/main/AndroidManifest.xml (no storage permission
      // since 1a6cf1d; folders come from the Storage Access Framework),
      // packaging/flatpak/co.losno.XPCog.yml.
      id: "permissions",
      heading: { en: "What XPCog asks permission for", es: "Qué permisos pide XPCog" },
      body: {
        en:
          `<ul>` +
          `<li>On Android: no storage permission. XPCog reads only the folders you pick in ` +
          `Android's folder picker. It asks for internet access, for streams, and to run in ` +
          `the foreground while it plays.</li>` +
          `<li>As a Flatpak on Linux: your home and Music folders, the network, sound, and the ` +
          `desktop services above, plus the Secret Service for tokens.</li>` +
          `<li>On Windows, and installed normally on Linux, it runs with your user account's ` +
          `access, as desktop programs do.</li>` +
          `</ul>` +
          `<p>XPCog does not use your camera, microphone, contacts or location.</p>`,
        es:
          `<ul>` +
          `<li>En Android: ningún permiso de almacenamiento. XPCog lee solo las carpetas que ` +
          `eliges en el selector de carpetas de Android. Pide acceso a internet, para los ` +
          `streams, y ejecutarse en primer plano mientras reproduce.</li>` +
          `<li>Como Flatpak en Linux: tus carpetas personal y Música, la red, el sonido y los ` +
          `servicios del escritorio de arriba, más el Secret Service para los tokens.</li>` +
          `<li>En Windows, e instalado normalmente en Linux, se ejecuta con los permisos de tu ` +
          `cuenta de usuario, como cualquier programa de escritorio.</li>` +
          `</ul>` +
          `<p>XPCog no usa tu cámara, micrófono, contactos ni ubicación.</p>`,
      },
    },
    {
      id: "downloads",
      heading: { en: "Where you got it", es: "Dónde lo obtuviste" },
      body: {
        en:
          `<p>XPCog's builds are published on ${link(GITHUB_PRIVACY, "GitHub")}, and the Arch ` +
          `package is in the AUR. Those sites see your download as they see any other, under ` +
          `their own policies. XPCog is not sold through any store.</p>` +
          `<p>The Android version has not been released yet: it is not on Google Play, and ` +
          `there is no APK to download. What this policy says about Android describes it as ` +
          `it will ship.</p>`,
        es:
          `<p>Las compilaciones de XPCog se publican en ${link(GITHUB_PRIVACY, "GitHub")}, y el ` +
          `paquete de Arch está en el AUR. Esos sitios ven tu descarga como ven cualquier otra, ` +
          `bajo sus propias políticas. XPCog no se vende en ninguna tienda.</p>` +
          `<p>La versión para Android todavía no se ha publicado: no está en Google Play y no ` +
          `hay un APK para descargar. Lo que esta política dice de Android la describe tal como ` +
          `se publicará.</p>`,
      },
    },
    {
      id: "legal",
      heading: { en: "Why, and on what basis", es: "Por qué y con qué fundamento" },
      body: {
        en:
          `<p>Everything XPCog sends, it sends because you turned it on or opened it, to do ` +
          `what you asked — your consent, given by turning a feature on and withdrawn by ` +
          `turning it off. None of it reaches us. We do not sell personal data, use it for ` +
          `advertising, or make decisions about you with it.</p>`,
        es:
          `<p>Todo lo que XPCog envía, lo envía porque lo activaste o lo abriste, para hacer lo ` +
          `que pediste: tu consentimiento, que das al activar una función y retiras al ` +
          `desactivarla. Nada de eso llega a nosotros. No vendemos datos personales, no los ` +
          `usamos para publicidad ni tomamos decisiones sobre ti con ellos.</p>`,
      },
    },
    websiteSection,
    childrenSection("XPCog"),
    rightsSection(controller.email, {
      en: "Chile's Law 19.628 on the protection of private life, as amended by Law 21.719, and the GDPR if you are in the European Union or the United Kingdom,",
      es: "la Ley N° 19.628 sobre protección de la vida privada, modificada por la Ley N° 21.719, y el RGPD si estás en la Unión Europea o el Reino Unido,",
    }),
    changesSection(effective),
  ],
};
