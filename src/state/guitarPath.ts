import { useEffect, useState } from 'react'
import { loadGuitarPath, loadStageContent, type GuitarPathIndex } from '../course/guitarPath'
import type { StepContent } from '../course/guitar/types'

/** The Guitar Path index, null while it loads, or 'error'. */
export function useGuitarPath(): GuitarPathIndex | null | 'error' {
  const [idx, setIdx] = useState<GuitarPathIndex | null | 'error'>(null)
  useEffect(() => {
    let alive = true
    loadGuitarPath().then(
      (i) => alive && setIdx(i),
      () => alive && setIdx('error'),
    )
    return () => {
      alive = false
    }
  }, [])
  return idx
}

/** One stage's lesson content: undefined while loading, {} when that stage has none yet. */
export function useStageContent(stage: number | undefined): Record<string, StepContent> | undefined {
  const [state, setState] = useState<{ stage: number; content: Record<string, StepContent> } | null>(null)
  useEffect(() => {
    if (stage === undefined) return
    let alive = true
    loadStageContent(stage).then(
      (content) => alive && setState({ stage, content }),
      () => alive && setState({ stage, content: {} }),
    )
    return () => {
      alive = false
    }
  }, [stage])
  return state && state.stage === stage ? state.content : undefined
}
