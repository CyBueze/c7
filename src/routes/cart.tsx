import { useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ArrowLeft, Minus, Plus, Lock } from 'lucide-react'
import { BottomNav } from '#/components/BottomNav'

export const Route = createFileRoute('/cart')({
  component: CartScreen,
})

// Hardcoded for now — will be replaced with Zustand store
const FAKE_CART = [
  { id: '1', name: 'Grilled Chicken Platter', price: 3500, quantity: 1, emoji: '🍗' },
  { id: '2', name: 'C7 Signature Burger', price: 4200, quantity: 1, emoji: '🍔' },
  { id: '3', name: 'Pepper Soup Noodles', price: 2800, quantity: 1, emoji: '🍜' },
]

const DELIVERY_FEE = 500
const SERVICE_CHARGE = 200

function CartScreen() {
  const navigate = useNavigate()
  const [items, setItems] = useState(FAKE_CART)
  const [step, setStep] = useState<'cart' | 'details'>('cart')

  // Form state — will be replaced with TanStack Form later
  const [form, setForm] = useState({
    guestName: '',
    guestPhone: '',
    deliveryAddress: '',
    notes: '',
  })

  function updateQty(id: string, delta: number) {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    )
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const grandTotal = subtotal + DELIVERY_FEE + SERVICE_CHARGE

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--cream)] max-w-md mx-auto flex flex-col">
        <div className="h-14" />
        <div className="px-5 pb-4">
          <button
            onClick={() => navigate({ to: '/home' })}
            className="flex items-center gap-1.5 text-[var(--orange)] text-sm font-medium mb-3"
          >
            <ArrowLeft size={17} /> Back
          </button>
          <h1 className="text-[28px] font-bold tracking-tight">Your Cart</h1>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-32 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-[15px] font-semibold">Cart is empty</p>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Add something delicious first
          </p>
          <button
            onClick={() => navigate({ to: '/home' })}
            className="mt-6 bg-[var(--orange)] text-white font-semibold text-sm px-6 py-3 rounded-2xl active:scale-[0.97] transition-all"
          >
            Browse menu
          </button>
        </div>
        <BottomNav />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--cream)] max-w-md mx-auto">
      <div className="h-14" />

      {/* Header */}
      <div className="px-5 pb-4">
        <button
          onClick={() =>
            step === 'details' ? setStep('cart') : navigate({ to: '/home' })
          }
          className="flex items-center gap-1.5 text-[var(--orange)] text-sm font-medium mb-3"
        >
          <ArrowLeft size={17} />
          {step === 'details' ? 'Back to cart' : 'Back'}
        </button>
        <h1 className="text-[28px] font-bold tracking-tight">
          {step === 'cart' ? 'Your Cart' : 'Delivery details'}
        </h1>
        {step === 'cart' && (
          <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">
            {items.length} item{items.length !== 1 ? 's' : ''} · C7 Foods
          </p>
        )}
      </div>

      {step === 'cart' ? (
        <>
          {/* Cart items */}
          <div className="px-5 space-y-3 pb-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-[20px] border border-[var(--border)] p-3 flex items-center gap-3"
              >
                <div className="w-14 h-14 rounded-2xl bg-[var(--orange-light)] flex items-center justify-center text-2xl flex-shrink-0">
                  {item.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-semibold truncate">{item.name}</p>
                  <p className="text-[13px] font-bold text-[var(--orange)] mt-0.5">
                    ₦{(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="w-7 h-7 rounded-full border border-[var(--border)] bg-[var(--cream)] flex items-center justify-center"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="text-[14px] font-semibold w-4 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="w-7 h-7 rounded-full border border-[var(--border)] bg-[var(--cream)] flex items-center justify-center"
                  >
                    <Plus size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className="mx-5 bg-white rounded-[20px] border border-[var(--border)] p-4 space-y-2 mb-5">
            {[
              { label: 'Subtotal', value: subtotal },
              { label: 'Delivery fee', value: DELIVERY_FEE },
              { label: 'Service charge', value: SERVICE_CHARGE },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between">
                <span className="text-[13px] text-[var(--text-secondary)]">{label}</span>
                <span className="text-[13px] font-medium">₦{value.toLocaleString()}</span>
              </div>
            ))}
            <div className="border-t border-[var(--border)] pt-2 flex justify-between">
              <span className="text-[15px] font-bold">Total</span>
              <span className="text-[17px] font-bold text-[var(--orange)]">
                ₦{grandTotal.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Proceed button */}
          <div className="px-5 pb-32">
            <button
              onClick={() => setStep('details')}
              className="w-full bg-[var(--orange)] text-white font-semibold text-[16px] py-4 rounded-2xl active:scale-[0.97] transition-all shadow-[0_8px_30px_rgba(255,107,0,0.25)]"
            >
              Proceed · ₦{grandTotal.toLocaleString()}
            </button>
          </div>
        </>
      ) : (
        <>
          {/* Delivery details form */}
          <div className="px-5 pb-32 space-y-4">

            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-[var(--text-primary)]">
                Your name
              </label>
              <input
                type="text"
                placeholder="Ada Okafor"
                value={form.guestName}
                onChange={(e) => setForm((f) => ({ ...f, guestName: e.target.value }))}
                className="w-full bg-white border border-[var(--border)] rounded-[14px] px-4 py-3.5 text-sm placeholder:text-[var(--text-hint)] focus:outline-none focus:border-[var(--orange)] transition-colors"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-[var(--text-primary)]">
                Phone number
              </label>
              <input
                type="tel"
                placeholder="08012345678"
                value={form.guestPhone}
                onChange={(e) => setForm((f) => ({ ...f, guestPhone: e.target.value }))}
                className="w-full bg-white border border-[var(--border)] rounded-[14px] px-4 py-3.5 text-sm placeholder:text-[var(--text-hint)] focus:outline-none focus:border-[var(--orange)] transition-colors"
              />
            </div>

            {/* Address */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-[var(--text-primary)]">
                Delivery address
              </label>
              <textarea
                rows={2}
                placeholder="5 Admiralty Way, Lekki Phase 1, Lagos"
                value={form.deliveryAddress}
                onChange={(e) => setForm((f) => ({ ...f, deliveryAddress: e.target.value }))}
                className="w-full bg-white border border-[var(--border)] rounded-[14px] px-4 py-3.5 text-sm placeholder:text-[var(--text-hint)] focus:outline-none focus:border-[var(--orange)] transition-colors resize-none"
              />
            </div>

            {/* Notes */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-[var(--text-primary)]">
                Notes{' '}
                <span className="text-[var(--text-hint)] font-normal">(optional)</span>
              </label>
              <input
                type="text"
                placeholder="Any special instructions?"
                value={form.notes}
                onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                className="w-full bg-white border border-[var(--border)] rounded-[14px] px-4 py-3.5 text-sm placeholder:text-[var(--text-hint)] focus:outline-none focus:border-[var(--orange)] transition-colors"
              />
            </div>

            {/* Place order */}
            <button
              onClick={() => navigate({ to: '/orders/track' })}
              className="w-full bg-[var(--orange)] text-white font-semibold text-[16px] py-4 rounded-2xl active:scale-[0.97] transition-all shadow-[0_8px_30px_rgba(255,107,0,0.25)] flex items-center justify-center gap-2 mt-2"
            >
              <Lock size={16} />
              Place order · ₦{grandTotal.toLocaleString()}
            </button>

            <p className="text-center text-[12px] text-[var(--text-hint)]">
              By placing your order you agree to our terms
            </p>
          </div>
        </>
      )}

      <BottomNav />
    </div>
  )
}