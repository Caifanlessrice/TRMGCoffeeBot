import { useState, useEffect } from 'react'
import { onSnapshot, query, orderBy, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { ordersCol, db } from '../lib/firebase'
import type { Order } from '../types'
import { format } from 'date-fns'
import { isDemoMode, DEMO_ORDERS } from '../lib/demo-data'

function isOrderActiveToday(order: Order): boolean {
  const today = new Date()
  const dayName = format(today, 'EEE').toLowerCase() // mon, tue, wed, thu, fri
  const todayStr = format(today, 'yyyy-MM-dd')

  switch (order.recurrence) {
    case 'once':
      return order.date === todayStr
    case 'mon':
      return dayName === 'mon'
    case 'tue':
      return dayName === 'tue'
    case 'wed':
      return dayName === 'wed'
    case 'mon-wed':
      return ['mon', 'tue', 'wed'].includes(dayName)
    case 'daily':
      return ['mon', 'tue', 'wed', 'thu', 'fri'].includes(dayName)
    default:
      return false
  }
}

export function useOrders() {
  const demo = isDemoMode()
  const [orders, setOrders] = useState<Order[]>(demo ? DEMO_ORDERS : [])
  const [loading, setLoading] = useState(!demo)

  useEffect(() => {
    if (demo) return
    const q = query(ordersCol, orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, snap => {
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() } as Order)))
      setLoading(false)
    })
    return unsub
  }, [demo])

  const todaysOrders = orders.filter(isOrderActiveToday)

  async function addOrder(order: Omit<Order, 'id'>) {
    if (demo) {
      const newOrder: Order = { ...order, id: `demo-${Date.now()}` }
      setOrders(prev => [newOrder, ...prev])
      return
    }
    await addDoc(ordersCol, order)
  }

  async function markPaid(id: string, isPaid: boolean) {
    if (demo) {
      setOrders(prev => prev.map(o => o.id === id ? { ...o, isPaid } : o))
      return
    }
    await updateDoc(doc(db, 'orders', id), { isPaid })
  }

  async function markPersonPaid(personName: string, isPaid: boolean) {
    if (demo) {
      setOrders(prev => prev.map(o => o.personName === personName ? { ...o, isPaid } : o))
      return
    }
    await Promise.all(
      orders
        .filter(o => o.personName === personName)
        .map(o => updateDoc(doc(db, 'orders', o.id), { isPaid }))
    )
  }

  async function deleteOrder(id: string) {
    if (demo) {
      setOrders(prev => prev.filter(o => o.id !== id))
      return
    }
    await deleteDoc(doc(db, 'orders', id))
  }

  async function updateOrderPrice(id: string, unitPrice: number, quantity: number) {
    if (demo) {
      setOrders(prev => prev.map(o => o.id === id ? { ...o, unitPrice, quantity, totalPrice: unitPrice * quantity } : o))
      return
    }
    await updateDoc(doc(db, 'orders', id), {
      unitPrice,
      quantity,
      totalPrice: unitPrice * quantity,
    })
  }

  const uniquePersons = [...new Set(orders.map(o => o.personName))].sort()

  return { orders, todaysOrders, loading, addOrder, markPaid, markPersonPaid, deleteOrder, updateOrderPrice, uniquePersons, isDemo: demo }
}
