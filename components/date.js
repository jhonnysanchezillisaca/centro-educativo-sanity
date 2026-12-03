export default function FormattedDate({ dateString }) {
  const date = new Date(dateString)

  if (!dateString || Number.isNaN(date.getTime())) return null

  return (
    <time dateTime={dateString}>
      {new Intl.DateTimeFormat('ca-ES', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(date)}
    </time>
  )
}
