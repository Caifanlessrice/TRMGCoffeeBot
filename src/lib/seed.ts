import { getDocs, writeBatch, doc, setDoc } from 'firebase/firestore'
import { db, menuCol, settingsDoc } from './firebase'
import { MENU_DATA } from './menu-data'

export async function seedMenuIfEmpty() {
  const snap = await getDocs(menuCol)
  if (!snap.empty) return

  const batch = writeBatch(db)
  MENU_DATA.forEach(item => {
    batch.set(doc(menuCol, item.id), item)
  })
  await batch.commit()
}

export async function seedSettingsIfMissing() {
  const ref = doc(db, settingsDoc)
  const snap = await getDocs(menuCol) // cheap check — if menu seeded, settings may need seeding
  if (snap.empty) return // will seed settings after menu
  await setDoc(ref, {
    payNowPhone: import.meta.env.VITE_PAYNOW_PHONE || '+65XXXXXXXX',
    orderDays: ['monday', 'tuesday', 'wednesday'],
    appName: 'TRMG Coffee Bot',
  }, { merge: true })
}
