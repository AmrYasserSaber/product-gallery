import { api } from "@/lib/axios"
import { mapProductsFromResponse } from "@/lib/products"

export async function productsLoader() {
  const { data } = await api.get("/products?limit=0")
  return mapProductsFromResponse(data)
}
