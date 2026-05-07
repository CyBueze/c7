import { useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { Search } from 'lucide-react'
import { BottomNav } from '#/components/BottomNav'

export const Route = createFileRoute('/home')({
  component: HomeScreen,
})

const CATEGORIES = [
  { id: '1', name: 'Popular', icon: '🔥' },
  { id: '2', name: 'Mains', icon: '🍽' },
  { id: '3', name: 'Sides', icon: '🥗' },
  { id: '4', name: 'Drinks', icon: '🥤' },
  { id: '5', name: 'Desserts', icon: '🍰' },
]

const MENU_ITEMS = [
  {
    id: '1',
    name: 'Grilled Chicken Platter',
    description: 'Smoky grilled thighs, jollof rice, coleslaw',
    price: 3500,
    tag: '🔥 Best seller',
    emoji: '🍗',
  },
  {
    id: '2',
    name: 'C7 Signature Burger',
    description: 'Double beef, caramelised onion, C7 sauce',
    price: 4200,
    tag: '⭐ Chef\'s pick',
    emoji: '🍔',
  },
  {
    id: '3',
    name: 'Pepper Soup Noodles',
    description: 'Rich catfish broth, fresh noodles, herbs',
    price: 2800,
    tag: null,
    emoji: '🍜',
  },
  {
    id: '4',
    name: 'Jollof Rice & Chicken',
    description: 'Party jollof, fried chicken, plantain',
    price: 3200,
    tag: '❤️ Fan favourite',
    emoji: '🍛',
  },
  {
    id: '5',
    name: 'Zobo Chilled',
    description: 'Hibiscus, ginger, cold pressed',
    price: 800,
    tag: null,
    emoji: '🥤',
  },
]

function HomeScreen() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('1')
  const [justAdded, setJustAdded] = useState<string | null>(null)

  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  function handleAdd(id: string) {
    setJustAdded(id)
    setTimeout(() => setJustAdded(null), 700)
  }

  return (
    <div className="min-h-screen bg-[var(--cream)] max-w-md mx-auto relative">
      <div className="h-14" />

      {/* Header */}
      <div className="px-5 pb-4">
        <p className="text-[13px] text-[var(--text-secondary)]">{greeting} 👋</p>
        <h1 className="text-[30px] font-bold tracking-tight mt-0.5">
          What'll it <span className="text-[var(--orange)]">be?</span>
        </h1>
      </div>

      {/* Search bar */}
      <div className="px-5 pb-5">
        <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3 border border-[var(--border)]">
          <Search size={17} className="text-[var(--text-hint)]" />
          <span className="text-sm text-[var(--text-hint)]">
            Search dishes, drinks...
          </span>
        </div>
      </div>

      {/* Promo banner */}
      <div className="px-5 pb-6">
        <div className="bg-[var(--orange)] rounded-[20px] p-5 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white/10" />
          <div className="absolute right-8 -bottom-8 w-20 h-20 rounded-full bg-white/[0.07]" />
          <p className="text-[11px] font-semibold text-white/70 uppercase tracking-widest">
            Today's deal
          </p>
          <h2 className="text-xl font-bold text-white mt-1 leading-tight">
            Free delivery<br />on first order
          </h2>
          <p className="text-xs text-white/75 mt-1">No code needed</p>
          <div className="mt-4 inline-block bg-white rounded-full px-4 py-1.5 text-xs font-semibold text-[var(--orange)]">
            Order now
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-5 mb-3">
        <h2 className="text-[17px] font-bold tracking-tight">Categories</h2>
      </div>

      <div className="flex gap-2.5 px-5 pb-5 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl border transition-all text-[11px] font-semibold whitespace-nowrap ${
                isActive
                  ? 'bg-[var(--orange)] border-[var(--orange)] text-white'
                  : 'bg-white border-[var(--border)] text-[var(--text-secondary)]'
              }`}
            >
              <span className="text-xl">{cat.icon}</span>
              {cat.name}
            </button>
          )
        })}
      </div>

      {/* Menu items */}
      <div className="px-5 mb-3">
        <h2 className="text-[17px] font-bold tracking-tight">Popular now</h2>
      </div>

      <div className="px-5 pb-28 space-y-3">
        {MENU_ITEMS.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-[20px] border border-[var(--border)] p-3.5 flex gap-3"
          >
            {/* Image placeholder */}
            <div className="w-20 h-20 rounded-2xl bg-[var(--orange-light)] flex items-center justify-center text-3xl flex-shrink-0">
              {item.emoji}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-[15px] font-semibold leading-snug">{item.name}</p>
              {item.tag && (
                <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--orange-light)] text-[var(--orange)]">
                  {item.tag}
                </span>
              )}
              <p className="text-[12px] text-[var(--text-secondary)] mt-1 leading-relaxed line-clamp-2">
                {item.description}
              </p>
              <div className="flex items-center justify-between mt-2.5">
                <span className="text-[16px] font-bold text-[var(--orange)]">
                  ₦{item.price.toLocaleString()}
                </span>
                <button
                  onClick={() => handleAdd(item.id)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-medium transition-all active:scale-90 ${
                    justAdded === item.id ? 'bg-green-500' : 'bg-[var(--orange)]'
                  }`}
                >
                  {justAdded === item.id ? '✓' : '+'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  )
}