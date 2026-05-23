import { Link } from "react-router-dom"
import { ShoppingCart } from "lucide-react"

import { CartItemRow } from "@/components/CartItemRow"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useCart } from "@/hooks/useCart"

export function Cart() {
  const { items, itemCount, subtotal, clearCart } = useCart()

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <ShoppingCart className="size-6" aria-hidden />
            Your Cart
            {itemCount > 0 && (
              <span className="text-base font-normal text-muted-foreground">
                ({itemCount} {itemCount === 1 ? "item" : "items"})
              </span>
            )}
          </CardTitle>
          <CardDescription>
            Items are saved in your browser. Sign in was required to view this
            page.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {items.length === 0 ? (
            <div className="space-y-4 text-center">
              <p className="text-sm text-muted-foreground">
                Your cart is empty. Browse products and add something you like.
              </p>
              <Button asChild>
                <Link to="/">Browse products</Link>
              </Button>
            </div>
          ) : (
            <>
              <ul className="list-none p-0">
                {items.map((item) => (
                  <CartItemRow key={item.id} item={item} />
                ))}
              </ul>

              <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-lg font-semibold tabular-nums">
                  Subtotal: ${subtotal.toFixed(2)}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="outline" onClick={clearCart}>
                    Clear cart
                  </Button>
                  <Button asChild>
                    <Link to="/">Continue shopping</Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function CartError() {
  return (
    <p className="text-center text-sm text-destructive">
      Could not load cart. Please try again.
    </p>
  )
}
