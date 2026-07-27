import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const AUTO_SLIDE_INTERVAL = 2000

export default function ImageCarousel({ images, className = '' }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = images.length

  const goTo = (next) => setIndex(((next % count) + count) % count)
  const prev = () => goTo(index - 1)
  const next = () => goTo(index + 1)

  const timerRef = useRef(null)
  useEffect(() => {
    if (paused || count <= 1) return
    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % count)
    }, AUTO_SLIDE_INTERVAL)
    return () => clearInterval(timerRef.current)
  }, [paused, count])

  return (
    <div
      className={`group relative overflow-hidden rounded-sm shadow-md ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((image, i) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            className="h-full w-full shrink-0 object-cover"
          />
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-navy-900/50 text-white opacity-0 transition-opacity duration-150 hover:bg-navy-900/70 group-hover:opacity-100"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next image"
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-navy-900/50 text-white opacity-0 transition-opacity duration-150 hover:bg-navy-900/70 group-hover:opacity-100"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2} />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((image, i) => (
              <button
                key={image.src}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-150 ${
                  i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
