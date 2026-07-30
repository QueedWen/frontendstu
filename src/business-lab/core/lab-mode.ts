import { createContext, useContext } from 'react'

export type LabMode = 'experience' | 'learning'

export interface LabModeContextValue {
  mode: LabMode
  isLearning: boolean
}

export const LabModeContext = createContext<LabModeContextValue>({
  mode: 'experience',
  isLearning: false,
})

export function useLabMode(): LabModeContextValue {
  return useContext(LabModeContext)
}
