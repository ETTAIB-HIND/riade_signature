export type DestinationCategory = 'impériale' | 'médina' | 'côte' | 'montagne' | 'désert'

export interface Destination {
  id: string
  name: string
  region: string
  category: DestinationCategory
  description: string
  imageLabel: string
  tagline?: string
}

export type PropertyType =
  | 'Riad'
  | 'Maison d’hôtes'
  | 'Kasbah'
  | 'Camp de luxe'
  | 'Villa'
  | 'Hôtel boutique'

export interface Property {
  id: string
  destinationId: string
  name: string
  style: string
  type?: PropertyType
  roomCount?: number
  address: string
  description: string
  rating: number
  reviewCount: number
  amenities: string[]
  minPrice: number // MAD
  isFeatured?: boolean
}

export type RoomType =
  | 'Standard'
  | 'Deluxe'
  | 'Superior'
  | 'Suite Junior'
  | 'Suite Royale'
  | 'Familiale'

export interface Room {
  id: string
  propertyId: string
  name: string
  type: RoomType
  description: string
  capacity: number
  beds: string
  size: number
  price: number // MAD
  amenities: string[]
}

export type CurrencyCode = 'MAD' | 'EUR' | 'USD'

export interface Currency {
  code: CurrencyCode
  label: string
  symbol: string
  rate: number // taux depuis MAD
}

export interface GuestInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  country: string
  notes: string
}

export interface Extras {
  dinner: boolean
  hammam: boolean
}

export type PaymentMode = 'deposit' | 'full'

export interface BookingState {
  checkIn: string // ISO (AAAA-MM-JJ)
  checkOut: string
  adults: number
  children: number
  roomId: string | null
  guest: GuestInfo
  extras: Extras
  payment: PaymentMode
  reference: string | null
}

export interface Pricing {
  roomTotal: number
  dinner: number
  hammam: number
  extrasTotal: number
  tax: number
  total: number
  paidOnline: number
  dueAtRiad: number
}


// Données de démonstration pour les demandes de services et partenariats.
export type TransportService = 'airport' | 'driver' | 'private_driver' | 'intercity' | 'excursion'
export interface TransportRequest {
  id: string
  service: TransportService
  from: string
  to: string
  date: string
  time: string
  passengers: number
  email: string
  notes: string
  createdAt: string
}
export type PropertyKind = PropertyType | 'Autre'
export type ApplicationStatus = 'pending' | 'approved' | 'rejected'
export interface PartnerApplication {
  id: string
  propertyName: string
  ownerName: string
  email: string
  phone: string
  city: string
  type: PropertyKind
  rooms: number
  description: string
  notes: string
  status: ApplicationStatus
  createdAt: string
  reviewedAt?: string
}

export interface Experience {
  id: string
  title: string
  text: string
  priceMAD: number | null
  priceNote: string
  imageLabel: string
}
export interface Testimonial {
  id: string
  author: string
  origin: string
  stay: string
  rating: number
  quote: string
}
