import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'glass';

interface BaseProps {
  variant?: ButtonVariant;
  size?: 'sm' | 'md';
  children: ReactNode;
  className?: string;
}

type ActionButtonProps = BaseProps &
  (
    | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
    | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
  );

export function ActionButton({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...rest
}: ActionButtonProps) {
  const sizeClasses =
    size === 'sm' ? 'px-4 py-2 text-[13px] gap-1.5' : 'px-6 py-3.5 text-sm gap-2';

  const variantClasses =
    variant === 'primary'
      ? 'glass-btn-primary'
      : 'glass-pill text-[#111318] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-[0_10px_24px_-8px_rgba(17,19,24,0.1)]';

  const classes = `inline-flex cursor-pointer items-center justify-center rounded-full font-medium tracking-[-0.01em] whitespace-nowrap ${sizeClasses} ${variantClasses} ${className}`;

  if ('href' in rest && rest.href) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
