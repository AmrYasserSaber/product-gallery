import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

import type { CartItem } from "@/types/cart"
import type { Product } from "@/types/product"
import { readCartFromStorage, writeCartToStorage, clearCartStorage } from "@/lib/cart-storage"

type CartState = {
  cartItems: CartItem[]
}

const initialState: CartState = {
  cartItems: readCartFromStorage(),
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; quantity?: number }>) => {
      const { product, quantity = 1 } = action.payload
      const amount = Math.max(1, quantity)
      const existing = state.cartItems.find((item) => item.id === product.id)
      if (existing) {
        existing.quantity += amount
      } else {
        state.cartItems.push({ ...product, quantity: amount })
      }
      writeCartToStorage(state.cartItems)
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.cartItems = state.cartItems.filter((item) => item.id !== action.payload)
      writeCartToStorage(state.cartItems)
    },
    updateQuantity: (state, action: PayloadAction<{ id: number; quantity: number }>) => {
      const { id, quantity } = action.payload
      if (quantity < 1) {
        state.cartItems = state.cartItems.filter((item) => item.id !== id)
        writeCartToStorage(state.cartItems)
        return
      }
      const item = state.cartItems.find((item) => item.id === id)
      if (item) item.quantity = quantity
      writeCartToStorage(state.cartItems)
    },
    clearCart: (state) => {
      state.cartItems = []
      clearCartStorage()
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions
export default cartSlice.reducer
