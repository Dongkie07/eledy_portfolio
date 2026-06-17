import { useEffect, useState } from 'react';
import type { PortfolioProfile } from '../models/portfolio';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' }
];

type NavBarProps = {
  profile: PortfolioProfile;
};

export function NavBar({ profile }: NavBarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const updateState = () => setIsScrolled(window.scrollY > 24);
    updateState();
    window.addEventListener('scroll', updateState, { passive: true });
    return () => window.removeEventListener('scroll', updateState);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3' : 'py-5'}`}>
      <nav className="mx-auto flex w-[min(1120px,calc(100%-2rem))] items-center justify-between rounded-full border border-white/30 bg-white/75 px-4 py-3 shadow-glass backdrop-blur-xl">
        <a href="#home" className="flex items-center gap-3" onClick={closeMenu}>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-midnight font-label text-sm font-bold text-gold shadow-glow">{profile.initials}</span>
          <span className="font-label text-sm font-bold uppercase tracking-[0.18em] text-midnight">{profile.details.shortName}</span>
        </a>

        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-midnight/10 text-midnight md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
        >
          <span className="text-xl">{isOpen ? '×' : '☰'}</span>
        </button>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded-full px-4 py-2 font-label text-xs font-bold uppercase tracking-[0.16em] text-ink/70 transition hover:bg-blush hover:text-midnight">
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {isOpen ? (
        <div className="mx-auto mt-3 grid w-[min(1120px,calc(100%-2rem))] gap-2 rounded-3xl border border-white/30 bg-white/90 p-4 shadow-glass backdrop-blur-xl md:hidden">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="rounded-2xl px-4 py-3 font-label text-sm font-bold uppercase tracking-[0.16em] text-ink transition hover:bg-blush" onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}
