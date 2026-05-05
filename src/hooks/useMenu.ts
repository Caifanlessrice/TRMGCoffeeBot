import { useState, useEffect } from 'react'
import { onSnapshot, updateDoc, doc } from 'firebase/firestore'
import { menuCol, db } from '../lib/firebase'
import type { MenuItem } from '../types'
import { isDemoMode, DEMO_MENU } from '../lib/demo-data'
import { MENU_DATA } from '../lib/menu-data'

export function useMenu() {
  const demo = isDemoMode()
  const [menu, setMenu] = useState<MenuItem[]>(demo ? MENU_DATA : [])
  const [loading, setLoading] = useState(!demo)

  useEffect(() => {
    if (demo) return
    const unsub = onSnapshot(menuCol, snap => {
      setMenu(snap.docs.map(d => ({ id: d.id, ...d.data() } as MenuItem)))
      setLoading(false)
    })
    return unsub
  }, [demo])

  async function updateItemPrice(id: string, priceRegular: number, priceLarge: number | null) {
    if (demo) {
      setMenu(prev => prev.map(m => m.id === id ? { ...m, priceRegular, priceLarge } : m))
      return
    }
    await updateDoc(doc(db, 'menu', id), { priceRegular, priceLarge })
  }

  async function toggleAvailability(id: string, isAvailable: boolean) {
    if (demo) {
      setMenu(prev => prev.map(m => m.id === id ? { ...m, isAvailable } : m))
      return
    }
    await updateDoc(doc(db, 'menu', id), { isAvailable })
  }

  return { menu, loading, updateItemPrice, toggleAvailability, isDemo: demo }
}
