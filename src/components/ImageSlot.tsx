import { useEffect, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

export type ImageTone = 'warm' | 'olive' | 'clay' | 'cream'
export type SlotAspect = '4 / 3' | '16 / 10' | '4 / 5' | '1 / 1' | 'auto'

const TONES: ImageTone[] = ['warm', 'clay', 'cream', 'olive']

export function toneFor(id: string): ImageTone {
  let sum = 0
  for (let i = 0; i < id.length; i += 1) sum += id.charCodeAt(i)
  return TONES[sum % TONES.length]
}

interface ImageSlotProps {
  label: string
  aspectRatio?: SlotAspect
  tone?: ImageTone
  showLabel?: boolean
  className?: string
  children?: ReactNode
  imageUrl?: string
}

export default function ImageSlot({
  label,
  aspectRatio = '4 / 3',
  tone = 'warm',
  showLabel = true,
  className = '',
  children,
  imageUrl,
}: ImageSlotProps) {
  const [failed, setFailed] = useState(false)

  // Reset the error state if the image changes
  useEffect(() => {
    setFailed(false)
  }, [imageUrl])

  const hasImage = Boolean(imageUrl) && !failed

  const style: CSSProperties = {
    aspectRatio,
    position: 'relative',
    overflow: 'hidden',
  }

  return (
    <div
      className={`image-slot image-slot--${tone} ${className}`.trim()}
      style={style}
      role={hasImage ? undefined : 'img'}
      aria-label={hasImage ? undefined : label}
    >
      {hasImage && (
        <img
          src={imageUrl}
          alt={label}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      )}

      {/* The caption only shows on the gradient placeholder, not on top of a photo */}
      {showLabel && !hasImage && (
        <div className="image-slot__caption" aria-hidden="true">
          <span className="image-slot__dot" />
          <span className="image-slot__label">{label}</span>
        </div>
      )}

      {children}
    </div>
  )
}