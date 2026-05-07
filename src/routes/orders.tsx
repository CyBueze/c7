import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/orders')({
  component: () => (
    <div className="min-h-screen bg-[var(--cream)] max-w-md mx-auto flex items-center justify-center">
      <p className="text-[var(--text-secondary)]">Orders coming soon</p>
    </div>
  ),
})