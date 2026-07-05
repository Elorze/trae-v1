import { useState, useMemo, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { SPIRITS } from '../data/mock/spirits'
import { chunkArray } from '../utils/chunkArray'
import { findAdjacentUnlocked } from '../utils/findAdjacentUnlockedSpirit'
import { DEFAULT_UNLOCKED_IDS } from '../config/archive'
import { SPIRITS_PER_PAGE } from '../config/archiveLayout'
import { useArchiveProgress } from '../hooks/useArchiveProgress'
import { useArchiveFilter, type FilterType } from '../hooks/useArchiveFilter'
import ArchiveLayout from '../components/archive/ArchiveLayout'
import ArchiveTopBar from '../components/archive/ArchiveTopBar'
import ArchiveBookShell from '../components/archive/ArchiveBookShell'
import ArchiveFilterSidebar from '../components/archive/ArchiveFilterSidebar'
import ArchiveGridPage from '../components/archive/ArchiveGridPage'
import SpiritDetailFlipBook from '../components/archive/SpiritDetailFlipBook'
import type { Spirit } from '../types/spirit'
import './ArchivePage.css'

export default function ArchivePage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const [filter, setFilter] = useState<FilterType>('all')
  const [placeFilter, setPlaceFilter] = useState('')
  const [pageIndex, setPageIndex] = useState(0)

  const { unlockedSet } = useArchiveProgress(
    SPIRITS,
    DEFAULT_UNLOCKED_IDS
  )

  const filteredSpirits = useArchiveFilter(SPIRITS, unlockedSet, { filter, placeFilter })
  const pages = useMemo(() => chunkArray(filteredSpirits, SPIRITS_PER_PAGE), [filteredSpirits])

  const selectedSpiritId = id ?? null
  const selectedSpirit = useMemo(
    () => (selectedSpiritId ? SPIRITS.find(s => String(s.id) === selectedSpiritId) : undefined),
    [selectedSpiritId]
  )

  // 如果 URL 指向未解锁精灵，跳转回列表
  useEffect(() => {
    if (selectedSpirit && !unlockedSet.has(selectedSpirit.id)) {
      navigate('/archive', { replace: true })
    }
  }, [selectedSpirit, unlockedSet, navigate])

  // 计算相邻已解锁精灵 ID
  const nextId = selectedSpirit ? findAdjacentUnlocked(selectedSpirit.id, 'next', unlockedSet, SPIRITS) : null
  const prevId = selectedSpirit ? findAdjacentUnlocked(selectedSpirit.id, 'prev', unlockedSet, SPIRITS) : null

  const handleSpiritClick = (spirit: Spirit) => {
    if (!unlockedSet.has(spirit.id)) return
    navigate(`/archive/${spirit.id}`, { replace: false })
  }

  const handleCloseDetail = () => {
    navigate('/archive', { replace: false })
  }

  const handleNavigateSpirit = (spiritId: string, options?: { startPage?: 0 | 1 }) => {
    if (options?.startPage !== undefined) {
      navigate(`/archive/${spiritId}?page=${options.startPage}`, { replace: true })
    } else {
      navigate(`/archive/${spiritId}`, { replace: true })
    }
  }

  const handleFilterChange = (newFilter: FilterType) => {
    setFilter(newFilter)
    setPageIndex(0)
  }

  const handlePlaceFilterChange = (value: string) => {
    setPlaceFilter(value)
    setPageIndex(0)
  }

  const handlePageChange = (page: number) => {
    setPageIndex(page)
  }

  return (
    <ArchiveLayout>
      <ArchiveTopBar />
      <div className="archive-main-row">
        <ArchiveFilterSidebar
          currentFilter={filter}
          placeFilter={placeFilter}
          onFilterChange={handleFilterChange}
          onPlaceFilterChange={handlePlaceFilterChange}
        />
        <ArchiveBookShell>
          <ArchiveGridPage
            pages={pages}
            unlockedSet={unlockedSet}
            currentPage={pageIndex}
            onPageChange={handlePageChange}
            onSpiritClick={handleSpiritClick}
          />
        </ArchiveBookShell>
      </div>

      {selectedSpirit && selectedSpiritId !== null && unlockedSet.has(selectedSpirit.id) && (
        <div className="spirit-detail-overlay" onClick={handleCloseDetail}>
          <SpiritDetailFlipBook
            spirit={selectedSpirit}
            onClose={handleCloseDetail}
            nextId={nextId}
            prevId={prevId}
            onNavigateSpirit={handleNavigateSpirit}
            unlockedSet={unlockedSet}
          />
        </div>
      )}
    </ArchiveLayout>
  )
}