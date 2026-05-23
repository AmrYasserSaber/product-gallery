import { useMemo } from "react"
import { Link, useLoaderData, useSearchParams } from "react-router-dom"

import { ProductCard } from "@/components/ProductCard"
import { Button } from "@/components/ui/button"
import {
  CATEGORY_FILTERS,
  filterProductsByCategory,
  formatCategoryLabel,
  type CategoryFilterKey,
} from "@/lib/products"
import type { Product } from "@/types/product"

const FILTER_OPTIONS: { label: string; value: CategoryFilterKey | null }[] = [
  { label: "All Products", value: null },
  { label: "Show Electronics", value: "electronics" },
  { label: "Show Clothing", value: "clothing" },
]

function isCategoryFilter(value: string | null): value is CategoryFilterKey {
  return value !== null && value in CATEGORY_FILTERS
}

export function ProductsList() {
  const products = useLoaderData() as Product[]
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get("category")
  const activeFilter = isCategoryFilter(categoryParam) ? categoryParam : null

  const filteredProducts = useMemo(
    () => filterProductsByCategory(products, activeFilter),
    [products, activeFilter],
  )

  const heading = activeFilter
    ? `Currently Browsing: ${formatCategoryLabel(activeFilter)}`
    : "All Products"

  function setCategoryFilter(value: CategoryFilterKey | null) {
    if (value === null) {
      setSearchParams({})
    } else {
      setSearchParams({ category: value })
    }
  }

  return (
    <div>
      <header className="mb-8 space-y-4">
        <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          {heading}
        </h1>
        <div className="flex flex-wrap gap-2">
          {FILTER_OPTIONS.map((option) => (
            <Button
              key={option.label}
              type="button"
              variant={activeFilter === option.value ? "default" : "outline"}
              size="sm"
              onClick={() => setCategoryFilter(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </header>

      {filteredProducts.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground">
          No products match this filter.{" "}
          <Button asChild variant="link" className="h-auto p-0">
            <Link to="/">View all products</Link>
          </Button>
        </p>
      ) : (
        <ul className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function ProductsListError() {
  return (
    <p className="text-center text-sm text-destructive">
      Could not load products. Please try again later.
    </p>
  )
}
