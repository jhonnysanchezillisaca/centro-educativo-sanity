import { useRouter } from 'next/router'
import ContactDetails from './contact-details'
import Container from './container'
import { getLocale, getUiCopy } from '../lib/i18n'

export default function Footer({ settings, siteName }) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))
  const contacts = settings?.contacts?.filter(Boolean) ?? []

  return (
    <footer className="mt-16 border-t border-accent-2 bg-accent-1">
      <Container>
        <div className="py-12">
          <p className="mb-8 text-2xl font-bold tracking-tight">{siteName}</p>
          {contacts.length > 0 && (
            <section aria-labelledby="footer-contact">
              <h2 id="footer-contact" className="sr-only">
                {copy.contact}
              </h2>
              <div className="grid gap-8 md:grid-cols-2">
                {contacts.map((contact) => (
                  <ContactDetails
                    key={contact._key}
                    contact={contact}
                    copy={copy}
                  />
                ))}
              </div>
            </section>
          )}
          {settings?.footerNote && (
            <p className="mt-8 text-gray-600">{settings.footerNote}</p>
          )}
        </div>
      </Container>
    </footer>
  )
}
