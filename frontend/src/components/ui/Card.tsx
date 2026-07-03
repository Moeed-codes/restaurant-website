import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "glass-dark";
  hover?: boolean;
}

export function Card({ className, variant = "default", hover = true, children, ...props }: CardProps) {
  const variants = {
    default: "bg-white dark:bg-navy-800/50 border border-gray-200 dark:border-navy-700/50",
    glass: "glass-light dark:glass",
    "glass-dark": "glass-dark",
  };

  return (
    <div
      className={cn(
        "rounded-2xl p-6 transition-all duration-300",
        variants[variant],
        hover && "hover:shadow-xl hover:shadow-navy-900/10 dark:hover:shadow-navy-900/30 hover:-translate-y-0.5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
