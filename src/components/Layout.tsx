import { NavLink, useLocation } from 'react-router-dom'
import { ClipboardList, Coffee, BarChart2, ShieldCheck, QrCode, FlaskConical } from 'lucide-react'
import { isDemoMode } from '../lib/demo-data'

const navItems = [
  { to: '/', label: 'Orders', icon: ClipboardList },
  { to: '/order', label: 'Add Order', icon: Coffee },
  { to: '/insights', label: 'Insights', icon: BarChart2 },
  { to: '/payment', label: 'Pay', icon: QrCode },
  { to: '/admin', label: 'Admin', icon: ShieldCheck },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation()
  const demo = isDemoMode()

  const activeLabel = navItems.find(n => n.to === pathname)?.label ?? ''

  return (
    <div className="min-h-screen bg-parchment flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-56 fixed top-0 left-0 h-full bg-espresso shadow-lg z-30">
        <div className="px-6 py-5 border-b border-kopi-dark">
          <div className="flex items-center gap-3">
            <span className="text-3xl">☕</span>
            <div>
              <p className="font-display font-bold text-cream text-base leading-tight">TRMG Coffee Bot</p>
              <p className="text-amber/70 text-[10px] font-medium mt-0.5">Coded using Claude ✦</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium ${
                  isActive
                    ? 'bg-kopi text-cream shadow-md'
                    : 'text-cream/60 hover:text-cream hover:bg-white/10'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-6 py-4 border-t border-kopi-dark">
          <p className="text-cream/30 text-xs">TRMG © 2025</p>
          <p className="text-cream/20 text-[10px] mt-0.5">Coded using Claude ✦</p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-56 pb-24 md:pb-0 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 py-6">
          {/* Demo mode banner */}
          {demo && (
            <div className="mb-4 flex items-center gap-2 bg-amber/15 border border-amber/40 rounded-xl px-4 py-2.5">
              <FlaskConical size={15} className="text-amber-dark flex-shrink-0" />
              <p className="text-xs font-semibold text-amber-dark">
                Demo mode — sample data only. Add Firebase credentials to .env to go live.
              </p>
            </div>
          )}

          {/* Mobile header */}
          <div className="md:hidden flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">☕</span>
              <div>
                <p className="font-display font-bold text-espresso text-sm leading-tight">TRMG Coffee Bot</p>
                <p className="text-espresso/40 text-[10px] font-medium">Coded using Claude ✦</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-kopi bg-cream px-3 py-1 rounded-full">
              {activeLabel}
            </span>
          </div>
          {children}
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-espresso border-t border-kopi-dark z-30 px-2 py-2 flex justify-around items-center safe-bottom">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                isActive
                  ? 'text-amber'
                  : 'text-cream/50 hover:text-cream'
              }`
            }
          >
            <Icon size={20} />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
