"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, icon, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label className="text-sm font-medium text-foreground/80 block">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-foreground/40">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              "w-full rounded-xl border border-gray-200 dark:border-navy-700 bg-white dark:bg-navy-800/50 px-4 py-3 text-sm text-foreground placeholder:text-foreground/30 transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-electric-500/30 focus:border-electric-500/50",
              "dark:focus:ring-electric-500/20 dark:focus:border-electric-500/30",
              icon && "pl-10",
              error && "border-red-400 focus:ring-red-500/30 focus:border-red-400",
              className
            )}
            {...props}
          />
        </div>
        {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
export { Input };
