import Container from '../components/Container'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import { framework } from '../data/content'
import usePageTitle from '../hooks/usePageTitle'

export default function Services() {
  usePageTitle('Services')

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="The TTCS Revenue Framework"
        description="We do not just provide generic advisory services; we design and implement the complete pipeline required to drive revenue output."
      />

      <section className="bg-cream-50 py-24">
        <Container className="flex flex-col divide-y divide-cream-200">
          {framework.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 80}
              className="grid grid-cols-1 gap-6 py-12 first:pt-0 last:pb-0 sm:grid-cols-[auto_1fr] sm:gap-10"
            >
              <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-6">
                <span className="text-sm font-semibold text-navy-300">
                  0{index + 1}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-gold-100">
                  <Icon name={item.icon} className="h-6 w-6 text-navy-800" />
                </div>
              </div>
              <div className="max-w-xl">
                <h2 className="text-2xl font-semibold text-navy-900">{item.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-navy-500">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <CTASection />
    </>
  )
}
