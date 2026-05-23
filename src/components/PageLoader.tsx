import { Loader2 } from "lucide-react"

import { cn } from "@/lib/utils"

type PageLoaderProps = {
  message?: string
  className?: string
}

export function PageLoader({
  message = "Loading...",
  className,
}: PageLoaderProps) {
  return (
    <div
      className={cn(
        "flex min-h-[40vh] flex-col items-center justify-center gap-3 text-muted-foreground",
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <Loader2 className="size-9 animate-spin" aria-hidden />
      <p className="text-sm font-medium">{message}</p>
    </div>
  )
}
