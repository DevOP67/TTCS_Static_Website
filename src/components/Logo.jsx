const GOLD = '#ddb864'
const NAVY_RING = '#24406b'
const NAVY_TEXT = '#1e3660'

export function Mark({ size = 44, className = '' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="ttcs-stripes"
          patternUnits="userSpaceOnUse"
          width="8"
          height="8"
          patternTransform="rotate(45)"
        >
          <rect width="8" height="8" fill={GOLD} />
          <rect width="4" height="8" fill={NAVY_RING} />
        </pattern>
      </defs>

      <rect
        x="12"
        y="12"
        width="76"
        height="76"
        rx="12"
        transform="rotate(45 50 50)"
        fill="url(#ttcs-stripes)"
        stroke={GOLD}
        strokeWidth="2"
      />
      <rect
        x="25"
        y="25"
        width="50"
        height="50"
        rx="9"
        transform="rotate(45 50 50)"
        fill={GOLD}
      />
      <text
        x="51"
        y="65"
        textAnchor="middle"
        fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
        fontWeight="700"
        fontSize="38"
        fill={NAVY_RING}
        opacity="0.35"
      >
        T
      </text>
      <text
        x="50"
        y="63"
        textAnchor="middle"
        fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
        fontWeight="700"
        fontSize="38"
        fill={NAVY_TEXT}
      >
        T
      </text>
    </svg>
  )
}

export default function Logo({ variant = 'inline', theme = 'light', markSize, className = '' }) {
  const isDarkSurface = theme === 'dark'
  const wordColor = isDarkSurface ? 'text-gold-300' : 'text-navy-900'
  const taglineColor = isDarkSurface ? 'text-gold-400/80' : 'text-navy-500'

  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <Mark size={markSize ?? 72} />
        <div className={`mt-4 font-bold tracking-[0.28em] text-3xl ${wordColor}`}>
          TTCS
        </div>
        <div className={`mt-1 text-xs font-medium tracking-[0.35em] ${taglineColor}`}>
          TRUST THE BEST
        </div>
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Mark size={markSize ?? 46} />
      <div className="leading-tight">
        <div className={`font-bold tracking-[0.2em] text-xl ${wordColor}`}>TTCS</div>
        <div className={`text-[11px] font-medium tracking-[0.3em] ${taglineColor}`}>
          TRUST THE BEST
        </div>
      </div>
    </div>
  )
}
