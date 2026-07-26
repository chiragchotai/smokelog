import { useEffect, useState } from 'react'

export function useColorScheme(): 'light' | 'dark' {
  const [scheme, setScheme] = useState<'light' | 'dark'>(() =>
    window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const listener = () => setScheme(mq.matches ? 'light' : 'dark')
    mq.addEventListener('change', listener)
    return () => mq.removeEventListener('change', listener)
  }, [])

  return scheme
}

export interface ChartColors {
  cigarette: string
  joint: string
  sequential: string
  grid: string
  axis: string
  text: string
  textMuted: string
  surface: string
}

const CHART_COLORS: Record<'light' | 'dark', ChartColors> = {
  dark: {
    cigarette: '#3987e5',
    joint: '#d95926',
    sequential: '#3987e5',
    grid: '#23342e',
    axis: '#6b8079',
    text: '#e8f0ed',
    textMuted: '#9fb3ac',
    surface: '#16241f'
  },
  light: {
    cigarette: '#2a78d6',
    joint: '#eb6834',
    sequential: '#2a78d6',
    grid: '#dbe3df',
    axis: '#7c8b85',
    text: '#10201b',
    textMuted: '#45564f',
    surface: '#ffffff'
  }
}

export function useChartColors(): ChartColors {
  const scheme = useColorScheme()
  return CHART_COLORS[scheme]
}
