import { useMemo } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "@/store/store"
import type { Product } from "@/types/product"
import { addToCart as addToCartAction, removeFromCart as removeFromCartAction, updateQuantity as updateQuantityAction, clearCart as clearCartAction } from "@/store/cartSlice"

export function useCart() {
  const dispatch = useDispatch()
  const items = useSelector((s: RootState) => s.cart.cartItems)

  const itemCount = useMemo(() => items.reduce((sum, it) => sum + it.quantity, 0), [items])
  const subtotal = useMemo(() => items.reduce((sum, it) => sum + it.price * it.quantity, 0), [items])

  function addToCart(product: Product, quantity = 1) {
    dispatch(addToCartAction({ product, quantity }))
  }

  function removeFromCart(productId: number) {
    dispatch(removeFromCartAction(productId))
  }

  function updateCartQuantity(productId: number, quantity: number) {
    dispatch(updateQuantityAction({ id: productId, quantity }))
  }

  function clearCart() {
    dispatch(clearCartAction())
  }

  return {
    items,
    itemCount,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity: updateCartQuantity,
    clearCart,
    isInCart: (productId: number) => items.some((item) => item.id === productId),
  }
}
