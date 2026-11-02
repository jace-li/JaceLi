import { useEffect, useState } from 'react'
import { ThemeSwitch } from './ui/arc/theme-switch/theme-switch'
import type { Theme } from './ui/arc/theme-switch/theme-switch'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    setTheme(
      document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
    )
    const preference = matchMedia('(prefers-color-scheme: dark)')
    const sync = () => {
      let saved: string | null = null
      try {
        saved = localStorage.getItem('jace-theme')
      } catch {}
      if (saved === 'dark' || saved === 'light') return
      applyTheme(preference.matches ? 'dark' : 'light')
    }
    const syncTab = (event: StorageEvent) => {
      if (event.key !== 'jace-theme') return
      applyTheme(
        event.newValue === 'dark' || event.newValue === 'light'
          ? event.newValue
          : preference.matches
            ? 'dark'
            : 'light'
      )
    }
    preference.addEventListener('change', sync)
    window.addEventListener('storage', syncTab)
    return () => {
      preference.removeEventListener('change', sync)
      window.removeEventListener('storage', syncTab)
    }
  }, [])

  function applyTheme(next: Theme) {
    document.documentElement.dataset.theme = next
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#1b1c1a' : '#faf9f6')
    setTheme(next)
  }

  function changeTheme(next: Theme) {
    try {
      localStorage.setItem('jace-theme', next)
    } catch {}
    applyTheme(next)
  }

  return (
    <div className="theme-control">
      <ThemeSwitch
        theme={theme}
        variant="reveal"
        onThemeChange={changeTheme}
        iconOnly
      />
    </div>
  )
}
