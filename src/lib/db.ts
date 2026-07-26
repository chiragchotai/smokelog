import Dexie, { type EntityTable } from 'dexie'

export type Substance = 'cigarette' | 'joint'

export type Moment =
  | 'coffee'
  | 'break'
  | 'after-meal'
  | 'stress'
  | 'social'
  | 'boredom'
  | 'evening'
  | 'alcohol'
  | 'walking'
  | 'other'

export type Halt = 'hungry' | 'angry' | 'lonely' | 'tired' | 'none'

export interface Smoke {
  id?: number
  timestamp: string
  substance: Substance
  moment: Moment
  craving: number
  halt?: Halt
  overBudget?: boolean
  note?: string
}

export interface Win {
  id?: number
  timestamp: string
  moment: Moment
  source: 'delay' | 'cravingTimer'
  halt?: Halt
}

export interface VaultItem {
  id?: number
  kind: 'text' | 'photo'
  text?: string
  imageBlob?: Blob
  createdAt: string
}

export const db = new Dexie('smokelog') as Dexie & {
  smokes: EntityTable<Smoke, 'id'>
  wins: EntityTable<Win, 'id'>
  vaultItems: EntityTable<VaultItem, 'id'>
}

db.version(1).stores({
  smokes: '++id, timestamp, substance, moment',
  wins: '++id, timestamp, source, moment',
  vaultItems: '++id, kind, createdAt'
})
