import { useState, useMemo } from 'react'
import { useOrders } from '../hooks/useOrders'
import SpendBarChart from '../components/charts/SpendBarChart'
import PlacePieChart from '../components/charts/PlacePieChart'
import LeaderboardTable from '../components/charts/LeaderboardTable'
import { PLACE_LABELS, PLACE_EMOJIS } from '../types'
import { startOfWeek, startOfMonth, isAfter } from 'date-fns'

type Period = 'week' | 'month' | 'all'

const PERIOD_LABELS: Record<Period, string> = {
  week: 'This Week',
  month: 'This Month',
  all: 'All Time',
}

export default function Insights() {
  const { orders, loading } = useOrders()
  const [period, setPeriod] = useState<Period>('week')

  const filtered = useMemo(() => {
    const now = new Date()
    if (period === 'week') {
      const start = startOfWeek(now, { weekStartsOn: 1 })
      return orders.filter(o => isAfter(new Date(o.createdAt), start))
    }
    if (period === 'month') {
      const start = startOfMonth(now)
      return orders.filter(o => isAfter(new Date(o.createdAt), start))
    }
    return orders
  }, [orders, period])

  const totalSpend = filtered.reduce((s, o) => s + o.totalPrice, 0)
  const uniquePeople = new Set(filtered.map(o => o.personName)).size
  const avgPerOrder = filtered.length > 0 ? totalSpend / filtered.length : 0

  // Popular drinks
  const popularDrinks = Object.entries(
    filtered.reduce<Record<string, number>>((acc, o) => {
      acc[o.drinkName] = (acc[o.drinkName] ?? 0) + o.quantity
      return acc
    }, {})
  )
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)

  // Spend by place
  const spendByPlace = filtered.reduce<Record<string, number>>((acc, o) => {
    acc[o.place] = (acc[o.place] ?? 0) + o.totalPrice
    return acc
  }, {})

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display font-bold text-espresso text-2xl">Insights ✨</h1>
        <p className="text-espresso/50 text-sm mt-0.5">Team coffee spending at a glance</p>
      </div>

      {/* Period filter */}
      <div className="flex gap-1.5 bg-cream rounded-xl p-1">
        {(Object.keys(PERIOD_LABELS) as Period[]).map(p => (
          <button
            key={p}
            onClick={() => setPeriod(p)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              period === p
                ? 'bg-white text-kopi shadow-sm'
                : 'text-espresso/50 hover:text-espresso'
            }`}
          >
            {PERIOD_LABELS[p]}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-16 text-espresso/40">Loading insights...</div>
      ) : (
        <>
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded-2xl p-3 shadow-card border border-cream text-center">
              <p className="text-xl font-display font-bold text-kopi">${totalSpend.toFixed(0)}</p>
              <p className="text-[10px] text-espresso/40 font-medium uppercase tracking-wide mt-0.5">Total Spend</p>
            </div>
            <div className="bg-white rounded-2xl p-3 shadow-card border border-cream text-center">
              <p className="text-xl font-display font-bold text-kopi">{uniquePeople}</p>
              <p className="text-[10px] text-espresso/40 font-medium uppercase tracking-wide mt-0.5">People</p>
            </div>
            <div className="bg-white rounded-2xl p-3 shadow-card border border-cream text-center">
              <p className="text-xl font-display font-bold text-kopi">${avgPerOrder.toFixed(2)}</p>
              <p className="text-[10px] text-espresso/40 font-medium uppercase tracking-wide mt-0.5">Avg / Order</p>
            </div>
          </div>

          {/* Spend by person chart */}
          <div className="bg-white rounded-2xl shadow-card border border-cream p-5">
            <h2 className="font-display font-bold text-espresso text-base mb-4">💰 Spend by Person</h2>
            <SpendBarChart orders={filtered} />
          </div>

          {/* Leaderboard */}
          <div className="bg-white rounded-2xl shadow-card border border-cream p-5">
            <h2 className="font-display font-bold text-espresso text-base mb-4">🏆 Leaderboard</h2>
            <LeaderboardTable orders={filtered} />
          </div>

          {/* Place breakdown */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl shadow-card border border-cream p-5">
              <h2 className="font-display font-bold text-espresso text-base mb-4">📍 Orders by Place</h2>
              <PlacePieChart orders={filtered} />
            </div>
            <div className="bg-white rounded-2xl shadow-card border border-cream p-5">
              <h2 className="font-display font-bold text-espresso text-base mb-3">💵 Spend by Venue</h2>
              <div className="space-y-3">
                {Object.entries(spendByPlace).sort((a, b) => b[1] - a[1]).map(([place, spend]) => {
                  const max = Math.max(...Object.values(spendByPlace))
                  return (
                    <div key={place}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="flex items-center gap-1.5 font-medium text-espresso">
                          <span>{PLACE_EMOJIS[place as keyof typeof PLACE_EMOJIS]}</span>
                          {PLACE_LABELS[place as keyof typeof PLACE_LABELS]}
                        </span>
                        <span className="font-bold text-kopi">${spend.toFixed(2)}</span>
                      </div>
                      <div className="h-2 bg-cream rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-kopi to-amber rounded-full"
                          style={{ width: `${(spend / max) * 100}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
                {Object.keys(spendByPlace).length === 0 && (
                  <p className="text-espresso/40 text-sm text-center py-4">No data yet</p>
                )}
              </div>
            </div>
          </div>

          {/* Popular drinks */}
          <div className="bg-white rounded-2xl shadow-card border border-cream p-5">
            <h2 className="font-display font-bold text-espresso text-base mb-3">☕ Most Popular Drinks</h2>
            {popularDrinks.length === 0 ? (
              <p className="text-center text-espresso/40 text-sm py-4">No orders yet</p>
            ) : (
              <div className="space-y-2.5">
                {popularDrinks.map((drink, i) => {
                  const rankEmojis = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣']
                  return (
                    <div key={drink.name} className="flex items-center gap-3">
                      <span className="text-lg w-8">{rankEmojis[i]}</span>
                      <span className="flex-1 text-sm font-medium text-espresso">{drink.name}</span>
                      <span className="text-sm font-bold text-kopi bg-cream px-2.5 py-0.5 rounded-full">
                        ×{drink.count}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
