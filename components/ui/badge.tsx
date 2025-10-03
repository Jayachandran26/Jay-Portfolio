"use client"

import type * as React from "react"
import { cn } from "@/lib/utils"

type BadgeVariant = "default" | "secondary" | "outline"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors border"

  const variants = {
    default: "bg-blue-600 text-white border-transparent",
    secondary:
      "bg-blue-50 text-blue-700 border-blue-100 dark:bg-slate-700/70 dark:text-slate-100 dark:border-slate-600",
    outline: "border-slate-300 text-slate-700 dark:text-slate-200 dark:border-slate-600",
  }

  return <span className={cn(baseStyles, variants[variant], className)} {...props} />
}

export { Badge }
