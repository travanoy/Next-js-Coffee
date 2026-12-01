import { useSyncExternalStore } from "react"

const TABLET_BREAKPOINT = 1024

function subscribe(callback: () => void) {
  const mql = window.matchMedia(`(max-width: ${TABLET_BREAKPOINT - 1}px)`)
  mql.addEventListener("change", callback)
  return () => mql.removeEventListener("change", callback)
}

export function useTablet() {
  return useSyncExternalStore(
    subscribe,
    () => window.innerWidth < TABLET_BREAKPOINT,
    () => false
  )
}
