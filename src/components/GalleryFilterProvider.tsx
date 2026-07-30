import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  COMPONENT_CATALOG,
  GALLERY_SECTIONS,
  matchesCatalogQuery,
  type GalleryDifficulty,
  type GallerySectionId,
} from '@/lib/component-learning'
import {
  GalleryFilterContext,
  type GalleryDifficultyFilter,
  type GallerySectionFilter,
} from '@/components/gallery-filter-context'

const SECTION_IDS = new Set<string>(GALLERY_SECTIONS.map((section) => section.id))
const DIFFICULTIES = new Set<GalleryDifficulty>(['基础', '进阶', '实战'])

function getInitialQuery() {
  if (typeof window === 'undefined') return ''
  return new URL(window.location.href).searchParams.get('q') ?? ''
}

function getInitialSection(): GallerySectionFilter {
  if (typeof window === 'undefined') return 'all'
  const value = new URL(window.location.href).searchParams.get('section')
  return value && SECTION_IDS.has(value) ? (value as GallerySectionId) : 'all'
}

function getInitialDifficulty(): GalleryDifficultyFilter {
  if (typeof window === 'undefined') return 'all'
  const value = new URL(window.location.href).searchParams.get('level')
  return value && DIFFICULTIES.has(value as GalleryDifficulty)
    ? (value as GalleryDifficulty)
    : 'all'
}

export function GalleryFilterProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState(getInitialQuery)
  const [sectionFilter, setSectionFilter] = useState<GallerySectionFilter>(getInitialSection)
  const [difficultyFilter, setDifficultyFilter] =
    useState<GalleryDifficultyFilter>(getInitialDifficulty)
  const [commandOpen, setCommandOpen] = useState(false)

  const visibleItems = useMemo(
    () =>
      COMPONENT_CATALOG.filter(
        (item) =>
          (sectionFilter === 'all' || item.sectionId === sectionFilter) &&
          (difficultyFilter === 'all' || item.difficulty === difficultyFilter) &&
          matchesCatalogQuery(item, query),
      ),
    [difficultyFilter, query, sectionFilter],
  )

  const visibleKeys = useMemo(
    () => new Set(visibleItems.map((item) => `${item.sectionId}:${item.zh}`)),
    [visibleItems],
  )

  const sectionCounts = useMemo(() => {
    const counts = new Map<string, number>()
    visibleItems.forEach((item) => {
      counts.set(item.sectionId, (counts.get(item.sectionId) ?? 0) + 1)
    })
    return counts
  }, [visibleItems])

  const hasActiveFilters =
    query.trim().length > 0 || sectionFilter !== 'all' || difficultyFilter !== 'all'

  const clearFilters = useCallback(() => {
    setQuery('')
    setSectionFilter('all')
    setDifficultyFilter('all')
  }, [])

  const isCardVisible = useCallback(
    (sectionId: string, zh: string) => visibleKeys.has(`${sectionId}:${zh}`),
    [visibleKeys],
  )

  const sectionResultCount = useCallback(
    (sectionId: string) => sectionCounts.get(sectionId) ?? 0,
    [sectionCounts],
  )

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLocaleLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen(true)
      }
    }

    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  useEffect(() => {
    const url = new URL(window.location.href)
    const trimmedQuery = query.trim()

    if (trimmedQuery) url.searchParams.set('q', trimmedQuery)
    else url.searchParams.delete('q')

    if (sectionFilter !== 'all') url.searchParams.set('section', sectionFilter)
    else url.searchParams.delete('section')

    if (difficultyFilter !== 'all') url.searchParams.set('level', difficultyFilter)
    else url.searchParams.delete('level')

    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
  }, [difficultyFilter, query, sectionFilter])

  const value = useMemo(
    () => ({
      query,
      sectionFilter,
      difficultyFilter,
      visibleItems,
      totalCount: COMPONENT_CATALOG.length,
      hasActiveFilters,
      commandOpen,
      setQuery,
      setSectionFilter,
      setDifficultyFilter,
      setCommandOpen,
      clearFilters,
      isCardVisible,
      sectionResultCount,
    }),
    [
      clearFilters,
      commandOpen,
      difficultyFilter,
      hasActiveFilters,
      isCardVisible,
      query,
      sectionFilter,
      sectionResultCount,
      visibleItems,
    ],
  )

  return <GalleryFilterContext.Provider value={value}>{children}</GalleryFilterContext.Provider>
}
