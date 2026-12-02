/**
 * Petites aides pour le stockage local (localStorage).
 * Démo uniquement : ne jamais y placer de mot de passe ni de donnée sensible.
 */

export const STORAGE_KEYS = {
  booking: 'riade-demo-booking-draft',
  bookings: 'riade-demo-bookings',
  applications: 'riade-demo-applications',
  transport: 'riade-demo-transport',
  user: 'riade-demo-user',
  favorites: 'riade-demo-favorites',
  currency: 'riade-currency',
} as const

export function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  } catch {
    return fallback
  }
}

export function writeJSON(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false // stockage plein ou indisponible : l'interface continue à fonctionner en mémoire
  }
}

export function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(key)
  } catch {
    /* rien à faire */
  }
}
