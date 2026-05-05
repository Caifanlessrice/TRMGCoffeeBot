import { useState } from 'react'
import { Copy, Check, Phone } from 'lucide-react'
import toast from 'react-hot-toast'
import { useOrders } from '../hooks/useOrders'

const PAYNOW_PHONE = import.meta.env.VITE_PAYNOW_PHONE || '+65XXXXXXXX'

export default function Payment() {
  const { orders, loading } = useOrders()
  const [copied, setCopied] = useState<string | null>(null)

  const unpaidByPerson = Object.entries(
    orders
      .filter(o => !o.isPaid)
      .reduce<Record<string, { total: number; items: string[] }>>((acc, o) => {
        if (!acc[o.personName]) acc[o.personName] = { total: 0, items: [] }
        acc[o.personName].total += o.totalPrice
        acc[o.personName].items.push(`${o.drinkName} ×${o.quantity}`)
        return acc
      }, {})
  ).map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => b.total - a.total)

  const totalUnpaid = unpaidByPerson.reduce((s, p) => s + p.total, 0)

  function copyPaymentMessage(personName: string, amount: number) {
    const msg = `Hi ${personName}! 👋☕\n\nYour coffee tab: *$${amount.toFixed(2)}*\n\nPlease PayNow to:\n📱 ${PAYNOW_PHONE}\n\nThank you! 🙏`
    navigator.clipboard.writeText(msg).then(() => {
      setCopied(personName)
      toast.success('Message copied!')
      setTimeout(() => setCopied(null), 2000)
    })
  }

  function copyAllReminder() {
    if (unpaidByPerson.length === 0) {
      toast('Everyone is paid up! 🎉')
      return
    }
    const lines = unpaidByPerson.map(p => `• ${p.name}: $${p.total.toFixed(2)}`).join('\n')
    const msg = `☕ Coffee Bot Payment Reminder\n\nOutstanding balances:\n${lines}\n\nTotal: $${totalUnpaid.toFixed(2)}\n\nPayNow: ${PAYNOW_PHONE}\n\nThanks everyone! 🙏`
    navigator.clipboard.writeText(msg).then(() => {
      toast.success('Reminder copied!')
    })
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display font-bold text-espresso text-2xl">Payment 💳</h1>
        <p className="text-espresso/50 text-sm mt-0.5">PayNow details & outstanding balances</p>
      </div>

      {/* PayNow card */}
      <div className="bg-espresso rounded-3xl p-6 text-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 text-[100px] leading-none opacity-10 select-none pointer-events-none">💳</div>
        <p className="text-cream/50 text-xs font-semibold uppercase tracking-widest mb-3">PayNow</p>

        {/* QR Code placeholder */}
        <div className="bg-white rounded-2xl p-4 w-36 h-36 mx-auto flex items-center justify-center mb-4">
          <div className="text-center">
            <div className="grid grid-cols-3 gap-0.5 mb-1">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-sm"
                  style={{ backgroundColor: [0,1,3,4,5,7,8].includes(i) ? '#3D2B1F' : '#FDF8F0' }}
                />
              ))}
            </div>
            <p className="text-espresso text-[8px] font-bold mt-1">QR PLACEHOLDER</p>
            <p className="text-espresso/40 text-[7px]">Upload your PayNow QR</p>
          </div>
        </div>

        <div className="text-center mt-2">
          <div className="flex items-center justify-center gap-2">
            <Phone size={16} className="text-amber" />
            <p className="font-display font-bold text-xl text-cream">{PAYNOW_PHONE}</p>
          </div>
          <p className="text-cream/50 text-xs mt-1">PayNow to this number</p>
        </div>
      </div>

      {/* Instructions box */}
      <div className="bg-amber/10 border border-amber/30 rounded-2xl p-4 text-sm">
        <p className="font-semibold text-amber-dark mb-1">📋 How to replace the QR code</p>
        <p className="text-espresso/60 text-xs leading-relaxed">
          Save your PayNow QR image as <code className="bg-cream px-1 rounded">public/paynow-qr.png</code> and update <code className="bg-cream px-1 rounded">.env</code> with your phone number.
        </p>
      </div>

      {/* Total outstanding */}
      {totalUnpaid > 0 && (
        <div className="bg-white rounded-2xl shadow-card border border-cream p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-espresso/50 font-medium uppercase tracking-wide">Total Outstanding</p>
              <p className="font-display font-bold text-red-500 text-2xl mt-0.5">${totalUnpaid.toFixed(2)}</p>
            </div>
            <button
              onClick={copyAllReminder}
              className="flex items-center gap-2 bg-espresso text-cream text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-kopi transition-colors"
            >
              <Copy size={14} />
              Copy Reminder
            </button>
          </div>
        </div>
      )}

      {/* Per-person breakdown */}
      <div>
        <h2 className="font-display font-bold text-espresso text-lg mb-3">Outstanding by Person</h2>
        {loading ? (
          <p className="text-center py-6 text-espresso/40 text-sm">Loading...</p>
        ) : unpaidByPerson.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-card border border-cream p-6 text-center">
            <p className="text-3xl mb-2">🎉</p>
            <p className="font-semibold text-espresso">All settled!</p>
            <p className="text-espresso/40 text-sm mt-1">No outstanding balances</p>
          </div>
        ) : (
          <div className="space-y-3">
            {unpaidByPerson.map(person => (
              <div key={person.name} className="bg-white rounded-2xl shadow-card border border-cream p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-espresso">{person.name}</p>
                    <p className="text-xs text-espresso/50 mt-0.5 truncate">
                      {person.items.slice(0, 2).join(', ')}
                      {person.items.length > 2 ? ` +${person.items.length - 2} more` : ''}
                    </p>
                  </div>
                  <p className="font-display font-bold text-red-500 text-lg flex-shrink-0">
                    ${person.total.toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => copyPaymentMessage(person.name, person.total)}
                  className={`mt-3 w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                    copied === person.name
                      ? 'bg-sage text-white'
                      : 'bg-cream text-espresso hover:bg-cream-dark'
                  }`}
                >
                  {copied === person.name ? <Check size={14} /> : <Copy size={14} />}
                  {copied === person.name ? 'Copied!' : `Copy reminder for ${person.name}`}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
