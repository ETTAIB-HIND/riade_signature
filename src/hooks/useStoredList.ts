import { useCallback, useState } from 'react'
import { readJSON, writeJSON } from '../utils/storage'

/** Liste persistée dans localStorage (démo). Chaque appel relit le stockage au montage. */
export function useStoredList<T>(key: string) {
  const [items, setItems] = useState<T[]>(() => readJSON<T[]>(key, []))

  const commit = useCallback(
    (updater: (prev: T[]) => T[]) => {
      setItems((prev) => {
        const next = updater(prev)
        writeJSON(key, next)
        return next
      })
    },
    [key],
  )

  const add = useCallback((item: T) => commit((prev) => [item, ...prev]), [commit])
  const clear = useCallback(() => commit(() => []), [commit])

  return { items, add, commit, clear }
}
