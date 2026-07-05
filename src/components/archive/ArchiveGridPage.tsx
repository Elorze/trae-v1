import './ArchiveGridPage.css'
import type { Spirit } from '../../types/spirit'
import SpiritCard from './SpiritCard'
import ArchiveGridPagination from './ArchiveGridPagination'

interface ArchiveGridPageProps {
  pages: Spirit[][]
  unlockedSet: Set<string>
  currentPage: number
  onPageChange: (page: number) => void
  onSpiritClick: (spirit: Spirit) => void
}

export default function ArchiveGridPage({ pages, unlockedSet, currentPage, onPageChange, onSpiritClick }: ArchiveGridPageProps) {
  const currentSpirits = pages[currentPage] || []

  return (
    <div className="archive-grid-area">
      <div className="archive-grid">
        {currentSpirits.map((spirit, index) => (
          <SpiritCard
            key={spirit.id}
            spirit={spirit}
            index={(currentPage * 9) + index + 1}
            unlocked={unlockedSet.has(spirit.id)}
            isNew={spirit.isNew ?? false}
            onClick={() => onSpiritClick(spirit)}
          />
        ))}
      </div>
      {pages.length > 1 && (
        <ArchiveGridPagination
          totalPages={pages.length}
          currentPage={currentPage}
          onPageChange={onPageChange}
        />
      )}
    </div>
  )
}