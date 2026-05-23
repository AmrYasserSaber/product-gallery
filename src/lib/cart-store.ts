import {
  clearCartStorage,
  readCartFromStorage,
  writeCartToStorage,
} from "@/lib/cart-storage"
import type { CartItem } from "@/types/cart"
import type { Product } from "@/types/product"

const listeners = new Set<() => void>()
const EMPTY_CART: CartItem[] = []

let cartSnapshot: CartItem[] = readCartFromStorage()

function emitChange() {
  listeners.forEach((listener) => listener())
}

function setCart(items: CartItem[]) {
  cartSnapshot = items
  writeCartToStorage(items)
  emitChange()
}

export function subscribeToCart(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getCartSnapshot(): CartItem[] {
  return cartSnapshot
}

export function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

export function getCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

export function addToCart(product: Product, quantity = 1): void {
  const amount = Math.max(1, quantity)
  const existing = cartSnapshot.find((item) => item.id === product.id)

  const next = existing
    ? cartSnapshot.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + amount }
          : item,
      )
    : [...cartSnapshot, { ...product, quantity: amount }]

  setCart(next)
}

export function removeFromCart(productId: number): void {
  setCart(cartSnapshot.filter((item) => item.id !== productId))
}

export function updateCartQuantity(productId: number, quantity: number): void {
  if (quantity < 1) {
    removeFromCart(productId)
    return
  }

  setCart(
    cartSnapshot.map((item) =>
      item.id === productId ? { ...item, quantity } : item,
    ),
  )
}

export function clearCart(): void {
  clearCartStorage()
  cartSnapshot = []
  emitChange()
}

export function isInCart(productId: number): boolean {
  return cartSnapshot.some((item) => item.id === productId)
}
