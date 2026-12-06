import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { defineField, defineType } from "sanity";
import {
  availableLocalesField,
  localizedDocumentPreview,
  localizedSlugSource,
  requiredInPublishedLocales,
} from "./locale";
import { sectionsField } from "./sections";

// Generic page built from section blocks, served at /<slug> and /es/<slug>
// (web/pages/[slug].js). Slugs that collide with existing routes are refused.
export const reservedPageSlugs = [
  "accio-social",
  "activitats",
  "api",
  "ca",
  "es",
  "noticies",
  "posts",
  "robots.txt",
  "sitemap.xml",
  "404",
  "500",
];

export const page = defineType({
  name: "page",
  type: "document",
  title: "Pàgina",
  icon: DocumentTextIcon,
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
      name: "slug",
      title: "Adreça web (slug)",
      description:
        "Part final de l’adreça, p. ex. «inspiracio» per a /inspiracio. Prem «Generate» per crear-la a partir del títol. Evita canviar-la un cop publicada.",
      type: "slug",
      options: { source: localizedSlugSource },
      validation: (rule) =>
        rule.required().custom((slug) => {
          const current = (slug as { current?: string } | undefined)?.current;
          if (current && reservedPageSlugs.includes(current.toLowerCase())) {
            return `«${current}» ja es fa servir al web. Tria una altra adreça.`;
          }
          if (current?.includes("/")) return "L’adreça no pot contenir «/».";
          return true;
        }),
    }),
    defineField({
      name: "description",
      title: "Descripció",
      description:
        "Opcional. Una o dues frases per a Google i quan es comparteix l’enllaç. Si és buida, es fa servir la de «Configuració del web».",
      type: "localeString",
    }),
    sectionsField,
  ],
  preview: localizedDocumentPreview({ withSlug: true }),
});
