import { Link } from "react-router-dom"

import { AddToCartButton } from "@/components/AddToCartButton"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Product } from "@/types/product"

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="h-full pt-0">
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.title}
          className="size-full object-contain p-4"
          loading="lazy"
        />
      </div>
      <CardHeader className="gap-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <CardTitle className="line-clamp-2 text-balance">
            {product.title}
          </CardTitle>
          {product.price > 100 ? (
            <Badge
              className="shrink-0 border-transparent bg-blue-600 text-white hover:bg-blue-600 dark:bg-blue-500 dark:hover:bg-blue-500"
              variant="secondary"
            >
              Premium
            </Badge>
          ) : (
            <Badge
              className="shrink-0 border-transparent bg-emerald-600 text-white hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-500"
              variant="secondary"
            >
              Best Seller
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        <p className="capitalize">{product.category}</p>
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-3">
        <span className="text-base font-semibold tabular-nums">
          ${product.price.toFixed(2)}
        </span>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link to={`/product/${product.id}`}>View Details</Link>
          </Button>
          <AddToCartButton product={product} className="flex-1" />
        </div>
      </CardFooter>
    </Card>
  )
}
