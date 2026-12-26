import type { ReactNode } from 'react';

type GlassVariant = 'card' | 'heavy' | 'pill' | 'nav';

interface GlassCardProps {
  children: ReactNode;
  variant?: GlassVariant;
  interactive?: boolean;
  className?: string;
}

const variantClasses: Record<GlassVariant, string> = {
  card: 'glass-card rounded-[28px]',
  heavy: 'glass-heavy rounded-[34px]',
  pill: 'glass-pill rounded-full',
  nav: 'glass-nav rounded-full',
};

export function GlassCard({
  children,
  variant = 'card',
  interactive = false,
  className = '',
}: GlassCardProps) {
  return (
    <div
      className={`${variantClasses[variant]} ${interactive ? 'glass-card-hover' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
