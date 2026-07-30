import { createContext, useContext } from 'react'
import type {
  GalleryComponentMeta,
  GalleryDifficulty,
  GallerySectionId,
} from '@/lib/component-learning'

export type GallerySectionFilter = 'all' | GallerySectionId
export type GalleryDifficultyFilter = 'all' | GalleryDifficulty

export interface GalleryFilterContextValue {
  query: string
  sectionFilter: GallerySectionFilter
  difficultyFilter: GalleryDifficultyFilter
  visibleItems: GalleryComponentMeta[]
  totalCount: number
  hasActiveFilters: boolean
  commandOpen: boolean
  setQuery: (query: string) => void
  setSectionFilter: (section: GallerySectionFilter) => void
  setDifficultyFilter: (difficulty: GalleryDifficultyFilter) => void
  setCommandOpen: (open: boolean) => void
  clearFilters: () => void
  isCardVisible: (sectionId: string, zh: string) => boolean
  sectionResultCount: (sectionId: string) => number
}

export const GalleryFilterContext = createContext<GalleryFilterContextValue | null>(null)

export function useGalleryFilter() {
  return useContext(GalleryFilterContext)
}
