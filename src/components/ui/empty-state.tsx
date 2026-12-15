import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Supply product-specific copy and an optional action; no remote behavior. */
export function EmptyState({ title, description, action, className }: {
  title: string
  description?: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-col items-center gap-3 p-6 text-center", className)}>
      <h2 className="text-lg font-semibold">{title}</h2>
      {description && <p className="max-w-md text-sm text-muted-foreground">{description}</p>}
      {action}
    </div>
  )
}
