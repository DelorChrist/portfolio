import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioContent, profileMeta } from '../data/portfolioData';

const SECTION_IDS = ['home', 'services', 'about', 'projects', 'journey', 'contact'];

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const t = portfolioContent[lang].nav;
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', href: '#home', label: t.home },
    { id: 'services', href: '#services', label: t.services },
    { id: 'about', href: '#about', label: t.about },
    { id: 'projects', href: '#projects', label: t.projects },
    { id: 'journey', href: '#journey', label: t.journey },
    { id: 'contact', href: '#contact', label: t.contact },
  ];

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const updateActiveOnScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 80) {
        setActiveSection('home');
        return;
      }

      if (scrollY + viewportHeight >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const anchorLine = scrollY + 140;
      let current = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= anchorLine) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    window.addEventListener('resize', updateActiveOnScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveOnScroll);
      window.removeEventListener('resize', updateActiveOnScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#262E2E]/80 bg-[#0E1111]/90 backdrop-blur-md">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={() => setActiveSection('home')}
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4F000]"
        >
          <img
            src="./images/logo.png"
            alt={`Logo ${profileMeta.shortName}`}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover ring-1 ring-[#B4F000]/40 transition-transform duration-200 group-hover:scale-105 group-hover:ring-[#B4F000]"
          />
          <span className="font-display text-base font-bold tracking-tight text-white">
            {profileMeta.shortName}
          </span>
        </a>

        {/* Desktop Links with Active Scroll-Spy Focus */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 focus-visible:text-[#B4F000] focus-visible:outline-none ${
                    isActive
                      ? 'font-semibold text-[#B4F000]'
                      : 'text-[#A1A9A9] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#B4F000]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Controls: Language Switcher + CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-full border border-[#262E2E] bg-[#181D1D] p-1 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#B4F000] ${
                lang === 'fr'
                  ? 'bg-[#B4F000] text-[#0E1111]'
                  : 'text-[#A1A9A9] hover:text-white'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#B4F000] ${
                lang === 'en'
                  ? 'bg-[#B4F000] text-[#0E1111]'
                  : 'text-[#A1A9A9] hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            onClick={() => setActiveSection('contact')}
            className="cursor-pointer rounded-full bg-[#B4F000] px-5 py-2.5 text-sm font-semibold text-[#0E1111] transition-colors duration-200 hover:bg-[#C8FF1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.cta}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            aria-label="Changer de langue"
            className="cursor-pointer rounded-full border border-[#262E2E] bg-[#181D1D] px-3 py-2 text-xs font-semibold text-[#B4F000] transition-colors hover:border-[#B4F000]"
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#262E2E] bg-[#181D1D] text-white transition-colors hover:border-[#B4F000]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#262E2E] bg-[#0E1111] px-4 pb-6 pt-4 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => {
                        setActiveSection(link.id);
                        setMenuOpen(false);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#181D1D] font-semibold text-[#B4F000]'
                          : 'text-[#E2E8F0] hover:bg-[#181D1D] hover:text-[#B4F000]'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="#contact"
              onClick={() => {
                setActiveSection('contact');
                setMenuOpen(false);
              }}
              className="mt-4 block w-full rounded-full bg-[#B4F000] px-5 py-3 text-center text-sm font-semibold text-[#0E1111] transition-colors hover:bg-[#C8FF1A]"
            >
              {t.cta}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
