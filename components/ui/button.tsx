"use client";

import * as React from "react";
import { cn } from "@/components/ui/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "emerald" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
}

const Button: React.ForwardRefExoticComponent<
  ButtonProps & React.RefAttributes<HTMLButtonElement>
> = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "emerald", size = "default", ...props }, ref) => {
    const variants = {
      emerald:
        "bg-[#10B981] text-[#09090B] hover:bg-[#059669]",
      outline:
        "border border-[rgba(255,255,255,0.08)] text-[#FAFAFA] hover:bg-[#18181B] hover:border-[rgba(255,255,255,0.15)]",
      ghost:
        "bg-transparent text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#18181B]",
    };
    const sizes = {
      default: "h-11 px-6 py-2",
      sm: "h-9 px-4",
      lg: "h-12 px-8 py-3",
    };
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
