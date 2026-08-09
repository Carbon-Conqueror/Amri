'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainNav } from '@/lib/content';
import { Button } from './Button';
import { cn } from '@/lib/cn';

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className={cn(
        'fixed inset-0 z-30 bg-surface lg:hidden transition-opacity duration-300',
        open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      )}
    >
      <div className="pt-[104px] h-full flex flex-col container-xl pb-10 overflow-y-auto">
        <nav aria-label="Mobile primary" className="flex flex-col gap-1">
          {mainNav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              ref={i === 0 ? firstLinkRef : undefined}
              className={cn(
                'font-serif text-3xl py-4 border-b border-border',
                pathname === item.href ? 'text-accent' : 'text-ink'
              )}
              aria-current={pathname === item.href ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-4">
          <Button href="/donate" size="lg" className="justify-center">
            Support Our Mission
          </Button>
          <Button href="/volunteer" variant="secondary" size="lg" className="justify-center">
            Become a Volunteer
          </Button>
        </div>
      </div>
    </div>
  );
}
