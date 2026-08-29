import { useState, useEffect } from 'react'

const ThemeToggle = () => {
  const [dark, setDark] = useState(() => {
    try {
      const stored = localStorage.getItem('theme')
      if (stored === 'dark') return true
      if (stored === 'light') return false
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    } catch {
      return false
    }
  })

  useEffect(() => {
    const root = document.documentElement
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')

    if (dark) {
      root.setAttribute('data-theme', 'dark')
      if (metaThemeColor) metaThemeColor.setAttribute('content', '#0f0f1a')
      try {
        localStorage.setItem('theme', 'dark')
      } catch (e) {
        // Ignore localStorage restrictions
      }
    } else {
      root.setAttribute('data-theme', 'light')
      if (metaThemeColor) metaThemeColor.setAttribute('content', '#ffffff')
      try {
        localStorage.setItem('theme', 'light')
      } catch (e) {
        // Ignore localStorage restrictions
      }
    }
  }, [dark])

  // Listen to OS-level preference changes if user hasn't explicitly chosen a theme
  useEffect(() => {
    if (!window.matchMedia) return
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e) => {
      try {
        const stored = localStorage.getItem('theme')
        if (!stored) {
          setDark(e.matches)
        }
      } catch (err) {
        // ignore
      }
    }

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    } else if (mediaQuery.addListener) {
      mediaQuery.addListener(handleChange)
      return () => mediaQuery.removeListener(handleChange)
    }
  }, [])

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setDark(prev => !prev)}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {dark ? (
          <>
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </>
        ) : (
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        )}
      </svg>
      <span className="theme-toggle__label">{dark ? 'LIGHT' : 'DARK'}</span>
    </button>
  )
}

export default ThemeToggle


