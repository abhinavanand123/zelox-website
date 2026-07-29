import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const KEY = 'zx-theme'

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function stored(): Theme | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : null
  } catch {
    return null
  }
}

/**
 * Theme controller: the effective theme is the user's stored choice, or the OS
 * preference when they haven't chosen. `toggle` flips it and persists. While no
 * explicit choice exists, the effective value keeps tracking the OS.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => stored() ?? systemTheme())

  const apply = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next
    try { localStorage.setItem(KEY, next) } catch { /* ignore */ }
    setThemeState(next)
  }, [])

  const toggle = useCallback(() => {
    apply(theme === 'dark' ? 'light' : 'dark')
  }, [apply, theme])

  // Follow the OS while the user hasn't made an explicit choice.
  useEffect(() => {
    if (stored()) return
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => { if (!stored()) setThemeState(systemTheme()) }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return { theme, toggle }
}
