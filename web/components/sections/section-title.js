// Heading shared by home page sections. Visual styling is revisited in roadmap
// step 4; keep it in this one place.
export default function SectionTitle({ children, className = '' }) {
  if (!children) return null

  return (
    <h2
      className={`mb-4 text-4xl font-semibold leading-tight tracking-tight underline md:text-5xl ${className}`}
    >
      {children}
    </h2>
  )
}
