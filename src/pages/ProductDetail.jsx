import { Navigate, Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '../components/Container'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import TrustSignals from '../components/TrustSignals'
import ImageCarousel from '../components/ImageCarousel'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import { products } from '../data/content'
import usePageTitle from '../hooks/usePageTitle'

export default function ProductDetail() {
  const { slug } = useParams()
  const product = products.find((p) => p.id === slug)
  const otherProducts = product ? products.filter((p) => p.id !== slug) : []

  usePageTitle(product ? product.shortTitle : 'Product')

  if (!product) {
    return <Navigate to="/products" replace />
  }

  return (
    <>
      <PageHero
        eyebrow={product.shortTitle}
        title={product.pageTitle}
        description={product.homeSummary}
        image={product.heroImage.src}
        imageAlt={product.heroImage.alt}
      />

      <section className="bg-cream-50 py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="order-2 lg:order-1">
            <ImageCarousel images={product.images} className="aspect-4/3" />
          </Reveal>
          <Reveal delay={150} className="order-1 lg:order-2">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-gold-100">
                <Icon name={product.icon} className="h-6 w-6 text-navy-800" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                {product.shortTitle}
              </span>
            </div>
            <ul className="mt-6 flex flex-col gap-4">
              {product.industriesUsed.map((point) => (
                <li key={point} className="flex gap-3 text-base leading-relaxed text-navy-600">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-cream-200 bg-cream-50 pb-24">
        <Container className="max-w-3xl">
          <TrustSignals productName={product.shortTitle} />
        </Container>
      </section>

      {otherProducts.length > 0 && (
        <section className="border-t border-cream-200 bg-cream-50 pb-24">
          <Container className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Other Products
            </span>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              {otherProducts.map((p, index) => (
                <Reveal key={p.id} delay={index * 100} className="flex-1">
                  <Link
                    to={`/products/${p.id}`}
                    className="group flex items-center justify-between rounded-sm border border-cream-200 bg-white px-5 py-4 text-sm font-medium text-navy-700 transition-colors duration-150 hover:border-gold-400"
                  >
                    {p.shortTitle}
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-gold-600 transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection />
    </>
  )
}
