import {fromExportArchive} from '@sanity/migrate'
import localizeContent from '../migrations/localizeContent.ts'

type ExportDocument = {
  _id: string
  _type: string
  [key: string]: unknown
}

type DocumentMigration = {
  document?: (
    document: ExportDocument,
    context: unknown,
  ) => unknown | Promise<unknown>
}

async function readExportDocuments(archivePath: string): Promise<ExportDocument[]> {
  const documents: ExportDocument[] = []
  const decoder = new TextDecoder()
  let buffer = ''

  for await (const chunk of fromExportArchive(archivePath)) {
    buffer += decoder.decode(chunk, {stream: true})

    let newlineIndex = buffer.indexOf('\n')
    while (newlineIndex !== -1) {
      const line = buffer.slice(0, newlineIndex).trim()
      buffer = buffer.slice(newlineIndex + 1)

      if (line) {
        documents.push(JSON.parse(line) as ExportDocument)
      }

      newlineIndex = buffer.indexOf('\n')
    }
  }

  buffer += decoder.decode()
  const finalLine = buffer.trim()
  if (finalLine) {
    documents.push(JSON.parse(finalLine) as ExportDocument)
  }

  return documents
}

async function main() {
  const archivePath = process.argv[2]

  if (!archivePath) {
    console.error(
      'Usage: node --experimental-strip-types scripts/verifyLocalizeContent.ts <export.tar.gz>',
    )
    process.exit(1)
  }

  const documents = await readExportDocuments(archivePath)
  const documentTypes = localizeContent.documentTypes ?? []
  const targetedDocuments = documents.filter((document) =>
    documentTypes.includes(document._type),
  )
  const documentMigration = localizeContent.migrate as DocumentMigration
  const migrationContext = {
    client: {},
    dryRun: true,
    filtered: {
      getDocument: async () => undefined,
      getDocuments: async () => [],
    },
  }

  let patchedDocuments = 0
  let patches = 0
  const errors: string[] = []

  for (const document of targetedDocuments) {
    try {
      const result = await documentMigration.document?.(
        document,
        migrationContext,
      )

      if (result && typeof result === 'object' && 'patches' in result) {
        patchedDocuments += 1
        patches += Array.isArray(result.patches) ? result.patches.length : 1
      }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error))
    }
  }

  if (errors.length > 0) {
    console.error(`Localization verification failed for ${errors.length} documents:`)
    for (const error of errors) {
      console.error(`- ${error}`)
    }
    process.exit(1)
  }

  console.log(
    `Verified ${targetedDocuments.length} target documents; ${patchedDocuments} would be patched with ${patches} field patches.`,
  )
}

main()
