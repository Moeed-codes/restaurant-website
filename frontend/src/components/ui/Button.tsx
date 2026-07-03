"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-electric-500/50 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97]";

    const variants = {
      primary:
        "bg-gradient-to-r from-electric-500 to-purple-accent text-white hover:shadow-lg hover:shadow-electric-500/25",
      secondary:
        "glass-light dark:glass text-navy-900 dark:text-white hover:bg-white/90 dark:hover:bg-white/10",
      outline:
        "border border-electric-500/30 text-electric-400 hover:bg-electric-500/10",
      ghost:
        "text-foreground/70 hover:text-foreground hover:bg-foreground/5",
      gold:
        "bg-gradient-to-r from-gold to-gold-light text-navy-900 hover:shadow-lg hover:shadow-gold/25",
    };

    const sizes = {
      sm: "text-sm px-4 py-2 gap-1.5",
      md: "text-sm px-6 py-3 gap-2",
      lg: "text-base px-8 py-4 gap-2.5",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
