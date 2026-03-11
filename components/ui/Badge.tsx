import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "danger" | "outline" | "secondary";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
        {
          "bg-primary text-white": variant === "default",
          "bg-muted text-foreground": variant === "secondary",
          "border border-border text-foreground": variant === "outline",
          "bg-[#10B981] text-white": variant === "success",
          "bg-[#F59E0B] text-white": variant === "warning",
          "bg-[#EF4444] text-white": variant === "danger",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
