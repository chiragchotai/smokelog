import { useEffect, useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Smoke, type Substance } from '../lib/db'
import { formatElapsed, isSameDay } from '../lib/time'
import { vibrate } from '../lib/haptics'
import { SmokeDetailSheet } from '../components/SmokeDetailSheet'
import { SmokeHistoryList } from '../components/SmokeHistoryList'
import './LogScreen.css'

export function LogScreen() {
  const smokes = useLiveQuery(() => db.smokes.orderBy('timestamp').toArray(), [])
  const [activeSmokeId, setActiveSmokeId] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000 * 15)
    return () => clearInterval(t)
  }, [])

  const activeSmoke = useMemo(
    () => smokes?.find((s) => s.id === activeSmokeId) ?? null,
    [smokes, activeSmokeId]
  )

  const today = useMemo(() => {
    const list = smokes?.filter((s) => isSameDay(new Date(s.timestamp), new Date())) ?? []
    return {
      cigs: list.filter((s) => s.substance === 'cigarette').length,
      joints: list.filter((s) => s.substance === 'joint').length
    }
  }, [smokes])

  const lastSmoke = useMemo(() => {
    if (!smokes || smokes.length === 0) return null
    return smokes[smokes.length - 1]
  }, [smokes])

  async function logSmoke(substance: Substance) {
    vibrate()
    const id = await db.smokes.add({
      timestamp: new Date().toISOString(),
      substance,
      moment: 'other',
      craving: 5
    })
    setActiveSmokeId(id as number)
  }

  return (
    <div className="screen log-screen">
      <div className="log-tally">
        <div className="log-tally-today">
          Today: {today.cigs} cig{today.cigs === 1 ? '' : 's'} · {today.joints} joint
          {today.joints === 1 ? '' : 's'}
        </div>
        <div className="log-tally-since">
          {lastSmoke
            ? `${formatElapsed(now - new Date(lastSmoke.timestamp).getTime())} since last`
            : 'Nothing logged yet'}
        </div>
      </div>

      <div className="log-buttons">
        <button className="log-btn log-btn-cigarette" onClick={() => logSmoke('cigarette')}>
          Cigarette
        </button>
        <button className="log-btn log-btn-joint" onClick={() => logSmoke('joint')}>
          Joint
        </button>
      </div>

      <div className="log-history">
        <SmokeHistoryList onEdit={(s) => setActiveSmokeId(s.id!)} />
      </div>

      {activeSmoke && (
        <SmokeDetailSheet
          smoke={activeSmoke}
          onClose={() => setActiveSmokeId(null)}
          onSave={(patch) => {
            vibrate()
            db.smokes.update(activeSmoke.id!, patch as Partial<Smoke>)
          }}
          onDelete={() => {
            db.smokes.delete(activeSmoke.id!)
            setActiveSmokeId(null)
          }}
        />
      )}
    </div>
  )
}
