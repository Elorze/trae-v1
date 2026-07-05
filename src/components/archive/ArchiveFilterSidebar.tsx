import type { FilterType } from '../../hooks/useArchiveFilter'
import './ArchiveFilterSidebar.css'

interface ArchiveFilterSidebarProps {
  currentFilter: FilterType
  placeFilter: string
  onFilterChange: (filter: FilterType) => void
  onPlaceFilterChange: (value: string) => void
}

const filters: { type: FilterType; label: string; icon: string }[] = [
  { type: 'all', label: '全部', icon: '📋' },
  { type: 'discovered', label: '已发现', icon: '✅' },
  { type: 'undiscovered', label: '未发现', icon: '❓' },
  { type: 'place', label: '地方', icon: '📍' },
]

export default function ArchiveFilterSidebar({
  currentFilter,
  placeFilter,
  onFilterChange,
  onPlaceFilterChange,
}: ArchiveFilterSidebarProps) {
  return (
    <div className="archive-filter-sidebar">
      {filters.map(filter => (
        <button
          key={filter.type}
          className={`filter-btn ${currentFilter === filter.type ? 'active' : ''}`}
          onClick={() => onFilterChange(filter.type)}
        >
          <span className="filter-icon">{filter.icon}</span>
          <span className="filter-label">{filter.label}</span>
        </button>
      ))}
      {currentFilter === 'place' && (
        <input
          type="text"
          value={placeFilter}
          onChange={(e) => onPlaceFilterChange(e.target.value)}
          placeholder="输入地点关键词..."
          className="place-filter-input"
        />
      )}
    </div>
  )
}