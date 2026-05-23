import type {
  DummyJsonProduct,
  DummyJsonProductsResponse,
  Product,
} from "@/types/product"

export const CATEGORY_FILTERS = {
  electronics: ["smartphones", "laptops", "tablets", "mobile-accessories"],
  clothing: [
    "tops",
    "womens-dresses",
    "womens-shoes",
    "mens-shirts",
    "mens-shoes",
  ],
} as const

export type CategoryFilterKey = keyof typeof CATEGORY_FILTERS

export function formatCategoryLabel(key: string): string {
  return key.charAt(0).toUpperCase() + key.slice(1)
}

export function mapProduct(p: DummyJsonProduct): Product {
  return {
    id: p.id,
    title: p.title,
    price: p.price,
    category: p.category,
    image: p.thumbnail,
  }
}

export function mapProductsFromResponse(data: unknown): Product[] {
  const response = data as DummyJsonProductsResponse
  return response.products.map(mapProduct)
}

export function filterProductsByCategory(
  products: Product[],
  filterKey: CategoryFilterKey | null,
): Product[] {
  if (!filterKey) return products
  const allowed = CATEGORY_FILTERS[filterKey]
  return products.filter((p) =>
    (allowed as readonly string[]).includes(p.category),
  )
}
