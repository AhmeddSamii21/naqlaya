export type TimeSlot = 'صباحاً' | 'ظهراً' | 'مساءً'

export interface BookingLocation {
  address: string
  floor: number
  elevator: boolean
}

export interface Booking {
  reference: string
  companyId: number
  companyName: string
  customerName: string
  phone: string
  from: BookingLocation
  to: BookingLocation
  movingDate: string
  timeSlot: TimeSlot
  rooms: number
  services: string[]
  notes: string
  totalPrice: number
  createdAt: string
}

export const BOOKINGS_KEY = 'naqlaya-bookings'

export function loadBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as Booking[]) : []
  } catch {
    return []
  }
}

export function generateBookingReference(existing: Booking[]): string {
  let reference = ''

  do {
    const digits = Math.floor(1000 + Math.random() * 9000)
    reference = `NQ-${digits}`
  } while (existing.some((booking) => booking.reference === reference))

  return reference
}

export function saveBooking(booking: Booking): boolean {
  try {
    const bookings = loadBookings()
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify([...bookings, booking]))
    return true
  } catch {
    return false
  }
}

export function cancelBooking(reference: string): boolean {
  try {
    const bookings = loadBookings()
    localStorage.setItem(
      BOOKINGS_KEY,
      JSON.stringify(
        bookings.filter((booking) => booking.reference !== reference),
      ),
    )
    return true
  } catch {
    return false
  }
}
