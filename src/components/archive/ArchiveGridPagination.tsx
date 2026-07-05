import './ArchiveGridPagination.css'

interface ArchiveGridPaginationProps {
  totalPages: number
  currentPage: number
  onPageChange: (page: number) => void
}

export default function ArchiveGridPagination({
  totalPages,
  currentPage,
  onPageChange,
}: ArchiveGridPaginationProps) {
  if (totalPages <= 1) return null

  return (
    <div className="archive-grid-pagination">
      <button
        className="pagination-arrow"
        disabled={currentPage === 0}
        onClick={() => onPageChange(currentPage - 1)}
      >
        ←
      </button>
      <div className="pagination-dots">
        {Array.from({ length: totalPages }).map((_, index) => (
          <button
            key={index}
            className={`pagination-dot ${index === currentPage ? 'active' : ''}`}
            onClick={() => onPageChange(index)}
          />
        ))}
      </div>
      <button
        className="pagination-arrow"
        disabled={currentPage === totalPages - 1}
        onClick={() => onPageChange(currentPage + 1)}
      >
        →
      </button>
    </div>
  )
}