import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { STORAGE_KEYS, readJSON, writeJSON } from '../utils/storage'

interface FavoritesValue {
  favorites: string[]
  isFavorite: (propertyId: string) => boolean
  toggle: (propertyId: string) => void
}

const FavoritesContext = createContext<FavoritesValue | null>(null)

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => readJSON<string[]>(STORAGE_KEYS.favorites, []))

  const toggle = useCallback((propertyId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(propertyId) ? prev.filter((id) => id !== propertyId) : [...prev, propertyId]
      writeJSON(STORAGE_KEYS.favorites, next)
      return next
    })
  }, [])

  const value = useMemo<FavoritesValue>(
    () => ({ favorites, toggle, isFavorite: (id) => favorites.includes(id) }),
    [favorites, toggle],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites(): FavoritesValue {
  const ctx = useContext(FavoritesContext)
  if (!ctx) throw new Error('useFavorites doit être utilisé dans un FavoritesProvider')
  return ctx
}
