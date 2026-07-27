import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Container from '../components/Container'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ProductCard from '../components/ProductCard'
import FrameworkCard from '../components/FrameworkCard'
import CTASection from '../components/CTASection'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import { Mark } from '../components/Logo'
import { products, framework, aboutPillars, industriesServed } from '../data/content'
import usePageTitle from '../hooks/usePageTitle'

export default function Home() {
  usePageTitle('Home')

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900">
        <div className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 opacity-[0.14] lg:right-8 lg:block xl:right-16 2xl:right-24">
          <Mark size={420} />
        </div>
        <Container className="relative py-28 sm:py-36">
          <Reveal className="flex flex-col gap-8">
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              <span className="brand-tick" />
              Revenue Scaling Partner &middot; Bangalore
            </span>
            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tighter text-white sm:text-5xl lg:text-6xl">
              We Scale Revenue for India&rsquo;s Industrial Backbone.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-navy-200">
              TTCS is a Bangalore-based revenue scaling partner built exclusively for manufacturers
              of specialized polymer textiles, industrial yarns, and fiber-reinforced composites
              across the South Region.
            </p>
            <div>
              <Button to="/contact" variant="primary">
                Request a Revenue Diagnostic Session
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream-50 py-24">
        <Container>
          <Reveal>
            <blockquote className="mx-auto max-w-3xl border-l-2 border-gold-400 pl-6 text-xl italic leading-relaxed text-navy-700 sm:text-2xl sm:pl-8">
              &ldquo;Most generic marketing agencies don&rsquo;t understand industrial
              manufacturing. We do. We deploy dedicated sales frameworks, supply chain
              optimization, and market-entry strategies tailored specifically to multiple core
              sectors.&rdquo;
            </blockquote>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream-50 pb-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Products"
            title="Three Core Product Lines"
            description="Dedicated go-to-market frameworks for the manufacturers we work with — not a generic playbook stretched across categories."
          />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.id} delay={index * 100} className="h-full">
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream-50 pb-24">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="The TTCS Framework"
              title="How We Operate"
              description="We do not just provide generic advisory services; we design and implement the complete pipeline required to drive revenue output."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-gold-600"
            >
              <span className="link-underline">View full framework</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {framework.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <FrameworkCard item={item} />
              </Reveal>
            ))}
          </div>
          <Reveal className="flex flex-col gap-4 border-t border-cream-200 pt-10 sm:flex-row sm:items-center sm:gap-6">
            <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              Built For These Sectors
            </span>
            <div className="flex flex-wrap gap-2.5">
              {industriesServed.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-cream-200 bg-white px-4 py-1.5 text-sm text-navy-700"
                >
                  {sector}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream-50 pb-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal className="flex flex-col gap-6">
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
              <span className="brand-tick" />
              About TTCS
            </span>
            <h2 className="text-3xl font-bold tracking-tighter text-navy-900 sm:text-4xl lg:text-5xl">
              Functioning and Operating in Bangalore. Connecting Globally.
            </h2>
            <p className="text-base leading-relaxed text-navy-500">
              TTCS is a new-age startup with deep industrial roots. While the IT sector has
              endless growth partners, the heavy-duty manufacturing sector was left relying on
              outdated sales cycles. Our mission is to turn regional production powerhouses into
              national market leaders by deploying elite, data-driven revenue operations.
            </p>
            <Link
              to="/about"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-gold-600"
            >
              <span className="link-underline">Learn more about TTCS</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:grid-cols-1">
            {aboutPillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 100} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-sm border border-cream-200 bg-white p-6">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-gold-100">
                    <Icon name={pillar.icon} className="h-5 w-5 text-navy-800" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-navy-900">{pillar.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-500">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  )
}
