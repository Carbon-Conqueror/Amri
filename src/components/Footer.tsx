import Link from 'next/link';
import { Logo } from './Logo';
import { footerNav, siteConfig } from '@/lib/content';

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50 mb-5">{title}</h3>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link href={link.href} className="text-sm text-white/80 hover:text-white link-underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-xl pt-9 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-6 md:gap-4 pb-9 border-b border-white/12">
          <div>
            <Logo inverse />
            <p className="mt-4 text-sm text-white/60 max-w-[280px] leading-relaxed">
              {siteConfig.philosophy}
            </p>
            <p className="mt-3 text-sm text-white/60 max-w-[300px] leading-relaxed">
              Amrix Forde exists to turn compassion into responsible humanitarian action.
            </p>
            <div className="mt-6 flex items-center gap-5">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/70 hover:text-white link-underline"
              >
                Instagram
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/70 hover:text-white link-underline"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <FooterColumn title="Organization" links={footerNav.organization} />
          <FooterColumn title="Participate" links={footerNav.participate} />
          <FooterColumn title="Trust" links={footerNav.trust} />
        </div>
        <div className="pt-6 flex flex-col md:flex-row gap-3 md:gap-0 justify-between items-start md:items-center">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} Amrix Forde. All rights reserved.
          </p>
          <p className="text-xs text-white/50">
            <a href={`mailto:${siteConfig.email}`} className="hover:text-white link-underline">
              {siteConfig.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
