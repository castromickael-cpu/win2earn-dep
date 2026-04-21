import React from "react"
import { cn } from "@/src/lib/utils"

export interface BadgeProps {
  variant?: "default" | "secondary" | "destructive" | "outline" | "completed";
  className?: string;
  children?: React.ReactNode;
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 text-[10px] uppercase font-bold tracking-widest transition-colors focus:outline-none focus:ring-2 focus:ring-[#00f2ff] focus:ring-offset-2",
        {
          "border-transparent neon-bg text-black shadow": variant === "default",
          "border-transparent bg-white/5 text-slate-300": variant === "secondary",
          "border-transparent bg-red-900/50 text-red-200": variant === "destructive",
          "border-transparent bg-green-500 text-black shadow": variant === "completed",
          "text-slate-300 border-white/10": variant === "outline",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
