import Icon from './Icon'

export default function FrameworkCard({ item }) {
  return (
    <div className="flex flex-col gap-4 border-t border-cream-200 pt-6">
      <Icon name={item.icon} className="h-6 w-6 text-gold-600" />
      <h3 className="text-lg font-semibold text-navy-900">{item.title}</h3>
      <p className="text-sm leading-relaxed text-navy-500">{item.description}</p>
    </div>
  )
}
