import { Link } from 'react-router-dom'
import Logo from './Logo'
import Container from './Container'
import Icon from './Icon'
import { nav, products, company } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950">
      <div className="stripe-divider h-1 w-full" />
      <Container className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-1">
          <Logo variant="inline" theme="dark" />
          <p className="max-w-xs text-sm leading-relaxed text-navy-300">
            A Bangalore-based revenue scaling partner for manufacturers of specialized polymer
            textiles, industrial yarns, and fiber-reinforced composites.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Quick Links
          </span>
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm text-navy-300 transition-colors duration-150 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Products
          </span>
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="text-sm text-navy-300 transition-colors duration-150 hover:text-white"
            >
              {product.shortTitle}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Contact
          </span>
          <div className="flex items-start gap-2 text-sm text-navy-300">
            <Icon name="MapPin" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
            <span>{company.location}</span>
          </div>
          <a
            href={`mailto:${company.email}`}
            className="flex items-center gap-2 text-sm text-navy-300 transition-colors duration-150 hover:text-white"
          >
            <Icon name="Mail" className="h-4 w-4 shrink-0 text-gold-400" />
            <span>{company.email}</span>
          </a>
          <a
            href={`tel:${company.phone}`}
            className="flex items-center gap-2 text-sm text-navy-300 transition-colors duration-150 hover:text-white"
          >
            <Icon name="Phone" className="h-4 w-4 shrink-0 text-gold-400" />
            <span>{company.phone}</span>
          </a>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center gap-2 py-6 text-xs text-navy-400 sm:flex-row sm:justify-between">
          <span>
            © {year} {company.name}. All rights reserved.
          </span>
          <span className="tracking-[0.2em] uppercase text-navy-500">{company.tagline}</span>
        </Container>
      </div>
    </footer>
  )
}
