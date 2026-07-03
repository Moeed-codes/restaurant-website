import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "default" | "gold" | "blue" | "purple" | "green" | "red";
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant = "default", children, className }: BadgeProps) {
  const variants = {
    default: "bg-navy-100 dark:bg-navy-700 text-navy-700 dark:text-navy-200",
    gold: "bg-gold/20 text-gold-dark dark:text-gold-light",
    blue: "bg-electric-100 dark:bg-electric-500/20 text-electric-700 dark:text-electric-300",
    purple: "bg-purple-accent/20 text-purple-accent",
    green: "bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300",
    red: "bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
