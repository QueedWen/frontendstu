import { useMemo, type PropsWithChildren } from 'react'
import {
  LabModeContext,
  type LabMode,
} from './lab-mode'

interface LabModeProviderProps extends PropsWithChildren {
  mode: LabMode
}

export function LabModeProvider({ mode, children }: LabModeProviderProps) {
  const value = useMemo(
    () => ({ mode, isLearning: mode === 'learning' }),
    [mode],
  )

  return (
    <LabModeContext.Provider value={value}>
      {children}
    </LabModeContext.Provider>
  )
}
