import { useRouter } from 'next/router'
import { getLocale, htmlLanguageTags } from '../lib/i18n'

const dateFormatters = {
  ca: new Intl.DateTimeFormat(htmlLanguageTags.ca, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
  es: new Intl.DateTimeFormat(htmlLanguageTags.es, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
}

export default function FormattedDate({ dateString }) {
  const router = useRouter()
  const locale = getLocale(router.locale)
  const date = new Date(dateString)

  if (!dateString || Number.isNaN(date.getTime())) return null

  return (
    <time dateTime={dateString}>{dateFormatters[locale].format(date)}</time>
  )
}
