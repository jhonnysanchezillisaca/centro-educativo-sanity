import Image from 'next/image'
import { useRouter } from 'next/router'
import ContactDetails from './contact-details'
import Container from './container'
import { getLocale, getUiCopy } from '../lib/i18n'

export default function Footer({ settings, siteName }) {
  const router = useRouter()
  const copy = getUiCopy(getLocale(router.locale))
  const contacts = settings?.contacts?.filter(Boolean) ?? []

  return (
    <footer className="mt-24 border-t-4 border-lime bg-mist py-16 text-base">
      <Container className="grid gap-12 md:grid-cols-[1fr_2.3fr]">
        <div>
          <Image src="/logo.png" alt="" width={56} height={56} />
          <p className="mt-3 font-serif text-2xl font-semibold">{siteName}</p>
          {settings?.footerNote && (
            <p className="mt-1 text-muted">{settings.footerNote}</p>
          )}
        </div>
        {contacts.length > 0 && (
          <section aria-labelledby="footer-contact">
            <h2 id="footer-contact" className="sr-only">
              {copy.contact}
            </h2>
            <div className="grid gap-10 sm:grid-cols-2">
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
      </Container>
    </footer>
  )
}
