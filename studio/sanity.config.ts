import { caESLocale } from "@sanity/locale-ca-es";
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list";
import { visionTool } from "@sanity/vision";
import { defineConfig, isDev } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { presentationResolve } from "./presentation";
import { schemaTypes } from "./schemas";
import { homePage } from "./schemas/homePage";
import { notification } from "./schemas/notification";
import { siteSettings } from "./schemas/siteSettings";

// Singletons: exactly one document each, with fixed IDs.
const homePageDocumentId = "dabcdde0-1293-43e4-a9ea-892e548ea541";
const notificationDocumentId = "5fda0862-368e-4b2e-a663-96e27ac8a0e0";
// The website queries this one by ID: *[_id == "siteSettings"][0]
const siteSettingsDocumentId = "siteSettings";
const singletonTypeNames = new Set<string>([
  homePage.name,
  notification.name,
  siteSettings.name,
]);
// Actions editors may use on a singleton. Delete, duplicate and unpublish are
// removed so the website can never lose its home page or notification.
const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "default",
  title: "Institut Bahá’í · Web",
  projectId: "dlz5307s",
  dataset: "production",
  plugins: [
    caESLocale(),
    structureTool({
      structure: (S, context) =>
        S.list()
          .title("Contingut")
          .items([
            S.listItem()
              .title("Pàgina d’inici")
              .id("home-page")
              .child(
                S.document()
                  .schemaType(homePage.name)
                  .documentId(homePageDocumentId)
                  .title("Pàgina d’inici"),
              ),
            S.listItem()
              .title("Avís")
              .id("site-notification")
              .child(
                S.document()
                  .schemaType(notification.name)
                  .documentId(notificationDocumentId)
                  .title("Avís"),
              ),
            S.listItem()
              .title("Configuració del web")
              .id("site-settings")
              .child(
                S.document()
                  .schemaType(siteSettings.name)
                  .documentId(siteSettingsDocumentId)
                  .title("Configuració del web"),
              ),
            S.divider(),
            orderableDocumentListDeskItem({
              type: "activity",
              title: "Activitats educatives",
              S,
              context,
            }),
            orderableDocumentListDeskItem({
              type: "socialAction",
              title: "Acció social",
              S,
              context,
            }),
            S.listItem()
              .title("Notícies")
              .schemaType("post")
              .child(
                S.documentTypeList("post")
                  .title("Notícies")
                  .defaultOrdering([{ field: "date", direction: "desc" }]),
              ),
            S.documentTypeListItem("page").title("Pàgines"),
          ]),
    }),
    presentationTool({
      title: "Previsualitzar",
      previewUrl: {
        // The website to preview. SANITY_STUDIO_PREVIEW_URL overrides it (it is
        // not set on Vercel); otherwise the local site in development and the
        // live site in production.
        initial:
          process.env.SANITY_STUDIO_PREVIEW_URL ||
          (isDev ? "http://localhost:3000" : "https://www.bahaisabadell.org"),
        previewMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
      resolve: presentationResolve,
    }),
    ...(isDev ? [visionTool({ defaultApiVersion: "2021-10-21" })] : []),
  ],
  schema: {
    types: schemaTypes,
    templates: (prev) =>
      prev.filter((template) => !singletonTypeNames.has(template.id)),
  },
  document: {
    actions: (prev, { schemaType }) =>
      singletonTypeNames.has(schemaType)
        ? prev.filter(({ action }) => action && singletonActions.has(action))
        : prev,
    newDocumentOptions: (prev) =>
      prev.filter((item) => !singletonTypeNames.has(item.templateId)),
  },
});
