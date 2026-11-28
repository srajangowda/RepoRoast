import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "ivory" | "dark" | "lime" | "subtle";
  shadow?: "none" | "brutal" | "lime" | "sm";
  padding?: "sm" | "md" | "lg";
}

const variantClasses: Record<NonNullable<CardProps["variant"]>, string> = {
  ivory: "bg-surface-container-lowest border border-border-ivory text-on-surface",
  dark: "bg-[#08090B] border border-midnight-border text-ivory",
  lime: "bg-secondary-container border border-primary text-primary",
  subtle: "bg-surface-container-low border border-border-ivory text-on-surface",
};

const shadowClasses: Record<NonNullable<CardProps["shadow"]>, string> = {
  none: "",
  sm: "shadow-sm",
  brutal: "shadow-[4px_4px_0px_#08090B]",
  lime: "shadow-[4px_4px_0px_#CDF22B]",
};

const paddingClasses: Record<NonNullable<CardProps["padding"]>, string> = {
  sm: "p-space-md",
  md: "p-space-lg",
  lg: "p-space-lg lg:p-space-xl",
};

export function Card({
  className,
  variant = "ivory",
  shadow = "none",
  padding = "md",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[20px] transition-all duration-200",
        variantClasses[variant],
        shadowClasses[shadow],
        paddingClasses[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
