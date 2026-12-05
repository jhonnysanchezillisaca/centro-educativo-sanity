export default function QuoteSection({ section }) {
  if (!section.quote) return null

  return (
    <figure className="mx-auto max-w-3xl px-3">
      <blockquote className="whitespace-pre-line border-l-4 border-gray-300 pl-4 text-lg italic leading-relaxed text-gray-600">
        «{section.quote}»
      </blockquote>
      {section.attribution && (
        <figcaption className="mt-2 pl-5 font-semibold text-gray-700">
          {section.attribution}
        </figcaption>
      )}
    </figure>
  )
}
