import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { ShoppingCart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/useCart"
import { isAuthenticated } from "@/lib/auth"
import type { Product } from "@/types/product"

type AddToCartButtonProps = {
  product: Product
  quantity?: number
  className?: string
  size?: "default" | "sm" | "lg"
  variant?: "default" | "outline" | "secondary"
}

export function AddToCartButton({
  product,
  quantity = 1,
  className,
  size = "sm",
  variant = "default",
}: AddToCartButtonProps) {
  const navigate = useNavigate()
  const { addToCart, isInCart } = useCart()
  const [feedback, setFeedback] = useState<"idle" | "added">("idle")

  function handleClick() {
    if (!isAuthenticated()) {
      navigate("/login")
      return
    }

    addToCart(product, quantity)
    setFeedback("added")
    window.setTimeout(() => setFeedback("idle"), 1500)
  }

  const inCart = isInCart(product.id)

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={handleClick}
      aria-live="polite"
    >
      <ShoppingCart className="size-4" aria-hidden />
      {feedback === "added"
        ? "Added!"
        : inCart
          ? "Add more"
          : "Add to cart"}
    </Button>
  )
}
