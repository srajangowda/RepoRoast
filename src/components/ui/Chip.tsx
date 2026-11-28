import React from "react";
import { cn } from "@/lib/utils";

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "lime"
    | "lime-soft"
    | "dark"
    | "ivory"
    | "error"
    | "success"
    | "warning";
}

const variantClasses: Record<NonNullable<ChipProps["variant"]>, string> = {
  lime: "bg-secondary-container text-primary font-bold",
  "lime-soft": "bg-secondary-container/30 text-secondary",
  dark: "bg-primary text-secondary-container",
  ivory: "bg-surface-container text-on-surface-variant border border-border-ivory",
  error: "bg-error-container text-on-error-container",
  success: "bg-[#2F9E44]/10 text-[#2F9E44] font-semibold",
  warning: "bg-[#F59F00]/10 text-[#B45309] font-semibold",
};

export function Chip({
  className,
  variant = "ivory",
  children,
  ...props
}: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-code-sm text-code-sm uppercase tracking-wider",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
