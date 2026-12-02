import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { CURRENCIES } from '../data/currencies'
import type { Currency, CurrencyCode } from '../types'
import { formatPrice } from '../utils/format'

const STORAGE_KEY = 'riade-currency'

interface CurrencyContextValue {
  currency: Currency
  setCurrency: (code: CurrencyCode) => void
  /** Convertit un montant en MAD et le formate dans la devise active. */
  format: (amountMAD: number) => string
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null)

function readStoredCurrency(): Currency {
  try {
    const code = window.localStorage.getItem(STORAGE_KEY)
    return CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0]
  } catch {
    return CURRENCIES[0]
  }
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(readStoredCurrency)

  const setCurrency = useCallback((code: CurrencyCode) => {
    const next = CURRENCIES.find((c) => c.code === code)
    if (!next) return
    setCurrencyState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, code)
    } catch {
      /* stockage indisponible : on garde le choix en mémoire */
    }
  }, [])

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      setCurrency,
      format: (amountMAD: number) => formatPrice(amountMAD, currency),
    }),
    [currency, setCurrency],
  )

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency doit être utilisé dans un CurrencyProvider')
  return ctx
}
