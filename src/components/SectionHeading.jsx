import useInView from '../hooks/useInView'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const [ref, inView] = useInView()
  const alignClasses = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'
  const eyebrowColor = theme === 'dark' ? 'text-gold-400' : 'text-gold-600'
  const titleColor = theme === 'dark' ? 'text-white' : 'text-navy-900'
  const descColor = theme === 'dark' ? 'text-navy-200' : 'text-navy-500'

  return (
    <div
      ref={ref}
      className={`flex flex-col gap-3 max-w-2xl transition-all duration-700 ease-out ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${alignClasses} ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] ${eyebrowColor} ${
            align === 'center' ? 'justify-center' : ''
          }`}
        >
          <span className="brand-tick" />
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter ${titleColor}`}>
        {title}
      </h2>
      {description && <p className={`text-base leading-relaxed ${descColor}`}>{description}</p>}
    </div>
  )
}
