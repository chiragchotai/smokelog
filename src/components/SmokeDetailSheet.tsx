import { useState } from 'react'
import { Sheet } from './Sheet'
import { MomentGrid } from './MomentGrid'
import { HaltPicker } from './HaltPicker'
import { IntensitySlider } from './IntensitySlider'
import type { Halt, Moment, Smoke } from '../lib/db'
import './DetailSheet.css'

export function SmokeDetailSheet({
  smoke,
  onSave,
  onClose,
  onDelete
}: {
  smoke: Smoke
  onSave: (patch: Partial<Smoke>) => void
  onClose: () => void
  onDelete?: () => void
}) {
  const [moment, setMoment] = useState<Moment>(smoke.moment)
  const [craving, setCraving] = useState(smoke.craving)
  const [halt, setHalt] = useState<Halt | undefined>(smoke.halt)
  const [note, setNote] = useState(smoke.note ?? '')

  function save() {
    onSave({ moment, craving, halt, note: note.trim() || undefined })
    onClose()
  }

  return (
    <Sheet onClose={onClose}>
      <div className="detail-sheet">
        <h2>{smoke.substance === 'cigarette' ? 'Cigarette' : 'Joint'} details</h2>

        <div className="detail-section">
          <div className="detail-section-label">Moment</div>
          <MomentGrid value={moment} onChange={setMoment} />
        </div>

        <div className="detail-section">
          <IntensitySlider value={craving} onChange={setCraving} />
        </div>

        <div className="detail-section">
          <div className="detail-section-label">HALT</div>
          <HaltPicker value={halt} onChange={setHalt} />
        </div>

        <div className="detail-section">
          <textarea
            className="detail-note"
            placeholder="Note (optional)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
          />
        </div>

        <div className="detail-actions">
          {onDelete && (
            <button className="detail-btn-delete" onClick={onDelete}>
              Delete
            </button>
          )}
          <button className="detail-btn-skip" onClick={onClose}>
            Skip details
          </button>
          <button className="detail-btn-save" onClick={save}>
            Save
          </button>
        </div>
      </div>
    </Sheet>
  )
}
