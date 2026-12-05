// Section heading: lime marker above a serif title.
export default function SectionTitle({ children, className = '' }) {
  if (!children) return null

  return (
    <h2
      className={`heading-lg mb-8 before:mb-4 before:block before:h-1 before:w-7 before:bg-lime before:content-[''] ${className}`}
    >
      {children}
    </h2>
  )
}
