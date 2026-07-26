import type { ReactNode } from 'react'
import './Sheet.css'

export function Sheet({ children, onClose }: { children: ReactNode; onClose?: () => void }) {
  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  )
}
