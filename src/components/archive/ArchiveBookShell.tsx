import './ArchiveBookShell.css'
import type { ReactNode } from 'react'

interface ArchiveBookShellProps {
  children: ReactNode
  className?: string
}

export default function ArchiveBookShell({ children, className }: ArchiveBookShellProps) {
  const rootClassName = `archive-book-shell${className ? ` ${className}` : ''}`
  return (
    <div className={rootClassName}>
      {children}
    </div>
  )
}