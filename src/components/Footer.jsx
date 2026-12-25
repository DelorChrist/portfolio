import {
  ArrowUp,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioContent, profileMeta } from '../data/portfolioData';

export default function Footer() {
  const { lang } = useLanguage();
  const t = portfolioContent[lang].footer;
  const nav = portfolioContent[lang].nav;
  const year = new Date().getFullYear();

  const links = [
    { href: '#home', label: nav.home },
    { href: '#services', label: nav.services },
    { href: '#about', label: nav.about },
    { href: '#projects', label: nav.projects },
    { href: '#journey', label: nav.journey },
    { href: '#contact', label: nav.contact },
  ];

  return (
    <footer className="border-t border-[#262E2E] bg-[#0E1111]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="group inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4F000]"
            >
              <img
                src="./images/logo.png"
                alt={`Logo ${profileMeta.shortName}`}
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 rounded-full object-cover ring-1 ring-[#B4F000]/40 transition-transform duration-200 group-hover:scale-105 group-hover:ring-[#B4F000]"
              />
              <div>
                <span className="font-display block text-base font-bold text-white">
                  {profileMeta.shortName}
                </span>
                <span className="block text-xs text-[#A1A9A9]">
                  {profileMeta.fullName}
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A9A9]">
              {t.tagline}
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={profileMeta.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#262E2E] bg-[#181D1D] text-[#CBD5E1] transition-colors duration-200 hover:border-[#B4F000] hover:text-[#B4F000]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profileMeta.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#262E2E] bg-[#181D1D] text-[#CBD5E1] transition-colors duration-200 hover:border-[#B4F000] hover:text-[#B4F000]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={profileMeta.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#262E2E] bg-[#181D1D] text-[#CBD5E1] transition-colors duration-200 hover:border-[#B4F000] hover:text-[#B4F000]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profileMeta.email}`}
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#262E2E] bg-[#181D1D] text-[#CBD5E1] transition-colors duration-200 hover:border-[#B4F000] hover:text-[#B4F000]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#B4F000]">
              {t.navTitle}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A1A9A9] transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & CV Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#B4F000]">
              {t.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#A1A9A9]">
              <li>
                <a
                  href={`mailto:${profileMeta.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B4F000]" />
                  <span>{profileMeta.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profileMeta.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#B4F000]" />
                  <span>{profileMeta.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={profileMeta.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#B4F000]" />
                  <span>{t.whatsappLabel}</span>
                </a>
              </li>
            </ul>

            <a
              href={profileMeta.cvPath}
              download="CV-Bagui-Serge.pdf"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#B4F000] px-4 py-2 text-xs font-semibold text-[#B4F000] transition-colors duration-200 hover:bg-[#B4F000] hover:text-[#0E1111]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.cvLabel}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#262E2E] pt-6 text-xs text-[#A1A9A9] sm:flex-row">
          <p>
            © {year} {profileMeta.shortName} ({profileMeta.fullName}). {t.rights}
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#262E2E] bg-[#181D1D] px-3.5 py-1.5 font-medium text-[#CBD5E1] transition-colors hover:border-[#B4F000] hover:text-[#B4F000]"
          >
            <span>{t.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
