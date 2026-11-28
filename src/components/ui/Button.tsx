"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "lime" | "outline" | "subtle" | "dark-subtle";
  size?: "sm" | "md" | "lg";
  href?: string;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-[#08090B] text-ivory hover:bg-secondary-container hover:text-primary shadow-[2px_2px_0px_#08090B]",
  lime:
    "bg-secondary-container text-primary hover:bg-primary hover:text-ivory shadow-[2px_2px_0px_#08090B]",
  outline:
    "border border-primary bg-transparent text-primary hover:bg-primary hover:text-ivory",
  subtle:
    "bg-surface-container text-on-surface hover:bg-surface-container-high",
  "dark-subtle":
    "bg-primary-container text-on-primary-container hover:bg-secondary-container hover:text-primary border border-midnight-border",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-[12px] leading-[16px]",
  md: "px-5 py-2.5 text-label-md",
  lg: "px-8 py-4 text-label-md",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      href,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 rounded-full font-label-md uppercase tracking-wider transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container focus-visible:ring-offset-2",
      variantClasses[variant],
      sizeClasses[size],
      className
    );

    if (href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} type={type} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
