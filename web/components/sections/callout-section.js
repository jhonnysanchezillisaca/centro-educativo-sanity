import { stegaClean } from '@sanity/client/stega'
import Link from 'next/link'
import Container from '../container'
import PostBody from '../post-body'

// Highlighted card with an optional button (e.g. "Col·labora").
function CalloutButton({ href, children }) {
  const url = stegaClean(href)
  const className = 'btn btn-light'

  if (url.startsWith('/') && !url.startsWith('//')) {
    return (
      <Link href={url} className={className}>
        {children}
      </Link>
    )
  }

  const external = /^https?:\/\//i.test(url)
  return (
    <a
      href={url}
      className={className}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export default function CalloutSection({ section }) {
  return (
    <section id={section._key} className="py-12 md:py-16">
      <Container>
        <div className="grid gap-8 rounded-md bg-teal p-8 text-white md:grid-cols-[1fr_1.4fr] md:gap-16 md:p-14">
          {section.title && (
            <h2 className="heading-lg before:mb-4 before:block before:h-1 before:w-7 before:bg-lime before:content-['']">
              {section.title}
            </h2>
          )}
          <div>
            <PostBody content={section.content} onDark />
            {section.link && section.linkLabel && (
              <p className="mt-8">
                <CalloutButton href={section.link}>
                  {section.linkLabel}
                </CalloutButton>
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
