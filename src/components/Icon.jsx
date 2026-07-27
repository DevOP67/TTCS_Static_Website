import {
  Package,
  Cable,
  Building2,
  Target,
  Handshake,
  MapPinned,
  ShieldCheck,
  Factory,
  Zap,
  MapPin,
  Mail,
  Phone,
  Send,
} from 'lucide-react'

const registry = {
  Package,
  Cable,
  Building2,
  Target,
  Handshake,
  MapPinned,
  ShieldCheck,
  Factory,
  Zap,
  MapPin,
  Mail,
  Phone,
  Send,
}

export default function Icon({ name, className = '', strokeWidth = 1.5 }) {
  const Cmp = registry[name]
  if (!Cmp) return null
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}
