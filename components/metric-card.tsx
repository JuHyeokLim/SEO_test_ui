import { cn } from "@/lib/utils"

interface MetricCardProps {
  label: string
  value: string
  variant?: "default" | "success" | "warning" | "danger"
  className?: string
}

export function MetricCard({ label, value, variant = "default", className }: MetricCardProps) {
  const variantStyles = {
    default: "bg-card border-border",
    success: "bg-success/10 border-success/30 text-success",
    warning: "bg-warning/10 border-warning/30 text-warning",
    danger: "bg-danger/10 border-danger/30 text-danger",
  }

  return (
    <div className={cn("rounded-lg border p-4 text-center", variantStyles[variant], className)}>
      <div className="text-sm text-muted-foreground mb-1">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  )
}
