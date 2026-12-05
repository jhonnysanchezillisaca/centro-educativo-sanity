import { useRouter } from 'next/router'
import ContactDetails from '../contact-details'
import Container from '../container'
import PostBody from '../post-body'
import SectionTitle from './section-title'
import { getLocale, getUiCopy } from '../../lib/i18n'

// Contacts come from the siteSettings singleton, not from the section.
export default function ContactSection({ section, site }) {
  const copy = getUiCopy(getLocale(useRouter().locale))
  const contacts = site?.settings?.contacts?.filter(Boolean) ?? []

  if (contacts.length === 0 && !section.intro?.length) return null

  return (
    <section id={section._key} className="py-16 md:py-24">
      <Container>
        <SectionTitle>{section.title}</SectionTitle>
        <PostBody content={section.intro} className="max-w-3xl" />
        {contacts.length > 0 && (
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {contacts.map((contact) => (
              <ContactDetails
                key={contact._key}
                contact={contact}
                copy={copy}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}
