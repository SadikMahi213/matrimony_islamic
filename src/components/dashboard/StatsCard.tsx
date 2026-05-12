"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatsCardProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: "up" | "down"
  trendValue?: string
  variant?: "default" | "gold"
  className?: string
}

export default function StatsCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  trendValue,
  variant = "default",
  className,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "rounded-xl border p-5 shadow-sm transition-all hover:shadow-md",
        variant === "gold"
          ? "border-amber-200 bg-gradient-to-br from-amber-50 to-white"
          : "border-neutral-200 bg-white",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-neutral-500">{title}</p>
          <p className="text-2xl font-bold tracking-tight text-neutral-900">{value}</p>
          {description && (
            <p className="text-xs text-neutral-400">{description}</p>
          )}
        </div>
        <div
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-lg",
            variant === "gold" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1 text-xs">
          <span
            className={cn(
              "font-medium",
              trend === "up" ? "text-emerald-600" : "text-red-500"
            )}
          >
            {trend === "up" ? "↑" : "↓"} {trendValue}
          </span>
          <span className="text-neutral-400">vs last month</span>
        </div>
      )}
    </motion.div>
  )
}
