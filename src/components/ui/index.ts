'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  size?: 'sm' | 'md';
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', ...props }, ref) => {
    const variantStyles = {
      default: 'bg-gray-200 text-gray-900 dark:bg-gray-700 dark:text-gray-100',
      primary: 'bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100',
      success: 'bg-green-100 text-green-900 dark:bg-green-900 dark:text-green-100',
      warning: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-900 dark:text-yellow-100',
      danger: 'bg-red-100 text-red-900 dark:bg-red-900 dark:text-red-100',
    };

    const sizeStyles = {
      sm: 'px-2 py-1 text-xs font-medium',
      md: 'px-3 py-1.5 text-sm font-medium',
    };

    return (
      <span
        ref={ref}
        className={cn('rounded-full inline-flex items-center', variantStyles[variant], sizeStyles[size], className)}
        {...props}
      />
    );
  }
);

Badge.displayName = 'Badge';

interface AvatarProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  name?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Avatar = React.forwardRef<HTMLImageElement, AvatarProps>(
  ({ className, name, size = 'md', alt = 'Avatar', ...props }, ref) => {
    const sizeStyles = {
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-16 h-16',
    };

    const initials = name
      ? name
          .split(' ')
          .map(n => n[0])
          .join('')
          .toUpperCase()
      : '?';

    if (props.src) {
      return (
        <img
          ref={ref}
          alt={alt}
          className={cn('rounded-full object-cover', sizeStyles[size], className)}
          {...props}
        />
      );
    }

    return (
      <div
        className={cn(
          'rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold',
          sizeStyles[size],
          className
        )}
      >
        {initials.slice(0, 2)}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';
