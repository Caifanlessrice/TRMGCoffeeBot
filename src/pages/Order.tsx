import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Check, Search } from 'lucide-react'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import { useOrders } from '../hooks/useOrders'
import { useMenu } from '../hooks/useMenu'
import PlaceCard from '../components/PlaceCard'
import DrinkCard from '../components/DrinkCard'
import type { Place, Recurrence, OrderSize } from '../types'
import { PLACE_LABELS, RECURRENCE_LABELS } from '../types'
import { getCategoriesByPlace } from '../lib/menu-data'

interface OrderState {
  personName: string
  place: Place | null
  drinkId: string | null
  drinkName: string
  size: OrderSize | null
  customizations: string[]
  quantity: number
  recurrence: Recurrence
}

const PLACES: Place[] = ['old-tea-hut', 'ya-kun', 'huggs']
const RECURRENCES: Recurrence[] = ['once', 'mon', 'tue', 'wed', 'mon-wed', 'daily']

const STEP_LABELS = ['Who', 'Where', 'Drink', 'Customise', 'Quantity', 'Confirm']

export default function Order() {
  const navigate = useNavigate()
  const { addOrder, uniquePersons } = useOrders()
  const { menu } = useMenu()

  const [step, setStep] = useState(1)
  const [searchDrink, setSearchDrink] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const [state, setState] = useState<OrderState>({
    personName: '',
    place: null,
    drinkId: null,
    drinkName: '',
    size: null,
    customizations: [],
    quantity: 1,
    recurrence: 'once',
  })

  // Get menu items for selected place (from Firestore or fallback to static)
  const placeItems = useMemo(() => {
    if (!state.place) return []
    const firestoreItems = menu.filter(m => m.place === state.place && m.isAvailable)
    return firestoreItems.length > 0 ? firestoreItems : []
  }, [menu, state.place])

  const categories = useMemo(() => {
    if (!state.place) return []
    return [...new Set(placeItems.map(i => i.category))]
  }, [placeItems, state.place])

  const filteredItems = useMemo(() => {
    if (!searchDrink) return placeItems
    return placeItems.filter(i => i.name.toLowerCase().includes(searchDrink.toLowerCase()))
  }, [placeItems, searchDrink])

  const selectedDrink = placeItems.find(i => i.id === state.drinkId)

  const unitPrice = useMemo(() => {
    if (!selectedDrink) return 0
    if (state.size === 'large' && selectedDrink.priceLarge) return selectedDrink.priceLarge
    return selectedDrink.priceRegular
  }, [selectedDrink, state.size])

  // Extra price from customizations (oat milk, extra shot etc.)
  const extrasPrice = useMemo(() => {
    let extra = 0
    state.customizations.forEach(c => {
      if (c.includes('+$1')) extra += 1
      else if (c.includes('+$0.50')) extra += 0.5
    })
    return extra
  }, [state.customizations])

  const totalUnitPrice = unitPrice + extrasPrice
  const totalPrice = totalUnitPrice * state.quantity

  function canProceed() {
    if (step === 1) return state.personName.trim().length >= 2
    if (step === 2) return state.place !== null
    if (step === 3) return state.drinkId !== null
    if (step === 4) return true
    if (step === 5) return state.quantity >= 1
    return true
  }

  function handleNext() {
    if (step < 6) setStep(s => s + 1)
  }

  function handleBack() {
    if (step > 1) setStep(s => s - 1)
  }

  function toggleCustomization(c: string) {
    setState(prev => ({
      ...prev,
      customizations: prev.customizations.includes(c)
        ? prev.customizations.filter(x => x !== c)
        : [...prev.customizations, c],
    }))
  }

  async function handleSubmit() {
    if (!state.place || !state.drinkId || !selectedDrink) return
    setSubmitting(true)
    try {
      await addOrder({
        personName: state.personName.trim(),
        place: state.place,
        drinkId: state.drinkId,
        drinkName: state.drinkName,
        size: state.size,
        customizations: state.customizations,
        quantity: state.quantity,
        unitPrice: totalUnitPrice,
        totalPrice,
        date: format(new Date(), 'yyyy-MM-dd'),
        recurrence: state.recurrence,
        isPaid: false,
        createdAt: new Date().toISOString(),
      })
      toast.success(`Order placed for ${state.personName}! ☕`)
      navigate('/')
    } catch {
      toast.error('Failed to place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const progressPct = ((step - 1) / 5) * 100

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-espresso text-2xl">Place Order</h1>
        <p className="text-espresso/50 text-sm mt-0.5">Step {step} of 6 — {STEP_LABELS[step - 1]}</p>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-cream rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-kopi to-amber rounded-full transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Step indicator dots */}
      <div className="flex justify-center gap-2">
        {STEP_LABELS.map((label, i) => (
          <button
            key={label}
            onClick={() => i + 1 < step && setStep(i + 1)}
            className={`h-2 rounded-full transition-all ${
              i + 1 === step ? 'w-6 bg-kopi' : i + 1 < step ? 'w-2 bg-amber' : 'w-2 bg-cream-dark'
            }`}
          />
        ))}
      </div>

      {/* ── STEP 1: Who ── */}
      {step === 1 && (
        <div className="bg-white rounded-2xl shadow-card border border-cream p-5 space-y-4">
          <div className="text-center">
            <p className="text-4xl mb-2">👤</p>
            <h2 className="font-display font-bold text-espresso text-xl">Who are you?</h2>
            <p className="text-espresso/50 text-sm">Enter your name for the order</p>
          </div>
          <input
            type="text"
            value={state.personName}
            onChange={e => setState(prev => ({ ...prev, personName: e.target.value }))}
            placeholder="Your name"
            className="w-full border-2 border-cream-dark rounded-xl px-4 py-3 text-espresso font-medium focus:outline-none focus:border-kopi transition-colors"
            autoFocus
            onKeyDown={e => e.key === 'Enter' && canProceed() && handleNext()}
          />
          {uniquePersons.length > 0 && (
            <div>
              <p className="text-xs text-espresso/40 font-medium mb-2 uppercase tracking-wide">Recent names</p>
              <div className="flex flex-wrap gap-2">
                {uniquePersons.map(name => (
                  <button
                    key={name}
                    onClick={() => setState(prev => ({ ...prev, personName: name }))}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                      state.personName === name
                        ? 'bg-kopi text-cream border-kopi'
                        : 'bg-cream border-cream-dark text-espresso hover:border-kopi'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── STEP 2: Where ── */}
      {step === 2 && (
        <div className="bg-white rounded-2xl shadow-card border border-cream p-5 space-y-4">
          <div className="text-center">
            <p className="text-4xl mb-2">📍</p>
            <h2 className="font-display font-bold text-espresso text-xl">Where from?</h2>
            <p className="text-espresso/50 text-sm">Choose the coffee place</p>
          </div>
          <div className="space-y-3">
            {PLACES.map(place => (
              <PlaceCard
                key={place}
                place={place}
                selected={state.place === place}
                onClick={() => setState(prev => ({
                  ...prev,
                  place,
                  drinkId: null,
                  drinkName: '',
                  size: null,
                  customizations: [],
                }))}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── STEP 3: Drink ── */}
      {step === 3 && state.place && (
        <div className="bg-white rounded-2xl shadow-card border border-cream p-5 space-y-4">
          <div className="text-center">
            <p className="text-4xl mb-2">☕</p>
            <h2 className="font-display font-bold text-espresso text-xl">What drink?</h2>
            <p className="text-espresso/50 text-sm">{PLACE_LABELS[state.place]}</p>
          </div>

          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-espresso/40" />
            <input
              type="text"
              value={searchDrink}
              onChange={e => setSearchDrink(e.target.value)}
              placeholder="Search drinks..."
              className="w-full border-2 border-cream-dark rounded-xl pl-9 pr-4 py-2.5 text-espresso text-sm focus:outline-none focus:border-kopi transition-colors"
            />
          </div>

          {/* Drinks list */}
          <div className="max-h-80 overflow-y-auto space-y-4 pr-1">
            {categories.map(cat => {
              const items = filteredItems.filter(i => i.category === cat)
              if (items.length === 0) return null
              return (
                <div key={cat}>
                  <p className="text-xs font-bold uppercase tracking-wider text-espresso/40 mb-2">{cat}</p>
                  <div className="space-y-1.5">
                    {items.map(item => (
                      <DrinkCard
                        key={item.id}
                        item={item}
                        selected={state.drinkId === item.id}
                        onClick={() => {
                          setState(prev => ({
                            ...prev,
                            drinkId: item.id,
                            drinkName: item.name,
                            size: item.priceLarge ? 'regular' : null,
                            customizations: [],
                          }))
                        }}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
            {filteredItems.length === 0 && (
              <p className="text-center text-espresso/40 text-sm py-4">No drinks found</p>
            )}
          </div>
        </div>
      )}

      {/* ── STEP 4: Customise ── */}
      {step === 4 && selectedDrink && (
        <div className="bg-white rounded-2xl shadow-card border border-cream p-5 space-y-4">
          <div className="text-center">
            <p className="text-4xl mb-2">✨</p>
            <h2 className="font-display font-bold text-espresso text-xl">Customise</h2>
            <p className="text-espresso/50 text-sm">{selectedDrink.name}</p>
          </div>

          {/* Size selector (Huggs / drinks with large option) */}
          {selectedDrink.priceLarge && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-espresso/40 mb-2">Size</p>
              <div className="grid grid-cols-2 gap-2">
                {(['regular', 'large'] as OrderSize[]).map(s => (
                  <button
                    key={s}
                    onClick={() => setState(prev => ({ ...prev, size: s }))}
                    className={`py-3 rounded-xl border-2 font-semibold text-sm capitalize transition-all ${
                      state.size === s
                        ? 'bg-kopi text-cream border-kopi'
                        : 'bg-white border-cream-dark text-espresso hover:border-kopi'
                    }`}
                  >
                    {s}
                    <span className="block text-xs font-normal opacity-70 mt-0.5">
                      ${(s === 'large' ? selectedDrink.priceLarge! : selectedDrink.priceRegular).toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Customization chips */}
          {selectedDrink.customizationOptions.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-espresso/40 mb-2">Options</p>
              <div className="flex flex-wrap gap-2">
                {selectedDrink.customizationOptions.map(opt => (
                  <button
                    key={opt}
                    onClick={() => toggleCustomization(opt)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
                      state.customizations.includes(opt)
                        ? 'bg-kopi text-cream border-kopi'
                        : 'bg-white border-cream-dark text-espresso hover:border-kopi'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedDrink.customizationOptions.length === 0 && !selectedDrink.priceLarge && (
            <p className="text-center text-espresso/40 text-sm py-4">
              No customizations for this drink — nice and simple! ✨
            </p>
          )}
        </div>
      )}

      {/* ── STEP 5: Quantity & Recurrence ── */}
      {step === 5 && (
        <div className="bg-white rounded-2xl shadow-card border border-cream p-5 space-y-5">
          <div className="text-center">
            <p className="text-4xl mb-2">🔢</p>
            <h2 className="font-display font-bold text-espresso text-xl">Quantity & Schedule</h2>
          </div>

          {/* Quantity */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-espresso/40 mb-3">Quantity</p>
            <div className="flex items-center justify-center gap-5">
              <button
                onClick={() => setState(prev => ({ ...prev, quantity: Math.max(1, prev.quantity - 1) }))}
                className="w-11 h-11 rounded-full bg-cream border-2 border-cream-dark flex items-center justify-center text-espresso font-bold text-xl hover:border-kopi transition-colors"
              >
                −
              </button>
              <span className="text-3xl font-display font-bold text-espresso w-12 text-center">
                {state.quantity}
              </span>
              <button
                onClick={() => setState(prev => ({ ...prev, quantity: prev.quantity + 1 }))}
                className="w-11 h-11 rounded-full bg-kopi border-2 border-kopi flex items-center justify-center text-cream font-bold text-xl hover:bg-kopi-dark transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Recurrence */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-espresso/40 mb-3">Recurring?</p>
            <div className="grid grid-cols-2 gap-2">
              {RECURRENCES.map(r => (
                <button
                  key={r}
                  onClick={() => setState(prev => ({ ...prev, recurrence: r }))}
                  className={`py-2.5 px-3 rounded-xl border-2 text-sm font-medium transition-all text-left ${
                    state.recurrence === r
                      ? 'bg-kopi text-cream border-kopi'
                      : 'bg-white border-cream-dark text-espresso hover:border-kopi'
                  }`}
                >
                  {RECURRENCE_LABELS[r]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── STEP 6: Confirm ── */}
      {step === 6 && selectedDrink && state.place && (
        <div className="bg-white rounded-2xl shadow-card border border-cream p-5 space-y-4">
          <div className="text-center">
            <p className="text-4xl mb-2">✅</p>
            <h2 className="font-display font-bold text-espresso text-xl">Confirm Order</h2>
          </div>

          {/* Order summary */}
          <div className="bg-parchment rounded-xl p-4 space-y-2.5">
            {[
              { label: 'Person', value: state.personName },
              { label: 'Place', value: PLACE_LABELS[state.place] },
              { label: 'Drink', value: selectedDrink.name },
              ...(state.size ? [{ label: 'Size', value: state.size.charAt(0).toUpperCase() + state.size.slice(1) }] : []),
              ...(state.customizations.length > 0 ? [{ label: 'Extras', value: state.customizations.join(', ') }] : []),
              { label: 'Qty', value: `${state.quantity}` },
              { label: 'Schedule', value: RECURRENCE_LABELS[state.recurrence] },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-espresso/50 font-medium">{label}</span>
                <span className="text-espresso font-semibold text-right max-w-[60%]">{value}</span>
              </div>
            ))}
            <div className="border-t border-cream-dark pt-2.5 flex justify-between">
              <span className="font-bold text-espresso">Total</span>
              <span className="font-display font-bold text-kopi text-lg">${totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full py-3.5 rounded-xl bg-kopi text-cream font-semibold flex items-center justify-center gap-2 hover:bg-kopi-dark transition-colors disabled:opacity-60"
          >
            {submitting ? 'Placing order...' : (
              <>
                <Check size={18} />
                Confirm Order
              </>
            )}
          </button>
        </div>
      )}

      {/* Navigation buttons */}
      <div className="flex gap-3">
        {step > 1 && (
          <button
            onClick={handleBack}
            className="flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white border-2 border-cream-dark text-espresso font-semibold hover:border-kopi transition-colors"
          >
            <ChevronLeft size={18} />
            Back
          </button>
        )}
        {step < 6 && (
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className="flex-1 flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-kopi text-cream font-semibold hover:bg-kopi-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight size={18} />
          </button>
        )}
      </div>
    </div>
  )
}
