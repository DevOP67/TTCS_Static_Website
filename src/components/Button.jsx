import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-gold-400 text-navy-900 hover:bg-gold-300',
  outline: 'border border-navy-200 text-navy-900 hover:border-navy-400 hover:bg-cream-100',
  outlineOnDark: 'border border-white/30 text-white hover:bg-white/10',
}

export default function Button({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  children,
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-150 ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
