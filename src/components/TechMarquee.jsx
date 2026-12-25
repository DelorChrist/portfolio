import { useLanguage } from '../context/LanguageContext';
import { portfolioContent } from '../data/portfolioData';

function DiamondMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      className="h-4 w-4 shrink-0 text-[#0E1111]"
      fill="currentColor"
    >
      <path d="M9 0l2.4 6.6L18 9l-6.6 2.4L9 18l-2.4-6.6L0 9l6.6-2.4L9 0z" />
    </svg>
  );
}

export default function TechMarquee() {
  const { lang } = useLanguage();
  const items = portfolioContent[lang].marquee;
  const repeated = [...items, ...items];

  return (
    <div
      aria-label="Technologies clés"
      className="relative z-20 shrink-0 overflow-x-clip py-3"
    >
      <div className="-rotate-1 scale-[1.03] bg-[#B4F000] py-2.5 text-[#0E1111] shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
        <div className="animate-marquee items-center gap-8 px-4">
          {repeated.map((label, idx) => (
            <div key={`${label}-${idx}`} className="flex items-center gap-8">
              <span className="font-display whitespace-nowrap text-sm font-bold tracking-tight sm:text-base">
                {label}
              </span>
              <DiamondMark />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
