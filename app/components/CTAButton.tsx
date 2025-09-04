'use client';

import { ButtonHTMLAttributes } from 'react';
import { cn } from '../lib/utils';

interface CTAButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export function CTAButton({ 
  variant = 'primary', 
  children, 
  className,
  disabled,
  ...props 
}: CTAButtonProps) {
  return (
    <button
      className={cn(
        "font-semibold py-3 px-6 rounded-lg transition-all duration-200",
        "focus:outline-none focus:ring-2 focus:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variant === 'primary' && [
          "bg-primary text-white",
          "hover:bg-primary/90",
          "focus:ring-primary",
          "active:transform active:scale-[0.98]"
        ],
        variant === 'secondary' && [
          "bg-surface text-text border border-border",
          "hover:bg-surface/80",
          "focus:ring-border"
        ],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
