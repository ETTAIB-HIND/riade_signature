import { Link } from 'react-router-dom'
import { useCurrency } from '../context/CurrencyContext'
import type { Room } from '../types'
import { roomImage } from '../utils/images'
import { buttonClass } from './Button'
import ImageSlot, { toneFor } from './ImageSlot'
import { BedIcon, RulerIcon, UsersIcon } from './Icons'

export default function RoomCard({ room }: { room: Room }) {
  const { format } = useCurrency()

  return (
    <article className="card room-card">
      <ImageSlot
        label={room.name}
        imageUrl={roomImage(room)}
        aspectRatio="16 / 10"
        tone={toneFor(room.id)}
      />
      <div className="card__body">
        <p className="property-card__style">{room.type}</p>
        <h3 className="property-card__name">{room.name}</h3>
        <ul className="meta-list">
          <li>
            <UsersIcon size={16} /> {room.capacity} voyageurs
          </li>
          <li>
            <RulerIcon size={16} /> {room.size} m²
          </li>
          <li>
            <BedIcon size={16} /> {room.beds}
          </li>
        </ul>
        <p className="room-card__desc">{room.description}</p>
        <div className="room-card__foot">
          <p className="price">
            <strong>{format(room.price)}</strong>
            <span className="price__unit"> / nuit, petit-déjeuner inclus</span>
          </p>
          <Link to={`/rooms/${room.id}`} className={buttonClass({ variant: 'ghost', size: 'sm' })}>
            Voir la chambre
          </Link>
        </div>
      </div>
    </article>
  )
}