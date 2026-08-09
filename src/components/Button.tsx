import Link from 'next/link';
import { cn } from '@/lib/cn';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'tertiary' | 'inverse';
type Size = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-sans font-semibold transition-all duration-300 rounded whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent-dark hover:-translate-y-[1px] active:translate-y-0 border border-accent',
  secondary:
    'bg-transparent text-ink border border-ink hover:bg-ink hover:text-surface hover:-translate-y-[1px] active:translate-y-0',
  tertiary: 'bg-transparent text-accent underline-offset-4 hover:underline px-0 border-0',
  inverse:
    'bg-surface text-ink border border-surface hover:bg-transparent hover:text-surface hover:-translate-y-[1px]',
};

const sizes: Record<Size, string> = {
  md: 'text-sm px-6 py-3',
  lg: 'text-base px-8 py-4',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean };

type ButtonAsButton = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = 'primary', size = 'md', className, children, ...restProps } = props;
  const classes = cn(base, variants[variant], variant !== 'tertiary' && sizes[size], className);

  if ('href' in restProps && restProps.href) {
    const { href, external, ...rest } = restProps as ButtonAsLink;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={classes}>
        {children}
      </Link>
    );
  }

  const rest = restProps as ButtonAsButton;
  return (
    <button {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={classes}>
      {children}
    </button>
  );
}
