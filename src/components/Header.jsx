import { useEffect, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import Button from './Button'
import Container from './Container'
import { nav, products } from '../data/content'

function DesktopNavItem({ item }) {
  if (item.to !== '/products') {
    return (
      <NavLink
        to={item.to}
        className={({ isActive }) =>
          `text-sm font-medium tracking-wide transition-colors duration-150 ${
            isActive ? 'text-navy-900' : 'text-navy-400 hover:text-navy-700'
          }`
        }
      >
        {item.label}
      </NavLink>
    )
  }

  return (
    <div className="group relative">
      <NavLink
        to={item.to}
        className={({ isActive }) =>
          `flex items-center gap-1 text-sm font-medium tracking-wide transition-colors duration-150 ${
            isActive ? 'text-navy-900' : 'text-navy-400 hover:text-navy-700'
          }`
        }
      >
        {item.label}
        <ChevronDown className="h-3.5 w-3.5 transition-transform duration-150 group-hover:rotate-180" strokeWidth={2} />
      </NavLink>
      <div className="invisible absolute left-0 top-full w-64 pt-3 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
        <div className="flex flex-col gap-1 rounded-sm border border-cream-200 bg-white p-2 shadow-lg">
          {products.map((product) => (
            <NavLink
              key={product.id}
              to={`/products/${product.id}`}
              className={({ isActive }) =>
                `rounded-sm px-3 py-2.5 text-sm transition-colors duration-150 ${
                  isActive ? 'bg-cream-100 text-navy-900' : 'text-navy-600 hover:bg-cream-100 hover:text-navy-900'
                }`
              }
            >
              {product.shortTitle}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  )
}

function MobileProductsItem() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between rounded-sm">
        <NavLink
          to="/products"
          className={({ isActive }) =>
            `flex-1 rounded-sm px-3 py-3 text-sm font-medium ${
              isActive ? 'text-navy-900' : 'text-navy-500'
            }`
          }
        >
          Products
        </NavLink>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="p-3 text-navy-500"
          aria-label={expanded ? 'Collapse products list' : 'Expand products list'}
          aria-expanded={expanded}
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-150 ${expanded ? 'rotate-180' : ''}`}
            strokeWidth={2}
          />
        </button>
      </div>
      {expanded && (
        <div className="ml-3 flex flex-col gap-1 border-l border-cream-200 py-1 pl-3">
          {products.map((product) => (
            <NavLink
              key={product.id}
              to={`/products/${product.id}`}
              className={({ isActive }) =>
                `rounded-sm px-3 py-2 text-sm ${isActive ? 'text-navy-900' : 'text-navy-500'}`
              }
            >
              {product.shortTitle}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location])

  return (
    <header className="sticky top-0 z-50 border-b border-cream-200 bg-white/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <NavLink to="/" className="shrink-0">
          <Logo variant="inline" theme="light" />
        </NavLink>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <DesktopNavItem key={item.to} item={item} />
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contact" variant="primary">
            Get in Touch
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-sm p-2 text-navy-900 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" strokeWidth={1.5} /> : <Menu className="h-6 w-6" strokeWidth={1.5} />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-cream-200 bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {nav.map((item) =>
              item.to === '/products' ? (
                <MobileProductsItem key={item.to} />
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-sm px-3 py-3 text-sm font-medium ${
                      isActive ? 'bg-cream-100 text-navy-900' : 'text-navy-500'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
            <Button to="/contact" variant="primary" className="mt-3 w-full">
              Get in Touch
            </Button>
          </Container>
        </div>
      )}
    </header>
  )
}
