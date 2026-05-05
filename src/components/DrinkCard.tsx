import type { MenuItem } from '../types'

interface DrinkCardProps {
  item: MenuItem
  selected: boolean
  onClick: () => void
}

export default function DrinkCard({ item, selected, onClick }: DrinkCardProps) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left px-4 py-3 rounded-xl border transition-all duration-150
        ${selected
          ? 'bg-cream border-kopi shadow-sm ring-2 ring-kopi ring-offset-1'
          : 'bg-white border-cream-dark hover:bg-cream/50 hover:border-kopi/40'
        }
      `}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className={`font-medium text-sm truncate ${selected ? 'text-espresso' : 'text-espresso'}`}>
            {item.name}
          </p>
          {item.priceLarge && (
            <p className="text-xs text-espresso/50 mt-0.5">
              Regular / Large
            </p>
          )}
        </div>
        <div className="flex flex-col items-end flex-shrink-0">
          <p className={`font-semibold text-sm ${selected ? 'text-kopi' : 'text-kopi'}`}>
            ${item.priceRegular.toFixed(2)}
          </p>
          {item.priceLarge && (
            <p className="text-xs text-espresso/50">/ ${item.priceLarge.toFixed(2)}</p>
          )}
        </div>
      </div>
    </button>
  )
}
