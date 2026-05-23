export async function cartRouteLazy() {
  const [{ Cart, CartError }, { cartRouteLoader }] = await Promise.all([
    import("@/pages/Cart"),
    import("@/loaders/cartRouteLoader"),
  ])

  return {
    Component: Cart,
    loader: cartRouteLoader,
    ErrorBoundary: CartError,
  }
}
