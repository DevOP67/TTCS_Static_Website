import Button from './Button'
import Container from './Container'
import Reveal from './Reveal'

export default function CTASection({
  title = 'Request a Revenue Diagnostic Session',
  description = "Tell us where your production and distribution stand today. We'll map where the revenue is being left on the table.",
}) {
  return (
    <section className="bg-navy-900 py-20">
      <Container>
        <Reveal className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-xl text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tighter text-white">
            {title}
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-navy-200">{description}</p>
          <Button to="/contact" variant="primary" className="mt-2">
            Request a Revenue Diagnostic Session
          </Button>
        </Reveal>
      </Container>
    </section>
  )
}
