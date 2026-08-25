import React from "react";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  as?: "button" | "a";
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[var(--vue-green)] text-white border-2 border-[var(--vue-green)] hover:bg-[var(--vue-green-dark)] hover:border-[var(--vue-green-dark)]",
  outline:
    "bg-transparent text-[var(--vue-green)] border-2 border-[var(--vue-green)] hover:bg-[rgba(66,184,131,0.08)]",
  ghost:
    "bg-transparent text-[var(--text-secondary)] border-2 border-transparent hover:bg-[var(--bg-tertiary)]",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3 text-base",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[var(--vue-green)] focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)] cursor-pointer select-none";

export function Button({
  variant = "primary",
  size = "md",
  as = "button",
  href,
  target,
  rel,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (as === "a" && href) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
