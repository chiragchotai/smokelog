import { useState } from 'react'
import { TabBar, type TabId } from './components/TabBar'
import { FloatingLogButton } from './components/FloatingLogButton'
import { LogScreen } from './screens/LogScreen'
import { StatsScreen } from './screens/StatsScreen'
import { QuitPlanScreen } from './screens/QuitPlanScreen'
import { SuggestionsScreen } from './screens/SuggestionsScreen'
import './App.css'

export default function App() {
  const [tab, setTab] = useState<TabId>('log')

  return (
    <div className="app-shell">
      <main className="app-content">
        {tab === 'log' && <LogScreen />}
        {tab === 'stats' && <StatsScreen />}
        {tab === 'quitPlan' && <QuitPlanScreen />}
        {tab === 'suggestions' && <SuggestionsScreen />}
      </main>

      {tab !== 'log' && <FloatingLogButton onClick={() => setTab('log')} />}

      <TabBar active={tab} onChange={setTab} />
    </div>
  )
}
