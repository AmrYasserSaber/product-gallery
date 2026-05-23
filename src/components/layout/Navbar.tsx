import { NavLink, useNavigate } from "react-router-dom"
import { LogIn, LogOut, ShoppingBag, UserPlus } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/useCart"
import { clearAuthToken, isAuthenticated } from "@/lib/auth"
import { cn } from "@/lib/utils"
import { useThemeStore } from "@/store/useThemeStore"
import { useLanguage } from "@/context/LanguageContext"

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
    isActive
      ? "bg-primary text-primary-foreground"
      : "text-muted-foreground hover:bg-muted hover:text-foreground",
  )

export function Navbar() {
  const navigate = useNavigate()
  const signedIn = isAuthenticated()
  const { itemCount } = useCart()
  const toggleTheme = useThemeStore((s) => s.toggleTheme)
  const theme = useThemeStore((s) => s.theme)
  const { language, toggleLanguage } = useLanguage()

  function handleLogout() {
    clearAuthToken()
    navigate("/login")
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <NavLink
          to="/"
          className="font-heading text-lg font-semibold tracking-tight"
        >
          Product Gallery
        </NavLink>

        <nav
          className="flex flex-wrap items-center gap-1"
          aria-label="Main navigation"
        >
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/cart" className={navLinkClass}>
            <span className="inline-flex items-center gap-1.5">
              <ShoppingBag className="size-4" aria-hidden />
              Cart
              {itemCount > 0 && (
                <Badge
                  variant="secondary"
                  className="h-5 min-w-5 justify-center rounded-full px-1.5 text-xs"
                >
                  {itemCount}
                </Badge>
              )}
            </span>
          </NavLink>
          {!signedIn && (
            <>
              <NavLink to="/login" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <LogIn className="size-4" aria-hidden />
                  Login
                </span>
              </NavLink>
              <NavLink to="/register" className={navLinkClass}>
                <span className="inline-flex items-center gap-1.5">
                  <UserPlus className="size-4" aria-hidden />
                  Register
                </span>
              </NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={toggleLanguage}>
            {language === "en" ? "Welcome" : "مرحباً"}
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={toggleTheme}>
            {theme === "light" ? "🌞" : "🌙"}
          </Button>

          {signedIn && (
            <Button type="button" variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="size-4" aria-hidden />
              Logout
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
