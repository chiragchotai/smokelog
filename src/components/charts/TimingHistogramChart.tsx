import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { HourBucket } from '../../lib/stats'
import { useChartColors } from '../../lib/theme'

export function TimingHistogramChart({ data }: { data: HourBucket[] }) {
  const c = useChartColors()

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barGap={0} barCategoryGap={2}>
        <CartesianGrid vertical={false} stroke={c.grid} />
        <XAxis
          dataKey="label"
          interval={2}
          tick={{ fill: c.textMuted, fontSize: 10 }}
          axisLine={{ stroke: c.grid }}
          tickLine={false}
        />
        <YAxis
          allowDecimals={false}
          tick={{ fill: c.textMuted, fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          width={24}
        />
        <Tooltip
          contentStyle={{ background: c.surface, border: `1px solid ${c.grid}`, borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: c.text }}
        />
        <Legend wrapperStyle={{ fontSize: 12, color: c.textMuted }} />
        <Bar dataKey="cigarette" name="Cigarette" stackId="a" fill={c.cigarette} radius={[0, 0, 0, 0]} />
        <Bar dataKey="joint" name="Joint" stackId="a" fill={c.joint} radius={[2, 2, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
