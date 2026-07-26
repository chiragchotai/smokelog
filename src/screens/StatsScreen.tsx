import { useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../lib/db'
import { StatTile } from '../components/StatTile'
import { TimingHistogramChart } from '../components/charts/TimingHistogramChart'
import { MomentsBarChart } from '../components/charts/MomentsBarChart'
import { TrendChart } from '../components/charts/TrendChart'
import {
  dailyTrend,
  momentRanking,
  monthVsPriorMonth,
  timeOfDayHistogram,
  todayVsYesterday,
  weekVsPriorWeek
} from '../lib/stats'
import { exportDataAsJSON } from '../lib/exportData'
import './StatsScreen.css'

function delta(current: number, previous: number): string {
  const diff = current - previous
  if (diff === 0) return 'same as before'
  return diff > 0 ? `↑ ${diff} vs. before` : `↓ ${Math.abs(diff)} vs. before`
}

export function StatsScreen() {
  const smokes = useLiveQuery(() => db.smokes.toArray(), [])
  const [exporting, setExporting] = useState(false)

  const dayCmp = useMemo(() => (smokes ? todayVsYesterday(smokes) : null), [smokes])
  const weekCmp = useMemo(() => (smokes ? weekVsPriorWeek(smokes) : null), [smokes])
  const monthCmp = useMemo(() => (smokes ? monthVsPriorMonth(smokes) : null), [smokes])
  const histogram = useMemo(() => timeOfDayHistogram(smokes ?? []), [smokes])
  const moments = useMemo(() => momentRanking(smokes ?? []), [smokes])
  const trend = useMemo(() => dailyTrend(smokes ?? []), [smokes])

  if (!smokes) return null

  if (smokes.length === 0) {
    return (
      <div className="screen">
        <h1>Stats</h1>
        <p className="stats-empty">Log a few smokes and your patterns will show up here.</p>
      </div>
    )
  }

  async function handleExport() {
    setExporting(true)
    try {
      await exportDataAsJSON()
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="screen">
      <h1>Stats</h1>

      <div className="stats-tiles">
        <StatTile
          label="Today"
          value={String(dayCmp!.today.total)}
          delta={delta(dayCmp!.today.total, dayCmp!.yesterday.total)}
        />
        <StatTile
          label="This week"
          value={String(weekCmp!.thisWeek.total)}
          delta={delta(weekCmp!.thisWeek.total, weekCmp!.priorWeek.total)}
        />
        <StatTile
          label="This month"
          value={String(monthCmp!.thisMonth.total)}
          delta={delta(monthCmp!.thisMonth.total, monthCmp!.priorMonth.total)}
        />
      </div>

      <section className="stats-section">
        <h2>Time of day</h2>
        <TimingHistogramChart data={histogram} />
      </section>

      <section className="stats-section">
        <h2>Moments</h2>
        <MomentsBarChart data={moments} />
      </section>

      <section className="stats-section">
        <h2>Trend</h2>
        <p className="stats-caption">Bars: daily count · Line: 7-day average</p>
        <TrendChart data={trend} />
      </section>

      <button className="stats-export-btn" onClick={handleExport} disabled={exporting}>
        {exporting ? 'Preparing export…' : 'Export data as JSON'}
      </button>
    </div>
  )
}
