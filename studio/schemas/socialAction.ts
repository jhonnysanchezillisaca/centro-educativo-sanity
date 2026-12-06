import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";
import { defineField, defineType } from "sanity";
import {
  availableLocalesField,
  imageField,
  localizedDocumentPreview,
  localizedSlugSource,
  requiredInPublishedLocales,
} from "./locale";

// Social action and community life programmes ("Acció social i vida
// comunitària"): women's group, language learning, family festivals… Same
// shape as `activity` without the age range. Route /accio-social/:slug; shown
// on the home page with the `socialActionGrid` block.
export const socialAction = defineType({
  name: "socialAction",
  type: "document",
  title: "Acció social",
  // Manual order: drag and drop in "Acció social" (sanity.config.ts).
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "socialAction" }),
    availableLocalesField,
    defineField({
      name: "title",
      title: "Títol",
      type: "localeString",
      validation: (rule) =>
        rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    defineField({
      name: "subtitle",
      title: "Subtítol",
      description:
        "Opcional. Es mostra sota el títol a la pàgina, p. ex. «Dilluns de 10.30 a 12 h».",
      type: "localeString",
    }),
    defineField({
      name: "slug",
      title: "Adreça web (slug)",
      description:
        "Part final de l’adreça de la pàgina, p. ex. /accio-social/grup-de-dones. Prem «Generate» per crear-la a partir del títol. Evita canviar-la un cop publicada: els enllaços antics deixarien de funcionar.",
      type: "slug",
      options: { source: localizedSlugSource },
      validation: (rule) => rule.required().error("Genera l’adreça web."),
    }),
    defineField({
      name: "excerpt",
      title: "Resum",
      description:
        "Breu descripció (una o dues frases) que es mostra a la targeta de la pàgina d’inici.",
      type: "localeText",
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
