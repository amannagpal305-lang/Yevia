import React from 'react';
import { clsx } from 'clsx';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glow?: boolean;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  glow = false,
  className,
  ...props
}) => {
  return (
    <div
      className={clsx(
        'liquid-glass-card p-6 relative overflow-hidden',
        glow && 'before:absolute before:-top-24 before:-right-24 before:w-48 before:h-48 before:bg-white/10 before:rounded-full before:blur-3xl',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
