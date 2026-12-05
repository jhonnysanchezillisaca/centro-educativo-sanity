import {LexoRank} from 'lexorank'
import {at, defineMigration, set} from 'sanity/migrate'

// Roadmap step 3c: give existing activities and posts an `orderRank` (used by
// @sanity/orderable-document-list) that matches what the website shows today:
//
// - activities: the order of the home page's activity grid, then the rest
//   by Catalan title
// - posts: the current order (date desc, then last edited)
//
// Drafts get the same rank as their published document. Documents that
// already have an `orderRank` are left alone.
//
//   npx sanity migrations run initialOrderRank                # dry run
//   npx sanity migrations run initialOrderRank --no-dry-run   # apply

type Ordered = {activities: string[]; posts: string[]}

const orderQuery = `{
  "activities": array::compact([
    ...*[_type == "homePage" && !(_id in path("drafts.**"))][0].sections[_type == "activityGrid"].activities[]._ref,
    ...*[_type == "activity" && !(_id in path("drafts.**"))] | order(title.ca asc)._id
  ]),
  "posts": *[_type == "post" && !(_id in path("drafts.**"))] | order(date desc, _updatedAt desc)._id
}`

const baseId = (id: string) => id.replace(/^drafts\./, '')

// Ranks are computed once, before the first patch changes `_updatedAt`.
let ranksPromise: Promise<Map<string, string>> | undefined

function ranksFor(fetch: (query: string) => Promise<Ordered>) {
  ranksPromise ??= fetch(orderQuery).then(({activities, posts}) => {
    const ranks = new Map<string, string>()
    for (const ids of [activities, posts]) {
      let rank = LexoRank.min()
      for (const id of new Set(ids)) {
        rank = rank.genNext().genNext()
        ranks.set(id, rank.toString())
      }
    }
    return ranks
  })
  return ranksPromise
}

export default defineMigration({
  title: 'Initialize orderRank for activities and posts from the current order',
  documentTypes: ['activity', 'post'],
  migrate: {
    async document(doc, context) {
      if (doc.orderRank) return []

      const ranks = await ranksFor((query) => context.client.fetch<Ordered>(query))
      const rank = ranks.get(baseId(doc._id))
      return rank ? at('orderRank', set(rank)) : []
    },
  },
})
