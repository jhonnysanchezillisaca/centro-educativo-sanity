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
    <section className="mx-auto max-w-5xl">
      <SectionTitle>{section.title}</SectionTitle>
      <div
        className={`grid grid-cols-1 gap-6 md:px-3 ${gridColumns[columns.length] || 'md:grid-cols-3'}`}
      >
        {columns.map((column) => (
          <div key={column._key} className="flex flex-col items-center">
            {column.title && (
              <h3 className="mb-4 text-4xl font-semibold leading-tight tracking-tight underline">
                {column.title}
              </h3>
            )}
            <PostBody content={column.content} />
          </div>
        ))}
      </div>
    </section>
  )
}
