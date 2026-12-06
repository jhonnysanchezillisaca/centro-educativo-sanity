import { defineArrayMember, defineField, defineType } from "sanity";
import type { SanityDocument, ValidationContext } from "sanity";

export const localeIds = ["ca", "es"] as const;
export type LocaleId = (typeof localeIds)[number];

export const localeOptions = [
  { title: "Català", value: "ca" },
  { title: "Español", value: "es" },
];

const localeNames: Record<LocaleId, string> = {
  ca: "català",
  es: "castellà",
};

const localeFieldsets = [
  { name: "catalan", title: "Català", options: { collapsible: true } },
  { name: "spanish", title: "Español", options: { collapsible: true } },
];

/** Rich text used inside each language of `localePortableText`. */
const richTextMembers = [
  defineArrayMember({ type: "block" }),
  defineArrayMember({
    type: "image",
    title: "Imatge",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Descripció de la imatge",
        description:
          "Explica breument què es veu a la imatge, per a persones que no la poden veure.",
        type: "string",
        validation: (rule) => rule.warning().required(),
      }),
      defineField({
        name: "caption",
        title: "Peu de foto",
        description: "Opcional. Text curt que es mostra sota la imatge.",
        type: "string",
      }),
    ],
  }),
];

export const localeString = defineType({
  name: "localeString",
  title: "Text en dos idiomes",
  type: "object",
  fieldsets: localeFieldsets,
  fields: [
    defineField({
      name: "ca",
      title: "Català",
      type: "string",
      fieldset: "catalan",
    }),
    defineField({
      name: "es",
      title: "Español",
      type: "string",
      fieldset: "spanish",
    }),
  ],
  preview: {
    select: { ca: "ca", es: "es" },
    prepare: ({ ca, es }) => ({
      title: ca || es || "Sense text",
      subtitle:
        ca && es ? "Català · Español" : ca ? "Català" : es ? "Español" : "Buit",
    }),
  },
});

/** Plain multi-line text in both languages (quotes, short descriptions). */
export const localeText = defineType({
  name: "localeText",
  title: "Text sense format en dos idiomes",
  type: "object",
  fieldsets: localeFieldsets,
  fields: [
    defineField({
      name: "ca",
      title: "Català",
      type: "text",
      rows: 4,
      fieldset: "catalan",
    }),
    defineField({
      name: "es",
      title: "Español",
      type: "text",
      rows: 4,
      fieldset: "spanish",
    }),
  ],
});

export const localePortableText = defineType({
  name: "localePortableText",
  title: "Text amb format en dos idiomes",
  type: "object",
  fieldsets: localeFieldsets,
  fields: [
    defineField({
      name: "ca",
      title: "Català",
      type: "array",
      of: richTextMembers,
      fieldset: "catalan",
    }),
    defineField({
      name: "es",
      title: "Español",
      type: "array",
      of: richTextMembers,
      fieldset: "spanish",
    }),
  ],
});

export const availableLocalesField = defineField({
  name: "availableLocales",
  title: "Idiomes publicats",
  description:
    "Marca només els idiomes que estiguin complets. Els camps obligatoris de cada idioma marcat s’han d’omplir abans de publicar.",
  type: "array",
  of: [
    defineArrayMember({
      type: "string",
      options: { list: localeOptions },
    }),
  ],
  initialValue: ["ca"],
  validation: (rule) =>
    rule.required().custom((value) => {
      if (!Array.isArray(value) || value.length === 0) {
        return "Marca almenys un idioma.";
      }

      if (new Set(value).size !== value.length) {
        return "Cada idioma només es pot marcar una vegada.";
      }

      const supportedLocales = new Set<string>(localeIds);
      if (value.some((locale) => !supportedLocales.has(locale as string))) {
        return "Marca només idiomes admesos.";
      }

      return true;
    }),
});

function publishedLocales(context: ValidationContext): LocaleId[] {
  const locales = (
    context.document as { availableLocales?: unknown } | undefined
  )?.availableLocales;
  if (!Array.isArray(locales)) return [];
  return localeIds.filter((locale) => locales.includes(locale));
}

function hasLocalizedValue(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return false;
}

/**
 * Custom validator for `localeString` and `localePortableText` fields: every
 * language marked in `availableLocales` must have content. Use as
 * `validation: (rule) => rule.custom(requiredInPublishedLocales)`.
 */
export function requiredInPublishedLocales(
  value: Record<string, unknown> | undefined,
  context: ValidationContext,
): true | string {
  const missing = publishedLocales(context).filter(
    (locale) => !hasLocalizedValue(value?.[locale]),
  );

  if (missing.length === 0) return true;

  return `Falta el text en ${missing.map((locale) => localeNames[locale]).join(" i ")}.`;
}

/**
 * Image field with hotspot and a localized description (`alt`). The frontend
 * resolves `alt[$locale]` in its GROQ image projection.
 */
export function imageField({
  name,
  title,
  description,
  required = false,
}: {
  name: string;
  title: string;
  description?: string;
  required?: boolean;
}) {
  return defineField({
    name,
    title,
    description,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Descripció de la imatge",
        description:
          "Explica breument què es veu a la imatge, per a persones que no la poden veure i per als cercadors.",
        type: "localeString",
        // A warning, not an error: missing descriptions never block publishing.
        validation: (rule) =>
          rule
            .custom((value, context) =>
              requiredInPublishedLocales(
                value as Record<string, unknown> | undefined,
                context,
              ),
            )
            .warning(),
      }),
    ],
    validation: (rule) =>
      required ? rule.required().error("Afegeix una imatge.") : rule,
  });
}

export function localizedSlugSource(document: SanityDocument): string {
  const title = document?.title as { ca?: string; es?: string } | undefined;
  return title?.ca || title?.es || "";
}

function languageLabels(availableLocales?: string[]): string {
  return (availableLocales ?? [])
    .map((locale) => locale.toUpperCase())
    .join(" · ");
}

export function localizedDocumentPreview({ withSlug = false } = {}) {
  return {
    select: {
      caTitle: "title.ca",
      esTitle: "title.es",
      availableLocales: "availableLocales",
      media: "coverImage",
      ...(withSlug ? { slug: "slug.current" } : {}),
    },
    prepare: ({
      caTitle,
      esTitle,
      availableLocales,
      slug,
      media,
    }: {
      caTitle?: string;
      esTitle?: string;
      availableLocales?: string[];
      slug?: string;
      media?: unknown;
    }) => ({
      title: caTitle || esTitle || "Sense títol",
      subtitle: [languageLabels(availableLocales), slug]
        .filter(Boolean)
        .join(" · "),
      media: media as never,
    }),
  };
}

export function localizedNotificationPreview() {
  return {
    select: {
      caContent: "content.ca",
      esContent: "content.es",
      availableLocales: "availableLocales",
      enabled: "enabled",
    },
    prepare: ({
      caContent,
      esContent,
      availableLocales,
      enabled,
    }: {
      caContent?: string;
      esContent?: string;
      availableLocales?: string[];
      enabled?: boolean;
    }) => ({
      title: caContent || esContent || "Avís",
      subtitle: [
        enabled === false ? "Desactivat" : null,
        languageLabels(availableLocales),
      ]
        .filter(Boolean)
        .join(" · "),
    }),
  };
}
