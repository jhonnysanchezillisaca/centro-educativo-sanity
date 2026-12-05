import { stegaClean } from '@sanity/client/stega'
import { useRouter } from 'next/router'
import Container from './container'
import HeroImage from './hero-image'
import { getLocale, getUiCopy } from '../lib/i18n'

// Home page hero: subtitle as eyebrow and the title on their own full-width
// lines; below them the site description (lead) next to the contact buttons
// from the first contact in "Configuració del web"; then the image, aligned
// with the page edges.
export default function Intro({ title, subtitle, lead, mainImage, contact }) {
  const copy = getUiCopy(getLocale(useRouter().locale))
  const whatsapp =
    contact?.whatsapp && contact.phone
      ? `https://wa.me/${stegaClean(contact.phone).replace(/\D/g, '')}`
      : null
  const map = contact?.mapUrl ? stegaClean(contact.mapUrl) : null

  return (
    <section>
      <Container className="pt-10 pb-10 md:pt-16 md:pb-12">
        {subtitle && (
          <p className="mb-4 text-lg font-semibold text-teal">{subtitle}</p>
        )}
        <h1 className="heading-xl max-w-5xl">{title}</h1>
        {(lead || whatsapp || map) && (
          <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:items-end md:gap-16">
            {lead && <p className="max-w-3xl text-[1.375rem]">{lead}</p>}
            {(whatsapp || map) && (
              <p className="flex flex-wrap gap-3 md:flex-col md:items-start">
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
        )}
      </Container>
      <Container>
        <HeroImage image={mainImage} title={title} />
      </Container>
    </section>
  )
}
