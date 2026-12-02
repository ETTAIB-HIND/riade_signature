
import { useState, useRef, useEffect } from 'react'
import { CURRENCIES } from '../data/currencies'
import { useCurrency } from '../context/CurrencyContext'
import type { CurrencyCode } from '../types'

export default function CurrencySelector() {
  const { currency, setCurrency } = useCurrency()
  const [open, setOpen] = useState(false)
  const selectorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        selectorRef.current &&
        !selectorRef.current.contains(event.target as Node)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="currency-selector" ref={selectorRef}>
      <button
        type="button"
        className="currency-selector__trigger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span>{currency.code}</span>
        <svg
          className={`currency-selector__arrow${open ? ' is-open' : ''}`}
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="currency-selector__dropdown" role="listbox">
          {CURRENCIES.map((c) => (
            <button
              key={c.code}
              type="button"
              role="option"
              aria-selected={currency.code === c.code}
              className={`currency-selector__option${
                currency.code === c.code ? ' is-selected' : ''
              }`}
              onClick={() => {
                setCurrency(c.code as CurrencyCode)
                setOpen(false)
              }}
            >
              <span>{c.code}</span>
              <span className="currency-selector__symbol">{c.symbol}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
