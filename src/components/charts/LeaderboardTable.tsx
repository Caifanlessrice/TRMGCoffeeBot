import type { Order } from '../../types'

interface Props {
  orders: Order[]
}

const MEDALS = ['🥇', '🥈', '🥉']

export default function LeaderboardTable({ orders }: Props) {
  const data = Object.entries(
    orders.reduce<Record<string, { total: number; count: number; unpaid: number }>>((acc, o) => {
      if (!acc[o.personName]) acc[o.personName] = { total: 0, count: 0, unpaid: 0 }
      acc[o.personName].total += o.totalPrice
      acc[o.personName].count += o.quantity
      if (!o.isPaid) acc[o.personName].unpaid += o.totalPrice
      return acc
    }, {})
  )
    .map(([name, stats]) => ({ name, ...stats }))
    .sort((a, b) => b.total - a.total)

  if (data.length === 0) {
    return (
      <div className="text-center text-espresso/40 text-sm py-8">
        No data yet — be the first to order! ☕
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-espresso/50 text-xs font-semibold uppercase tracking-wide">
            <th className="text-left pb-3 pl-2">#</th>
            <th className="text-left pb-3">Person</th>
            <th className="text-right pb-3">Orders</th>
            <th className="text-right pb-3">Total Spend</th>
            <th className="text-right pb-3 pr-2">Unpaid</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-cream">
          {data.map((row, i) => (
            <tr key={row.name} className="hover:bg-cream/30 transition-colors">
              <td className="py-2.5 pl-2 text-lg">{MEDALS[i] ?? `${i + 1}`}</td>
              <td className="py-2.5 font-medium text-espresso">{row.name}</td>
              <td className="py-2.5 text-right text-espresso/70">{row.count}</td>
              <td className="py-2.5 text-right font-semibold text-kopi">${row.total.toFixed(2)}</td>
              <td className="py-2.5 text-right pr-2">
                {row.unpaid > 0 ? (
                  <span className="text-red-500 font-medium">${row.unpaid.toFixed(2)}</span>
                ) : (
                  <span className="text-sage font-medium">✓ Paid</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
