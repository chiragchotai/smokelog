import { useEffect, useState } from 'react'

export interface TaperSettings {
  enabled: boolean
  startDate: string
  startBudgetCigs: number
  startBudgetJoints: number
  decrementEveryDays: number
  targetZeroDate: string | null
}

export interface ScheduleSettings {
  enabled: boolean
  allowedTimes: string[]
}

export interface MoneyGoal {
  label: string
  amountEur: number
}

export interface Settings {
  pricePerPack: number
  cigsPerPack: number
  costPerJoint: number
  delayModeEnabled: boolean
  delayMinutes: number
  taper: TaperSettings
  schedule: ScheduleSettings
  moneyGoal: MoneyGoal | null
  quitDate: string | null
  quitModeManualOverride: boolean | null
}

const STORAGE_KEY = 'smokelog:settings'

const DEFAULT_SETTINGS: Settings = {
  pricePerPack: 5.5,
  cigsPerPack: 20,
  costPerJoint: 1.5,
  delayModeEnabled: true,
  delayMinutes: 5,
  taper: {
    enabled: false,
    startDate: new Date().toISOString(),
    startBudgetCigs: 0,
    startBudgetJoints: 0,
    decrementEveryDays: 4,
    targetZeroDate: null
  },
  schedule: {
    enabled: false,
    allowedTimes: ['10:00', '13:00', '17:00', '21:00']
  },
  moneyGoal: null,
  quitDate: null,
  quitModeManualOverride: null
}

const listeners = new Set<() => void>()

function readSettings(): Settings {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return DEFAULT_SETTINGS
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function writeSettings(settings: Settings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
  listeners.forEach((l) => l())
}

export function getSettings(): Settings {
  return readSettings()
}

export function updateSettings(patch: Partial<Settings>) {
  writeSettings({ ...readSettings(), ...patch })
}

export function eraseAllSettings() {
  localStorage.removeItem(STORAGE_KEY)
  listeners.forEach((l) => l())
}

export function useSettings(): [Settings, (patch: Partial<Settings>) => void] {
  const [settings, setSettings] = useState(readSettings)

  useEffect(() => {
    const listener = () => setSettings(readSettings())
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }, [])

  return [settings, updateSettings]
}
