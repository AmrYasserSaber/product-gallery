import { StrictMode, useEffect } from "react"
import { createRoot } from "react-dom/client"
import { Provider } from "react-redux"
import { RouterProvider } from "react-router-dom"

import { LanguageProvider } from "@/context/LanguageContext"
import { router } from "@/routes"
import { store } from "@/store/store"
import "./App.css"
import { useThemeStore } from "@/store/useThemeStore"

export function ThemeApplier() {
  const theme = useThemeStore((s) => s.theme)

  useEffect(() => {
    const root = document.documentElement
    if (theme === "dark") {
      root.classList.add("dark")
      root.classList.remove("light")
    } else {
      root.classList.add("light")
      root.classList.remove("dark")
    }
  }, [theme])

  return null
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <LanguageProvider>
        <ThemeApplier />
        <RouterProvider router={router} />
      </LanguageProvider>
    </Provider>
  </StrictMode>,
)
