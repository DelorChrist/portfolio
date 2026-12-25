import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { portfolioContent } from '../data/portfolioData';
import { Reveal, staggerContainer, staggerItem } from './Motion';

export default function Skills() {
  const { lang } = useLanguage();
  const t = portfolioContent[lang].skills;

  return (
    <section
      id="skills"
      className="border-t border-[#262E2E] bg-[#0E1111] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-3 flex items-center gap-2.5">
            <span aria-hidden="true" className="h-0.5 w-5 bg-[#B4F000]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#E2E8F0]">
              {t.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t.title}
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {t.groups.map((group, index) => (
            <motion.div
              key={index}
              variants={staggerItem}
              className="rounded-xl border border-[#262E2E] bg-[#181D1D] p-6 transition-colors duration-200 hover:border-[#B4F000]/40"
            >
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-[#B4F000]">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-[#262E2E] bg-[#121616] px-3 py-1.5 text-xs font-medium text-[#E2E8F0] transition-colors duration-200 hover:border-[#B4F000]/50 hover:text-[#B4F000]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
