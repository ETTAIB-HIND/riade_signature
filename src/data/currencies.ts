import type { Currency } from '../types'

// Taux fictifs, configurables (depuis le dirham marocain).
export const CURRENCIES: Currency[] = [
  { code: 'MAD', label: 'Dirham marocain', symbol: 'MAD', rate: 1 },
  { code: 'EUR', label: 'Euro', symbol: '€', rate: 0.092 },
  { code: 'USD', label: 'Dollar américain', symbol: '$', rate: 0.1 },
]
