import { Link } from "react-router-dom"
import { Minus, Plus, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/useCart"
import type { CartItem } from "@/types/cart"

type CartItemRowProps = {
  item: CartItem
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeFromCart } = useCart()
  const lineTotal = item.price * item.quantity

  return (
    <li className="flex gap-4 border-b py-4 last:border-b-0">
      <Link
        to={`/product/${item.id}`}
        className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted p-2"
      >
        <img
          src={item.image}
          alt={item.title}
          className="max-h-full max-w-full object-contain"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div>
          <Link
            to={`/product/${item.id}`}
            className="line-clamp-2 font-medium hover:underline"
          >
            {item.title}
          </Link>
          <p className="text-sm capitalize text-muted-foreground">
            {item.category}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="outline"
              size="icon-xs"
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
            >
              <Minus className="size-3" />
            </Button>
            <span className="min-w-8 text-center text-sm tabular-nums">
              {item.quantity}
            </span>
            <Button
              type="button"
              variant="outline"
              size="icon-xs"
              aria-label="Increase quantity"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <Plus className="size-3" />
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-semibold tabular-nums">
              ${lineTotal.toFixed(2)}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={`Remove ${item.title} from cart`}
              onClick={() => removeFromCart(item.id)}
            >
              <Trash2 className="size-4 text-destructive" />
            </Button>
          </div>
        </div>
      </div>
    </li>
  )
}
