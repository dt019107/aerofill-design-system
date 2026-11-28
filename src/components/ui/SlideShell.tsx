import type { ReactNode } from 'react';

interface SlideShellProps {
  id: string;
  label: string;
  variant?: 'default' | 'primary';
  className?: string;
  children: ReactNode;
}

export function SlideShell({
  id,
  label,
  variant = 'default',
  className = '',
  children,
}: SlideShellProps) {
  const variantClass = variant === 'primary' ? 'slide-shell--primary' : '';
  return (
    <section
      id={id}
      aria-label={label}
      className={`slide-shell ${variantClass} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
