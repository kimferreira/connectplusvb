"use client"

import * as React from "react"

type Theme = "light"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: "light",
  setTheme: () => null,
}

const ThemeProviderContext = React.createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "light",
  storageKey = "vb-ui-theme",
  ...props
}: ThemeProviderProps) {
  const [theme] = React.useState<Theme>("light")

  React.useEffect(() => {
    const root = window.document.documentElement
    const body = document.body

    root.classList.remove("light", "dark")
    root.classList.add("light")

    root.setAttribute("data-theme", "light")
    root.setAttribute("data-color-scheme", "light")
    root.style.colorScheme = "light"

    body.style.backgroundColor = "white"
    body.style.color = "black"
    body.classList.remove("dark")
    body.classList.add("light")

    const style = document.createElement("style")
    style.textContent = `
      * {
        color-scheme: light !important;
      }
      html, body {
        background-color: white !important;
        color: black !important;
      }
      @media (prefers-color-scheme: dark) {
        :root {
          color-scheme: light !important;
        }
      }
    `
    document.head.appendChild(style)

    try {
      localStorage.removeItem(storageKey)
      localStorage.removeItem("theme")
      localStorage.removeItem("color-theme")
    } catch (e) {
      // Ignore localStorage errors
    }

    return () => {
      document.head.removeChild(style)
    }
  }, [storageKey])

  const value = {
    theme: "light" as Theme,
    setTheme: () => {
      console.log("Tema fixo em claro para melhor experiência")
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = React.useContext(ThemeProviderContext)

  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
