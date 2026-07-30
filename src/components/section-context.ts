import { createContext, useContext } from 'react'

export interface SectionContextValue {
  id: string
  title: string
  titleEn: string
}

export const SectionContext = createContext<SectionContextValue | null>(null)

export function useSectionContext() {
  return useContext(SectionContext)
}
