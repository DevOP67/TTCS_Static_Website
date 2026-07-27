import Container from '../components/Container'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import { aboutPillars } from '../data/content'
import usePageTitle from '../hooks/usePageTitle'

export default function About() {
  usePageTitle('About Us')

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Functioning and Operating in Bangalore. Connecting Globally."
        description="The TTCS narrative — merging Bangalore's startup speed with heavy industrial scaling experience."
      />

      <section className="bg-cream-50 py-24">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="text-lg leading-relaxed text-navy-600">
              TTCS is a new-age startup with deep industrial roots. Located in the technology and
              manufacturing hub of Bangalore, we realized that while the IT sector has endless
              growth partners, the heavy-duty manufacturing sector was left relying on outdated
              sales cycles.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-navy-600">
              Our mission is to turn regional production powerhouses into national market leaders
              by deploying elite, data-driven revenue operations — built specifically for
              manufacturers of structural leno mesh bags, high tenacity reinforcement yarn, and
              fiber-reinforced plastic (FRP).
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-cream-50 pb-24">
        <Container className="flex flex-col gap-12">
          <SectionHeading
            eyebrow="Why TTCS"
            title="What Sets Our Approach Apart"
            align="left"
          />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {aboutPillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 100} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-sm border border-cream-200 bg-white p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-gold-100">
                    <Icon name={pillar.icon} className="h-5 w-5 text-navy-800" />
                  </div>
                  <h3 className="text-lg font-semibold text-navy-900">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-navy-500">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Ready to Build Your Revenue Engine?"
        description="Let's talk about where your manufacturing unit stands today, and what a dedicated scaling framework could unlock."
      />
    </>
  )
}
