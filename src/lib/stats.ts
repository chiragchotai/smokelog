import type { Smoke } from './db'
import { MOMENTS, momentLabel } from './constants'
import { dayKey, isSameDay } from './time'

export interface PeriodCounts {
  cigs: number
  joints: number
  total: number
}

function countIn(smokes: Smoke[], from: Date, to: Date): PeriodCounts {
  const list = smokes.filter((s) => {
    const t = new Date(s.timestamp).getTime()
    return t >= from.getTime() && t < to.getTime()
  })
  return {
    cigs: list.filter((s) => s.substance === 'cigarette').length,
    joints: list.filter((s) => s.substance === 'joint').length,
    total: list.length
  }
}

function daysAgo(n: number): Date {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  d.setDate(d.getDate() - n)
  return d
}

export function todayVsYesterday(smokes: Smoke[]) {
  const todayStart = daysAgo(0)
  const yesterdayStart = daysAgo(1)
  const tomorrowStart = daysAgo(-1)
  return {
    today: countIn(smokes, todayStart, tomorrowStart),
    yesterday: countIn(smokes, yesterdayStart, todayStart)
  }
}

export function weekVsPriorWeek(smokes: Smoke[]) {
  const weekStart = daysAgo(6)
  const tomorrowStart = daysAgo(-1)
  const priorWeekStart = daysAgo(13)
  return {
    thisWeek: countIn(smokes, weekStart, tomorrowStart),
    priorWeek: countIn(smokes, priorWeekStart, weekStart)
  }
}

export function monthVsPriorMonth(smokes: Smoke[]) {
  const monthStart = daysAgo(29)
  const tomorrowStart = daysAgo(-1)
  const priorMonthStart = daysAgo(59)
  return {
    thisMonth: countIn(smokes, monthStart, tomorrowStart),
    priorMonth: countIn(smokes, priorMonthStart, monthStart)
  }
}

export interface HourBucket {
  hour: number
  label: string
  cigarette: number
  joint: number
}

export function timeOfDayHistogram(smokes: Smoke[]): HourBucket[] {
  const buckets: HourBucket[] = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    label: hour === 0 ? '12a' : hour < 12 ? `${hour}a` : hour === 12 ? '12p' : `${hour - 12}p`,
    cigarette: 0,
    joint: 0
  }))
  for (const s of smokes) {
    const hour = new Date(s.timestamp).getHours()
    if (s.substance === 'cigarette') buckets[hour].cigarette++
    else buckets[hour].joint++
  }
  return buckets
}

export interface MomentCount {
  moment: string
  label: string
  count: number
}

export function momentRanking(smokes: Smoke[]): MomentCount[] {
  const counts = new Map<string, number>()
  for (const m of MOMENTS) counts.set(m.value, 0)
  for (const s of smokes) counts.set(s.moment, (counts.get(s.moment) ?? 0) + 1)
  return [...counts.entries()]
    .map(([moment, count]) => ({ moment, label: momentLabel(moment as never), count }))
    .filter((m) => m.count > 0)
    .sort((a, b) => b.count - a.count)
}

export interface TrendPoint {
  date: string
  label: string
  count: number
  rollingAvg: number | null
}

export function dailyTrend(smokes: Smoke[]): TrendPoint[] {
  if (smokes.length === 0) return []

  const sorted = [...smokes].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  )
  const firstDay = new Date(sorted[0].timestamp)
  firstDay.setHours(0, 0, 0, 0)
  const lastDay = new Date()
  lastDay.setHours(0, 0, 0, 0)

  const countsByDay = new Map<string, number>()
  for (const s of smokes) {
    const key = dayKey(new Date(s.timestamp))
    countsByDay.set(key, (countsByDay.get(key) ?? 0) + 1)
  }

  const days: TrendPoint[] = []
  const cursor = new Date(firstDay)
  while (cursor.getTime() <= lastDay.getTime()) {
    const key = dayKey(cursor)
    days.push({
      date: key,
      label: cursor.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      count: countsByDay.get(key) ?? 0,
      rollingAvg: null
    })
    cursor.setDate(cursor.getDate() + 1)
  }

  for (let i = 0; i < days.length; i++) {
    const windowStart = Math.max(0, i - 6)
    const window = days.slice(windowStart, i + 1)
    const avg = window.reduce((sum, d) => sum + d.count, 0) / window.length
    days[i].rollingAvg = Math.round(avg * 10) / 10
  }

  return days
}

export function isTodaySameAs(a: Smoke, b: Date) {
  return isSameDay(new Date(a.timestamp), b)
}
