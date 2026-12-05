import PostBody from '../post-body'
import SectionTitle from './section-title'

export default function TextSection({ section }) {
  return (
    <section className="mx-auto max-w-5xl">
      <SectionTitle>{section.title}</SectionTitle>
      <PostBody content={section.content} />
    </section>
  )
}
