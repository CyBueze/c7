import { Link, useRouterState } from '@tanstack/react-router'
import { Home, ShoppingBag, ClipboardList } from 'lucide-react'

const navItems = [
  { to: '/home', icon: Home, label: 'Home' },
  { to: '/cart', icon: ShoppingBag, label: 'Cart', showBadge: true },
  { to: '/orders', icon: ClipboardList, label: 'Orders' },
]

// Temporary — will be replaced with real Zustand store later
let fakeCartCount = 2

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/90 backdrop-blur-xl border-t border-[var(--border)] z-50">
      <div className="flex items-center px-6 pt-2 pb-6">
        {navItems.map(({ to, icon: Icon, label, showBadge }) => {
          const isActive = pathname === to || pathname.startsWith(to + '/')
          return (
            <Link key={to} to={to} className="flex-1 flex flex-col items-center gap-1">
              <div className="relative">
                <Icon
                  size={22}
                  className={`transition-colors ${isActive ? 'text-[var(--orange)]' : 'text-[var(--text-hint)]'}`}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
                {showBadge && fakeCartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 bg-[var(--orange)] rounded-full text-white text-[9px] font-bold flex items-center justify-center px-1">
                    {fakeCartCount}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-medium transition-colors ${isActive ? 'text-[var(--orange)]' : 'text-[var(--text-hint)]'}`}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}