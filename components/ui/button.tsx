"use client";

import * as React from "react";
import { cn } from "@/components/ui/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  size?: "default";
}

const Button: React.ForwardRefExoticComponent<
  ButtonProps & React.RefAttributes<HTMLButtonElement>
> = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    const variants = {
      primary:
        "bg-[#10b981] text-[#09090b] hover:bg-[#059669]",
      secondary:
        "border border-[rgba(255,255,255,0.08)] text-[#f4f4f2] hover:bg-[#1a1a1d] hover:border-[rgba(255,255,255,0.14)]",
    };
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 h-11 px-8 text-btn",
          variants[variant],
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
