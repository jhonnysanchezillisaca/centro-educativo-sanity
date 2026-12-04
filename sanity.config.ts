import {visionTool} from '@sanity/vision'
import {defineConfig, isDev} from 'sanity'
import {presentationTool} from 'sanity/presentation'
import {structureTool} from 'sanity/structure'
import {presentationResolve} from './presentation'
import {schemaTypes} from './schemas'
import {homePage} from './schemas/homePage'
import {notification} from './schemas/notification'

const homePageDocumentId = 'dabcdde0-1293-43e4-a9ea-892e548ea541'
const notificationDocumentId = '5fda0862-368e-4b2e-a663-96e27ac8a0e0'
const singletonTypeNames: string[] = [homePage.name, notification.name]

export default defineConfig({
  name: 'default',
  title: 'Centro Educativo SBD',
  projectId: 'dlz5307s',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title(homePage.title ?? 'Home page')
              .id('home-page')
              .child(
                S.document()
                  .schemaType(homePage.name)
                  .documentId(homePageDocumentId)
                  .title(homePage.title ?? 'Home page'),
              ),
            S.listItem()
              .title(notification.title ?? 'Notification')
              .id('site-notification')
              .child(
                S.document()
                  .schemaType(notification.name)
                  .documentId(notificationDocumentId)
                  .title(notification.title ?? 'Notification'),
              ),
            S.documentTypeListItem('post').title('Posts'),
            S.documentTypeListItem('activity').title('Activities'),
            S.documentTypeListItem('author').title('Authors'),
          ]),
    }),
    presentationTool({
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:3000',
        previewMode: {
          enable: '/api/draft-mode/enable',
          disable: '/api/draft-mode/disable',
        },
      },
      resolve: presentationResolve,
    }),
    ...(isDev ? [visionTool({defaultApiVersion: '2021-10-21'})] : []),
  ],
  schema: {
    types: schemaTypes,
    templates: (prev) =>
      prev.filter((template) => !singletonTypeNames.includes(template.id)),
  },
})
