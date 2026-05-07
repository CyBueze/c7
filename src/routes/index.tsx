import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: OnboardingScreen,
})

function OnboardingScreen() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[var(--cream)] max-w-md mx-auto flex flex-col">

      {/* Top illustration area */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pt-20">

        {/* Logo mark */}
        <div className="w-24 h-24 bg-[var(--orange)] rounded-[32px] flex items-center justify-center mb-8 shadow-[0_20px_60px_rgba(255,107,0,0.3)]">
          <span className="text-white text-4xl font-bold tracking-tight">C7</span>
        </div>

        {/* Brand name */}
        <h1 className="text-[36px] font-bold tracking-tight text-[var(--text-primary)] text-center leading-tight">
          C7 Foods
        </h1>

        {/* Tagline */}
        <p className="text-[16px] text-[var(--text-secondary)] text-center mt-3 leading-relaxed max-w-[260px]">
          Fresh meals delivered fast, straight to your door
        </p>

        {/* Decorative food pills */}
        <div className="flex gap-2.5 mt-10 flex-wrap justify-center">
          {['🍗 Grilled', '🍔 Burgers', '🥗 Salads', '🍜 Noodles', '🥤 Drinks'].map((item) => (
            <span
              key={item}
              className="bg-white border border-[var(--border)] rounded-full px-4 py-2 text-[13px] font-medium text-[var(--text-secondary)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="px-6 pb-12 pt-6 flex flex-col gap-3">

        {/* Feature hints */}
        <div className="flex justify-center gap-6 mb-4">
          {[
            { icon: '⚡', label: 'Fast delivery' },
            { icon: '🔥', label: 'Fresh daily' },
            { icon: '📍', label: 'Track live' },
          ].map(({ icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="text-xl">{icon}</span>
              <span className="text-[11px] font-medium text-[var(--text-secondary)]">{label}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate({ to: '/home' })}
          className="w-full bg-[var(--orange)] text-white font-semibold text-[16px] py-4 rounded-2xl active:scale-[0.97] transition-all shadow-[0_8px_30px_rgba(255,107,0,0.35)]"
        >
          Get started
        </button>

        <p className="text-center text-[12px] text-[var(--text-hint)]">
          No account needed · Order as guest
        </p>
      </div>

    </div>
  )
}