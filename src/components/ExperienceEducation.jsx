import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioContent } from '../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, staggerContainer, staggerItem } from './Motion';

export default function ExperienceEducation() {
  const { lang } = useLanguage();
  const t = portfolioContent[lang].journey;
  const [activeTab, setActiveTab] = useState('experience');

  return (
    <section
      id="journey"
      className="border-t border-[#262E2E] bg-[#121616] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-5 bg-[#B4F000]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E2E8F0]">
                {t.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.title}
            </h2>
          </div>

          {/* Interactive Tabs with Sliding Lime Pill */}
          <div
            role="tablist"
            aria-label={t.title}
            className="inline-flex w-fit rounded-full border border-[#262E2E] bg-[#0E1111] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'experience'}
              onClick={() => setActiveTab('experience')}
              className={`relative inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                activeTab === 'experience'
                  ? 'text-[#0E1111]'
                  : 'text-[#A1A9A9] hover:text-white'
              }`}
            >
              {activeTab === 'experience' && (
                <motion.span
                  layoutId="journey-tab-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#B4F000]"
                />
              )}
              <Briefcase className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{t.tabs.experience}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              onClick={() => setActiveTab('education')}
              className={`relative inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                activeTab === 'education'
                  ? 'text-[#0E1111]'
                  : 'text-[#A1A9A9] hover:text-white'
              }`}
            >
              {activeTab === 'education' && (
                <motion.span
                  layoutId="journey-tab-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#B4F000]"
                />
              )}
              <GraduationCap className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{t.tabs.education}</span>
            </button>
          </div>
        </Reveal>

        {/* Smooth Crossfade Between Experience & Education */}
        <AnimatePresence mode="wait">
          {activeTab === 'experience' ? (
            <motion.div
              key="experience"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              className="mt-10 space-y-5"
            >
              {t.experiences.map((exp, index) => (
                <motion.article
                  key={index}
                  variants={staggerItem}
                  className="rounded-xl border border-[#262E2E] bg-[#181D1D] p-6 transition-colors duration-200 hover:border-[#B4F000]/40 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#CBD5E1]">
                        {exp.company}
                      </p>
                    </div>
                    <span className="font-mono w-fit rounded-md border border-[#262E2E] bg-[#121616] px-3 py-1 text-xs font-medium text-[#B4F000]">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-[#262E2E] pt-4">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A9A9]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B4F000]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="education"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="mt-10 space-y-5"
            >
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 gap-5 md:grid-cols-2"
              >
                {t.education.map((edu, index) => (
                  <motion.article
                    key={index}
                    variants={staggerItem}
                    className="flex flex-col justify-between rounded-xl border border-[#262E2E] bg-[#181D1D] p-6 transition-colors duration-200 hover:border-[#B4F000]/40"
                  >
                    <div>
                      <span className="font-mono text-xs font-medium text-[#B4F000]">
                        {edu.period}
                      </span>
                      <h3 className="font-display mt-2 text-base font-bold text-white">
                        {edu.degree}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm text-[#A1A9A9]">{edu.school}</p>
                  </motion.article>
                ))}
              </motion.div>

              {/* Certification Highlight */}
              <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#B4F000]/40 bg-[#181D1D] p-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#B4F000] text-[#0E1111]">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#B4F000]">
                      {t.certificateLabel}
                    </span>
                    <h3 className="font-display mt-1 text-base font-bold text-white">
                      {t.certificateTitle}
                    </h3>
                    <p className="text-sm text-[#A1A9A9]">{t.certificateIssuer}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
