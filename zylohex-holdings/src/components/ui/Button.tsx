import type { AnchorHTMLAttributes, ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse';
type ButtonSize = 'md' | 'lg';
/** "dark" for dark surfaces (hero, footer), "light" for the light canvas. */
type ButtonTone = 'dark' | 'light';

interface ButtonBaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: ButtonTone;
  /** Applies the brand gradient (navy to electric) to the primary action. */
  gradient?: boolean;
  className?: string;
  href?: string;
  external?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
}

type ButtonProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'> &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'>;

const SECONDARY_CLASSES: Record<ButtonTone, string> = {
  dark: 'border border-paper/25 text-paper hover:border-paper/60 hover:bg-paper/5',
  light: 'border border-mist text-charcoal hover:border-royal hover:bg-light',
};

const GHOST_CLASSES: Record<ButtonTone, string> = {
  dark: 'text-paper/75 hover:text-paper underline decoration-electric/50 underline-offset-4 hover:decoration-electric',
  light:
    'text-charcoal/70 hover:text-charcoal underline decoration-royal/40 underline-offset-4 hover:decoration-royal',
};

const INVERSE_CLASSES =
  'bg-paper text-navy hover:bg-light focus-visible:bg-light';

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'px-6 py-3.5 text-[0.78rem]',
  lg: 'px-8 py-4 text-[0.8rem]',
};

/**
 * The single button primitive. Renders an anchor when href is provided,
 * otherwise a button. Primary actions are deep navy, with the optional
 * brand gradient reserved for the hero's statement CTA.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  tone = 'dark',
  gradient = false,
  className = '',
  href,
  external,
  onClick,
  ...rest
}: ButtonProps) {
  let variantClass: string;
  if (variant === 'primary') {
    variantClass = gradient
      ? 'bg-brand text-paper hover:brightness-110 focus-visible:brightness-110'
      : 'bg-navy text-paper hover:bg-royal focus-visible:bg-royal';
  } else if (variant === 'secondary') {
    variantClass = SECONDARY_CLASSES[tone];
  } else if (variant === 'inverse') {
    variantClass = INVERSE_CLASSES;
  } else {
    variantClass = GHOST_CLASSES[tone];
  }

  const classes = [
    'inline-flex items-center justify-center gap-2.5 rounded-2 font-semibold uppercase tracking-[0.14em]',
    'transition-colors duration-base',
    variantClass,
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  if (href) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} onClick={onClick} {...buttonProps}>
      {children}
    </button>
  );
}
