import type { Place } from '../types'

interface PlaceCardProps {
  place: Place
  selected: boolean
  onClick: () => void
}

const PLACE_INFO: Record<Place, { emoji: string; name: string; subtitle: string; bg: string; border: string; accent: string }> = {
  'old-tea-hut': {
    emoji: '🍵',
    name: 'Old Tea Hut',
    subtitle: 'Kopi · Teh · Local Favs',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    accent: 'bg-amber-600',
  },
  'ya-kun': {
    emoji: '🍞',
    name: 'Ya Kun',
    subtitle: 'Kaya Toast · Kopi · Teh',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    accent: 'bg-orange-600',
  },
  'huggs': {
    emoji: '☕',
    name: 'Huggs Coffee',
    subtitle: 'Specialty · Latte · Cold Brew',
    bg: 'bg-stone-50',
    border: 'border-stone-200',
    accent: 'bg-kopi',
  },
}

export default function PlaceCard({ place, selected, onClick }: PlaceCardProps) {
  const info = PLACE_INFO[place]

  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left p-4 rounded-2xl border-2 transition-all duration-200
        ${selected
          ? `${info.bg} ${info.border} shadow-card-hover scale-[1.02] ring-2 ring-kopi ring-offset-1`
          : `bg-white border-cream-dark hover:${info.bg} hover:${info.border} hover:shadow-card`
        }
      `}
    >
      <div className="flex items-center gap-4">
        <span className="text-4xl">{info.emoji}</span>
        <div className="flex-1">
          <p className="font-semibold text-espresso text-base">{info.name}</p>
          <p className="text-sm text-espresso/60 mt-0.5">{info.subtitle}</p>
        </div>
        {selected && (
          <div className="w-6 h-6 rounded-full bg-kopi flex items-center justify-center flex-shrink-0">
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
    </button>
  )
}
