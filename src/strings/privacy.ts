// What the two privacy policies have in common: their shape, the words the
// policy page itself needs, and the sections that read the same for Cog and
// XPCog apart from who is responsible. Each app's own sections are in
// privacy-cog.ts and privacy-xpcog.ts. See src/i18n.ts for how `Text` works;
// section bodies are HTML.
//
// The policies describe what the apps' code does, not what a template says
// apps tend to do. When an app gains or loses anything that sends data off
// the device, its file changes in both languages and gets a new `effective`
// date.

import type { Lang, Text } from "../i18n";

/** Text that differs by language, for parameters spliced into sentences. */
type Both = Record<Lang, string>;

export type PolicyApp = "cog" | "xpcog";

export interface Section {
  /** The fragment id, the same in both languages. */
  id: string;
  heading: Text;
  /** HTML. */
  body: Text;
}

export interface Controller {
  name: string;
  /** Postal address, one line per entry. */
  address: string[];
  email: string;
}

export interface Policy {
  app: PolicyApp;
  /** The English path; the Spanish one is derived. */
  path: string;
  title: Text;
  description: Text;
  heroTitle: Text;
  /** HTML. */
  intro: Text;
  effective: Both;
  controller: Controller;
  sections: Section[];
}

export const policyPage = {
  label: { en: "Privacy policy", es: "Política de privacidad" },
  effective: { en: "In effect from", es: "Vigente desde el" },
  contents: { en: "Contents", es: "Contenido" },
  nav: {
    cog: { en: "Cog for Mac and iOS", es: "Cog para Mac e iOS" },
    xpcog: { en: "XPCog for Windows, Linux and Android", es: "XPCog para Windows, Linux y Android" },
  },
  /** The nav link to the other app's policy, named for that app. */
  other: {
    cog: { en: "XPCog's policy", es: "Política de XPCog" },
    xpcog: { en: "Cog's policy", es: "Política de Cog" },
  },
};

/** HTML for a link that names the place it goes. */
export const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;

const mail = (email: string) => link(`mailto:${email}`, email);

const addressHtml = (c: Controller) =>
  `<address class="policy-address">${c.name}<br />${c.address.join("<br />")}<br />${mail(c.email)}</address>`;

/** "Who is responsible", the controller in the GDPR's sense. */
export const controllerSection = (c: Controller, app: string): Section => ({
  id: "who",
  heading: { en: "Who is responsible", es: "Quién es responsable" },
  body: {
    en:
      `<p>${app} is free, open-source software. The person responsible for this policy, and for ` +
      `any personal data it describes that reaches us — the “controller”, in the GDPR's terms — is:</p>` +
      addressHtml(c) +
      `<p>Write to that address about anything in this policy. In this policy, “we” and “us” mean ` +
      `${c.name}.</p>`,
    es:
      `<p>${app} es software libre y de código abierto. La persona responsable de esta política, y de ` +
      `cualquier dato personal de los que describe que llegue a nosotros —el “responsable del ` +
      `tratamiento”—, es:</p>` +
      addressHtml(c) +
      `<p>Escribe a esa dirección por cualquier cosa de esta política. En esta política, ` +
      `“nosotros” significa ${c.name}.</p>`,
  },
});

/** This website, cog.losno.co, which both apps share. */
export const websiteSection: Section = {
  id: "website",
  heading: { en: "This website", es: "Este sitio web" },
  body: {
    en:
      `<p>cog.losno.co has no analytics, no advertising and no trackers.</p>` +
      `<ul>` +
      `<li>It is hosted by ${link("https://www.netlify.com/privacy/", "Netlify")}, whose servers ` +
      `log requests, including your IP address, as any web server does.</li>` +
      `<li>Its fonts and logo load from <code>assets.losno.co</code>, which sees the same kind of ` +
      `request.</li>` +
      `<li>It sets one cookie, <code>nf_lang</code>, and only when you use the language switch, so ` +
      `that your choice of English or Spanish sticks. It lasts a year.</li>` +
      `<li>If you pick a light or dark theme, the choice is kept in your browser's local storage ` +
      `and never sent anywhere.</li>` +
      `<li>The release lists are read when the site is built, not by your browser.</li>` +
      `</ul>` +
      `<p>The donation links lead to PayPal, Patreon, Ko-fi, LiberaPay and GitHub Sponsors. ` +
      `What you do there is covered by their policies.</p>`,
    es:
      `<p>cog.losno.co no tiene analítica, publicidad ni rastreadores.</p>` +
      `<ul>` +
      `<li>Lo aloja ${link("https://www.netlify.com/privacy/", "Netlify")}, cuyos servidores ` +
      `registran las solicitudes, con tu dirección IP, como cualquier servidor web.</li>` +
      `<li>Sus fuentes y su logo se cargan desde <code>assets.losno.co</code>, que ve el mismo ` +
      `tipo de solicitud.</li>` +
      `<li>Pone una sola cookie, <code>nf_lang</code>, y solo cuando usas el cambio de idioma, para ` +
      `recordar si elegiste inglés o español. Dura un año.</li>` +
      `<li>Si eliges un tema claro u oscuro, la elección se guarda en el almacenamiento local de tu ` +
      `navegador y no se envía a ninguna parte.</li>` +
      `<li>Las listas de versiones se leen al compilar el sitio, no desde tu navegador.</li>` +
      `</ul>` +
      `<p>Los enlaces para donar llevan a PayPal, Patreon, Ko-fi, LiberaPay y GitHub Sponsors. ` +
      `Lo que hagas allí se rige por sus políticas.</p>`,
  },
};

export const childrenSection = (app: string): Section => ({
  id: "children",
  heading: { en: "Children", es: "Niños" },
  body: {
    en:
      `<p>${app} is a general-purpose audio player, not aimed at children, and it asks no one for ` +
      `their age, name or contact details. If you believe a child has sent us personal data — ` +
      `say, in an email — write to us and we will delete it.</p>`,
    es:
      `<p>${app} es un reproductor de audio de uso general, no está dirigido a niños y no le pide a ` +
      `nadie su edad, nombre ni datos de contacto. Si crees que un niño nos envió datos ` +
      `personales —por ejemplo, en un correo—, escríbenos y los borraremos.</p>`,
  },
});

/**
 * Your rights. `laws` names the laws that apply to this policy's controller
 * and users, as a sentence fragment in each language.
 */
export const rightsSection = (
  email: string,
  laws: Both,
  extra: Both = { en: "", es: "" },
): Section => ({
  id: "rights",
  heading: { en: "Your rights", es: "Tus derechos" },
  body: {
    en:
      `<p>Most of what this policy describes never leaves your device, and you can see, change or ` +
      `delete it there. For anything that does reach us, ${laws.en} ` +
      `give you the right to:</p>` +
      `<ul>` +
      `<li>know whether we hold personal data about you, and get a copy of it;</li>` +
      `<li>have it corrected, or deleted;</li>` +
      `<li>object to its use, or have its use restricted;</li>` +
      `<li>receive it in a portable format;</li>` +
      `<li>withdraw consent you gave, without affecting what was done before;</li>` +
      `<li>complain to your data protection authority.</li>` +
      `</ul>` +
      `<p>Write to ${mail(email)}. It costs nothing, and we answer within a month. Data held by a ` +
      `service you chose to use — ListenBrainz, LRCLIB, Sentry, Apple, Microsoft, GitHub — is ` +
      `theirs to answer for: ask them, or ask us and we will tell you how.</p>` +
      extra.en,
    es:
      `<p>Casi todo lo que describe esta política nunca sale de tu dispositivo, y ahí puedes verlo, ` +
      `cambiarlo o borrarlo. Para lo que sí llegue a nosotros, ${laws.es} ` +
      `te dan derecho a:</p>` +
      `<ul>` +
      `<li>saber si tenemos datos personales tuyos, y obtener una copia;</li>` +
      `<li>que se corrijan o se borren;</li>` +
      `<li>oponerte a su uso, o pedir que se limite;</li>` +
      `<li>recibirlos en un formato portable;</li>` +
      `<li>retirar un consentimiento que diste, sin que eso afecte lo hecho antes;</li>` +
      `<li>reclamar ante tu autoridad de protección de datos.</li>` +
      `</ul>` +
      `<p>Escribe a ${mail(email)}. No cuesta nada y respondemos dentro de un mes. Los datos que ` +
      `guarda un servicio que elegiste usar —ListenBrainz, LRCLIB, Sentry, Apple, Microsoft, ` +
      `GitHub— son responsabilidad de ese servicio: pregúntale a él, o pregúntanos y te diremos ` +
      `cómo.</p>` +
      extra.es,
  },
});

export const changesSection = (effective: Both): Section => ({
  id: "changes",
  heading: { en: "Changes to this policy", es: "Cambios a esta política" },
  body: {
    en:
      `<p>When the app starts or stops sending something, this policy changes with it, and the ` +
      `date at the top moves. This version is in effect from ${effective.en}. ` +
      `Every earlier version is in ` +
      `${link("https://github.com/losnoco/cog-website-2026", "the website's history")}.</p>`,
    es:
      `<p>Cuando la app empiece o deje de enviar algo, esta política cambiará con ella, y la fecha ` +
      `de arriba también. Esta versión rige desde el ${effective.es}. ` +
      `Todas las versiones anteriores están en ` +
      `${link("https://github.com/losnoco/cog-website-2026", "el historial del sitio")}.</p>`,
  },
});
