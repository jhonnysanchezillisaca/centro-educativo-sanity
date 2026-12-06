import { defineField, defineType } from "sanity";
import {
  availableLocalesField,
  imageField,
  localizedDocumentPreview,
  requiredInPublishedLocales,
} from "./locale";
import { sectionsField } from "./sections";

export const homePage = defineType({
  name: "homePage",
  type: "document",
  title: "Pàgina d’inici",
  fieldsets: [
    { name: "hero", title: "Capçalera", options: { collapsible: true } },
  ],
  fields: [
    availableLocalesField,
    defineField({
      name: "title",
      title: "Títol del web",
      description: "Es mostra a dalt de tot i a la pestanya del navegador.",
      type: "localeString",
      fieldset: "hero",
      validation: (rule) =>
        rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    defineField({
      name: "subtitle",
      title: "Subtítol",
      description:
        "També s’utilitza com a descripció per a Google i les xarxes socials.",
      type: "localeString",
      fieldset: "hero",
    }),
    {
      ...imageField({ name: "mainImage", title: "Imatge principal" }),
      fieldset: "hero",
    },
    sectionsField,
  ],
  preview: localizedDocumentPreview(),
});
