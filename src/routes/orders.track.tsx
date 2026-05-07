import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/orders/track')({
  component: () => (
    <div className="min-h-screen bg-[var(--cream)] max-w-md mx-auto flex items-center justify-center">
      <p className="text-[var(--text-secondary)]">Tracking coming soon</p>
    </div>
  ),
})