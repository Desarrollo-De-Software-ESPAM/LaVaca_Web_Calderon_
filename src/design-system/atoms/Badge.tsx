import type { HTMLAttributes, ReactNode } from 'react';
import './Badge.scss';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'success' | 'warning' | 'error' | 'info';
  children: ReactNode;
}

function Badge({
  variant = 'info',
  children,
  className = '',
  ...props
}: BadgeProps) {
  return (
    <span
      className={`badge badge--${variant} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

export default Badge;