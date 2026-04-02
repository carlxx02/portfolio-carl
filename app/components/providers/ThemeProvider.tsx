'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

interface ThemeContextValue {
  darkMode: boolean
  rawMode: boolean
  toggleDark: () => void
  toggleRaw: () => void
}

const ThemeContext = createContext<ThemeContextValue>({
  darkMode: true,
  rawMode: false,
  toggleDark: () => {},
  toggleRaw: () => {},
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(true)
  const [rawMode, setRawMode] = useState(false)

  const toggleDark = useCallback(() => {
    setDarkMode((p) => !p)
    document.documentElement.classList.toggle('dark')
  }, [])

  const toggleRaw = useCallback(() => setRawMode((p) => !p), [])

  return (
    <ThemeContext.Provider value={{ darkMode, rawMode, toggleDark, toggleRaw }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
