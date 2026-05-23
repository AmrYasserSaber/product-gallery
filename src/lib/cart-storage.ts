import type { CartItem } from "@/types/cart"

const CART_KEY = "gallery_cart"

export function readCartFromStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartItem[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeCartToStorage(items: CartItem[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
}

export function clearCartStorage(): void {
  localStorage.removeItem(CART_KEY)
}
