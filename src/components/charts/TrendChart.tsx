import { Bar, ComposedChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { TrendPoint } from '../../lib/stats'
import { useChartColors } from '../../lib/theme'

export function TrendChart({ data }: { data: TrendPoint[] }) {
  const c = useChartColors()
  const tickEvery = Math.max(1, Math.ceil(data.length / 6))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <ComposedChart data={data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={c.grid} />
        <XAxis
          dataKey="label"
          interval={tickEvery - 1}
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
        <Bar dataKey="count" name="Smokes" fill={c.sequential} radius={[2, 2, 0, 0]} />
        <Line
          type="monotone"
          dataKey="rollingAvg"
          name="7-day avg"
          stroke={c.text}
          strokeWidth={2}
          dot={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  )
}
