import { z } from 'zod'

export const checkoutSchema = z.object({
  guestName: z.string().min(2, 'Enter your name'),
  guestPhone: z.string().min(10, 'Enter a valid phone number'),
  deliveryAddress: z.string().min(10, 'Enter your full delivery address'),
  notes: z.string().optional(),
})

export const staffLoginSchema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type CheckoutFormValues = z.infer<typeof checkoutSchema>
export type StaffLoginValues = z.infer<typeof staffLoginSchema>