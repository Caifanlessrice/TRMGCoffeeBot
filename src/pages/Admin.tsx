import { useState } from 'react'
import { ShieldCheck, Eye, EyeOff, Pencil, Check, X, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { useOrders } from '../hooks/useOrders'
import { useMenu } from '../hooks/useMenu'
import { PLACE_LABELS, PLACE_EMOJIS } from '../types'

type AdminTab = 'orders' | 'owed' | 'menu'

export default function Admin() {
  const [unlocked, setUnlocked] = useState(false)
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [tab, setTab] = useState<AdminTab>('orders')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editPrice, setEditPrice] = useState('')
  const [editQty, setEditQty] = useState('')

  const { orders, markPaid, markPersonPaid, deleteOrder, updateOrderPrice, loading } = useOrders()
  const { menu, updateItemPrice, toggleAvailability } = useMenu()

  const [menuEditId, setMenuEditId] = useState<string | null>(null)
  const [menuEditRegular, setMenuEditRegular] = useState('')
  const [menuEditLarge, setMenuEditLarge] = useState('')

  function handleUnlock() {
    if (password === import.meta.env.VITE_ADMIN_PASSWORD) {
      setUnlocked(true)
      setPassword('')
      toast.success('Admin unlocked! 🔓')
    } else {
      toast.error('Wrong password. Try again.')
    }
  }

  // Amounts owed per person
  const amountsOwed = Object.entries(
    orders.reduce<Record<string, { total: number; paid: number; orders: number }>>((acc, o) => {
      if (!acc[o.personName]) acc[o.personName] = { total: 0, paid: 0, orders: 0 }
      acc[o.personName].total += o.totalPrice
      if (o.isPaid) acc[o.personName].paid += o.totalPrice
      acc[o.personName].orders += o.quantity
      return acc
    }, {})
  ).map(([name, stats]) => ({
    name,
    ...stats,
    unpaid: stats.total - stats.paid,
  })).sort((a, b) => b.unpaid - a.unpaid)

  async function handleDeleteOrder(id: string) {
    if (!confirm('Delete this order?')) return
    await deleteOrder(id)
    toast.success('Order deleted')
  }

  async function handleSaveOrderEdit(id: string) {
    const price = parseFloat(editPrice)
    const qty = parseInt(editQty)
    if (isNaN(price) || isNaN(qty) || price <= 0 || qty <= 0) {
      toast.error('Invalid price or quantity')
      return
    }
    await updateOrderPrice(id, price, qty)
    setEditingId(null)
    toast.success('Order updated')
  }

  async function handleSaveMenuEdit(id: string, hasLarge: boolean) {
    const regular = parseFloat(menuEditRegular)
    const large = hasLarge ? parseFloat(menuEditLarge) : null
    if (isNaN(regular) || regular <= 0) {
      toast.error('Invalid price')
      return
    }
    await updateItemPrice(id, regular, large)
    setMenuEditId(null)
    toast.success('Price updated')
  }

  if (!unlocked) {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="font-display font-bold text-espresso text-2xl">Admin 🔐</h1>
          <p className="text-espresso/50 text-sm mt-0.5">Protected area — enter password to continue</p>
        </div>
        <div className="bg-white rounded-2xl shadow-card border border-cream p-6 space-y-5">
          <div className="text-center">
            <div className="w-16 h-16 bg-espresso rounded-2xl flex items-center justify-center mx-auto mb-3">
              <ShieldCheck size={30} className="text-amber" />
            </div>
            <h2 className="font-display font-bold text-espresso text-lg">Admin Access</h2>
            <p className="text-espresso/40 text-sm mt-1">Enter the admin password to manage orders</p>
          </div>
          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full border-2 border-cream-dark rounded-xl px-4 py-3 text-espresso font-medium focus:outline-none focus:border-kopi transition-colors pr-12"
              onKeyDown={e => e.key === 'Enter' && handleUnlock()}
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPw(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso/40 hover:text-espresso transition-colors"
            >
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
          <button
            onClick={handleUnlock}
            className="w-full py-3 rounded-xl bg-espresso text-cream font-semibold hover:bg-kopi transition-colors"
          >
            Unlock Admin
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-espresso text-2xl">Admin 🔓</h1>
          <p className="text-espresso/50 text-sm mt-0.5">Manage orders, prices & payments</p>
        </div>
        <button
          onClick={() => setUnlocked(false)}
          className="text-xs px-3 py-1.5 bg-cream rounded-lg text-espresso/60 hover:text-espresso font-medium transition-colors"
        >
          Lock
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-cream rounded-xl p-1">
        {([['orders', 'Orders'], ['owed', 'Owed'], ['menu', 'Menu']] as [AdminTab, string][]).map(([t, label]) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              tab === t ? 'bg-white text-kopi shadow-sm' : 'text-espresso/50 hover:text-espresso'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── ORDERS TAB ── */}
      {tab === 'orders' && (
        <div className="bg-white rounded-2xl shadow-card border border-cream overflow-hidden">
          {loading ? (
            <p className="text-center py-8 text-espresso/40">Loading...</p>
          ) : orders.length === 0 ? (
            <p className="text-center py-8 text-espresso/40 text-sm">No orders yet</p>
          ) : (
            <div className="divide-y divide-cream/50">
              {orders.map(order => (
                <div key={order.id} className="px-4 py-3">
                  {editingId === order.id ? (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-espresso">{order.personName} — {order.drinkName}</p>
                      <div className="flex gap-2">
                        <input
                          type="number"
                          step="0.01"
                          value={editPrice}
                          onChange={e => setEditPrice(e.target.value)}
                          placeholder="Unit price"
                          className="flex-1 border border-cream-dark rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-kopi"
                        />
                        <input
                          type="number"
                          value={editQty}
                          onChange={e => setEditQty(e.target.value)}
                          placeholder="Qty"
                          className="w-16 border border-cream-dark rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-kopi"
                        />
                        <button onClick={() => handleSaveOrderEdit(order.id)} className="p-2 bg-sage text-white rounded-lg hover:bg-sage-dark transition-colors">
                          <Check size={14} />
                        </button>
                        <button onClick={() => setEditingId(null)} className="p-2 bg-cream text-espresso rounded-lg hover:bg-cream-dark transition-colors">
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-sm text-espresso">{order.personName}</span>
                          <span className="text-[10px] bg-cream text-espresso/60 px-2 py-0.5 rounded-full">
                            {PLACE_EMOJIS[order.place]} {PLACE_LABELS[order.place]}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                            order.isPaid ? 'bg-sage/20 text-sage-dark' : 'bg-red-50 text-red-400'
                          }`}>
                            {order.isPaid ? 'Paid' : 'Unpaid'}
                          </span>
                        </div>
                        <p className="text-xs text-espresso/50 mt-0.5 truncate">
                          {order.drinkName}
                          {order.size ? ` (${order.size})` : ''}
                          {order.customizations.length > 0 ? ` · ${order.customizations.join(', ')}` : ''}
                        </p>
                        <p className="text-xs text-espresso/40 mt-0.5">
                          {order.date} · qty {order.quantity} · ${order.totalPrice.toFixed(2)} · {order.recurrence}
                        </p>
                      </div>
                      <div className="flex gap-1 flex-shrink-0">
                        <button
                          onClick={() => markPaid(order.id, !order.isPaid)}
                          className={`p-1.5 rounded-lg text-xs transition-colors ${
                            order.isPaid
                              ? 'bg-red-50 text-red-400 hover:bg-red-100'
                              : 'bg-sage/20 text-sage-dark hover:bg-sage/30'
                          }`}
                          title={order.isPaid ? 'Mark unpaid' : 'Mark paid'}
                        >
                          <Check size={14} />
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(order.id)
                            setEditPrice(order.unitPrice.toString())
                            setEditQty(order.quantity.toString())
                          }}
                          className="p-1.5 bg-cream hover:bg-cream-dark rounded-lg text-espresso/60 transition-colors"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteOrder(order.id)}
                          className="p-1.5 bg-red-50 hover:bg-red-100 rounded-lg text-red-400 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── OWED TAB ── */}
      {tab === 'owed' && (
        <div className="space-y-3">
          {amountsOwed.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-card border border-cream p-6 text-center">
              <p className="text-espresso/40 text-sm">No data yet</p>
            </div>
          ) : (
            amountsOwed.map(person => (
              <div key={person.name} className="bg-white rounded-2xl shadow-card border border-cream p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-semibold text-espresso">{person.name}</p>
                    <p className="text-xs text-espresso/40">{person.orders} drinks · ${person.total.toFixed(2)} total</p>
                  </div>
                  <div className="text-right">
                    {person.unpaid > 0 ? (
                      <p className="font-display font-bold text-red-500 text-lg">${person.unpaid.toFixed(2)}</p>
                    ) : (
                      <p className="font-display font-bold text-sage text-lg">✓ Clear</p>
                    )}
                    <p className="text-xs text-espresso/40">
                      ${person.paid.toFixed(2)} paid
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={async () => { await markPersonPaid(person.name, true); toast.success(`${person.name} marked as paid`) }}
                    className="flex-1 py-2 rounded-lg bg-sage/20 text-sage-dark text-sm font-semibold hover:bg-sage/30 transition-colors"
                  >
                    ✓ Mark All Paid
                  </button>
                  <button
                    onClick={async () => { await markPersonPaid(person.name, false); toast.success(`${person.name} marked as unpaid`) }}
                    className="flex-1 py-2 rounded-lg bg-red-50 text-red-400 text-sm font-semibold hover:bg-red-100 transition-colors"
                  >
                    ✕ Mark Unpaid
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ── MENU TAB ── */}
      {tab === 'menu' && (
        <div className="space-y-4">
          {(['old-tea-hut', 'ya-kun', 'huggs'] as const).map(place => {
            const items = menu.filter(m => m.place === place)
            if (items.length === 0) return null
            return (
              <div key={place} className="bg-white rounded-2xl shadow-card border border-cream overflow-hidden">
                <div className="px-4 py-3 bg-cream/30 border-b border-cream flex items-center gap-2">
                  <span className="text-lg">{PLACE_EMOJIS[place]}</span>
                  <span className="font-bold text-espresso text-sm">{PLACE_LABELS[place]}</span>
                </div>
                <div className="divide-y divide-cream/30">
                  {items.map(item => (
                    <div key={item.id} className="px-4 py-2.5">
                      {menuEditId === item.id ? (
                        <div className="space-y-2">
                          <p className="text-xs font-medium text-espresso">{item.name}</p>
                          <div className="flex gap-2">
                            <input
                              type="number"
                              step="0.10"
                              value={menuEditRegular}
                              onChange={e => setMenuEditRegular(e.target.value)}
                              placeholder="Regular $"
                              className="flex-1 border border-cream-dark rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-kopi"
                            />
                            {item.priceLarge !== null && (
                              <input
                                type="number"
                                step="0.10"
                                value={menuEditLarge}
                                onChange={e => setMenuEditLarge(e.target.value)}
                                placeholder="Large $"
                                className="flex-1 border border-cream-dark rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-kopi"
                              />
                            )}
                            <button onClick={() => handleSaveMenuEdit(item.id, item.priceLarge !== null)} className="p-2 bg-sage text-white rounded-lg">
                              <Check size={14} />
                            </button>
                            <button onClick={() => setMenuEditId(null)} className="p-2 bg-cream rounded-lg">
                              <X size={14} />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleAvailability(item.id, !item.isAvailable)}
                            className={`w-4 h-4 rounded border-2 flex-shrink-0 transition-colors ${
                              item.isAvailable ? 'bg-kopi border-kopi' : 'border-cream-dark'
                            }`}
                          />
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm font-medium truncate ${item.isAvailable ? 'text-espresso' : 'text-espresso/30 line-through'}`}>
                              {item.name}
                            </p>
                          </div>
                          <p className="text-sm font-semibold text-kopi flex-shrink-0">
                            ${item.priceRegular.toFixed(2)}
                            {item.priceLarge && ` / $${item.priceLarge.toFixed(2)}`}
                          </p>
                          <button
                            onClick={() => {
                              setMenuEditId(item.id)
                              setMenuEditRegular(item.priceRegular.toString())
                              setMenuEditLarge(item.priceLarge?.toString() ?? '')
                            }}
                            className="p-1.5 bg-cream hover:bg-cream-dark rounded-lg text-espresso/50 transition-colors flex-shrink-0"
                          >
                            <Pencil size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
          {menu.length === 0 && (
            <div className="bg-white rounded-2xl shadow-card border border-cream p-6 text-center">
              <p className="text-espresso/40 text-sm">Menu is loading or not yet seeded...</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
