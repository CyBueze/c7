// ── Menu ─────────────────────────────────────────────────────────────────────

export interface Category {
  id: string
  name: string
  description?: string
  imageUrl?: string
  sortOrder: number
  isActive: boolean
}

export interface MenuItem {
  id: string
  categoryId: string
  name: string
  description?: string
  price: number
  imageUrl?: string
  isAvailable: boolean
}

// ── Orders ────────────────────────────────────────────────────────────────────

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'picked_up'
  | 'delivered'
  | 'cancelled'

export interface OrderItem {
  id: string
  menuItemId: string
  name: string
  quantity: number
  unitPrice: number
  subtotal: number
}

export interface Order {
  id: string
  guestName: string
  guestPhone: string
  riderId?: string
  riderName?: string
  riderPhone?: string
  status: OrderStatus
  deliveryAddress: string
  totalAmount: number
  notes?: string
  items: OrderItem[]
  createdAt: string
  updatedAt: string
}

// ── Guest checkout ────────────────────────────────────────────────────────────

export interface PlaceOrderPayload {
  guestName: string
  guestPhone: string
  deliveryAddress: string
  notes?: string
  items: { menuItemId: string; quantity: number }[]
}

// ── Staff ─────────────────────────────────────────────────────────────────────

export type StaffRole = 'rider' | 'kitchen' | 'admin'

export interface StaffUser {
  id: string
  name: string
  email: string
  role: StaffRole
  phone?: string
}

// ── SSE ───────────────────────────────────────────────────────────────────────

export interface OrderStatusEvent {
  orderId: string
  status: OrderStatus
  updatedAt: string
}