'use client';

import { useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { Check, Copy } from 'lucide-react';

import { SITE } from '@/content/site';
import { cn } from '@/lib/utils';

const BRAND_PATHS = {
  github:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.014 2.898-.014 3.293 0 .322.216.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  gitlab:
    'm23.6004 9.5927-.0337-.0862L20.3.9814a.851.851 0 0 0-.3362-.405.8748.8748 0 0 0-.9997.0539.8748.8748 0 0 0-.29.4399l-2.2055 6.748H7.5375l-2.2057-6.748a.8573.8573 0 0 0-.29-.4412.8748.8748 0 0 0-.9997-.0537.8585.8585 0 0 0-.3362.4049L.4332 9.5015l-.0325.0862a6.0657 6.0657 0 0 0 2.0119 7.0105l.0113.0087.03.0213 4.976 3.7264 2.462 1.8633 1.4995 1.1321a1.0085 1.0085 0 0 0 1.2197 0l1.4995-1.1321 2.4619-1.8633 5.006-3.7489.0125-.01a6.0682 6.0682 0 0 0 2.0094-7.003z',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
} as const;

interface BrandIconProps {
  name: keyof typeof BRAND_PATHS;
  className?: string;
}

export const BrandIcon = ({ name, className }: BrandIconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={cn('size-4', className)}>
    <path d={BRAND_PATHS[name]} />
  </svg>
);

export const SectionBadge = ({ children }: { children: ReactNode }) => (
  <div className="flex w-full items-center">
    <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-transparent to-border" />
    <span className="rounded-xl border bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
      {children}
    </span>
    <span aria-hidden="true" className="h-px flex-1 bg-linear-to-l from-transparent to-border" />
  </div>
);

const BUTTON_BASE =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-[background-color,translate,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md';

const BUTTON_VARIANTS = {
  solid: 'border-primary bg-primary text-primary-foreground',
  outline: 'bg-card text-foreground hover:bg-muted',
} as const;

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: keyof typeof BUTTON_VARIANTS;
}

export const ButtonLink = ({ href, variant = 'solid', className, children, ...anchorProps }: ButtonLinkProps) => {
  const external = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={cn(BUTTON_BASE, BUTTON_VARIANTS[variant], className)}
      {...anchorProps}
    >
      {children}
    </a>
  );
};

interface CopyEmailButtonProps {
  copy: string;
  copied: string;
  className?: string;
}

export const CopyEmailButton = ({ copy, copied, className }: CopyEmailButtonProps) => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    // The failed state shows the address itself, so it stays longer to be copied by hand.
    const timer = window.setTimeout(() => setStatus('idle'), status === 'failed' ? 8000 : 2000);

    return () => window.clearTimeout(timer);
  }, [status]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  const done = status === 'copied';
  const label = status === 'failed' ? SITE.email : done ? copied : copy;

  return (
    <>
      <button type="button" onClick={handleCopy} className={cn(BUTTON_BASE, BUTTON_VARIANTS.outline, className)}>
        <span aria-hidden="true" className="relative size-4 shrink-0">
          <Copy
            className={cn('absolute inset-0 size-4 transition duration-300', done && 'scale-50 -rotate-45 opacity-0')}
          />
          <Check
            className={cn('absolute inset-0 size-4 transition duration-300', !done && 'scale-50 rotate-45 opacity-0')}
          />
        </span>
        <span className={cn(status === 'failed' && 'break-all select-all')}>{label}</span>
      </button>
      <span aria-live="polite" className="sr-only">
        {status === 'idle' ? '' : label}
      </span>
    </>
  );
};
