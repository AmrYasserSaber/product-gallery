import { useNavigation } from "react-router-dom"

import { PageLoader } from "@/components/PageLoader"
import { ProductListSkeleton } from "@/components/skeletons/ProductListSkeleton"

/** Shows route-loader feedback for home and cart while data is fetching. */
export function RouteLoadingOverlay() {
  const navigation = useNavigation()
  const isNavigating = navigation.state === "loading"

  const pathname = navigation.location?.pathname ?? ""
  const isHomeRoute = pathname === "/" || pathname === ""
  const isCartRoute = pathname === "/cart"

  const showOverlay = isNavigating && (isHomeRoute || isCartRoute)
  if (!showOverlay) return null

  return (
    <div className="absolute inset-0 z-10 bg-background px-4 py-10 sm:px-6">
      {isHomeRoute && <ProductListSkeleton />}
      {isCartRoute && <PageLoader message="Loading cart..." />}
    </div>
  )
}
