import { motion } from 'framer-motion';
import { ArrowRight, Code2, Cpu, Smartphone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portfolioContent } from '../data/portfolioData';
import { Reveal, staggerContainer, staggerItem } from './Motion';

const iconMap = {
  code: Code2,
  smartphone: Smartphone,
  cpu: Cpu,
};

export default function Services() {
  const { lang } = useLanguage();
  const t = portfolioContent[lang].services;

  return (
    <section id="services" className="bg-[#0E1111] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header row */}
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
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

          <a
            href="#projects"
            className="w-fit text-sm font-medium text-[#E2E8F0] underline decoration-white/40 underline-offset-4 transition-colors duration-200 hover:text-[#B4F000] hover:decoration-[#B4F000]"
          >
            {t.viewAll}
          </a>
        </Reveal>

        {/* 3 Service Cards with staggered entrance & lift on hover */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {t.items.map((service) => {
            const Icon = iconMap[service.icon] || Code2;
            return (
              <motion.article
                key={service.id}
                variants={staggerItem}
                className="group flex flex-col justify-between rounded-xl border border-[#262E2E] bg-[#181D1D] p-7 transition-colors duration-200 hover:border-[#B4F000]/50 hover:bg-[#1E2424]"
              >
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#B4F000] text-[#0E1111] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A9A9]">
                    {service.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#B4F000] transition-colors duration-200 hover:text-[#C8FF1A]"
                >
                  <span>{t.learnMore}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
