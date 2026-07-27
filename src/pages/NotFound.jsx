import Button from '../components/Button'
import Container from '../components/Container'
import usePageTitle from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page Not Found')

  return (
    <section className="bg-cream-50 py-32">
      <Container className="flex flex-col items-center gap-6 text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
          404
        </span>
        <h1 className="text-3xl font-bold text-navy-900 sm:text-4xl">Page not found.</h1>
        <p className="max-w-md text-base leading-relaxed text-navy-500">
          The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
        </p>
        <Button to="/" variant="primary">
          Back to Home
        </Button>
      </Container>
    </section>
  )
}
