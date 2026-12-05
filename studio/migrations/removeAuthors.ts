import {at, defineMigration, unset} from 'sanity/migrate'

// Authors were never shown on the website and the owner decided they are not
// needed. Remove the `author` references from posts and activities so the
// `author` documents can then be deleted (references block deletion).
//
//   npx sanity migrations run removeAuthors                # dry run
//   npx sanity migrations run removeAuthors --no-dry-run   # apply

export default defineMigration({
  title: 'Remove author references from posts and activities',
  documentTypes: ['post', 'activity'],
  migrate: {
    document(doc) {
      return doc.author === undefined ? [] : at('author', unset())
    },
  },
})
