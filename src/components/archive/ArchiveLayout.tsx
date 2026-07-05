import './ArchiveLayout.css'
import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { injectArchiveTheme } from '../../config/archiveTheme'

interface ArchiveLayoutProps {
  children: ReactNode
}

export default function ArchiveLayout({ children }: ArchiveLayoutProps) {
  useEffect(() => {
    injectArchiveTheme()
  }, [])

  return (
    <div className="archive-layout">
      <div className="archive-layout-content">
        {children}
      </div>
    </div>
  )
}