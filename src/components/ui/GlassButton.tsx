import React from 'react';
import { clsx } from 'clsx';

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass' | 'danger' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const GlassButton: React.FC<GlassButtonProps> = ({
  variant = 'glass',
  size = 'md',
  children,
  className,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs rounded-lg',
    md: 'px-5 py-2.5 text-sm rounded-xl font-medium',
    lg: 'px-7 py-3.5 text-base rounded-2xl font-semibold',
  };

  const variantClasses = {
    primary: 'liquid-glass-button-primary',
    secondary: 'bg-yevia-gray-800 text-white hover:bg-yevia-gray-700 border border-yevia-gray-700',
    glass: 'liquid-glass-button',
    danger: 'bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30 backdrop-blur-md',
    gold: 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 backdrop-blur-md',
  };

  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
