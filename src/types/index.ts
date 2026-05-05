export type Place = 'old-tea-hut' | 'ya-kun' | 'huggs'
export type Recurrence = 'once' | 'mon' | 'tue' | 'wed' | 'mon-wed' | 'daily'
export type OrderSize = 'regular' | 'large'

export interface MenuItem {
  id: string
  place: Place
  name: string
  category: string
  priceRegular: number
  priceLarge: number | null
  customizationOptions: string[]
  isAvailable: boolean
}

export interface Order {
  id: string
  personName: string
  place: Place
  drinkId: string
  drinkName: string
  size: OrderSize | null
  customizations: string[]
  quantity: number
  unitPrice: number
  totalPrice: number
  date: string       // YYYY-MM-DD
  recurrence: Recurrence
  isPaid: boolean
  createdAt: string  // ISO timestamp
}

export const PLACE_LABELS: Record<Place, string> = {
  'old-tea-hut': 'Old Tea Hut',
  'ya-kun': 'Ya Kun',
  'huggs': 'Huggs Coffee',
}

export const PLACE_EMOJIS: Record<Place, string> = {
  'old-tea-hut': '🍵',
  'ya-kun': '🍞',
  'huggs': '☕',
}

export const RECURRENCE_LABELS: Record<Recurrence, string> = {
  once: 'Just today',
  mon: 'Every Monday',
  tue: 'Every Tuesday',
  wed: 'Every Wednesday',
  'mon-wed': 'Mon–Wed (recurring)',
  daily: 'Daily (Mon–Fri)',
}

export const PLACE_COLORS: Record<Place, { bg: string; border: string; text: string }> = {
  'old-tea-hut': { bg: 'bg-amber-50', border: 'border-amber-300', text: 'text-amber-800' },
  'ya-kun': { bg: 'bg-orange-50', border: 'border-orange-300', text: 'text-orange-800' },
  'huggs': { bg: 'bg-brown-50', border: 'border-kopi', text: 'text-kopi' },
}
