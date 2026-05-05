import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Copy, Check, Trash2, ClipboardList, ChevronDown } from 'lucide-react'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import { useOrders } from '../hooks/useOrders'
import { useMenu } from '../hooks/useMenu'
import { PLACE_LABELS, PLACE_EMOJIS, type Place, type Recurrence } from '../types'

const PLACES: Place[] = ['old-tea-hut', 'ya-kun', 'huggs']

const PLACE_STYLES: Record<Place, { header: string; badge: string }> = {
  'old-tea-hut': { header: 'bg-amber-50 border-amber-200', badge: 'bg-amber-100 text-amber-800' },
  'ya-kun':      { header: 'bg-orange-50 border-orange-200', badge: 'bg-orange-100 text-orange-800' },
  'huggs':       { header: 'bg-stone-100 border-stone-200',  badge: 'bg-stone-200 text-stone-800' },
}

interface QuickAddState {
  personName: string
  place: Place
  drinkId: string
  quantity: number
  recurrence: Recurrence
}

export default function Consolidated() {
  const { todaysOrders, orders, addOrder, deleteOrder, uniquePersons, isDemo } = useOrders()
  const { menu } = useMenu()

  const [copied, setCopied] = useState(false)
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState<QuickAddState>({
    personName: '',
    place: 'old-tea-hut',
    drinkId: '',
    quantity: 1,
    recurrence: 'once',
  })

  // drinks available for the selected place
  const placeMenu = useMemo(
    () => menu.filter(m => m.place === form.place && m.isAvailable),
    [menu, form.place]
  )

  const selectedDrink = placeMenu.find(m => m.id === form.drinkId)

  // Group today's orders by venue
  const byVenue = useMemo(() => {
    const map: Record<Place, typeof todaysOrders> = {
      'old-tea-hut': [],
      'ya-kun': [],
      'huggs': [],
    }
    todaysOrders.forEach(o => map[o.place].push(o))
    return map
  }, [todaysOrders])

  const totalItems = todaysOrders.reduce((s, o) => s + o.quantity, 0)
  const totalCost = todaysOrders.reduce((s, o) => s + o.totalPrice, 0)
  const activeVenues = PLACES.filter(p => byVenue[p].length > 0)

  async function handleQuickAdd() {
    if (!form.personName.trim() || !form.drinkId || !selectedDrink) {
      toast.error('Fill in name and drink first')
      return
    }
    setAdding(true)
    try {
      await addOrder({
        personName: form.personName.trim(),
        place: form.place,
        drinkId: form.drinkId,
        drinkName: selectedDrink.name,
        size: null,
        customizations: [],
        quantity: form.quantity,
        unitPrice: selectedDrink.priceRegular,
        totalPrice: selectedDrink.priceRegular * form.quantity,
        date: format(new Date(), 'yyyy-MM-dd'),
        recurrence: form.recurrence,
        isPaid: false,
        createdAt: new Date().toISOString(),
      })
      toast.success(`Added ${form.personName}'s order ☕`)
      // Reset name + drink but keep place
      setForm(prev => ({ ...prev, personName: '', drinkId: '', quantity: 1 }))
    } catch {
      toast.error('Failed to add order')
    } finally {
      setAdding(false)
    }
  }

  function copyVendorOrder() {
    if (todaysOrders.length === 0) {
      toast("No orders today yet!")
      return
    }
    const lines: string[] = [`☕ TRMG Coffee Order — ${format(new Date(), 'd MMM yyyy')}\n`]
    PLACES.forEach(place => {
      const placeOrders = byVenue[place]
      if (placeOrders.length === 0) return
      lines.push(`*${PLACE_EMOJIS[place]} ${PLACE_LABELS[place]}*`)
      placeOrders.forEach(o => {
        const extras = o.customizations.length ? ` (${o.customizations.join(', ')})` : ''
        const size = o.size ? ` [${o.size}]` : ''
        lines.push(`• ${o.personName}: ${o.drinkName}${size}${extras} ×${o.quantity}`)
      })
      const sub = placeOrders.reduce((s, o) => s + o.totalPrice, 0)
      lines.push(`Subtotal: $${sub.toFixed(2)}\n`)
    })
    lines.push(`*Total: $${totalCost.toFixed(2)} for ${totalItems} drink${totalItems !== 1 ? 's' : ''}*`)
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopied(true)
      toast.success('Order copied to clipboard!')
      setTimeout(() => setCopied(false), 2500)
    })
  }

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-espresso text-2xl">Today's Orders ☕</h1>
          <p className="text-espresso/50 text-sm mt-0.5">{format(new Date(), 'EEEE, d MMM yyyy')}</p>
        </div>
        <button
          onClick={copyVendorOrder}
          className={`flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all flex-shrink-0 ${
            copied
              ? 'bg-sage text-white'
              : 'bg-espresso text-cream hover:bg-kopi'
          }`}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? 'Copied!' : 'Copy Order'}
        </button>
      </div>

      {/* Stats strip */}
      {todaysOrders.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white rounded-2xl p-3 shadow-card border border-cream text-center">
            <p className="text-xl font-display font-bold text-kopi">{totalItems}</p>
            <p className="text-[10px] text-espresso/40 font-medium uppercase tracking-wide mt-0.5">Drinks</p>
          </div>
          <div className="bg-white rounded-2xl p-3 shadow-card border border-cream text-center">
            <p className="text-xl font-display font-bold text-kopi">${totalCost.toFixed(2)}</p>
            <p className="text-[10px] text-espresso/40 font-medium uppercase tracking-wide mt-0.5">Total</p>
          </div>
          <div className="bg-white rounded-2xl p-3 shadow-card border border-cream text-center">
            <p className="text-xl font-display font-bold text-kopi">{activeVenues.length}</p>
            <p className="text-[10px] text-espresso/40 font-medium uppercase tracking-wide mt-0.5">Venues</p>
          </div>
        </div>
      )}

      {/* Quick-add form */}
      <div className="bg-white rounded-2xl shadow-card border border-cream overflow-hidden">
        <div className="px-4 py-3 border-b border-cream bg-cream/30 flex items-center gap-2">
          <Plus size={16} className="text-kopi" />
          <span className="font-bold text-espresso text-sm">Quick Add Order</span>
        </div>
        <div className="p-4 space-y-3">
          {/* Person name */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wide text-espresso/40 mb-1.5 block">Who?</label>
            <div className="relative">
              <input
                type="text"
                value={form.personName}
                onChange={e => setForm(prev => ({ ...prev, personName: e.target.value }))}
                placeholder="Enter name…"
                list="person-suggestions"
                className="w-full border-2 border-cream-dark rounded-xl px-4 py-2.5 text-sm text-espresso font-medium focus:outline-none focus:border-kopi transition-colors"
              />
              <datalist id="person-suggestions">
                {uniquePersons.map(name => <option key={name} value={name} />)}
              </datalist>
            </div>
            {/* Recent name chips */}
            {uniquePersons.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {uniquePersons.slice(0, 6).map(name => (
                  <button
                    key={name}
                    onClick={() => setForm(prev => ({ ...prev, personName: name }))}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                      form.personName === name
                        ? 'bg-kopi text-cream border-kopi'
                        : 'bg-cream border-cream-dark text-espresso hover:border-kopi'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Venue picker */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wide text-espresso/40 mb-1.5 block">Where?</label>
            <div className="grid grid-cols-3 gap-1.5">
              {PLACES.map(place => (
                <button
                  key={place}
                  onClick={() => setForm(prev => ({ ...prev, place, drinkId: '' }))}
                  className={`py-2 rounded-xl border-2 text-xs font-semibold transition-all flex flex-col items-center gap-0.5 ${
                    form.place === place
                      ? 'bg-kopi text-cream border-kopi'
                      : 'bg-white border-cream-dark text-espresso hover:border-kopi'
                  }`}
                >
                  <span className="text-base">{PLACE_EMOJIS[place]}</span>
                  <span className="leading-tight text-center px-1 truncate w-full text-center">
                    {place === 'old-tea-hut' ? 'Old Tea Hut' : place === 'ya-kun' ? 'Ya Kun' : 'Huggs'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Drink picker */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wide text-espresso/40 mb-1.5 block">Drink?</label>
            <div className="relative">
              <select
                value={form.drinkId}
                onChange={e => setForm(prev => ({ ...prev, drinkId: e.target.value }))}
                className="w-full border-2 border-cream-dark rounded-xl px-4 py-2.5 text-sm text-espresso font-medium focus:outline-none focus:border-kopi transition-colors appearance-none bg-white cursor-pointer"
              >
                <option value="">Select a drink…</option>
                {[...new Set(placeMenu.map(m => m.category))].map(cat => (
                  <optgroup key={cat} label={cat}>
                    {placeMenu.filter(m => m.category === cat).map(m => (
                      <option key={m.id} value={m.id}>
                        {m.name} — ${m.priceRegular.toFixed(2)}
                        {m.priceLarge ? ` / $${m.priceLarge.toFixed(2)}` : ''}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <ChevronDown size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso/40 pointer-events-none" />
            </div>
          </div>

          {/* Quantity + recurrence row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wide text-espresso/40 mb-1.5 block">Qty</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setForm(prev => ({ ...prev, quantity: Math.max(1, prev.quantity - 1) }))}
                  className="w-9 h-9 rounded-xl bg-cream border-2 border-cream-dark flex items-center justify-center text-espresso font-bold text-lg hover:border-kopi transition-colors"
                >−</button>
                <span className="text-xl font-display font-bold text-espresso w-8 text-center">{form.quantity}</span>
                <button
                  onClick={() => setForm(prev => ({ ...prev, quantity: prev.quantity + 1 }))}
                  className="w-9 h-9 rounded-xl bg-kopi flex items-center justify-center text-cream font-bold text-lg hover:bg-kopi-dark transition-colors"
                >+</button>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wide text-espresso/40 mb-1.5 block">Recurring?</label>
              <div className="relative">
                <select
                  value={form.recurrence}
                  onChange={e => setForm(prev => ({ ...prev, recurrence: e.target.value as Recurrence }))}
                  className="w-full border-2 border-cream-dark rounded-xl px-3 py-2 text-xs text-espresso font-medium focus:outline-none focus:border-kopi transition-colors appearance-none bg-white cursor-pointer"
                >
                  <option value="once">Just today</option>
                  <option value="mon">Every Monday</option>
                  <option value="tue">Every Tuesday</option>
                  <option value="wed">Every Wednesday</option>
                  <option value="mon-wed">Mon–Wed</option>
                  <option value="daily">Daily (Mon–Fri)</option>
                </select>
                <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-espresso/40 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Price preview */}
          {selectedDrink && (
            <div className="flex items-center justify-between bg-parchment rounded-xl px-4 py-2.5">
              <span className="text-xs text-espresso/50 font-medium">Order total</span>
              <span className="font-display font-bold text-kopi">
                ${(selectedDrink.priceRegular * form.quantity).toFixed(2)}
              </span>
            </div>
          )}

          {/* Add button */}
          <button
            onClick={handleQuickAdd}
            disabled={adding || !form.personName.trim() || !form.drinkId}
            className="w-full py-3 rounded-xl bg-kopi text-cream font-semibold text-sm flex items-center justify-center gap-2 hover:bg-kopi-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus size={16} />
            {adding ? 'Adding…' : 'Add to Order'}
          </button>

          {/* Link to full wizard */}
          <p className="text-center text-xs text-espresso/40">
            Need customisations?{' '}
            <Link to="/order" className="text-kopi font-semibold hover:underline">
              Use the full order wizard →
            </Link>
          </p>
        </div>
      </div>

      {/* Consolidated order list */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-espresso text-lg flex items-center gap-2">
            <ClipboardList size={18} className="text-kopi" />
            Order List
          </h2>
          {todaysOrders.length > 0 && (
            <span className="text-xs text-espresso/40">{totalItems} drink{totalItems !== 1 ? 's' : ''}</span>
          )}
        </div>

        {todaysOrders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-card border border-cream p-8 text-center">
            <p className="text-4xl mb-3">🛎️</p>
            <p className="font-semibold text-espresso">No orders yet today</p>
            <p className="text-espresso/40 text-sm mt-1">Use the quick-add form above to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {PLACES.map(place => {
              const placeOrders = byVenue[place]
              if (placeOrders.length === 0) return null
              const styles = PLACE_STYLES[place]
              const sub = placeOrders.reduce((s, o) => s + o.totalPrice, 0)
              return (
                <div key={place} className="bg-white rounded-2xl shadow-card border border-cream overflow-hidden">
                  {/* Venue header */}
                  <div className={`px-4 py-3 border-b ${styles.header} flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{PLACE_EMOJIS[place]}</span>
                      <span className="font-bold text-espresso text-sm">{PLACE_LABELS[place]}</span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${styles.badge}`}>
                        {placeOrders.length} item{placeOrders.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <span className="font-bold text-kopi text-sm">${sub.toFixed(2)}</span>
                  </div>

                  {/* Order rows */}
                  <div className="divide-y divide-cream/40">
                    {placeOrders.map((order, idx) => (
                      <div key={order.id} className="px-4 py-2.5 flex items-center gap-3 group">
                        <span className="w-5 h-5 rounded-full bg-cream text-espresso/50 text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                          {idx + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold text-sm text-espresso">{order.personName}</span>
                            {order.recurrence !== 'once' && (
                              <span className="text-[10px] bg-amber/20 text-amber-dark px-1.5 py-0.5 rounded-full font-medium">
                                🔁 {order.recurrence}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-espresso/60 truncate mt-0.5">
                            {order.drinkName}
                            {order.size ? ` [${order.size}]` : ''}
                            {order.customizations.length > 0 ? ` · ${order.customizations.join(', ')}` : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <div className="text-right">
                            <p className="text-sm font-bold text-kopi">${order.totalPrice.toFixed(2)}</p>
                            {order.quantity > 1 && (
                              <p className="text-[10px] text-espresso/40">×{order.quantity}</p>
                            )}
                          </div>
                          <button
                            onClick={() => deleteOrder(order.id).then(() => toast.success('Removed'))}
                            className="opacity-0 group-hover:opacity-100 p-1.5 bg-red-50 hover:bg-red-100 text-red-400 rounded-lg transition-all"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Venue subtotal footer */}
                  <div className="px-4 py-2.5 border-t border-cream/60 bg-parchment/50 flex justify-between items-center">
                    <span className="text-xs text-espresso/40 font-medium">
                      {placeOrders.reduce((s, o) => s + o.quantity, 0)} drink{placeOrders.reduce((s, o) => s + o.quantity, 0) !== 1 ? 's' : ''}
                    </span>
                    <span className="text-xs font-bold text-espresso">
                      Subtotal: ${sub.toFixed(2)}
                    </span>
                  </div>
                </div>
              )
            })}

            {/* Grand total */}
            <div className="bg-espresso rounded-2xl p-4 flex items-center justify-between">
              <div>
                <p className="text-cream/60 text-xs font-medium uppercase tracking-wide">Grand Total</p>
                <p className="text-cream text-sm mt-0.5">{totalItems} drinks · {activeVenues.length} venue{activeVenues.length !== 1 ? 's' : ''}</p>
              </div>
              <p className="font-display font-bold text-amber text-2xl">${totalCost.toFixed(2)}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
