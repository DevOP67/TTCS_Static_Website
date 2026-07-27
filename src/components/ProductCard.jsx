import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-sm border border-cream-200 bg-white transition-all duration-150 hover:-translate-y-0.5 hover:border-gold-400"
    >
      <div className="relative h-48 w-full overflow-hidden bg-navy-100">
        <div className="duotone-navy-gold absolute inset-0">
          <img
            src={product.images[0].src}
            alt={product.images[0].alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy-900/60 via-navy-900/10 to-transparent" />
        <div className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-sm bg-gold-100">
          <Icon name={product.icon} className="h-5 w-5 text-navy-800" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-5 p-8">
        <div>
          <h3 className="text-lg font-semibold text-navy-900">{product.shortTitle}</h3>
          <p className="mt-2 text-sm leading-relaxed text-navy-500">{product.homeSummary}</p>
          {product.industriesUsed && (
            <div className="mt-3 border-t border-cream-200 pt-3">
              <span className="text-xs font-semibold uppercase tracking-wide text-gold-600">
                Where it&rsquo;s used
              </span>
              <ul className="mt-1.5 flex flex-col gap-1">
                {product.industriesUsed.map((point) => (
                  <li key={point} className="flex gap-2 text-xs leading-relaxed text-navy-400">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-gold-600">
          <span className="link-underline">Explore product</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
            strokeWidth={2}
          />
        </span>
      </div>
    </Link>
  )
}
