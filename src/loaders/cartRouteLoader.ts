import { protectedLoader } from "@/loaders/protectedLoader"

export function cartRouteLoader() {
  protectedLoader()
  return null
}
