import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import type { Order } from '../../types'

interface Props {
  orders: Order[]
}

const COLORS = ['#8B5E3C', '#D4A853', '#a87050', '#c8902a', '#6b4429', '#e8c9a0']

export default function SpendBarChart({ orders }: Props) {
  const data = Object.entries(
    orders.reduce<Record<string, number>>((acc, o) => {
      acc[o.personName] = (acc[o.personName] ?? 0) + o.totalPrice
      return acc
    }, {})
  )
    .map(([name, total]) => ({ name, total: Number(total.toFixed(2)) }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 10)

  if (data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-espresso/40 text-sm">
        No data yet — place some orders! ☕
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 4, left: -16, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F5E6D3" />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#3D2B1F' }} />
        <YAxis tick={{ fontSize: 11, fill: '#3D2B1F' }} tickFormatter={v => `$${v}`} />
        <Tooltip
          formatter={(v: number) => [`$${v.toFixed(2)}`, 'Total Spend']}
          contentStyle={{ borderRadius: '12px', border: '1px solid #F5E6D3', fontSize: 12 }}
        />
        <Bar dataKey="total" radius={[6, 6, 0, 0]}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
