import { stegaClean } from '@sanity/client/stega'
import { useRouter } from 'next/router'
import Container from './container'
import { getLocale, getUiCopy } from '../lib/i18n'

// Values used in `href` are stega-cleaned: in Draft Mode Sanity appends
// invisible characters to strings for Visual Editing, which would break links.

function phoneHref(phone) {
  return `tel:${stegaClean(phone).replace(/[^\d+]/g, '')}`
}

function whatsappHref(phone) {
  return `https://wa.me/${stegaClean(phone).replace(/\D/g, '')}`
}

function ExternalLink({ href, children, newWindowLabel }) {
  return (
    <a
      href={stegaClean(href)}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-2 hover:no-underline"
    >
      {children}
      <span className="sr-only"> {newWindowLabel}</span>
    </a>
  )
}

function Contact({ contact, copy }) {
  const { name, address, mapUrl, email, phone, whatsapp, instagramUrl } =
    contact

  return (
    <div>
      {name && <h3 className="mb-2 font-semibold">{name}</h3>}
      {address && <p className="mb-2">{address}</p>}
      <ul className="space-y-1">
        {mapUrl && (
          <li>
            <ExternalLink href={mapUrl} newWindowLabel={copy.opensNewWindow}>
              {copy.directions}
            </ExternalLink>
          </li>
        )}
        {email && (
          <li>
            <a
              href={`mailto:${stegaClean(email)}`}
              className="underline underline-offset-2 hover:no-underline"
            >
              {email}
            </a>
          </li>
        )}
        {phone && (
          <li>
            <a
              href={phoneHref(phone)}
              className="underline underline-offset-2 hover:no-underline"
            >
              {phone}
            </a>
            {whatsapp && (
              <>
                {' · '}
                <ExternalLink
                  href={whatsappHref(phone)}
                  newWindowLabel={copy.opensNewWindow}
                >
                  WhatsApp
                </ExternalLink>
              </>
            )}
          </li>
        )}
        {instagramUrl && (
          <li>
            <ExternalLink
              href={instagramUrl}
              newWindowLabel={copy.opensNewWindow}
            >
              Instagram
            </ExternalLink>
          </li>
        )}
      </ul>
    </div>
  )
}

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
                  <Contact key={contact._key} contact={contact} copy={copy} />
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
