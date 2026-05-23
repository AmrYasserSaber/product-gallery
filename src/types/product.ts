export type Product = {
  id: number
  title: string
  price: number
  category: string
  image: string
}

export type DummyJsonProduct = {
  id: number
  title: string
  price: number
  category: string
  thumbnail: string
}

export type DummyJsonProductsResponse = {
  products: DummyJsonProduct[]
}

export type DummyJsonProductResponse = DummyJsonProduct
