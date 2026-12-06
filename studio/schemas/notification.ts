import { defineField, defineType } from "sanity";
import {
  availableLocalesField,
  localizedNotificationPreview,
  requiredInPublishedLocales,
} from "./locale";

// Single banner shown at the top of every page.
export const notification = defineType({
  name: "notification",
  type: "document",
  title: "Avís",
  fields: [
    defineField({
      name: "enabled",
      title: "Mostrar l’avís",
      description: "Desactiva-ho per amagar l’avís sense esborrar-ne el text.",
      type: "boolean",
      initialValue: true,
    }),
    availableLocalesField,
    defineField({
      name: "content",
      title: "Text",
      description: "Una sola frase curta.",
      type: "localeString",
      validation: (rule) =>
        rule.custom<Record<string, unknown>>(requiredInPublishedLocales),
    }),
    defineField({
      name: "url",
      title: "Enllaç",
      description:
        "Opcional. Una adreça completa (https://…) o una pàgina d’aquest web (p. ex. /posts/grup-de-dones).",
      type: "url",
      validation: (rule) =>
        rule.uri({
          allowRelative: true,
          scheme: ["http", "https", "mailto", "tel"],
        }),
    }),
    defineField({
      name: "startsAt",
      title: "Mostrar a partir de",
      description: "Opcional. Si és buit, es mostra des d’ara.",
      type: "datetime",
    }),
    defineField({
      name: "endsAt",
      title: "Amagar a partir de",
      description:
        "Opcional. Si és buit, es mostra fins que el desactivis. El canvi pot tardar uns minuts a aparèixer al web.",
      type: "datetime",
      validation: (rule) =>
        rule.custom((endsAt, context) => {
          const startsAt = (
            context.document as { startsAt?: string } | undefined
          )?.startsAt;
          if (typeof endsAt === "string" && startsAt && endsAt <= startsAt) {
            return "Ha de ser posterior a la data d’inici.";
          }
          return true;
        }),
    }),
  ],
  preview: localizedNotificationPreview(),
});
