import Container from '../container'
import PostBody from '../post-body'
import SectionTitle from './section-title'

const gridColumns = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
}

export default function ColumnsSection({ section }) {
  const columns = section.columns?.filter(Boolean) ?? []
  if (columns.length === 0) return null

  return (
    <section id={section._key} className="py-16 md:py-24">
      <Container>
        <SectionTitle>{section.title}</SectionTitle>
        <div
          className={`grid gap-12 ${gridColumns[columns.length] || 'md:grid-cols-3'}`}
        >
          {columns.map((column) => (
            <div key={column._key}>
              {column.title && (
                <h3 className="mb-4 font-serif text-2xl leading-snug font-semibold">
                  {column.title}
                </h3>
              )}
              <PostBody content={column.content} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
