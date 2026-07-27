import SectionHeading from './SectionHeading'
import Icon from './Icon'
import Reveal from './Reveal'
import { trustSignals } from '../data/content'

export default function TrustSignals({ productName }) {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeading
        eyebrow="Why TTCS"
        title="Built For This Product Line"
        description={`Here's what backs the framework behind ${productName} — not customer quotes, just how we actually work.`}
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {trustSignals.map((signal, index) => (
          <Reveal key={signal.title} delay={index * 100} className="h-full">
            <div className="flex h-full flex-col gap-4 rounded-sm border border-cream-200 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-gold-100">
                <Icon name={signal.icon} className="h-5 w-5 text-navy-800" />
              </div>
              <h3 className="text-base font-semibold text-navy-900">{signal.title}</h3>
              <p className="text-sm leading-relaxed text-navy-500">{signal.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
