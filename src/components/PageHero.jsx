import Container from './Container'
import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, description, image, imageAlt }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 pb-20 pt-28 sm:pt-32">
      {image && (
        <>
          <div className="duotone-navy-gold absolute inset-0">
            <img src={image} alt={imageAlt || ''} className="h-full w-full object-cover opacity-45" />
          </div>
          <div className="absolute inset-0 bg-linear-to-t from-navy-900 via-navy-900/85 to-navy-900/55" />
        </>
      )}
      <Container className="relative">
        <Reveal className="flex flex-col gap-5">
          {eyebrow && (
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              <span className="brand-tick" />
              {eyebrow}
            </span>
          )}
          <h1 className="max-w-2xl text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter text-white">
            {title}
          </h1>
          {description && (
            <p className="max-w-xl text-base leading-relaxed text-navy-200">{description}</p>
          )}
        </Reveal>
      </Container>
    </section>
  )
}
