import Link from 'next/link'

export default function Header({ title = 'Centro educativo' }) {
  return (
    <div className="mb-20 mt-8 text-2xl font-bold leading-tight tracking-tight md:text-4xl md:tracking-tighter">
      <Link href="/" className="hover:underline">
        {title || 'Centro educativo'}
      </Link>
      .
    </div>
  )
}
