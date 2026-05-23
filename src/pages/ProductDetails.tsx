import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

import { AddToCartButton } from "@/components/AddToCartButton"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ProductDetailsSkeleton } from "@/components/skeletons/ProductDetailsSkeleton"
import { api } from "@/lib/axios"
import { mapProduct } from "@/lib/products"
import type { DummyJsonProductResponse, Product } from "@/types/product"

export function ProductDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const [product, setProduct] = useState<Product | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!id) return

    const productId = id
    let cancelled = false

    async function load() {
      try {
        setIsLoading(true)
        setError(null)
        const { data } = await api.get<DummyJsonProductResponse>(
          `/products/${productId}`,
          { authenticated: true },
        )
        if (!cancelled) setProduct(mapProduct(data))
      } catch {
        if (!cancelled) setError("Could not load product details.")
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [id])

  if (!id) {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-destructive">Missing product id in URL.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
      <header className="mb-8">
        <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          Product details
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Product ID: {id}
        </p>
      </header>

      {isLoading && <ProductDetailsSkeleton />}

      {error && (
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="text-destructive">{error}</p>
          <Button asChild variant="outline">
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      )}

      {!isLoading && !error && product && (
        <Card>
            <CardHeader className="gap-3">
              <CardDescription className="text-sm uppercase tracking-wide">
                Detailed view
              </CardDescription>
              <CardTitle className="text-2xl">
                Fetching detailed data for Product ID: {id}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center rounded-lg bg-muted p-6">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-64 object-contain"
                />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-semibold">{product.title}</h2>
                <p className="capitalize text-muted-foreground">
                  {product.category}
                </p>
                <p className="text-lg font-semibold tabular-nums">
                  ${product.price.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground">
                  Loaded via authenticated Axios request (Bearer token from
                  localStorage).
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <AddToCartButton product={product} size="default" />
                <Button
                  type="button"
                  variant="outline"
                  className="gap-2"
                  onClick={() => navigate("/")}
                >
                  <ArrowLeft className="size-4" aria-hidden />
                  Back to home
                </Button>
              </div>
            </CardContent>
          </Card>
      )}
    </div>
  )
}
