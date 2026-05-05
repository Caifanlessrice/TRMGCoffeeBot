import { Link } from 'react-router-dom'
import { Coffee, TrendingUp, Users } from 'lucide-react'
import { useOrders } from '../hooks/useOrders'
import { PLACE_LABELS, PLACE_EMOJIS } from '../types'
import { format } from 'date-fns'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

export default function Home() {
  const { todaysOrders, orders, loading } = useOrders()
  const today = new Date()

  const topSpenders = Object.entries(
    orders.reduce<Record<string, number>>((acc, o) => {
      acc[o.personName] = (acc[o.personName] ?? 0) + o.totalPrice
      return acc
    }, {})
  )
    .map(([name, total]) => ({ name, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 3)

  const todayTotal = todaysOrders.reduce((s, o) => s + o.totalPrice, 0)
  const unpaidTotal = orders.filter(o => !o.isPaid).reduce((s, o) => s + o.totalPrice, 0)

  const ordersByPlace = todaysOrders.reduce<Record<string, typeof todaysOrders>>((acc, o) => {
    if (!acc[o.place]) acc[o.place] = []
    acc[o.place].push(o)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="bg-espresso rounded-3xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 text-[120px] leading-none opacity-10 select-none pointer-events-none">☕</div>
        <p className="text-cream/60 text-sm font-medium">{format(today, 'EEEE, d MMM yyyy')}</p>
        <h1 className="font-display text-2xl font-bold mt-1 text-cream">
          {getGreeting()}! ☕
        </h1>
        <p className="text-cream/70 text-sm mt-1">What's everyone drinking today?</p>
        <Link
          to="/order"
          className="mt-4 inline-flex items-center gap-2 bg-amber text-espresso font-semibold px-5 py-2.5 rounded-xl hover:bg-amber-dark transition-colors text-sm"
        >
          <Coffee size={16} />
          Place an Order
        </Link>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl p-4 shadow-card border border-cream">
          <p className="text-espresso/50 text-xs font-medium uppercase tracking-wide">Today's Total</p>
          <p className="text-2xl font-display font-bold text-kopi mt-1">${todayTotal.toFixed(2)}</p>
          <p className="text-espresso/40 text-xs mt-0.5">{todaysOrders.length} order{todaysOrders.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-card border border-cream">
          <p className="text-espresso/50 text-xs font-medium uppercase tracking-wide">Outstanding</p>
          <p className={`text-2xl font-display font-bold mt-1 ${unpaidTotal > 0 ? 'text-red-500' : 'text-sage'}`}>
            ${unpaidTotal.toFixed(2)}
          </p>
          <p className="text-espresso/40 text-xs mt-0.5">
            {unpaidTotal > 0 ? 'unpaid balance' : 'all settled! 🎉'}
          </p>
        </div>
      </div>

      {/* Today's orders */}
      <div>
        <h2 className="font-display font-bold text-espresso text-lg mb-3">Today's Orders</h2>
        {loading ? (
          <div className="text-center py-8 text-espresso/40">Loading...</div>
        ) : Object.keys(ordersByPlace).length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center shadow-card border border-cream">
            <p className="text-4xl mb-2">🛎️</p>
            <p className="text-espresso/60 text-sm">No orders yet today.</p>
            <Link to="/order" className="text-kopi font-semibold text-sm mt-1 inline-block">
              Be the first to order →
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {Object.entries(ordersByPlace).map(([place, placeOrders]) => (
              <div key={place} className="bg-white rounded-2xl shadow-card border border-cream overflow-hidden">
                <div className="px-4 py-3 border-b border-cream flex items-center gap-2 bg-cream/30">
                  <span className="text-xl">{PLACE_EMOJIS[place as keyof typeof PLACE_EMOJIS]}</span>
                  <span className="font-semibold text-espresso text-sm">
                    {PLACE_LABELS[place as keyof typeof PLACE_LABELS]}
                  </span>
                  <span className="ml-auto text-xs text-espresso/40">{placeOrders.length} items</span>
                </div>
                <div className="divide-y divide-cream/50">
                  {placeOrders.map(order => (
                    <div key={order.id} className="px-4 py-2.5 flex items-center justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-espresso truncate">{order.personName}</p>
                        <p className="text-xs text-espresso/50 truncate">
                          {order.drinkName}
                          {order.size ? ` (${order.size})` : ''}
                          {order.customizations.length > 0 ? ` · ${order.customizations.join(', ')}` : ''}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-sm font-semibold text-kopi">
                          {order.quantity > 1 ? `${order.quantity}×` : ''} ${order.totalPrice.toFixed(2)}
                        </p>
                        <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                          order.isPaid ? 'bg-sage/20 text-sage-dark' : 'bg-red-50 text-red-400'
                        }`}>
                          {order.isPaid ? 'Paid' : 'Unpaid'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Mini leaderboard */}
      {topSpenders.length > 0 && (
        <div className="bg-white rounded-2xl shadow-card border border-cream p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-kopi" />
              <h2 className="font-display font-bold text-espresso text-base">Top Spenders</h2>
            </div>
            <Link to="/insights" className="text-xs text-kopi font-semibold">See all →</Link>
          </div>
          <div className="space-y-2">
            {topSpenders.map((s, i) => {
              const medals = ['🥇', '🥈', '🥉']
              return (
                <div key={s.name} className="flex items-center gap-3">
                  <span className="text-lg w-7">{medals[i]}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-sm font-medium text-espresso">{s.name}</span>
                      <span className="text-sm font-bold text-kopi">${s.total.toFixed(2)}</span>
                    </div>
                    <div className="h-1.5 bg-cream rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-kopi to-amber rounded-full"
                        style={{ width: `${(s.total / topSpenders[0].total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Quick links */}
      <div className="grid grid-cols-2 gap-3 pb-2">
        <Link to="/insights" className="bg-white rounded-2xl p-4 shadow-card border border-cream flex items-center gap-3 hover:shadow-card-hover transition-shadow">
          <div className="w-9 h-9 bg-cream rounded-xl flex items-center justify-center">
            <TrendingUp size={18} className="text-kopi" />
          </div>
          <div>
            <p className="font-semibold text-espresso text-sm">Insights</p>
            <p className="text-xs text-espresso/50">Charts & stats</p>
          </div>
        </Link>
        <Link to="/payment" className="bg-white rounded-2xl p-4 shadow-card border border-cream flex items-center gap-3 hover:shadow-card-hover transition-shadow">
          <div className="w-9 h-9 bg-cream rounded-xl flex items-center justify-center">
            <Users size={18} className="text-kopi" />
          </div>
          <div>
            <p className="font-semibold text-espresso text-sm">Payment</p>
            <p className="text-xs text-espresso/50">PayNow & owed</p>
          </div>
        </Link>
      </div>
    </div>
  )
}
