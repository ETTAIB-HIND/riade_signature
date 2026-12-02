import type { Currency, Extras, PaymentMode, Pricing } from '../types'

/* ------------------------------ Règles métier ----------------------------- */

export const MIN_NIGHTS = 2
export const DEPOSIT_RATE = 0.3
export const TAX_PER_ADULT_NIGHT = 20 // MAD, toujours réglée sur place
export const DINNER_PRICE = 280 // MAD / adulte
export const HAMMAM_PRICE = 350 // MAD / adulte
export const FREE_CANCEL_DAYS = 7

/* --------------------------------- Prix ---------------------------------- */

export function convertAmount(amountMAD: number, currency: Currency): number {
  return Math.round(amountMAD * currency.rate * 100) / 100
}

export function formatPrice(amountMAD: number, currency: Currency): string {
  const value = convertAmount(amountMAD, currency)
  const digits = Number.isInteger(value) ? 0 : 2
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: currency.code,
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}

export function formatRating(rating: number): string {
  return rating.toFixed(1).replace('.', ',')
}

export function plural(n: number, singular: string, pluralForm?: string): string {
  return `${n} ${n > 1 ? (pluralForm ?? `${singular}s`) : singular}`
}

/* --------------------------------- Dates --------------------------------- */

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

export function toISODate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1)
}

export function todayISO(): string {
  return toISODate(new Date())
}

export function addDays(iso: string, days: number): string {
  const date = parseISODate(iso)
  date.setDate(date.getDate() + days)
  return toISODate(date)
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0
  const ms = parseISODate(checkOut).getTime() - parseISODate(checkIn).getTime()
  return Math.round(ms / 86_400_000)
}

export function formatDateShort(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(parseISODate(iso))
}

export function formatDateLong(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(parseISODate(iso))
}

/* ------------------------------- Validation ------------------------------- */

export function validateStay(args: {
  checkIn: string
  checkOut: string
  adults: number
  children: number
  capacity: number
}): string | null {
  const { checkIn, checkOut, adults, children, capacity } = args
  if (!checkIn || !checkOut) return "Choisissez vos dates d'arrivée et de départ."
  const nights = nightsBetween(checkIn, checkOut)
  if (nights < MIN_NIGHTS) return `Le séjour minimum est de ${MIN_NIGHTS} nuits.`
  if (adults + children > capacity) {
    return `Cette chambre accueille ${capacity} voyageurs au maximum.`
  }
  return null
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

export function isValidPhone(value: string): boolean {
  return value.replace(/\D/g, '').length >= 8
}

/* ------------------------------ Tarification ------------------------------ */

export function computePricing(args: {
  roomPriceMAD: number
  nights: number
  adults: number
  extras: Extras
  payment: PaymentMode
}): Pricing {
  const { roomPriceMAD, nights, adults, extras, payment } = args
  const roomTotal = roomPriceMAD * nights
  const dinner = extras.dinner ? DINNER_PRICE * adults : 0
  const hammam = extras.hammam ? HAMMAM_PRICE * adults : 0
  const extrasTotal = dinner + hammam
  const tax = TAX_PER_ADULT_NIGHT * adults * nights
  const total = roomTotal + extrasTotal + tax
  const paidOnline =
    payment === 'full'
      ? roomTotal + extrasTotal
      : Math.round(roomTotal * DEPOSIT_RATE * 100) / 100
  const dueAtRiad = total - paidOnline
  return { roomTotal, dinner, hammam, extrasTotal, tax, total, paidOnline, dueAtRiad }
}

/* ------------------------------- Référence -------------------------------- */

export function generateReference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return `RD-${code}`
}

/** Identifiant de démonstration non destiné à un usage de sécurité. */
export function makeId(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}
