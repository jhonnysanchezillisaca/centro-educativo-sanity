import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField } from "./locale";

// Singleton with the fixed document ID `siteSettings` (see sanity.config.ts).
// Read by every page of the website: name, description, sharing image, footer.

// Settings are always shown in both languages; Catalan is the fallback.
const hasCatalan = (value: unknown) =>
  (value as { ca?: string } | undefined)?.ca?.trim()
    ? true
    : "Falta el text en català.";

export const contact = defineType({
  name: "contact",
  title: "Contacte",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Nom",
      description:
        "Per exemple, «Institut Bahá’í per a la Capacitació i Desenvolupament Comunitari».",
      type: "localeString",
      validation: (rule) => rule.custom(hasCatalan),
    }),
    defineField({
      name: "address",
      title: "Adreça",
      description:
        "Opcional. Carrer i població, p. ex. «C/ Reis Catòlics 17, Sabadell».",
      type: "localeString",
    }),
    defineField({
      name: "mapUrl",
      title: "Enllaç al mapa",
      description:
        "Opcional. Enllaç de Google Maps o similar per al botó «Com arribar».",
      type: "url",
    }),
    defineField({
      name: "email",
      title: "Correu electrònic",
      type: "string",
      validation: (rule) =>
        rule.email().error("Escriu una adreça de correu vàlida."),
    }),
    defineField({
      name: "phone",
      title: "Telèfon",
      description: "Amb el prefix del país, p. ex. «+34 644 06 87 90».",
      type: "string",
      validation: (rule) =>
        rule.custom((value) =>
          !value || /^\+?[\d\s().-]{6,}$/.test(value as string)
            ? true
            : "Escriu només el número, p. ex. «+34 644 06 87 90».",
        ),
    }),
    defineField({
      name: "whatsapp",
      title: "Aquest telèfon té WhatsApp",
      description: "Mostra un botó per escriure per WhatsApp.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram",
      description:
        "Opcional. Adreça del perfil, p. ex. https://www.instagram.com/nom.del.perfil/",
      type: "url",
    }),
  ],
  preview: {
    select: { title: "name.ca", email: "email", phone: "phone" },
    prepare: ({ title, email, phone }) => ({
      title: title || "Contacte sense nom",
      subtitle: [phone, email].filter(Boolean).join(" · "),
    }),
  },
});

// A menu entry that is not a `page` document, e.g. «Notícies» → /noticies.
export const menuLink = defineType({
  name: "menuLink",
  title: "Enllaç",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Text",
      description: "Per exemple, «Notícies».",
      type: "localeString",
      validation: (rule) => rule.custom(hasCatalan),
    }),
    defineField({
      name: "link",
      title: "Enllaç",
      description:
        "Una pàgina del web, p. ex. /noticies (sense /es: l’idioma s’afegeix sol), o una adreça https://…",
      type: "url",
      validation: (rule) =>
        rule.required().uri({ allowRelative: true, scheme: ["http", "https"] }),
    }),
  ],
  preview: {
    select: { title: "title.ca", link: "link" },
    prepare: ({ title, link }) => ({
      title: title || "Enllaç",
      subtitle: link,
    }),
  },
});

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configuració del web",
  type: "document",
  groups: [
    { name: "general", title: "General", default: true },
    { name: "menu", title: "Menú" },
    { name: "contact", title: "Contacte i peu de pàgina" },
  ],
  fields: [
    defineField({
      name: "siteName",
      title: "Nom del web",
      description:
        "Es mostra a la capçalera, a la pestanya del navegador i quan es comparteix un enllaç.",
      type: "localeString",
      group: "general",
      validation: (rule) => rule.custom(hasCatalan),
    }),
    defineField({
      name: "description",
      title: "Descripció",
      description:
        "Una o dues frases sobre qui sou. La fan servir Google i les xarxes socials quan una pàgina no en té una de pròpia.",
      type: "localeString",
      group: "general",
    }),
    {
      ...imageField({
        name: "defaultImage",
        title: "Imatge per compartir",
        description:
          "Es mostra quan es comparteix un enllaç a WhatsApp o a les xarxes si la pàgina no té imatge pròpia.",
      }),
      group: "general",
    },
    defineField({
      name: "menu",
      title: "Menú",
      description:
        "Pàgines i enllaços que es mostren a dalt de tot, en aquest ordre. Les pàgines només apareixen en els idiomes en què estan publicades.",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          title: "Pàgina",
          to: [{ type: "page" }],
        }),
        defineArrayMember({ type: "menuLink" }),
      ],
      validation: (rule) => rule.unique(),
      group: "menu",
    }),
    defineField({
      name: "contacts",
      title: "Contactes",
      description: "Es mostren al peu de totes les pàgines, en aquest ordre.",
      type: "array",
      of: [defineArrayMember({ type: "contact" })],
      group: "contact",
    }),
    defineField({
      name: "footerNote",
      title: "Text del peu de pàgina",
      description:
        "Opcional. Una frase curta, p. ex. «Activitats gratuïtes i obertes a tothom».",
      type: "localeString",
      group: "contact",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Configuració del web" }),
  },
});
