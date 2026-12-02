import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { properties } from '../data/properties'
import { rooms } from '../data/rooms'
import type { BookingState, Extras, GuestInfo, PaymentMode, Pricing, Property, Room } from '../types'
import { MIN_NIGHTS, addDays, computePricing, nightsBetween, todayISO } from '../utils/format'

interface BookingContextValue {
  state: BookingState
  setCheckIn: (iso: string) => void
  setCheckOut: (iso: string) => void
  setGuests: (adults: number, children: number) => void
  selectRoom: (roomId: string | null) => void
  updateGuest: (patch: Partial<GuestInfo>) => void
  setExtras: (patch: Partial<Extras>) => void
  setPayment: (payment: PaymentMode) => void
  setReference: (reference: string | null) => void
  reset: () => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

function createInitialState(): BookingState {
  const checkIn = addDays(todayISO(), 21)
  return {
    checkIn,
    checkOut: addDays(checkIn, 3),
    adults: 2,
    children: 0,
    roomId: null,
    guest: { firstName: '', lastName: '', email: '', phone: '', country: 'Maroc', notes: '' },
    extras: { dinner: false, hammam: false },
    payment: 'deposit',
    reference: null,
  }
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BookingState>(createInitialState)

  const setCheckIn = useCallback((iso: string) => {
    setState((s) => {
      const minOut = iso ? addDays(iso, MIN_NIGHTS) : s.checkOut
      const checkOut = iso && (!s.checkOut || s.checkOut < minOut) ? minOut : s.checkOut
      return { ...s, checkIn: iso, checkOut }
    })
  }, [])

  const setCheckOut = useCallback((iso: string) => setState((s) => ({ ...s, checkOut: iso })), [])
  const setGuests = useCallback(
    (adults: number, kids: number) => setState((s) => ({ ...s, adults, children: kids })),
    [],
  )
  const selectRoom = useCallback((roomId: string | null) => setState((s) => ({ ...s, roomId })), [])
  const updateGuest = useCallback(
    (patch: Partial<GuestInfo>) => setState((s) => ({ ...s, guest: { ...s.guest, ...patch } })),
    [],
  )
  const setExtras = useCallback(
    (patch: Partial<Extras>) => setState((s) => ({ ...s, extras: { ...s.extras, ...patch } })),
    [],
  )
  const setPayment = useCallback((payment: PaymentMode) => setState((s) => ({ ...s, payment })), [])
  const setReference = useCallback(
    (reference: string | null) => setState((s) => ({ ...s, reference })),
    [],
  )
  const reset = useCallback(() => setState(createInitialState()), [])

  const value = useMemo<BookingContextValue>(
    () => ({
      state,
      setCheckIn,
      setCheckOut,
      setGuests,
      selectRoom,
      updateGuest,
      setExtras,
      setPayment,
      setReference,
      reset,
    }),
    [state, setCheckIn, setCheckOut, setGuests, selectRoom, updateGuest, setExtras, setPayment, setReference, reset],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking doit être utilisé dans un BookingProvider')
  return ctx
}

interface BookingDetails {
  room: Room | undefined
  property: Property | undefined
  nights: number
  pricing: Pricing | null
}

/** Chambre, maison, nuits et tarification dérivés de l'état de réservation. */
export function useBookingDetails(): BookingDetails {
  const { state } = useBooking()
  return useMemo(() => {
    const room = rooms.find((r) => r.id === state.roomId)
    const property = room ? properties.find((p) => p.id === room.propertyId) : undefined
    const nights = nightsBetween(state.checkIn, state.checkOut)
    const pricing = room
      ? computePricing({
          roomPriceMAD: room.price,
          nights,
          adults: state.adults,
          extras: state.extras,
          payment: state.payment,
        })
      : null
    return { room, property, nights, pricing }
  }, [state])
}
