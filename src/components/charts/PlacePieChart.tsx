import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import type { Order } from '../../types'
import { PLACE_LABELS } from '../../types'

interface Props {
  orders: Order[]
}

const COLORS: Record<string, string> = {
  'old-tea-hut': '#D4A853',
  'ya-kun': '#c8902a',
  'huggs': '#8B5E3C',
}

export default function PlacePieChart({ orders }: Props) {
  const counts = orders.reduce<Record<string, number>>((acc, o) => {
    acc[o.place] = (acc[o.place] ?? 0) + o.quantity
    return acc
  }, {})

  const data = Object.entries(counts).map(([place, count]) => ({
    name: PLACE_LABELS[place as keyof typeof PLACE_LABELS] ?? place,
    value: count,
    place,
  }))

  if (data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-espresso/40 text-sm">
        No data yet ☕
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          paddingAngle={3}
          dataKey="value"
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          labelLine={false}
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={COLORS[entry.place] ?? '#8B5E3C'} />
          ))}
        </Pie>
        <Tooltip formatter={(v: number) => [v, 'Orders']} contentStyle={{ borderRadius: '12px', fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}
