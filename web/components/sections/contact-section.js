import { useRouter } from 'next/router'
import ContactDetails from '../contact-details'
import PostBody from '../post-body'
import SectionTitle from './section-title'
import { getLocale, getUiCopy } from '../../lib/i18n'

// Contacts come from the siteSettings singleton, not from the section.
export default function ContactSection({ section, site }) {
  const copy = getUiCopy(getLocale(useRouter().locale))
  const contacts = site?.settings?.contacts?.filter(Boolean) ?? []

  if (contacts.length === 0 && !section.intro?.length) return null

  return (
    <section className="mx-auto max-w-5xl">
      <SectionTitle>{section.title}</SectionTitle>
      <PostBody content={section.intro} />
      {contacts.length > 0 && (
        <div className="mt-6 grid gap-8 text-lg md:grid-cols-2 md:px-3">
          {contacts.map((contact) => (
            <ContactDetails key={contact._key} contact={contact} copy={copy} />
          ))}
        </div>
      )}
    </section>
  )
}
