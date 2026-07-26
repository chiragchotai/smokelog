import type { Halt, Moment, Substance } from './db'

export const MOMENTS: { value: Moment; label: string; icon: string }[] = [
  { value: 'coffee', label: 'Coffee', icon: '☕' },
  { value: 'break', label: 'Break', icon: '⏸' },
  { value: 'after-meal', label: 'After meal', icon: '🍽' },
  { value: 'stress', label: 'Stress', icon: '⚡' },
  { value: 'social', label: 'Social', icon: '👥' },
  { value: 'boredom', label: 'Boredom', icon: '💤' },
  { value: 'evening', label: 'Evening', icon: '🌙' },
  { value: 'alcohol', label: 'Alcohol', icon: '🍷' },
  { value: 'walking', label: 'Walking', icon: '🚶' },
  { value: 'other', label: 'Other', icon: '•' }
]

export const HALTS: { value: Halt; label: string }[] = [
  { value: 'hungry', label: 'Hungry' },
  { value: 'angry', label: 'Angry' },
  { value: 'lonely', label: 'Lonely' },
  { value: 'tired', label: 'Tired' },
  { value: 'none', label: 'None' }
]

export const SUBSTANCES: { value: Substance; label: string }[] = [
  { value: 'cigarette', label: 'Cigarette' },
  { value: 'joint', label: 'Joint' }
]

export function momentLabel(m: Moment): string {
  return MOMENTS.find((x) => x.value === m)?.label ?? m
}

export function haltLabel(h: Halt): string {
  return HALTS.find((x) => x.value === h)?.label ?? h
}
