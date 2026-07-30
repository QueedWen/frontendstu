import { useSyncExternalStore } from 'react'
import type { BusinessLabViewport } from '../catalog'

function getViewportKind(): BusinessLabViewport {
  if (typeof window === 'undefined') return 'desktop'
  if (window.innerWidth < 768) return 'mobile'
  if (window.innerWidth < 1200) return 'tablet'
  return 'desktop'
}

function subscribeToViewport(onStoreChange: () => void) {
  window.addEventListener('resize', onStoreChange)
  return () => window.removeEventListener('resize', onStoreChange)
}

export function useViewportKind() {
  return useSyncExternalStore(
    subscribeToViewport,
    getViewportKind,
    () => 'desktop' as const,
  )
}
