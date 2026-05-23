export async function homeRouteLazy() {
  const [{ ProductsList, ProductsListError }, { productsLoader }] =
    await Promise.all([
      import("@/pages/ProductsList"),
      import("@/loaders/productsLoader"),
    ])

  return {
    Component: ProductsList,
    loader: productsLoader,
    ErrorBoundary: ProductsListError,
  }
}
