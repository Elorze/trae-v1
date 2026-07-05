import './SpiritCard.css'
import type { Spirit } from '../../types/spirit'

interface SpiritCardProps {
  spirit: Spirit
  index: number
  unlocked: boolean
  isNew: boolean
  onClick: () => void
}

export default function SpiritCard({ spirit, index, unlocked, isNew, onClick }: SpiritCardProps) {
  const formattedIndex = String(index).padStart(2, '0')

  const stars = Array.from({ length: 5 }, (_, i) =>
    i < (spirit.starRating || 0) ? '★' : '☆'
  ).join('')

  const handleClick = () => {
    if (unlocked) {
      onClick()
    }
  }

  return (
    <div
      className={`spirit-card ${unlocked ? 'unlocked' : 'locked'}`}
      onClick={handleClick}
    >
      {isNew && unlocked && <div className="new-badge">新!</div>}
      <div className={`number-dot ${unlocked ? 'unlocked' : 'locked'}`}>
        {formattedIndex}
      </div>
      <div
        className={`spirit-image-slot ${unlocked ? 'unlocked' : 'locked'}`}
        data-spirit-id={spirit.id}
        style={unlocked ? { backgroundColor: spirit.placeholderColor } : {}}
      >
        {unlocked && spirit.imageUrl ? (
          <img src={spirit.imageUrl} alt={spirit.name} />
        ) : (
          <span className="spirit-image-fallback">
            {unlocked ? spirit.emoji : '?'}
          </span>
        )}
      </div>
      <div className="spirit-name">
        {unlocked ? spirit.name : '?????'}
      </div>
      <div className="spirit-stars">
        {stars}
      </div>
    </div>
  )
}