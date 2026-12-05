import Container from '../container'
import PostBody from '../post-body'
import SectionTitle from './section-title'

export default function TextSection({ section }) {
  return (
    <section id={section._key} className="py-16 md:py-24">
      <Container>
        <SectionTitle>{section.title}</SectionTitle>
        <PostBody content={section.content} lead columns />
      </Container>
    </section>
  )
}
