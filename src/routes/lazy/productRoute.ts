export async function productRouteLazy() {
  const { ProductDetails } = await import("@/pages/ProductDetails")
  return { Component: ProductDetails }
}
