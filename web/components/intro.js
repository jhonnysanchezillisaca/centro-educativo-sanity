import { stegaClean } from '@sanity/client/stega'
import { useRouter } from 'next/router'
import Container from './container'
import HeroImage from './hero-image'
import { getLocale, getUiCopy } from '../lib/i18n'

// Home page hero: subtitle as eyebrow, title, the site description as lead,
// and contact buttons from the first contact in "Configuració del web".
export default function Intro({ title, subtitle, lead, mainImage, contact }) {
  const copy = getUiCopy(getLocale(useRouter().locale))
  const whatsapp =
    contact?.whatsapp && contact.phone
      ? `https://wa.me/${stegaClean(contact.phone).replace(/\D/g, '')}`
      : null
  const map = contact?.mapUrl ? stegaClean(contact.mapUrl) : null

  return (
    <section>
      <Container className="grid gap-x-16 gap-y-6 pt-12 pb-10 md:grid-cols-[1.3fr_1fr] md:items-end md:pt-16">
        <div>
          {subtitle && (
            <p className="mb-4 font-semibold text-teal">{subtitle}</p>
          )}
          <h1 className="heading-xl">{title}</h1>
        </div>
        <div className="space-y-6">
          {lead && <p className="text-xl">{lead}</p>}
          {(whatsapp || map) && (
            <p className="flex flex-wrap gap-3">
              {whatsapp && (
                <a
                  className="btn btn-primary"
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {copy.writeWhatsapp}
                </a>
              )}
              {map && (
                <a
                  className="btn"
                  href={map}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {contact.address
                    ? `${contact.address} · ${copy.directions}`
                    : copy.directions}
                </a>
              )}
            </p>
          )}
        </div>
      </Container>
      <div className="mx-auto w-[min(100%-2.5rem,90rem)]">
        <HeroImage image={mainImage} title={title} />
      </div>
    </section>
  )
}
