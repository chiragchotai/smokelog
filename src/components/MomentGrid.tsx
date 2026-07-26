import { MOMENTS } from '../lib/constants'
import type { Moment } from '../lib/db'
import './MomentGrid.css'

export function MomentGrid({
  value,
  onChange
}: {
  value: Moment | null
  onChange: (m: Moment) => void
}) {
  return (
    <div className="moment-grid">
      {MOMENTS.map((m) => (
        <button
          key={m.value}
          className={`moment-btn ${value === m.value ? 'selected' : ''}`}
          onClick={() => onChange(m.value)}
        >
          <span className="moment-icon">{m.icon}</span>
          <span className="moment-label">{m.label}</span>
        </button>
      ))}
    </div>
  )
}
