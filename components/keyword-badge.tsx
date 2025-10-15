import type React from "react"
import { Badge } from "@/components/ui/badge"

interface KeywordBadgeProps {
  children: React.ReactNode
  variant?: "default" | "secondary" | "outline"
  className?: string
}

export function KeywordBadge({ children, variant = "secondary", className }: KeywordBadgeProps) {
  return (
    <Badge variant={variant} className={`rounded-md px-3 py-1 ${className || ""}`}>
      {children}
    </Badge>
  )
}
