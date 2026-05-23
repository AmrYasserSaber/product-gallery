import { ProductCardSkeleton } from "@/components/skeletons/ProductCardSkeleton"

type ProductListSkeletonProps = {
  count?: number
}

export function ProductListSkeleton({ count = 6 }: ProductListSkeletonProps) {
  return (
    <ul className="grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <li key={index}>
          <ProductCardSkeleton />
        </li>
      ))}
    </ul>
  )
}
