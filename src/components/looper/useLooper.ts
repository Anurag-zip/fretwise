// React access to the looper engine's state.

import { useSyncExternalStore } from 'react'
import { looper, type LooperState } from '../../audio/looper/engine'

const subscribe = (fn: () => void) => looper.subscribe(() => fn())
const snapshot = (): LooperState => looper.state

export function useLooper(): LooperState {
  return useSyncExternalStore(subscribe, snapshot)
}
