import Link from 'next/link'
import Container from './container'

export default function Alert({ draftMode }) {
  if (!draftMode) return null

  return (
    <div className="border-b border-accent-7 bg-accent-7 text-white">
      <Container>
        <div className="py-2 text-center text-sm">
          Aquesta pàgina és una previsualització.{' '}
          <Link
            href="/api/exit-preview"
            className="underline transition-colors duration-200 hover:text-cyan"
          >
            Fes clic aquí
          </Link>{' '}
          per eixir del mode de previsualització.
        </div>
      </Container>
    </div>
  )
}
