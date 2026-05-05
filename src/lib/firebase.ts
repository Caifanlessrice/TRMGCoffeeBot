import { initializeApp } from 'firebase/app'
import { getFirestore, collection, enableIndexedDbPersistence } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)

// Enable offline persistence so the app works on flaky mobile connections
enableIndexedDbPersistence(db).catch(() => {
  // Persistence fails in some browsers — app still works online
})

export const ordersCol = collection(db, 'orders')
export const menuCol = collection(db, 'menu')
export const settingsDoc = 'settings/app'
