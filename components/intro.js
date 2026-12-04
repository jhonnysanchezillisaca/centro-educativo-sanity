import CoverImage from './cover-image'

export default function Intro({ title, subtitle, mainImage }) {
  return (
    <section>
      <div className="mb-16 mt-8 flex flex-col items-center md:mb-12 md:flex-row md:justify-between">
        <h1 className="text-center text-7xl font-bold leading-tight tracking-tighter md:pr-8 md:text-left md:text-8xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-center text-lg md:pl-8 md:text-left">
            {subtitle}
          </p>
        )}
      </div>
      <div className="mb-8 md:mb-16">
        <CoverImage title={title} image={mainImage} preload fit="contain" />
      </div>
    </section>
  )
}
