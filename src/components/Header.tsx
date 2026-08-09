'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';
import { Button } from './Button';
import { mainNav } from '@/lib/content';
import { cn } from '@/lib/cn';
import { MobileNav } from './MobileNav';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full border-b transition-all duration-300 bg-surface/95 backdrop-blur',
          scrolled ? 'border-border py-3' : 'border-transparent py-6'
        )}
      >
        <div className="container-xl flex items-center justify-between">
          <Link href="/" aria-label="Amrix Forde — Home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium link-underline',
                  pathname === item.href ? 'text-ink' : 'text-muted hover:text-ink'
                )}
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button href="/donate" size="md">
              Support Our Mission
            </Button>
          </div>

          <button
            type="button"
            className="lg:hidden flex flex-col justify-center items-center w-11 h-11 -mr-2"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span
              className={cn(
                'block w-6 h-[1.5px] bg-ink transition-transform duration-300',
                menuOpen && 'translate-y-[3px] rotate-45'
              )}
            />
            <span
              className={cn(
                'block w-6 h-[1.5px] bg-ink mt-[7px] transition-all duration-300',
                menuOpen && '-translate-y-[3px] -rotate-45'
              )}
            />
          </button>
        </div>
      </header>
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
