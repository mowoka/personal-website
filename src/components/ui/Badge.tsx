import React from "react";

type BadgeVariant = "default" | "accent" | "outline" | "subtle";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:
    "bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border-color)]",
  accent:
    "bg-[rgba(66,184,131,0.15)] text-[var(--vue-green)] border border-[rgba(66,184,131,0.3)]",
  outline:
    "bg-transparent text-[var(--vue-green)] border border-[var(--vue-green)]",
  subtle:
    "bg-[rgba(53,73,94,0.15)] text-[var(--vue-navy-light)] border border-[rgba(53,73,94,0.2)]",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`text-vue-green border-vue-green inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
