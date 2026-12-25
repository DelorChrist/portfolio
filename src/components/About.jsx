import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { portfolioContent } from '../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, staggerContainer, staggerItem } from './Motion';

export default function About() {
  const { lang } = useLanguage();
  const t = portfolioContent[lang].about;

  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-[#B4F000]/70 bg-[#121616] py-20 sm:py-24"
    >
      {/* Subtle architectural corner grids */}
      <div
        aria-hidden="true"
        className="corner-grid pointer-events-none absolute right-0 top-0 h-48 w-48 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="corner-grid pointer-events-none absolute bottom-0 left-0 h-48 w-48 opacity-50 [mask-image:radial-gradient(ellipse_at_bottom_left,black_30%,transparent_75%)]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Pop-Out Portrait over Electric Lime Circle */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="relative h-[340px] w-72 sm:h-[380px] sm:w-80">
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.88, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#B4F000] shadow-[0_14px_36px_rgba(0,0,0,0.45)] sm:h-80 sm:w-80"
            />
            <div className="relative z-10 flex h-full w-full items-end justify-center overflow-hidden rounded-b-full">
              <img
                src="./images/about-portrait.png"
                alt={t.portraitAlt}
                width={340}
                height={380}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-bottom drop-shadow-[0_10px_22px_rgba(0,0,0,0.35)]"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Narrative + 3 Stat Cards */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="mb-3 flex items-center gap-2.5">
              <span aria-hidden="true" className="h-0.5 w-5 bg-[#B4F000]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E2E8F0]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.titlePrefix}{' '}
              <span className="text-[#B4F000] underline decoration-[#B4F000]/70 underline-offset-4">
                {t.titleHighlight}
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#A1A9A9]">
              {t.paragraph}
            </p>
          </Reveal>

          {/* 3 Verifiable Stat Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {t.stats.map((stat, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="rounded-xl border border-[#262E2E] bg-[#181D1D] px-5 py-4 transition-colors duration-200 hover:border-[#B4F000]/40"
              >
                <div className="font-display text-2xl font-extrabold text-[#B4F000]">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-[#CBD5E1]">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
