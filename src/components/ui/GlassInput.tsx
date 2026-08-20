import React from 'react';
import { clsx } from 'clsx';

interface GlassInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const GlassInput: React.FC<GlassInputProps> = ({
  label,
  error,
  icon,
  className,
  ...props
}) => {
  return (
    <div className="flex flex-col space-y-1.5 w-full">
      {label && <label className="text-xs font-medium text-yevia-gray-300 tracking-wide uppercase">{label}</label>}
      <div className="relative flex items-center">
        {icon && <div className="absolute left-3.5 text-yevia-gray-400 pointer-events-none">{icon}</div>}
        <input
          className={clsx(
            'w-full bg-yevia-gray-900/60 border border-white/10 rounded-xl py-2.5 text-sm text-white placeholder-yevia-gray-500 focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40 backdrop-blur-md transition-all',
            icon ? 'pl-10 pr-4' : 'px-4',
            error && 'border-rose-500 focus:border-rose-500 focus:ring-rose-500',
            className
          )}
          {...props}
        />
      </div>
      {error && <span className="text-xs text-rose-400 font-medium">{error}</span>}
    </div>
  );
};
