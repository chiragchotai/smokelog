import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Smoke } from '../lib/db'
import { dayHeading, dayKey, formatClock } from '../lib/time'
import { momentLabel } from '../lib/constants'
import './HistoryList.css'

export function SmokeHistoryList({ onEdit }: { onEdit: (smoke: Smoke) => void }) {
  const smokes = useLiveQuery(() => db.smokes.orderBy('timestamp').reverse().toArray(), [])

  if (!smokes) return null
  if (smokes.length === 0) {
    return <p className="history-empty">Nothing logged yet.</p>
  }

  const groups = new Map<string, Smoke[]>()
  for (const s of smokes) {
    const key = dayKey(new Date(s.timestamp))
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(s)
  }

  return (
    <div className="history-list">
      {[...groups.entries()].map(([key, items]) => (
        <div key={key} className="history-group">
          <div className="history-group-heading">{dayHeading(new Date(items[0].timestamp))}</div>
          {items.map((s) => (
            <button key={s.id} className="history-row" onClick={() => onEdit(s)}>
              <span className="history-row-substance">
                {s.substance === 'cigarette' ? '🚬' : '🌿'}
              </span>
              <span className="history-row-main">
                <span className="history-row-moment">{momentLabel(s.moment)}</span>
                <span className="history-row-meta">
                  craving {s.craving}
                  {s.overBudget ? ' · over line' : ''}
                </span>
              </span>
              <span className="history-row-time">{formatClock(new Date(s.timestamp))}</span>
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}
