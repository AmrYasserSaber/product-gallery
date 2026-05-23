import { Suspense } from "react"
import { Outlet } from "react-router-dom"

import { PageLoader } from "@/components/PageLoader"
import { Navbar } from "@/components/layout/Navbar"
import { RouteLoadingOverlay } from "@/components/layout/RouteLoadingOverlay"

export function MainLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />

      <main className="container relative mx-auto max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <RouteLoadingOverlay />
        <Suspense fallback={<PageLoader message="Loading page..." />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="border-t p-6 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Product Gallery Lab</p>
      </footer>
    </div>
  )
}
