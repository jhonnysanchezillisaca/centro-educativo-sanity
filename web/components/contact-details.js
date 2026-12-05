import { stegaClean } from '@sanity/client/stega'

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
      className="text-teal underline decoration-1 underline-offset-4 hover:decoration-lime hover:decoration-2"
    >
      {children}
      <span className="sr-only"> {newWindowLabel}</span>
    </a>
  )
}

/** One `contact` object from siteSettings (footer and contact sections). */
export default function ContactDetails({ contact, copy }) {
  const { name, address, mapUrl, email, phone, whatsapp, instagramUrl } =
    contact

  return (
    <div>
      {name && (
        <h3 className="mb-2 font-serif text-xl font-semibold leading-snug">
          {name}
        </h3>
      )}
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
              className="text-teal underline decoration-1 underline-offset-4 hover:decoration-lime hover:decoration-2"
            >
              {email}
            </a>
          </li>
        )}
        {phone && (
          <li>
            <a
              href={phoneHref(phone)}
              className="text-teal underline decoration-1 underline-offset-4 hover:decoration-lime hover:decoration-2"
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
