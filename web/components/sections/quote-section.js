import Container from '../container'

// Full-width dark teal band with the quote in large serif italics.
export default function QuoteSection({ section }) {
  if (!section.quote) return null

  return (
    <figure
      id={section._key}
      className="my-8 bg-teal-deep py-20 text-white md:py-28"
    >
      <Container>
        <blockquote className="max-w-4xl font-serif text-[clamp(1.6rem,3.4vw,2.75rem)] leading-[1.25] font-medium whitespace-pre-line italic">
          «{section.quote}»
        </blockquote>
        {section.attribution && (
          <figcaption className="mt-6 flex items-center gap-2.5 font-bold before:inline-block before:h-1 before:w-7 before:bg-gold before:content-['']">
            {section.attribution}
          </figcaption>
        )}
      </Container>
    </figure>
  )
}
