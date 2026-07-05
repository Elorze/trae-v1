import type { Spirit } from '../types/spirit'

interface SpiritCardProps {
  spirit: Spirit
  unlocked: boolean
  onClick: () => void
}

export default function SpiritCard({ spirit, unlocked, onClick }: SpiritCardProps) {
  if (unlocked) {
    return (
      <div
        onClick={onClick}
        style={{
          backgroundColor: spirit.placeholderColor,
          borderRadius: '8px',
          padding: '16px',
          textAlign: 'center',
          cursor: 'pointer',
        }}
      >
        <div style={{ fontSize: '2rem', marginBottom: '8px' }}>
          {spirit.emoji}
        </div>
        <div style={{ fontSize: '1rem', fontWeight: 500, marginBottom: '4px' }}>
          {spirit.name}
        </div>
        <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>
          {spirit.rarity}
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        backgroundColor: '#9ca3af',
        borderRadius: '8px',
        padding: '16px',
        textAlign: 'center',
        cursor: 'default',
      }}
    >
      <div style={{ fontSize: '2rem' }}>
        ?
      </div>
    </div>
  )
}