import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, Globe, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioContent, profileMeta } from '../data/portfolioData';
import { trackProjectEvent } from '../lib/tracker';
import { EASE_OUT_EXPO, Reveal } from './Motion';

export default function Projects() {
  const { lang } = useLanguage();
  const t = portfolioContent[lang].projects;
  const [activeFilter, setActiveFilter] = useState('all');
  const cardRefs = useRef(new Map());

  const filteredItems =
    activeFilter === 'all'
      ? t.items
      : t.items.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('data-project-id');
          const name = entry.target.getAttribute('data-project-name');
          if (id) {
            trackProjectEvent(id, name || id, 'view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filteredItems]);

  return (
    <section id="projects" className="bg-[#0E1111] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-5 bg-[#B4F000]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E2E8F0]">
                {t.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A9A9] sm:text-base">
              {t.subtitle}
            </p>
          </div>

          <motion.a
            href={profileMeta.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#262E2E] bg-[#181D1D] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#B4F000] hover:text-[#B4F000]"
          >
            <FolderGit2 className="h-4 w-4" />
            <span>{t.viewGithub}</span>
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </Reveal>

        {/* Animated Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filtrer les projets"
          className="mt-8 flex flex-wrap gap-2"
        >
          {t.filters.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f.id)}
                className={`relative min-h-10 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#B4F000] ${
                  isActive
                    ? 'text-[#0E1111]'
                    : 'border border-[#262E2E] bg-[#181D1D] text-[#A1A9A9] hover:border-white/30 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#B4F000]"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* 2 Horizontal Project Cards per Row */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <AnimatePresence mode="wait">
            {filteredItems.map((project, index) => (
              <motion.article
                key={`${activeFilter}-${project.id}`}
                ref={(el) => {
                  if (el) cardRefs.current.set(project.id, el);
                  else cardRefs.current.delete(project.id);
                }}
                data-project-id={project.id}
                data-project-name={project.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, delay: index * 0.06, ease: EASE_OUT_EXPO }}
                className="group grid grid-cols-1 overflow-hidden rounded-xl border border-[#262E2E] bg-[#181D1D] transition-colors duration-200 hover:border-[#B4F000]/50 hover:bg-[#1E2424] sm:grid-cols-12"
              >
                {/* Left Column: Project Info */}
                <div className="flex flex-col justify-between p-5 sm:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[#B4F000]">
                        0{index + 1} · {project.categoryLabel}
                      </span>
                      <span className="rounded border border-[#262E2E] bg-[#121616] px-2 py-0.5 text-[11px] font-medium text-[#CBD5E1]">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-display mt-2.5 text-lg font-bold text-white">
                      {project.name}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#A1A9A9] sm:text-sm">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-col gap-3 border-t border-[#262E2E] pt-3.5">
                    <ul className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono rounded bg-[#121616] px-2 py-0.5 text-[11px] text-[#CBD5E1]"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackProjectEvent(project.id, project.name, 'click_live')
                          }
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#B4F000] px-3.5 py-1.5 text-xs font-semibold text-[#0E1111] transition-colors duration-200 hover:bg-[#C8FF1A]"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>{lang === 'fr' ? 'Visiter le site' : 'Visit Website'}</span>
                        </a>
                      )}

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackProjectEvent(project.id, project.name, 'click_github')
                        }
                        aria-label={`${project.name} - GitHub`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#B4F000] transition-colors hover:text-[#C8FF1A]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Column: Static Full-Bleed Project Visual */}
                <div className="border-t border-[#262E2E] bg-[#111515] sm:col-span-5 sm:border-l sm:border-t-0">
                  {project.image ? (
                    <div className="relative h-64 w-full overflow-hidden sm:h-full sm:min-h-[240px]">
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  ) : (
                    <div className="corner-grid relative flex h-44 w-full flex-col items-center justify-center p-4 text-center sm:h-full sm:min-h-[240px]">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#B4F000]/40 bg-[#181D1D] text-[#B4F000]">
                        <Lock className="h-5 w-5" />
                      </div>
                      <p className="font-mono mt-2.5 text-[11px] uppercase tracking-widest text-[#B4F000]">
                        NDA · {lang === 'fr' ? 'Privé' : 'Private'}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-[#9CA3A3]">
                        {lang === 'fr'
                          ? 'Projets clients livrés sous confidentialité.'
                          : 'Client apps shipped under NDA.'}
                      </p>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
