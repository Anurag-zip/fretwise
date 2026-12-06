import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type LabelMode = 'notes' | 'intervals' | 'degrees' | 'none'

export interface Settings {
  tuningId: string
  leftHanded: boolean
  frets: 12 | 15 | 21 | 22 | 24
  labelMode: LabelMode
  /** Notes for the user's custom tuning (lowest string first). */
  customNotes: string[]
}

const DEFAULTS: Settings = { tuningId: 'standard', leftHanded: false, frets: 24, labelMode: 'notes', customNotes: ['E2', 'A2', 'D3', 'G3', 'B3', 'E4'] }
const KEY = 'fretwise.settings'

const Ctx = createContext<{ settings: Settings; update: (p: Partial<Settings>) => void } | null>(null)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
    } catch {
      return DEFAULTS
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings))
    } catch {
      /* ignore */
    }
  }, [settings])
  return <Ctx.Provider value={{ settings, update: (p) => setSettings((s) => ({ ...s, ...p })) }}>{children}</Ctx.Provider>
}

export function useSettings() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useSettings must be inside SettingsProvider')
  return c
}
