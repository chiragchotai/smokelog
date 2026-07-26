import './TabBar.css'

export type TabId = 'log' | 'stats' | 'quitPlan' | 'suggestions'

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'log', label: 'Log', icon: '✎' },
  { id: 'stats', label: 'Stats', icon: '△' },
  { id: 'quitPlan', label: 'Quit Plan', icon: '⚑' },
  { id: 'suggestions', label: 'Suggestions', icon: '✦' }
]

export function TabBar({ active, onChange }: { active: TabId; onChange: (t: TabId) => void }) {
  return (
    <nav className="tab-bar">
      {TABS.map((t) => (
        <button
          key={t.id}
          className={`tab-bar-item ${active === t.id ? 'active' : ''}`}
          onClick={() => onChange(t.id)}
        >
          <span className="tab-bar-icon" aria-hidden="true">
            {t.icon}
          </span>
          <span className="tab-bar-label">{t.label}</span>
        </button>
      ))}
    </nav>
  )
}
