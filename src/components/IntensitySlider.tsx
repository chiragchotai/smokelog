import './IntensitySlider.css'

export function IntensitySlider({
  value,
  onChange,
  label = 'Craving intensity'
}: {
  value: number
  onChange: (v: number) => void
  label?: string
}) {
  return (
    <div className="intensity-slider">
      <div className="intensity-slider-header">
        <span>{label}</span>
        <span className="intensity-value">{value}</span>
      </div>
      <input
        type="range"
        min={1}
        max={10}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="intensity-slider-scale">
        <span>Mild</span>
        <span>Intense</span>
      </div>
    </div>
  )
}
