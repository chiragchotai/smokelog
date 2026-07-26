import './StatTile.css'

export function StatTile({
  label,
  value,
  delta
}: {
  label: string
  value: string
  delta?: string
}) {
  return (
    <div className="stat-tile">
      <div className="stat-tile-value">{value}</div>
      <div className="stat-tile-label">{label}</div>
      {delta && <div className="stat-tile-delta">{delta}</div>}
    </div>
  )
}
