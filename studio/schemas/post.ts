import { defineField, defineType } from "sanity";
import {
  availableLocalesField,
  imageField,
  localizedDocumentPreview,
  localizedSlugSource,
  requiredInPublishedLocales,
} from "./locale";

// News ("Notícies"): /noticies lists them newest first and each one is at
// /noticies/:slug. The type keeps its historical name `post`; old /posts/:slug
// URLs redirect (web/next.config.js). Ongoing programmes are `socialAction` or
// `activity`, not posts.
export const post = defineType({
  name: "post",
  type: "document",
  title: "Notícia",
  orderings: [
    {
      title: "Data, més recent primer",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  fields: [
    availableLocalesField,
    defineField({
      name: "title",
      title: "Títol",
      type: "localeString",
      validation: (rule) =>
        rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    defineField({
      name: "date",
      title: "Data",
      description:
        "Es mostra a la notícia. Les notícies s’ordenen per aquesta data, de la més recent a la més antiga.",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) =>
        rule.required().error("Posa la data de la notícia."),
    }),
    defineField({
      name: "slug",
      title: "Adreça web (slug)",
      description:
        "Part final de l’adreça de la pàgina, p. ex. /noticies/busquem-voluntaris. Prem «Generate» per crear-la a partir del títol. Evita canviar-la un cop publicada: els enllaços antics deixarien de funcionar.",
      type: "slug",
      options: { source: localizedSlugSource },
      validation: (rule) => rule.required().error("Genera l’adreça web."),
    }),
    defineField({
      name: "excerpt",
      title: "Resum",
      description: "Una o dues frases que es mostren a la llista de notícies.",
      type: "localeString",
      validation: (rule) =>
        rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    imageField({
      name: "coverImage",
      title: "Imatge principal",
      required: true,
    }),
    defineField({
      name: "content",
      title: "Contingut",
      type: "localePortableText",
      validation: (rule) =>
        rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
  ],
  preview: localizedDocumentPreview({ withSlug: true }),
});
