"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react"

type Theme = "light" | "dark"
type ThemeContextValue = {
  theme: Theme
  toggleTheme: () => void
  setTheme: (t: Theme) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light"
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

function applyThemeToDom(theme: Theme) {
  if (typeof document === "undefined") return
  document.documentElement.setAttribute("data-theme", theme)
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light")
  const setTheme = (t: Theme) => {
    setThemeState(t)
    try {
      localStorage.setItem("theme", t)
    } catch {}
    applyThemeToDom(t)
  }
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light")

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme") as Theme | null
      const initial = saved ?? getSystemTheme()
      setTheme(initial)
    } catch {
      setTheme(getSystemTheme())
    }
  }, [])

  const value = useMemo(() => ({ theme, toggleTheme, setTheme }), [theme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider")
  }
  return ctx
}



