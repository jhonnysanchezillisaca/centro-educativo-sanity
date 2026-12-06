import Link from 'next/link'
import { useRouter } from 'next/router'
import MoreStories from '../more-stories'
import { getLocale, getUiCopy } from '../../lib/i18n'

// News ("Notícies"), newest first. With `limit` (e.g. 3 on the home page) only
// the latest are shown, followed by a link to /noticies.
export default function PostGridSection({ section, posts = [] }) {
  const copy = getUiCopy(getLocale(useRouter().locale))
  const shown = section.limit > 0 ? posts.slice(0, section.limit) : posts

  if (!shown.length) return null

  return (
    <div id={section._key} className="border-t border-line pt-16 md:pt-24">
      <MoreStories
        title={section.title}
        posts={shown}
        featured={!section.limit}
        footer={
          section.limit > 0 && (
            <p className="mt-12">
              <Link href="/noticies" className="btn">
                {copy.allNews}
              </Link>
            </p>
          )
        }
      />
    </div>
  )
}
