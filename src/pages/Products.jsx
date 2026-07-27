import Container from '../components/Container'
import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import CTASection from '../components/CTASection'
import Reveal from '../components/Reveal'
import { products } from '../data/content'
import usePageTitle from '../hooks/usePageTitle'

export default function Products() {
  usePageTitle('Products')

  return (
    <>
      <PageHero
        eyebrow="Products"
        title="What We Help You Scale"
        description="Three specialized product lines, each with a dedicated go-to-market framework — not a generic industrial template stretched across categories."
      />

      <section className="bg-cream-50 py-24">
        <Container className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 100} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </Container>
      </section>

      <CTASection
        title="See Where Your Product Fits"
        description="Every framework we run is built around your product line, not a generic industrial template."
      />
    </>
  )
}
