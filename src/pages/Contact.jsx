import { useState } from 'react'
import { Send, CheckCircle2, LocateFixed } from 'lucide-react'
import Container from '../components/Container'
import PageHero from '../components/PageHero'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import { company, productionCapacityOptions, productFocusOptions } from '../data/content'
import usePageTitle from '../hooks/usePageTitle'

const fieldClasses =
  'w-full rounded-sm border border-cream-200 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors duration-150 placeholder:text-navy-300 focus:border-navy-500'

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-navy-700">{label}</span>
      {children}
    </label>
  )
}

export default function Contact() {
  usePageTitle('Contact Us')
  const [submitted, setSubmitted] = useState(false)
  const [geoValue, setGeoValue] = useState('')
  const [geoStatus, setGeoStatus] = useState('idle')
  const [productFocus, setProductFocus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  function handleDetectLocation() {
    if (!navigator.geolocation) {
      setGeoStatus('error')
      return
    }
    setGeoStatus('loading')
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setGeoValue(`${latitude.toFixed(5)}, ${longitude.toFixed(5)}`)
        setGeoStatus('success')
      },
      () => setGeoStatus('error'),
      { timeout: 10000 },
    )
  }

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Request a Revenue Diagnostic Session"
        description="Tell us about your production capacity and product focus — we'll come back with where the revenue is being left on the table."
      />

      <section className="bg-cream-50 py-24">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="flex flex-col gap-8">
            <div>
              <h2 className="text-xl font-semibold text-navy-900">Direct Contact</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-500">
                Prefer to reach out directly? Use the details below and we'll respond within one
                business day.
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <Icon name="MapPin" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <span className="text-sm text-navy-600">{company.location}</span>
              </div>
              <a
                href={`mailto:${company.email}`}
                className="flex items-start gap-3 text-sm text-navy-600 transition-colors duration-150 hover:text-navy-900"
              >
                <Icon name="Mail" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <span>{company.email}</span>
              </a>
              <a
                href={`tel:${company.phone}`}
                className="flex items-start gap-3 text-sm text-navy-600 transition-colors duration-150 hover:text-navy-900"
              >
                <Icon name="Phone" className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <span>{company.phone}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={150} className="rounded-sm border border-cream-200 bg-white p-8 sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-start gap-3 py-12">
                <CheckCircle2 className="h-8 w-8 text-gold-600" strokeWidth={1.5} />
                <h3 className="text-lg font-semibold text-navy-900">Inquiry received.</h3>
                <p className="text-sm leading-relaxed text-navy-500">
                  Thank you for reaching out. Our team will review your details and get back to
                  you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field label="Full Name">
                    <input type="text" name="name" required className={fieldClasses} />
                  </Field>
                  <Field label="Company Name">
                    <input type="text" name="company" required className={fieldClasses} />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field label="Factory Location">
                    <input type="text" name="factoryLocation" required className={fieldClasses} />
                  </Field>
                  <Field label="Geolocation">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        name="geolocation"
                        value={geoValue}
                        onChange={(event) => setGeoValue(event.target.value)}
                        placeholder="Latitude, longitude"
                        className={fieldClasses}
                      />
                      <button
                        type="button"
                        onClick={handleDetectLocation}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-cream-200 px-3 text-sm font-medium text-navy-700 transition-colors duration-150 hover:border-navy-500"
                      >
                        <LocateFixed className="h-4 w-4" strokeWidth={2} />
                        {geoStatus === 'loading' ? 'Detecting…' : 'Detect'}
                      </button>
                    </div>
                    {geoStatus === 'error' && (
                      <span className="text-xs text-gold-600">
                        Couldn't detect your location — enter it manually or allow location
                        access.
                      </span>
                    )}
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field label="Email">
                    <input type="email" name="email" required className={fieldClasses} />
                  </Field>
                  <Field label="Phone">
                    <input type="tel" name="phone" className={fieldClasses} />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <Field label="Current Production Capacity">
                    <select name="capacity" required defaultValue="" className={fieldClasses}>
                      <option value="" disabled>
                        Select capacity
                      </option>
                      {productionCapacityOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Core Product Focus">
                    <select
                      name="productFocus"
                      required
                      value={productFocus}
                      onChange={(event) => setProductFocus(event.target.value)}
                      className={fieldClasses}
                    >
                      <option value="" disabled>
                        Select product focus
                      </option>
                      {productFocusOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                  </Field>
                </div>

                {productFocus === 'Other' && (
                  <Field label="Product Name">
                    <input
                      type="text"
                      name="otherProductFocus"
                      required
                      placeholder="Tell us which product you'd like to consult on"
                      className={fieldClasses}
                    />
                  </Field>
                )}

                <Field label="Product Details">
                  <textarea
                    name="productDetails"
                    rows={3}
                    className={fieldClasses}
                    placeholder="Describe your specific product, specifications, or requirements"
                  />
                </Field>

                <Field label="Additional Details">
                  <textarea
                    name="message"
                    rows={4}
                    className={fieldClasses}
                    placeholder="Anything else we should know before the diagnostic session?"
                  />
                </Field>

                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-gold-400 px-6 py-3 text-sm font-semibold tracking-wide text-navy-900 transition-colors duration-150 hover:bg-gold-300"
                >
                  Request a Revenue Diagnostic Session
                  <Send className="h-4 w-4" strokeWidth={2} />
                </button>
              </form>
            )}
          </Reveal>
        </Container>
      </section>
    </>
  )
}
