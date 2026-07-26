import { HALTS } from '../lib/constants'
import type { Halt } from '../lib/db'
import './HaltPicker.css'

export function HaltPicker({
  value,
  onChange
}: {
  value: Halt | undefined
  onChange: (h: Halt) => void
}) {
  return (
    <div className="halt-picker">
      {HALTS.map((h) => (
        <button
          key={h.value}
          className={`halt-btn ${value === h.value ? 'selected' : ''}`}
          onClick={() => onChange(h.value)}
        >
          {h.label}
        </button>
      ))}
    </div>
  )
}
