import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useEffect } from 'react'
import Layout from './components/Layout'
import Consolidated from './pages/Consolidated'
import Home from './pages/Home'
import Order from './pages/Order'
import Insights from './pages/Insights'
import Admin from './pages/Admin'
import Payment from './pages/Payment'
import { seedMenuIfEmpty, seedSettingsIfMissing } from './lib/seed'

function App() {
  useEffect(() => {
    // Seed menu and settings on first launch
    seedMenuIfEmpty().then(() => seedSettingsIfMissing()).catch(console.error)
  }, [])

  return (
    <BrowserRouter>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#3D2B1F',
            color: '#F5E6D3',
            borderRadius: '12px',
            fontWeight: '600',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#D4A853', secondary: '#3D2B1F' },
          },
        }}
      />
      <Layout>
        <Routes>
          <Route path="/" element={<Consolidated />} />
          <Route path="/home" element={<Home />} />
          <Route path="/order" element={<Order />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/payment" element={<Payment />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
