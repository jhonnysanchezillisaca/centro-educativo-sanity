import {visionTool} from '@sanity/vision'
import {defineConfig, isDev} from 'sanity'
import {presentationTool} from 'sanity/presentation'
import {structureTool} from 'sanity/structure'
import {presentationResolve} from './presentation'
import {schemaTypes} from './schemas'

export default defineConfig({
  name: 'default',
  title: 'Centro Educativo SBD',
  projectId: 'dlz5307s',
  dataset: 'production',
  plugins: [
    structureTool(),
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
  },
})
